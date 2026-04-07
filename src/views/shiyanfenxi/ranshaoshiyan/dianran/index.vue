<template>
  <div class="meteorological">
    <a-card :bordered="false">
      <!-- 查询区域 -->
      <div class="table-page-search-wrapper">
        <a-form layout="inline" @keyup.enter.native="searchQuery">
          <a-row :gutter="24">
            <a-col :span="4">
              <a-form-item label="火源类型">
                <a-input placeholder="火源类型" v-model="queryParam.firesType" style="width: 100%;"></a-input>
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
            <a-col :span="10" />

            <a-col :span="6" style="text-align: right;">
                 <a-upload
                  name="file"
                  :showUploadList="false"
                  :headers="tokenHeader"
                  :beforeUpload="beforeUpload"
                  :action="importExcelUrl"
                  @change="handleImportExcel"
                >
                  <a-button type="primary" icon="upload" class="black-btn">导入</a-button>
                </a-upload>
              <a-button @click="handleExportXls('点燃实验')" type="link" class="black-btn" icon="download" style="margin-left: 8px"
                >导出</a-button
              >
              <a-button @click="handleAdd" type="primary" icon="plus" style="margin-left: 8px">新增</a-button>
            </a-col>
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
          title: '火源类型',
          align: 'center',
          dataIndex: 'firesType',
          scopedSlots: { customRender: 'firesType' }
        },
        {
          title: '样品湿度',
          align: 'center',
          dataIndex: 'sampleHumidity'
        },
        {
          title: '火源引入时间',
          align: 'center',
          dataIndex: 'fireIntroduceTime'
        },
        {
          title: '环境温度',
          align: 'center',
          dataIndex: 'environmentTemp'
        },
        {
          title: '环境湿度',
          align: 'center',
          dataIndex: 'environmentHumidity'
        },
        {
          title: '风速 (m/s)',
          align: 'center',
          dataIndex: 'windSpeed'
        },
        {
          title: '是否点燃',
          align: 'center',
          dataIndex: 'igniteFlag',
          customRender: text => {
            return text ? '是' : '否'
          }
        },
        {
          title: '点燃时间',
          align: 'center',
          dataIndex: 'igniteTime'
        },
        {
          title: '点燃温度 (℃)',
          align: 'center',
          dataIndex: 'igniteTemp'
        },
        {
          title: '熄灭时间',
          align: 'center',
          dataIndex: 'extinguishTime'
        },
        {
          title: '操作',
          dataIndex: 'action',
          align: 'center',
          scopedSlots: { customRender: 'action' }
        }
      ],
      url: {
        list: '/fgfws-factor-module/igniteExperiment/list',
        delete: '/fgfws-factor-module/igniteExperiment/delete',
        deleteBatch: '/fgfws-factor-module/igniteExperiment/delete',
        exportXlsUrl: '/fgfws-factor-module/igniteExperiment/exportXls',
        importExcelUrl: 'fgfws-factor-module/igniteExperiment/importExcel'
      }
    }
  },
  methods: {
    searchResets() {
      this.datearr = []
      this.queryParam.createTime_begin = null
      this.queryParam.createTime_end = null
      this.searchReset()
    },
    handleDelete(id) {
      this.$confirm({
        title: '确认删除？',
        content: '此操作不可恢复',
        onOk: () => {
          const deleteUrl = `${this.url.delete}?id=${id}`

          const token = this.$ls.get('Access-Token') || this.$ls.get('access-token') || ''

          this.$http
            .get(deleteUrl, {
              headers: {
                'X-Access-Token': token
              }
            })
            .then(res => {
              console.log('res', res)
              if (res.success) {
                this.$message.success(res.message || '删除成功')
                this.loadData()
              } else {
                this.$message.error(res.message || '删除失败')
              }
            })
            .catch(error => {
              console.error('删除失败:', error)
              this.$message.error(
                '删除失败: ' +
                  ((error.response && error.response.data && error.response.data.message) ||
                    error.message ||
                    '未知错误')
              )
            })
        }
      })
    },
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
