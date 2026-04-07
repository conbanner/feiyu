<template>
  <div>
     <div class="meteorological">
    <div class="zailiang">
      <div class="zailiang-top">
          <span>热值统计</span>
        </div>
      <div class="zailiang-header">
        <div class="btn-group">
          <button class="btn" :class="{ active: activeTab === 'all' }" @click="activeTab = 'all'">
            全部
          </button>
          <button class="btn" :class="{ active: activeTab === 'single' }" @click="activeTab = 'single'">
            纯样本
          </button>
          <button class="btn" :class="{ active: activeTab === 'mixed' }" @click="activeTab = 'mixed'">
            混合样本
          </button>
        </div>
        <div class="filter-group">
          <label class="filter-label">日期范围</label>
          <a-range-picker 
            v-model="datearr" 
            @change="onDateChange" 
            style="width: 400px" 
            placeholder="请选择开始时间和结束时间"
          />
        </div>
      </div>
      <div class="zailiangcontent">
        <!-- 导入组件 -->
        <Allchart
          v-if="activeTab === 'all'"
          idnum="all"
          :duidieData="dataSource"
          :activeTab="activeTab"
          :selectedPlot="selectedPlot"
          :chartCategories="chartCategories"
        />
        <Singlechart
          v-if="activeTab === 'single'"
          idnum="single"
          :duidieData="dataSource"
          :activeTab="activeTab"
          :selectedPlot="selectedPlot"
          :chartCategories="chartCategories"
        />
        <Mixedchart
          v-if="activeTab === 'mixed'"
          idnum="mixed"
          :duidieData="dataSource"
          :activeTab="activeTab"
          :selectedPlot="selectedPlot"
          :chartCategories="chartCategories"
        />
      </div>
    
    </div>
   
      <a-card :bordered="false">
        <!-- 查询区域 -->
        <div class="table-page-search-wrapper">
          <a-form layout="inline" @keyup.enter.native="searchQuery">
            <a-row :gutter="24">
              <a-col :span="4">
                <a-form-item label="样品名称">
                  <a-input placeholder="样品名称搜索" v-model="queryParam.sampleName" style="width: 100%;"></a-input>
                </a-form-item>
              </a-col>

              <a-col :span="6">
                <a-form-item label="开始时间 ~ 结束时间">
                  <a-range-picker v-model="datearr" @change="onDateChange" style="width: 100%" />
                </a-form-item>
              </a-col>

              <a-col :span="4">
                <span style="float: left; overflow: hidden;" class="table-page-search-submitButtons">
                  <a-button type="primary" @click="searchQuerys" icon="search">查询</a-button>
                  <a-button type="link" class="black-btn" @click="searchResets" icon="reload" style="margin-left: 8px"
                    >重置</a-button
                  >
                </span>
              </a-col>
              <a-col :span="4" />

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
                <a-button
                  @click="handleExportXls('样品热值')"
                  type="link"
                  class="black-btn"
                  icon="download"
                  style="margin-left: 8px"
                  >导出</a-button
                >
                <a-button @click="handleAdd" type="primary" icon="plus" style="margin-left: 8px">新增</a-button>
              </a-col>
            </a-row>
          </a-form>
        </div>

        <!-- 操作按钮区域 -->
        <div class="table-operator">
          <a-dropdown v-if="selectedRowKeys.length > 0">
            <a-menu slot="overlay">
              <a-menu-item key="1" @click="batchDel">
                <a-icon type="delete" />
                删除
              </a-menu-item>
            </a-menu>
            <a-button style="margin-left: 8px">
              批量操作
              <a-icon type="down" />
            </a-button>
          </a-dropdown>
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
            :rowSelection="{ selectedRowKeys: selectedRowKeys, onDateChange: onSelectChange }"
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
                  <th
                    v-for="col in columns"
                    :key="col.dataIndex"
                    style="padding: 8px; text-align: center; background-color: #f5f5f5; border: 1px solid #ddd;"
                  >
                    {{ col.title }}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td
                    v-for="(col, index) in columns"
                    :key="index"
                    style="padding: 8px; text-align: center; border: 1px solid #ddd;"
                  >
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
  </div>
</template>

<script>
import SysPositionModal from './modules/SysPositionModal'
import { JeecgListMixin } from '@/mixins/JeecgListMixin'
import JDictSelectTag from '@/components/dict/JDictSelectTag'
import Allchart from './component/allchart.vue'
import Mixedchart from './component/mixedchart.vue'
import Singlechart from './component/singlechart.vue'

export default {
  name: 'SysPositionList',
  mixins: [JeecgListMixin],
  components: {
    SysPositionModal,
    JDictSelectTag,
    Allchart,
    Mixedchart,
    Singlechart
  },
  data() {
    return {
      datearr: [],
      description: '职务表管理页面',
      originalSampleName: '', // 保存原始输入
      activeTab: 'all',
      pureAverageIgnition: 0,
      mixedAverageIgnition: 0,
      // 表头
      columns: [
        {
          title: '序号',
          dataIndex: 'id',
          key: 'rowIndex',
          width: 60,
          align: 'center'
        },
        {
          title: '样品名称',
          align: 'center',
          dataIndex: 'sampleName'
        },
        {
          title: '样品质量 (g)',
          align: 'center',
          dataIndex: 'sampleQuality'
        },
        {
          title: '坩埚质量 (g)',
          align: 'center',
          dataIndex: 'crucibleQuality'
        },
        {
          title: '总质量 (g)',
          align: 'center',
          dataIndex: 'totalQuality'
        },
        {
          title: '超纯水 (ml)',
          align: 'center',
          dataIndex: 'ultrapureWater'
        },
        {
          title: '点火丝热量 (j/p)',
          align: 'center',
          dataIndex: 'ignitionWireHeat'
        },
        {
          title: '弹筒热值 (j/p)',
          align: 'center',
          dataIndex: 'bulletBucketCalorific'
        },
        {
          title: '实验人员',
          align: 'center',
          dataIndex: 'technician'
        },
        {
          title: '上传时间',
          align: 'center',
          dataIndex: 'uploadTime',
          customRender: text => {
            if (!text) return ''
            // 如果是时间戳或日期对象，转换为 YYYY-MM-DD 格式
            if (typeof text === 'number') {
              return new Date(text).toISOString().split('T')[0]
            }
            // 如果是日期字符串，提取 YYYY-MM-DD 部分
            if (typeof text === 'string') {
              if (text.includes('T')) {
                return text.split('T')[0]
              } else if (text.includes(' ')) {
                return text.split(' ')[0]
              }
              return text
            }
            return text
          }
        },
        {
          title: '操作',
          dataIndex: 'action',
          align: 'center',
          scopedSlots: { customRender: 'action' }
        }
      ],
      url: {
        list: '/fgfws-factor-module/calorificValue/list',
        delete: '/fgfws-factor-module/calorificValue/delete',
        deleteBatch: '/fgfws-factor-module/calorificValue/deleteBatch',
        exportXlsUrl: '/fgfws-factor-module/calorificValue/exportXls',
        importExcelUrl: 'fgfws-factor-module/calorificValue/importExcel'
      }
    }
  },
   mounted() {
    this.loadAllData()
  },
  computed: {
    importExcelUrl: function() {
      return `${window._CONFIG['domianURL']}/${this.url.importExcelUrl}`
    }
  },
  methods: {
     loadAllData() {
      this.loading = true
      this.$http
        .get(this.url.list, {
          params: {
            ...this.queryParam,
            pageSize: -1
          }
        })
        .then(res => {
          if (res.success) {
            this.dataSource = res.result.records || []
            this.duidieData = res.result.records || []
            this.ipagination.total = res.result.total
            console.log(this.dataSource)
          }
          this.loading = false
        })
        
    },

     searchQuerys() {
      const { sampleName } = this.queryParam
      if (sampleName) {
        this.originalSampleName = sampleName
        this.queryParam.sampleName = `*${sampleName}*`
      }
      this.ipagination.current = 1
      this.queryParam.pageNo = 1
      this.loadAllData()
      this.queryParam.sampleName = this.originalSampleName
    },
    // 重置
    searchResets() {
      this.datearr = []
      this.queryParam.uploadTime_begin = null
      this.queryParam.uploadTime_end = null
      this.queryParam.sampleName = ''
      this.originalSampleName = ''
      this.ipagination.current = 1
      this.queryParam.pageNo = 1
      this.loadAllData()
    },
    
    
    onDateChange(dates, dateStrings) {
      
      this.queryParam.uploadTime_begin = dateStrings[0] || null
      this.queryParam.uploadTime_end = dateStrings[1] || null


      this.searchQuerys()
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
    batchDel() {
      if (this.selectedRowKeys.length <= 0) {
        this.$message.warning('请至少选择一条数据')
        return
      }

      this.$confirm({
        title: '确认删除',
        content: `确定要删除选中的 ${this.selectedRowKeys.length} 条数据吗？此操作不可恢复`,
        onOk: () => {
          const deleteBatchUrl = `${this.url.deleteBatch}?ids=${this.selectedRowKeys.join(',')}`
          const token = this.$ls.get('Access-Token') || this.$ls.get('access-token') || ''

          this.$http
            .get(deleteBatchUrl, {
              data: { ids: this.selectedRowKeys.join(',') },
              headers: {
                'X-Access-Token': token
              }
            })
            .then(res => {
              if (res.success) {
                this.$message.success(res.message || '批量删除成功')
                this.loadData()
                this.selectedRowKeys = []
              } else {
                this.$message.error(res.message || '批量删除失败')
              }
            })
            .catch(error => {
              console.error('批量删除失败:', error)
              this.$message.error(
                '批量删除失败: ' +
                  ((error.response && error.response.data && error.response.data.message) ||
                    error.message ||
                    '未知错误')
              )
            })
        }
      })
    }
  },
  computed: {
    importExcelUrl: function() {
      return `${window._CONFIG['domianURL']}/${this.url.importExcelUrl}`
    }
  }
}
</script>
<style scoped lang="less">
.meteorological {
  padding: 8px 13px;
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

.zailiang {
  width: 100%;
  height: 700px;
  background-color: white;
  padding: 15px;
  padding-top: 5px;
  position: mixed;
  box-shadow: 0px 2px 10px 0px rgba(0, 0, 0, 0.1);
  margin-bottom: 10px;
}
.zailiang-header {
  display: flex;
  align-items: center;
  padding: 0 15px;
  height: 40px;
  background-color: white;
  margin-bottom: 10px;
}
.btn-group {
  display: flex;
  gap: 8px;
  margin-right: 20px;
}

.btn {
  padding: 6px 12px;
  border: 1px solid #d9d9d9;
  background-color: white;
  color: #333;
  font-size: 14px;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background-color: #f5f5f5;
  }

  &.active {
    background-color: #1890ff;
    color: white;
    border-color: #1890ff;
  }
}

.filter-group {
  display: flex;
  align-items: center;
  gap: 8px;
}

.filter-label {
  width: 80px;
  font-size: 14px;
  color: #333;
  font-weight: 540;
}

.filter-select {
  padding: 6px 10px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  background-color: white;
  font-size: 14px;
  color: #333;
  outline: none;
  transition: border-color 0.2s ease;

  &:focus {
    border-color: #1890ff;
    box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.1);
  }
}
.zailiangcontent {
  width: 100%;
  margin-top: 15px;
  height: 500px;
  display: flex;
  justify-content: center;
  align-items: center;
}
.zailiang-top {
  width: 100%;
  height: 50px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 15px;
  color: var(--Black, rgba(0, 0, 0, 1));
  font-family: Inter;
  font-size: 20px;
  font-weight: 600;
}

@import '~@assets/less/common.less';
</style>

