<template>
  <a-card :bordered="false">

    <!-- 查询区域 -->
    <div class="table-page-search-wrapper">
      <a-form layout="inline" @keyup.enter.native="searchQuery">
        <a-row :gutter="24">

          <a-col :xl="6" :lg="7" :md="8" :sm="24">
            <a-form-item label="接口名称">
              <a-input placeholder="请输入接口名称" v-model="queryParam.apiName"></a-input>
            </a-form-item>
          </a-col>
          <a-col :xl="6" :lg="7" :md="8" :sm="24">
            <a-form-item label="对外单位">
              <a-input placeholder="请输入对外单位（客户/合作方名称）" v-model="queryParam.externalUnit"></a-input>
            </a-form-item>
          </a-col>
        <template v-if="toggleSearchStatus">
          <a-col :xl="6" :lg="7" :md="8" :sm="24">
            <a-form-item label="接口地址">
              <a-input placeholder="请输入接口地址" v-model="queryParam.apiEndpoint"></a-input>
            </a-form-item>
          </a-col>
          </template>
          <a-col :xl="6" :lg="7" :md="8" :sm="24">
            <span style="float: left;overflow: hidden;" class="table-page-search-submitButtons">
              <a-button type="primary" @click="searchQuery" icon="search">查询</a-button>
              <a-button type="primary" @click="searchReset" icon="reload" style="margin-left: 8px">重置</a-button>
              <a @click="handleToggleSearch" style="margin-left: 8px">
                {{ toggleSearchStatus ? '收起' : '展开' }}
                <a-icon :type="toggleSearchStatus ? 'up' : 'down'"/>
              </a>
            </span>
          </a-col>

        </a-row>
      </a-form>
    </div>

    <!-- 操作按钮区域 -->
    <div class="table-operator">
      <a-button @click="handleAdd" type="primary" icon="plus">新增</a-button>
<!--      <a-button type="primary" icon="download" @click="handleExportXls('第三方接口')">导出</a-button>-->
<!--      <a-upload name="file" :showUploadList="false" :multiple="false" :headers="tokenHeader" :action="importExcelUrl" @change="handleImportExcel">-->
<!--        <a-button type="primary" icon="import">导入</a-button>-->
<!--      </a-upload>-->
      <a-dropdown v-if="selectedRowKeys.length > 0">
        <a-menu slot="overlay">
          <a-menu-item key="1" @click="batchDel"><a-icon type="delete"/>删除</a-menu-item>
        </a-menu>
        <a-button style="margin-left: 8px"> 批量操作 <a-icon type="down" /></a-button>
      </a-dropdown>
    </div>

    <!-- table区域-begin -->
    <div>
      <div class="ant-alert ant-alert-info" style="margin-bottom: 16px;">
        <i class="anticon anticon-info-circle ant-alert-icon"></i> 已选择 <a style="font-weight: 600">{{ selectedRowKeys.length }}</a>项
        <a style="margin-left: 24px" @click="onClearSelected">清空</a>
      </div>

      <a-table
        ref="table"
        size="middle"
        bordered
        rowKey="id"
        :columns="columns"
        :dataSource="dataSource"
        :pagination="ipagination"
        :loading="loading"
        class="j-table-force-nowrap"
        :rowSelection="{selectedRowKeys: selectedRowKeys, onChange: onSelectChange}"
        @change="handleTableChange">

        <span slot="action" slot-scope="text, record">
          <a @click="handleEdit(record)">编辑</a>

          <a-divider type="vertical" />
          <a-dropdown>
            <a class="ant-dropdown-link">更多 <a-icon type="down" /></a>
            <a-menu slot="overlay">
              <a-menu-item>
                <a-popconfirm title="这会影响后台服务程序,确定删除吗?" @confirm="() => handleDelete(record.id)">
                  <a>删除</a>
                </a-popconfirm>
              </a-menu-item>
            </a-menu>
          </a-dropdown>
        </span>

      </a-table>
    </div>
    <!-- table区域-end -->

    <!-- 表单区域 -->
    <externalApiCalls-modal ref="modalForm" @ok="modalFormOk"></externalApiCalls-modal>
  </a-card>
</template>

<script>
  import '@/assets/less/TableExpand.less'
  import ExternalApiCallsModal from './modules/ExternalApiCallsModal.Style#Drawer.vue'
  import { JeecgListMixin } from '@/mixins/JeecgListMixin'

  export default {
    name: "ExternalApiCallsList",
    mixins:[JeecgListMixin],
    components: {
      ExternalApiCallsModal
    },
    data () {
      return {
        description: '第三方接口管理页面',
        // 表头
        columns: [
          {
            title: '#',
            dataIndex: '',
            key:'rowIndex',
            width:60,
            align:"center",
            customRender:function (t,r,index) {
              return parseInt(index)+1;
            }
           },
		   {
            title: '接口名称',
            align:"center",
            dataIndex: 'apiName'
           },
		   {
            title: '对外单位（客户/合作方名称）',
            align:"center",
            dataIndex: 'externalUnit'
           },
		   {
            title: '调用次数',
            align:"center",
            dataIndex: 'callCount'
           },
		   {
            title: '备注信息',
            align:"center",
            dataIndex: 'remark'
           },
		   {
            title: '接口地址',
            align:"center",
            dataIndex: 'apiEndpoint'
           },
		   {
            title: '状态',  //（1启用 0停用）
            align:"center",
            dataIndex: 'status',
         customRender: function (text) {
           return text === 0 ? '停用' : '启用'
         }
           },
		   {
            title: '进出方向',   //(0 调用数据,1添加数据)
            align:"center",
            dataIndex: 'inOut',
         customRender: function (text) {
           return text === 0 ? '出站' : '入站'
         }
           },
		   {
            title: '创建时间',
            align:"center",
            dataIndex: 'createdAt'
           },
		   {
            title: '更新时间',
            align:"center",
            dataIndex: 'updatedAt'
           },
          {
            title: '用户账号',
            align:"center",
            dataIndex: 'userName'
          },
          {
            title: '操作',
            dataIndex: 'action',
            align:"center",
            scopedSlots: { customRender: 'action' },
          }
        ],
		url: {
          list: "/fgfws-factor-module/externalApiCalls/externalApiCalls/list",
          delete: "/fgfws-factor-module/externalApiCalls/externalApiCalls/delete",
          deleteBatch: "/fgfws-factor-module/externalApiCalls/externalApiCalls/deleteBatch",
          exportXlsUrl: "fgfws-factor-module/externalApiCalls/externalApiCalls/exportXls",
          importExcelUrl: "fgfws-factor-module/externalApiCalls/externalApiCalls/importExcel",
       },
    }
  },
  computed: {
    importExcelUrl: function(){
      return `${window._CONFIG['domianURL']}/${this.url.importExcelUrl}`;
    }
  },
    methods: {
     
    }
  }
</script>
<style scoped>
  @import '~@assets/less/common.less';
</style>