<template>
    <div class="meteorological">
   <a-card :bordered="false">
      <!--导航区域-->
      <div>
        <a-tabs defaultActiveKey="1" @change="callback">
          <a-tab-pane tab="基本信息" key="1"></a-tab-pane>
          <a-tab-pane tab="调查信息" key="2"></a-tab-pane>
        </a-tabs>
      </div>
      <!-- 查询区域 -->
      <div class="table-page-search-wrapper">
        <a-form layout="inline" @keyup.enter.native="searchQuery">
          <a-row :gutter="24">
            <a-col :span="4">
              <a-form-item label="样地编号">
                <a-input placeholder="请填写" v-model="queryParam.id"></a-input>
              </a-form-item>
            </a-col>
            <a-col :span="4" v-if="topstatus == 2">
              <a-form-item label="类型">
                <a-select v-model="queryParam.testType" placeholder="请选择">
                  <a-select-option value="">请选择</a-select-option>
                  <a-select-option value="枯落物厚度">枯落物厚度</a-select-option>
                  <a-select-option value="腐殖质厚度">腐殖质厚度</a-select-option>
                </a-select>
              </a-form-item>
            </a-col>
            <a-col :span="4" v-if="topstatus == 2">
              <a-form-item label="年份">
                <a-range-picker
                  class="rangestyle"
                  ref="mydatearr"
                  v-model="investigatingDate"
                  format="YYYY-MM-DD HH:mm"
                  valueFormat="YYYY-MM-DD HH:mm"
                  @change="onChangetwo"
                />
              </a-form-item>
            </a-col>
            <a-col :md="2" :sm="8">
              <span style="float: left;overflow: hidden;" class="table-page-search-submitButtons">
                <a-button type="primary" @click="searchQuerys" icon="search">查询</a-button>
                <a-button type="primary" @click="searchResets" icon="reload" style="margin-left: 8px">重置</a-button>
              </span>
            </a-col>
            <a-col :offset="topstatus == 1 ? 14 : 6" :span="4" style="text-align:right">
              <a-button @click="handleAdd(topstatus)" type="primary" icon="plus">新增</a-button>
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
  name: 'QitiList',
  mixins: [JeecgListMixin],
  components: {
    SysPositionModal,
    JDictSelectTag
  },
   data() {
    return {
      datearr: [],
      description: '职务表管理页面',
      originalSampleName:'',
      // 表头
      columns: [],
      columns1: [
        {
          title: '编号',
          align: 'center',
          dataIndex: 'id'
        },
        {
          title: '运行时间',
          align: 'center',
          dataIndex: 'runTime'
        },
        {
          title: '温度',
          align: 'center',
          dataIndex: 'temperature'
        },
        {
          title: '质量百分比',
          align: 'center',
          dataIndex: 'massPercentage'
        },
        {
          title: '时间质量求导',
          align: 'center',
          dataIndex: 'timeMassDerivative'
        },
        {
          title: '样品质量',
          align: 'center',
          dataIndex: 'sampleWeight'
        },
        {
          title: '质量百分比',
          align: 'center',
          dataIndex: 'massPercentage2'
        },
        {
          title: '温度',
          align: 'center',
          dataIndex: 'temperature2'
        },
        {
          title: '电压,同步热分析仪数据(不用)',
          align: 'center',
          dataIndex: 'voltage'
        },
        {
          title: '实验批次id',
          align: 'center',
          dataIndex: 'batchId'
        },
        {
          title: '操作',
          dataIndex: 'action',
          align: 'center',
          scopedSlots: { customRender: 'action' }
        }
      ],
      columns2: [
        {
          title: '编号',
          align: 'center',
          dataIndex: 'id'
        },
        {
          title: '仪器类型',
          align: 'center',
          dataIndex: 'instrumentType'
        },
        {
          title: '样品名称',
          align: 'center',
          dataIndex: 'sampleName'
        },
        {
          title: '样品质量',
          align: 'center',
          dataIndex: 'sampleWeight'
        },
        {
          title: '实验批次数据',
          align: 'center',
          dataIndex: 'experimentBatchData'
        },
        {
          title: '升温速率',
          align: 'center',
          dataIndex: 'heatingRate'
        },
        {
          title: '实验人',
          align: 'center',
          dataIndex: 'experimenter'
        },
        {
          title: '时间日期',
          align: 'center',
          dataIndex: 'timeDate'
        },
        {
          title: '气氛',
          align: 'center',
          dataIndex: 'atmosphere'
        },
        {
          title: '测量类型',
          align: 'center',
          dataIndex: 'measurementType'
        },
        {
          title: '仪器系数',
          align: 'center',
          dataIndex: 'instrumentCoefficient'
        },
        {
          title: '数据个数',
          align: 'center',
          dataIndex: 'dataCount'
        },
        {
          title: '标准结晶融焓',
          align: 'center',
          dataIndex: 'standardCrystallizationEnthalpy'
        },
        {
          title: '操作',
          dataIndex: 'action',
          align: 'center',
          scopedSlots: { customRender: 'action' }
        }
      ],
      topstatus: '1',
      options: [
        {
          value: 'jack',
          label: 'Jack'
        },
        {
          value: 'lucy',
          label: 'Lucy'
        }
      ],
      investigatingDate: '',
      url: {
        list: '/fgfws-factor-module/testCombustibleMsg/testCombustibleMsg/list',
        delete: '/fgfws-factor-module/testCombustibleMsg/testCombustibleMsg/delete',
        deleteBatch: '/fgfws-factor-module/tedSystemNotice/tedSystemNotice/deleteBatch',
        exportXlsUrl: '/fgfws-factor-module/tedSystemNotice/tedSystemNotice/exportXls',
        importExcelUrl: 'fgfws-factor-module/tedSystemNotice/tedSystemNotice/importExcel'
      }
    }
  },
  created() {
    this.columns = this.columns1
  },
  methods: {
    
    searchQuerys() {
      const { sampleName } = this.queryParam
      if (sampleName) {
        this.originalSampleName = sampleName
        this.queryParam.sampleName = `*${sampleName}*`
      }
      this.searchQuery()
      this.queryParam.sampleName = this.originalSampleName
    },

    onChangetwo(e) {
      console.log(e, '时间选择器')
      this.queryParam.investigatingDate = e[1]
    },
    callback(value) {
      this.topstatus = value
      if (value == '1') {
        this.columns = this.columns1
        this.url.list = '/fgfws-factor-module/testCombustibleMsg/testCombustibleMsg/list'
        this.url.delete = '/fgfws-factor-module/testCombustibleMsg/testCombustibleMsg/delete'
      } else {
        this.columns = this.columns2
        this.url.list = '/fgfws-factor-module/testCombustibleCapacity/testCombustibleCapacity/list'
        this.url.delete = '/fgfws-factor-module/testCombustibleCapacity/testCombustibleCapacity/delete'
      }
      this.searchReset()
    },

    
    // 重置
    searchResets() {
      this.datearr = []
      this.queryParam.uploadTime_begin = null
      this.queryParam.uploadTime_end = null
      this.searchReset()
    },
    onChange(a, b, c) {
      if (b && b.length === 2) {
        this.queryParam.uploadTime_begin = b[0]
          .toISOString()
          .replace('T', ' ')
          .slice(0, 19) 
        this.queryParam.uploadTime_end = b[1]
          .toISOString()
          .replace('T', ' ')
          .slice(0, 19)
      } else {
        this.queryParam.uploadTime_begin = null
        this.queryParam.uploadTime_end = null
      }
    },
    handleDelete(id) {
      this.$confirm({
        title: '确认删除？',
        content: '此操作不可恢复',
        onOk: () => {
          // 调用删除接口
          this.$http.delete(this.url.delete + '/' + id).then(() => {
            this.$message.success('删除成功')
            this.loadData() // 刷新列表
          })
        }
      })
    },
    handleEdit(record) {
      this.$refs.modalForm.edit(record)
    }
  },
  computed: {
    importExcelUrl: function() {
      return `${window._CONFIG['domianURL']}/${this.url.importExcelUrl}`
    }
  }
}
</script>

<style scoped >
.meteorological{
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
</style>