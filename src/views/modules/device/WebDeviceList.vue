<template>
  <a-card :bordered="false">

    <!-- 查询区域 -->
    <div class="table-page-search-wrapper">
      <a-form layout="inline" @keyup.enter.native="searchQuery">
        <a-row :gutter="24">
          <a-col :xl="6" :lg="7" :md="8" :sm="24">
            <a-form-item label="区划">
              <j-select-depart
                customReturnField="orgCode"
                placeholder="请选择所属区划"
                v-model="queryParam.sysOrgCode"
              />
            </a-form-item>
          </a-col>

          <a-col :xl="6" :lg="7" :md="8" :sm="24">
            <a-form-item label="监测站名称">
              <a-input placeholder="请输入监测站名称" v-model="queryParam.devName"></a-input>
            </a-form-item>
          </a-col>
          <a-col :xl="6" :lg="7" :md="8" :sm="24">
            <a-form-item label="监测站类型(1,监测站,2,气象站)">
              <a-input placeholder="请输入监测站类型(1,监测站,2,气象站)" v-model="queryParam.devType"></a-input>
            </a-form-item>
          </a-col>
        <template v-if="toggleSearchStatus">
          <a-col :xl="6" :lg="7" :md="8" :sm="24">
            <a-form-item label="所属部门">
              <a-input placeholder="请输入所属部门" v-model="queryParam.sysOrgCode"></a-input>
            </a-form-item>
          </a-col>
          <a-col :xl="6" :lg="7" :md="8" :sm="24">
            <a-form-item label="小地名">
              <a-input placeholder="请输入小地名" v-model="queryParam.smallName"></a-input>
            </a-form-item>
          </a-col>
          <a-col :xl="6" :lg="7" :md="8" :sm="24">
            <a-form-item label="经度">
              <a-input placeholder="请输入经度" v-model="queryParam.lng"></a-input>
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
      <a-button type="primary" icon="download" @click="handleExportXls('设备列表')">导出</a-button>
      <a-upload name="file" :showUploadList="false" :multiple="false" :headers="tokenHeader" :action="importExcelUrl" @change="handleImportExcel">
        <a-button type="primary" icon="import">导入</a-button>
      </a-upload>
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
                <a-popconfirm title="确定删除吗?" @confirm="() => handleDelete(record.id)">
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
    <webDevice-modal ref="modalForm" @ok="modalFormOk"></webDevice-modal>
  </a-card>
</template>

<script>
  import '@/assets/less/TableExpand.less'
  import WebDeviceModal from './modules/WebDeviceModal'
  import { JeecgListMixin } from '@/mixins/JeecgListMixin'

  export default {
    name: "WebDeviceList",
    mixins:[JeecgListMixin],
    components: {
      WebDeviceModal
    },
    data () {
      return {
        description: '设备列表管理页面',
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
            title: '监测站名称',
            align:"center",
            dataIndex: 'devName'
           },
		   {
            title: '监测站类型(1,监测站,2,气象站)',
            align:"center",
            dataIndex: 'devType'
           },
		   {
            title: '所属部门',
            align:"center",
            dataIndex: 'sysOrgCode'
           },
		   {
            title: '小地名',
            align:"center",
            dataIndex: 'smallName'
           },
		   {
            title: '经度',
            align:"center",
            dataIndex: 'lng'
           },
		   {
            title: '纬度',
            align:"center",
            dataIndex: 'lat'
           },
		   {
            title: '海拔(单位:米)',
            align:"center",
            dataIndex: 'elevation'
           },
		   {
            title: '物联网卡号',
            align:"center",
            dataIndex: 'netCardNo'
           },
		   {
            title: '管理员姓名',
            align:"center",
            dataIndex: 'managerName'
           },
		   {
            title: '手机号码',
            align:"center",
            dataIndex: 'phone'
           },
		   {
            title: '图片',
            align:"center",
            dataIndex: 'img'
           },
		   {
            title: '备注',
            align:"center",
            dataIndex: 'remark'
           },
		   {
            title: '是否在线(1,在线,0,不在线)',
            align:"center",
            dataIndex: 'online'
           },
          {
            title: '操作',
            dataIndex: 'action',
            align:"center",
            scopedSlots: { customRender: 'action' },
          }
        ],
		url: {
          list: "/device/webDevice/list",
          delete: "/device/webDevice/delete",
          deleteBatch: "/device/webDevice/deleteBatch",
          exportXlsUrl: "device/webDevice/exportXls",
          importExcelUrl: "device/webDevice/importExcel",
       },
    }
  },
  created() {
    console.log("载入设备列表")
    this.loadData()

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