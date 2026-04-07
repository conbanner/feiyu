<template>
  <div class="meteorological">
    <a-card :bordered="false">
      <!-- 查询区域 -->
      <div class="table-page-search-wrapper">
        <a-form layout="inline" @keyup.enter.native="searchQuery">
          <a-row :gutter="24">
            <a-col :span="4">
              <a-form-item label="设备编号">
                <a-input placeholder="设备编号搜索" v-model="queryParam.deviceId" style="width: 100%;"></a-input>
              </a-form-item>
            </a-col>

            <a-col :span="6">
              <a-form-item label="开始时间 ~ 结束时间">
                <a-range-picker v-model="datearr"  @change="onChange" style="width: 100%" />
              </a-form-item>
            </a-col>

            <a-col :span="4">
              <span style="float: left; overflow: hidden;" class="table-page-search-submitButtons">
                <a-button type="primary" @click="searchQuery" icon="search">查询</a-button>
                <a-button type="link" class="black-btn" @click="searchResets" icon="reload" style="margin-left: 8px"
                  >重置</a-button
                >
              </span>
            </a-col>
            <a-col :span="4" />

           
          </a-row>
        </a-form>
      </div>
      <!-- 操作按钮区域 -->
      <div class="table-operator">
        <!-- <a-dropdown v-if="selectedRowKeys.length > 0">
          <a-menu slot="overlay">
            <a-menu-item key="1" @click="batchDel">
              <a-icon type="delete"/>
              删除
            </a-menu-item>
          </a-menu>
          <a-button style="margin-left: 8px"> 批量操作
            <a-icon type="down"/>
          </a-button>
        </a-dropdown> -->
      </div>

      <!-- table区域-begin -->
      <div class="table-container">
  <!-- 有数据时显示真实表格 -->
  <a-table
    v-if="dataSource.length > 0"
    ref="table"
    size="middle"
    bordered
    rowKey="id"
    :columns="columns"
    :dataSource="dataSource"
    :pagination="ipagination"
    :loading="loading"
    @change="handleTableChange"
  >
    <template slot="imgslot" slot-scope="text, record">
      <img :src="record.url" width="67" alt="" :preview="record.id" />
    </template>
    <span slot="action" slot-scope="text, record">
      <a @click="handleEdit(record)">编辑</a>
      <a-divider type="vertical" />
      <a-popconfirm title="确定删除吗？" @confirm="() => handleDelete(record.id)">
        <a>删除</a>
      </a-popconfirm>
    </span>
  </a-table>

  <!-- 无数据时显示 / 占位表格 -->
  <div v-else class="placeholder-table">
    <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
      <thead>
        <tr>
          <th v-for="col in columns" :key="col.dataIndex" style="padding: 8px; text-align: center; background-color: #f5f5f5; border: 1px solid #ddd;">
            {{ col.title }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td v-for="col in columns" :key="col.dataIndex" style="padding: 8px; text-align: center; border: 1px solid #ddd;">
            /
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</div>
      <!-- table区域-end -->

      <!-- 表单区域 -->
      <sysPosition-modal ref="modalForm" @ok="modalFormOk"></sysPosition-modal>
    </a-card>
  </div>
</template>

<script>
import SysPositionModal from './modules/SysPositionModal'
import { JeecgListMixin } from '@/mixins/JeecgListMixin'
import JDictSelectTag from '@/components/dict/JDictSelectTag'

export default {
  name: 'SysPositionList',
  mixins: [JeecgListMixin],
  components: {
    SysPositionModal,
    JDictSelectTag
  },
  data() {
    return {
      datearr: [],
      description: '职务表管理页面',
      // 表头
       columns: [
        {
          title: '序号',
          dataIndex: '',
          key: 'rowIndex',
          width: 60,
          align: 'center',
          customRender: function(t, r, index) {
            return parseInt(index) + 1
          }
        },
        {
          title: '设备编号',
          align: 'center',
          dataIndex: 'deviceId'
        },
        {
          title: '第一层温度(℃)',
          align: 'center',
          dataIndex: 't1'
        },
        {
          title: '第一层湿度(%)',
          align: 'center',
          dataIndex: 'h1'
        },
        {
          title: '第二层温度(℃)',
          align: 'center',
          dataIndex: 't2'
        },
        {
          title: '第二层湿度(%)',
          align: 'center',
          dataIndex: 'h2'
        },
        {
          title: '第三层温度(℃)',
          align: 'center',
          dataIndex: 't3'
        },
        {
          title: '第三层湿度(%)',
          align: 'center',
          dataIndex: 'h3'
        },
        {
          title: '角度(°)',
          align: 'center',
          dataIndex: 'angle'
        },
        {
          title: '数据时间',
          align: 'center',
          dataIndex: 'dataTime',
        },
        
      ],
      url: {
        list: '/fgfws-factor-module/labSoilTH/labSoilTH/list',
        delete: '/fgfws-factor-module/testMoisture/testMoisture/delete',
        deleteBatch: '/fgfws-factor-module/tedSystemNotice/tedSystemNotice/deleteBatch',
        exportXlsUrl: '/fgfws-factor-module/tedSystemNotice/tedSystemNotice/exportXls',
        importExcelUrl: 'fgfws-factor-module/tedSystemNotice/tedSystemNotice/importExcel'
      }
    }
  },
  methods: {
    searchResets() {
      this.datearr = []
      this.queryParam.dataTimebegin = null
      this.queryParam.dataTimeend = null
      this.searchReset()
    },
    onChange(a, b, c) {    
        this.queryParam.dataTime_begin =  b[0] ? b[0] : null
        this.queryParam.dataTime_end = b[1] ? b[1] : null
      }

  },
  computed: {
    importExcelUrl: function() {
      return `${window._CONFIG['domianURL']}/${this.url.importExcelUrl}`
    }
  }
}
</script>
<style scoped>
.meteorological {
  padding: 13px 13px;
}
.black-btn {
  background-color: #000;
  color: white;
  border: none;
  padding: 0 12px;
  height: 32px;
  line-height: 32px;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
}

.black-btn:hover {
  background-color: #333;
  color: white;
}
@import '~@assets/less/common.less';
</style>
