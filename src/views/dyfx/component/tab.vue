<template>
  <div>
    <!-- 查询区域 -->
    <div class="formLayoutstyle">
      <a-form layout="inline" @keyup.enter.native="searchQuery">
        <a-form-item label="接口名称">
          <a-input v-model="queryParam.apiName" placeholder="搜索接口名称" />
        </a-form-item>
        <span style="overflow: hidden;" class="table-page-search-submitButtons">
          <a-button type="primary" @click="searchQuery" icon="search">查询</a-button>
          <a-button type="primary" @click="searchResets" icon="reload" style="margin-left: 8px">重置</a-button>
          <a-button type="primary" @click="exportData" icon="download" style="margin-left: 8px">导出</a-button>
        </span>
      </a-form>
    </div>
    <!-- table区域-begin -->
    <div>
      <a-table
        ref="table"
        size="middle"
        bordered
        rowKey="id"
        :columns="columns"
        :dataSource="dataSource"
        :pagination="ipagination"
        :loading="loading"
        :rowSelection="{ selectedRowKeys: selectedRowKeys, onChange: onSelectChange }"
        @change="handleTableChange"
      >
        <template slot="status" slot-scope="text">
          <div :class="'status-' + (text === 1 ? '启用' : '停用')">
            {{ text === 1 ? '启用' : '停用' }}
          </div>
        </template>
        <template slot="inOut" slot-scope="text">
          <div :class="'inOut-' + (text === 0 ? '出站' : '入站')">
            {{ text === 0 ? '出站' : '入站' }}
          </div>
        </template>
      </a-table>
    </div>
    <!-- table区域-end -->

    <!-- 表单区域 -->
  </div>
</template>

<script>
import moment from 'moment'
import { JeecgListMixin } from '@/mixins/JeecgListMixin'
import JDictSelectTag from '@/components/dict/JDictSelectTag'
import { getAction } from '@/api/manage'

export default {
  name: 'SysPositionList',
  mixins: [JeecgListMixin],
  components: {
    JDictSelectTag
  },
  data() {
    return {
      disableMixinCreated: true,
      description: '接口监控列表',
      // 表头
      columns: [
        {
          title: '接口名称',
          align: 'center',
          dataIndex: 'apiName',
          customRender: text => {
            return text
          }
        },
        {
          title: '使用方',
          align: 'center',
          dataIndex: 'externalUnit',
          customRender: text => {
            return text
          }
        },
        {
          title: '端口',
          align: 'center',
          dataIndex: 'port',
          customRender: text => {
            return text
          }
        },
        {
          title: '接口路径',
          align: 'center',
          dataIndex: 'apiEndpoint',
          customRender: text => {
            return text
          }
        },
        {
          title: '状态',
          align: 'center',
          dataIndex: 'status',
          scopedSlots: { customRender: 'status' }
        },
        {
          title: '方向',
          align: 'center',
          dataIndex: 'inOut',
          scopedSlots: { customRender: 'inOut' }
        },
        {
          title: '今日调用',
          align: 'center',
          dataIndex: 'dailyCallCount',
          customRender: text => {
            return text.toLocaleString()
          }
        },
        {
          title: '最近响应时间',
          align: 'center',
          dataIndex: 'timer',
          customRender: text => {
            // 如果 text 为空或无效，则显示 '-'
            if (text === null || text === undefined || text === '') {
              return '-'
            }

            return text + 'ms'
          }
        }
      ],
      // 数据源
      dataSource: [],
      url: {
        list: '/fgfws-factor-module/externalApiCalls/externalApiCalls/list',
        exportXlsUrl: '/fgfws-factor-module/externalApiCalls/externalApiCalls/exportXls',
        importExcelUrl: 'fgfws-factor-module/externalApiCalls/externalApiCalls/importExcel'
      },
      queryParam: {
        apiName: ''
      },
      selectedRowKeys: [], // 选中的行ID数组
      selectedRows: [] // 选中的行数据
    }
  },
  created() {
    // 初始化数据
    this.loadData()
  },
  methods: {
    // 从API加载数据
    async loadData(pageNum = 1) {
      this.loading = true
      try {
        const params = {
          ...this.queryParam,
          pageNo: pageNum,
          pageSize: this.ipagination.pageSize
        }

        // 使用 getAction 调用 API
        const res = await getAction(this.url.list, params)
        if (res.success) {
          this.dataSource = res.result.records || res.result || []
          console.log(this.dataSource)
          this.ipagination.total = (res.result && res.result.total) || 0
        } else {
          console.error('获取数据失败:', res.message)
          this.$message.error(res.message)
        }
      } catch (error) {
        console.error('获取数据出错:', error)
        this.$message.error('获取数据出错')
      } finally {
        this.loading = false
      }
    },
    searchResets() {
      // 清空输入框
      this.queryParam = {
        apiName: ''
      }
      // 重新加载数据
      this.loadData(1)
    },
    searchQuery() {
      // 执行查询逻辑
      this.loadData(1)
    },

    exportData() {
      // 导出数据
      console.log('导出数据')
    },

    onSelectChange(selectedRowKeys, selectedRows) {
      this.selectedRowKeys = selectedRowKeys
      this.selectedRows = selectedRows
      console.log('选中的行keys:', selectedRowKeys)
      console.log('选中的行数据:', selectedRows)
    }
  },
  computed: {
    importExcelUrl: function() {
      return `${window._CONFIG['domianURL']}/${this.url.importExcelUrl}`
    }
  }
}
</script>

<style lang="less" scoped>
.formLayoutstyle {
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: flex-end;

  .ant-form {
    height: 100%;
    display: flex;
    align-items: center;

    .ant-row {
      height: 100%;
      display: flex;
      align-items: center;
    }
  }
}

// 状态标签样式
.status-启用 {
  padding: 4px 8px;
  border-radius: 12px;
  background-color: rgba(102, 187, 106, 0.2);
  color: #66bb6a;
  font-size: 12px;
  display: inline-block;
  transition: all 0.3s ease;
  border: 1px solid rgba(102, 187, 106, 0.3);
}

.status-启用:hover {
  background-color: rgba(102, 187, 106, 0.3);
  transform: scale(1.05);
}

.status-停用 {
  padding: 4px 8px;
  border-radius: 12px;
  background-color: rgba(244, 67, 54, 0.2);
  color: #f44336;
  font-size: 12px;
  display: inline-block;
  transition: all 0.3s ease;
  border: 1px solid rgba(244, 67, 54, 0.3);
}

.status-停用:hover {
  background-color: rgba(244, 67, 54, 0.3);
  transform: scale(1.05);
}

// 方向标签样式
.inOut-出站 {
  padding: 4px 8px;
  border-radius: 12px;
  background-color: rgba(102, 187, 106, 0.2);
  color: #66bb6a;
  font-size: 12px;
  display: inline-block;
  transition: all 0.3s ease;
  border: 1px solid rgba(102, 187, 106, 0.3);
}

.inOut-出站:hover {
  background-color: rgba(102, 187, 106, 0.3);
  transform: scale(1.05);
}

.inOut-入站 {
  padding: 4px 8px;
  border-radius: 12px;
  background-color: rgba(139, 195, 246, 0.2);
  color: #8fc7f8;
  font-size: 12px;
  display: inline-block;
  transition: all 0.3s ease;
  border: 1px solid rgba(139, 195, 246, 0.3);
}

.inOut-入站:hover {
  background-color: rgba(139, 195, 246, 0.3);
  transform: scale(1.05);
}

// 响应式设计
@media (max-width: 768px) {
  .status-label,
  .inOut-label {
    font-size: 10px;
    padding: 2px 4px;
  }
}
</style>
