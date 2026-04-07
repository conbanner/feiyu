<template>
  <a-card :bordered="false">
    <!-- 查询区域 -->
    <div class="table-page-search-wrapper">
      <a-form layout="inline" @keyup.enter.native="searchQuery">
        <a-row :gutter="24">
          <a-col :span="6">
            <a-form-item label="图层名称">
              <a-input v-model="queryParam.layerName"></a-input>
            </a-form-item>
          </a-col>
          <a-col :xl="6" :lg="7" :md="8" :sm="24">
            <span style="float: left; overflow: hidden" class="table-page-search-submitButtons">
              <a-button type="primary" @click="searchQuery" icon="search">查询</a-button>
              <a-button type="primary" @click="searchReset" style="margin-left: 8px" class="btn-gray">重置</a-button>
            </span>
          </a-col>
        </a-row>
      </a-form>
    </div>
    <!-- 查询区域-END -->

    <!-- 操作按钮区域 -->
    <div class="table-operator">
      <a-button @click="handleAdd" type="primary" icon="plus">新增</a-button>
      <a-button type="primary" icon="download" @click="handleExportXls('ofc_data_layer')">导出</a-button>
      <a-upload
        name="file"
        :showUploadList="false"
        :multiple="false"
        :headers="tokenHeader"
        :action="importExcelUrl"
        @change="handleImportExcel"
      >
        <a-button type="primary" icon="import">导入</a-button>
      </a-upload>
      <!-- 高级查询区域 -->
      <!-- <j-super-query
        :fieldList="superFieldList"
        ref="superQueryModal"
        @handleSuperQuery="handleSuperQuery"
      ></j-super-query> -->
      <a-dropdown v-if="selectedRowKeys.length > 0">
        <a-menu slot="overlay">
          <a-menu-item key="1" @click="batchDel"><a-icon type="delete" />删除</a-menu-item>
        </a-menu>
        <a-button style="margin-left: 8px"> 批量操作 <a-icon type="down" /></a-button>
      </a-dropdown>
    </div>

    <!-- table区域-begin -->
    <div>
      <div class="ant-alert ant-alert-info" style="margin-bottom: 16px">
        <i class="anticon anticon-info-circle ant-alert-icon"></i> 已选择
        <a style="font-weight: 600">{{ selectedRowKeys.length }}</a
        >项
        <a style="margin-left: 24px" @click="onClearSelected">清空</a>
      </div>

      <a-table
        ref="table"
        size="middle"
        :scroll="{ x: true }"
        bordered
        rowKey="id"
        :columns="columns"
        :dataSource="dataSource"
        :pagination="ipagination"
        :loading="loading"
        :rowSelection="{ selectedRowKeys: selectedRowKeys, onChange: onSelectChange }"
        class="j-table-force-nowrap"
        @change="handleTableChange"
      >
        <template slot="htmlSlot" slot-scope="text">
          <div v-html="text"></div>
        </template>
        <template slot="indexType" slot-scope="text, record">
          <span>{{ text == 0 ? '目录' : '图层' }}</span>
        </template>
        <template slot="isShow" slot-scope="text, record">
          <a-switch :checked="record.isShow == 'N' ? false : true" @change="onChangecruise(record, 'isShow')" />
        </template>
        <template slot="showStatus" slot-scope="text, record">
          <a-switch :checked="record.showStatus == 'N' ? false : true" @change="onChangecruise(record, 'showStatus')" />
        </template>

        <template slot="imgSlot" slot-scope="text, record">
          <span v-if="!text" style="font-size: 12px; font-style: italic">无图片</span>
          <img
            v-else
            :src="getImgView(text)"
            :preview="record.id"
            height="25px"
            alt=""
            style="max-width: 80px; font-size: 12px; font-style: italic"
          />
        </template>
        <template slot="fileSlot" slot-scope="text">
          <span v-if="!text" style="font-size: 12px; font-style: italic">无文件</span>
          <a-button v-else :ghost="true" type="primary" icon="download" size="small" @click="downloadFile(text)">
            下载
          </a-button>
        </template>

        <span slot="action" slot-scope="text, record">
          <a @click="handleEdit(record)">编辑</a>

          <a-divider type="vertical" />
          <a-dropdown>
            <a class="ant-dropdown-link">更多 <a-icon type="down" /></a>
            <a-menu slot="overlay">
              <a-menu-item>
                <a @click="handleDetail(record)">详情</a>
              </a-menu-item>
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

    <ofc-data-layer-modal ref="modalForm" @ok="modalFormOk"></ofc-data-layer-modal>
  </a-card>
</template>

<script>
import { deleteAction, putAction, downFile, getFileAccessHttpUrl, getAction } from '@/api/manage'
import '@/assets/less/TableExpand.less'
import { mixinDevice } from '@/utils/mixin'
import { JeecgListMixin } from '@/mixins/JeecgListMixin'
import OfcDataLayerModal from './modules/OfcDataLayerModal'

export default {
  name: 'OfcDataLayerList',
  mixins: [JeecgListMixin, mixinDevice],
  components: {
    OfcDataLayerModal,
  },
  data() {
    return {
      description: 'ofc_data_layer管理页面',
      // 表头
      columns: [
        {
          title: '#',
          dataIndex: '',
          key: 'rowIndex',
          width: 60,
          align: 'center',
          customRender: function (t, r, index) {
            return parseInt(index) + 1
          },
        },
        {
          title: '图层名称',
          align: 'center',
          dataIndex: 'layerName',
        },
        {
          title: '上级id',
          align: 'center',
          dataIndex: 'pid',
        },
        {
          title: '层级类型',
          align: 'center',
          dataIndex: 'indexType',
          scopedSlots: { customRender: 'indexType' },
        },
        {
          title: '显示顺序',
          align: 'center',
          dataIndex: 'orderNum',
        },
        {
          title: '服务地址',
          align: 'center',
          dataIndex: 'url',
        },
        {
          title: '图层类型',
          align: 'center',
          dataIndex: 'layerType',
        },
        {
          title: '显示',
          align: 'center',
          dataIndex: 'isShow',
          scopedSlots: { customRender: 'isShow' },
        },
        {
          title: '状态',
          align: 'center',
          dataIndex: 'showStatus',
          scopedSlots: { customRender: 'showStatus' },
        },
        {
          title: '包含图层',
          align: 'center',
          dataIndex: 'layers',
        },
        {
          title: '瓦片数据坐标系信息',
          align: 'center',
          dataIndex: 'crs',
        },
        {
          title: '瓦片支持最低层级',
          align: 'center',
          dataIndex: 'minimumLevel',
        },
        {
          title: '瓦片支持最高层级',
          align: 'center',
          dataIndex: 'maximumLevel',
        },
        {
          title: '图层叠加层次',
          align: 'center',
          dataIndex: 'zIndex',
        },
        {
          title: '透明度',
          align: 'center',
          dataIndex: 'opacity',
        },

        {
          title: '服务请求参数',
          align: 'center',
          dataIndex: 'parameters',
        },
        {
          title: '高亮显示样式',
          align: 'center',
          dataIndex: 'highLight',
        },
        {
          title: '定位视角',
          align: 'center',
          dataIndex: 'center',
        },
        {
          title: '弹窗值',
          align: 'center',
          dataIndex: 'popup',
        },
        {
          title: '数据样式',
          align: 'center',
          dataIndex: 'symbol',
        },

        {
          title: '操作',
          dataIndex: 'action',
          align: 'center',
          fixed: 'right',
          width: 147,
          scopedSlots: { customRender: 'action' },
        },
      ],
      url: {
        list: '/fgfws-factor-module/office/ofcDataLayer/list',
        delete: '/fgfws-factor-module/office/ofcDataLayer/delete',
        deleteBatch: '/fgfws-factor-module/office/ofcDataLayer/deleteBatch',
        exportXlsUrl: '/fgfws-factor-module/office/ofcDataLayer/exportXls',
        importExcelUrl: '/fgfws-factor-module/office/ofcDataLayer/importExcel',
      },
      dictOptions: {},
      superFieldList: [],
    }
  },
  created() {
    this.getSuperFieldList()
  },
  computed: {
    importExcelUrl: function () {
      return `${window._CONFIG['domianURL']}/${this.url.importExcelUrl}`
    },
  },
  methods: {
    // 改编初始化显示
    onChangecruise(a, b) {
      let param = a
      param[b] = param[b] == 'N' ? 'Y' : 'N'
      putAction('/fgfws-factor-module/office/ofcDataLayer/edit', param).then((res) => {
        if (res.success) {
          this.$message.success('修改成功')
          res[b] = a[b] == 'N' ? 'Y' : 'N'
        } else {
          this.$message.error('修改失败')
        }
      })
    },
    initDictConfig() {},
    getSuperFieldList() {
      let fieldList = []
      fieldList.push({ type: 'string', value: 'layerName', text: '图层名称' })
      fieldList.push({ type: 'int', value: 'pid', text: '上级id' })
      fieldList.push({ type: 'string', value: 'indexType', text: '层级类型' })
      fieldList.push({ type: 'int', value: 'orderNum', text: '显示顺序' })
      fieldList.push({ type: 'string', value: 'url', text: '服务地址' })
      fieldList.push({ type: 'string', value: 'layerType', text: '图层类型' })
      fieldList.push({ type: 'string', value: 'layers', text: '包含图层' })
      fieldList.push({ type: 'string', value: 'crs', text: '瓦片数据坐标系信息' })
      fieldList.push({ type: 'int', value: 'minimumLevel', text: '瓦片支持最低层级' })
      fieldList.push({ type: 'int', value: 'maximumLevel', text: '瓦片支持最高层级' })
      fieldList.push({ type: 'int', value: 'zIndex', text: '图层叠加层次' })
      fieldList.push({ type: 'number', value: 'opacity', text: '透明度' })
      fieldList.push({ type: 'number', value: 'brightness', text: '亮度' })
      fieldList.push({ type: 'string', value: 'isShow', text: '显示' })
      fieldList.push({ type: 'string', value: 'parameters', text: '服务请求参数' })
      fieldList.push({ type: 'string', value: 'highLight', text: '高亮显示样式' })
      fieldList.push({ type: 'string', value: 'center', text: '定位视角' })
      fieldList.push({ type: 'string', value: 'popup', text: '弹窗值' })
      fieldList.push({ type: 'string', value: 'symbol', text: '数据样式' })
      fieldList.push({ type: 'string', value: 'showStatus', text: '状态' })
      this.superFieldList = fieldList
    },
  },
}
</script>
<style scoped>
@import '~@assets/less/common.less';
</style>
