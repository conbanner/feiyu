<template>
  <div>
    <!-- <div class="jiekou1">
      <div class="tojichart">
        <div class="tojichart-top">
          <span>气体浓度趋势分析</span>
        </div>
        <div class="chartcontent1"> -->
          <!-- 导入组件 -->
          
        <!-- </div>
      </div>
      <div class="duibichart">
        <div class="duibitop">
          <span>气体类型分布</span>
        </div>
        <div class="duibicontent"> -->
          <!-- 导入组件 -->
          <!-- <Fenbuchart :idnum="'fenbuchart'" :duidieData="[]"></Fenbuchart>
        </div>
      </div>
    </div>

    <div class="jiekou2"> -->
      <!-- <div class="xiangguanchart">
        <div class="xiangguanchart-top">
          <span>气体与样本质量相关性</span>
        </div>
        <div class="chartcontent2"> -->
          <!-- 导入组件 -->
          <!-- <Xiangguanchart :idnum="'xiangguanchart'" :quxainData="[]"></Xiangguanchart>
        </div>
      </div>
      <div class="qushichart">
        <div class="qushitop">
          <span>不同样本类型气体趋势</span>
        </div>
        <div class="qushicontent"> -->
          <!-- 导入组件 -->
          <!-- <Qushichart :idnum="'qushichart'" :quxainData="[]"></Qushichart>
        </div>
      </div>
    </div> -->
    <div class="meteorological">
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
                <a-range-picker v-model="datearr" format="YYYY-MM-DD" @change="onChange" style="width: 100%" />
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

            <a-col :span="6" style="text-align: right;">
              <a-button @click="handleImport" type="link" class="black-btn" icon="upload">导入</a-button>
              <a-button @click="handleExport" type="link" class="black-btn" icon="download" style="margin-left: 8px"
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
    :rowSelection="{ selectedRowKeys: selectedRowKeys, onChange: onSelectChange }"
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
         <td v-for="(col, index) in columns" :key="index" style="padding: 8px; text-align: center; border: 1px solid #ddd;">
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
      description: '气体实验数据管理页面',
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
          title: '样品',
          align: 'center',
          dataIndex: 'sample'
        },
        {
          title: '样品质量 (g)',
          align: 'center',
          dataIndex: 'sampleWeight'
        },
        {
          title: '氯化钠 (g)',
          align: 'center',
          dataIndex: 'sodiumChloride'
        },
        {
          title: '超纯水 (ml)',
          align: 'center',
          dataIndex: 'ultrapureWater'
        },
        {
          title: '样品平衡温控 (°C)',
          align: 'center',
          dataIndex: 'sampleBalanceTemp'
        },
        {
          title: '进样温度 (°C)',
          align: 'center',
          dataIndex: 'injectionTemp'
        },
        {
          title: '监测温度 (°C)',
          align: 'center',
          dataIndex: 'monitoringTemp'
        },
        {
          title: '柱箱温度 (°C)',
          align: 'center',
          dataIndex: 'columnOvenTemp'
        },
        {
          title: '含有气体',
          align: 'center',
          dataIndex: 'gasType'
        },
        {
          title: '气体浓度 (ppm)',
          align: 'center',
          dataIndex: 'gasConcentration'
        },
        {
          title: 'txt (图片对应的函数关系)',
          align: 'center',
          dataIndex: 'txtFile'
        },
        {
          title: '图片',
          align: 'center',
          scopedSlots: { customRender: 'imgslot' }
        },
        {
          title: '时间',
          align: 'center',
          dataIndex: 'time'
        },
        {
          title: '实验人员',
          align: 'center',
          dataIndex: 'technician'
        },
        {
          title: '备注',
          align: 'center',
          dataIndex: 'remark'
        },
        {
          title: '操作',
          dataIndex: 'action',
          align: 'center',
          scopedSlots: { customRender: 'action' }
        }
      ],
      url: {
        list: '/fgfws-factor-module/gasContent/list',
        delete: '/fgfws-factor-module/gasContent/delete',
        deleteBatch: '/fgfws-factor-module/gasContent/delete',
        exportXlsUrl: '/fgfws-factor-module/gasContent/exportXls',
        importExcelUrl: '/fgfws-factor-module/gasContent/importExcel'
      }
    }
  },
  methods: {
    handleImport() {
      console.log('导入')
    },

    handleExport() {
      console.log('导出')
    },
    // 重置
    searchResets() {
      this.datearr = []
      this.queryParam.uploadTime_begin = null
      this.queryParam.uploadTime_end = null
      this.searchReset()
    },
    searchQuery() {
      this.queryParam.pageNo = 1
      this.loadData()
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
.jiekou1 {
  width: 100%;
  height: 450px;
  padding: 8px 16px 3px 18px;
  display: flex;
  justify-content: space-between;
}

.tojichart {
  width: 65%;
  height: 100%;
  margin-left: -5px;
  background-color: white;
  box-shadow: 0px 2px 10px 0px rgba(0, 0, 0, 0.1);
}
.tojichart-top {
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

.tojitop {
  width: 100%;
  height: 50px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 15px;
  color: var(--Black, rgba(0, 0, 0, 1));
  font-family: Inter;
  font-size: 20px;
  font-weight: 500;
}
.duibichart {
  width: 35%;
  margin-right: -5px;
  height: 100%;
  /* height: 425PX; */
  background-color: white;
  box-shadow: 0px 2px 10px 0px rgba(0, 0, 0, 0.1);
}
.chartcontent1 {
  margin-top: -30px;
  width: 1100px;
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.duibitop {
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
.duibicontent {
  width: 100%;
  height: calc(100% - 50px);
  display: flex;
  justify-content: center;
  align-items: center;
}

.jiekou2 {
  width: 100%;
  height: 450px;
  padding: 7px 16px 0 18px;
  display: flex;
  justify-content: space-between;
  margin-bottom: 3px;
}

.xiangguanchart {
  width: 50%;
  height: 100%;
  margin-left: -5px;
  background-color: white;
  box-shadow: 0px 2px 10px 0px rgba(0, 0, 0, 0.1);
}
.xiangguanchart-top {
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

.xiangguanitop {
  width: 100%;
  height: 50px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 15px;
  color: var(--Black, rgba(0, 0, 0, 1));
  font-family: Inter;
  font-size: 20px;
  font-weight: 500;
}
.qushichart {
  width: 50%;
  margin-right: -5px;
  height: 100%;
  /* height: 425PX; */
  background-color: white;
  box-shadow: 0px 2px 10px 0px rgba(0, 0, 0, 0.1);
}
.chartcontent2 {
  margin-top: -30px;
  width: 830px;
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.qushitop {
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
.qushicontent {
  width: 100%;
  height: calc(100% - 50px);
  display: flex;
  justify-content: center;
  align-items: center;
}

</style>