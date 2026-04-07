<template>
  <div class="meteorological">

    <div class="zailiang">
      <div class="zailiang-header">
        <div class="btn-group">
          <button class="btn" :class="{ active: activeTab === 'zailiang' }" @click="activeTab = 'zailiang'">
            载量调查
          </button>
          <button class="btn" :class="{ active: activeTab === 'absolute' }" @click="activeTab = 'absolute'">
            绝对增量
          </button>
          <button class="btn" :class="{ active: activeTab === 'relative' }" @click="activeTab = 'relative'">
            相对增量
          </button>
        </div>
        <div class="filter-group">
          <label class="filter-label">样地选择</label>
          <select v-model="selectedPlot" class="filter-select">
            <option value="all">所有样地</option>
            <option v-for="(category, index) in chartCategories" :key="index" :value="'plot' + index">
              {{ category }}
            </option>
          </select>
        </div>
      </div>
      <div class="zailiangcontent">
        <!-- 导入组件 -->
        <Zailiangchart
          v-if="activeTab === 'zailiang'"
          idnum="zailiang"
          :duidieData="duidieData"
          :activeTab="activeTab"
          :selectedPlot="selectedPlot"
          :chartCategories="chartCategories"
        />
        <Absolutechart
          v-if="activeTab === 'absolute'"
          idnum="absolute"
          :duidieData="duidieData"
          :activeTab="activeTab"
          :selectedPlot="selectedPlot"
          :chartCategories="chartCategories"
        />
        <Relativechart
        v-if="activeTab === 'relative'"
          idnum="relative"
          :duidieData="duidieData"
          :activeTab="activeTab"
          :selectedPlot="selectedPlot"
          :chartCategories="chartCategories"
          />
      </div>
    </div>
    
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
                <a-input placeholder="请填写" v-model="queryParam.samplePlotNo"></a-input>
              </a-form-item>
            </a-col>
            <a-col :span="4" v-if="topstatus == 1">
              <a-form-item label="坡度">
                <a-select v-model="queryParam.aspect" placeholder="请选择坡度">
                  <a-select-option value="">全部</a-select-option>
                  <a-select-option v-for="item in aspectOptions" :key="item.value" :value="item.value">
                    {{ item.label }}
                  </a-select-option>
                </a-select>
              </a-form-item>
            </a-col>
            <a-col :span="4" v-if="topstatus == 1">
  <a-form-item label="优势树种">
    <a-select v-model="queryParam.dominantTreeSpecies" placeholder="请选择优势树种">
      <a-select-option value="">全部</a-select-option>
      <a-select-option v-for="item in dominantTreeSpeciesOptions" :key="item.value" :value="item.value">
        {{ item.label }}
      </a-select-option>
    </a-select>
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
                <a-button type="primary" @click="searchQuery" icon="search">查询</a-button>
                <a-button type="primary" @click="searchResets" icon="reload" style="margin-left: 8px">重置</a-button>
              </span>
            </a-col>
            <!-- <a-col :offset="topstatus == 1 ? 14 : 6" :span="4" style="text-align:right">
              <a-button @click="handleAdd(topstatus)" type="primary" icon="plus">新增</a-button>
            </a-col> -->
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
          :rowSelection="{ selectedRowKeys: selectedRowKeys, onChange: onSelectChange }"
          @change="handleTableChange"
        >
          <template slot="imgslot" slot-scope="text, record">
            <img :src="record.url" width="67" alt="" :preview="record.id" />
          </template>
          <!-- <span slot="action" slot-scope="text, record">
            <a @click="handleEdit(record)">编辑</a>
            <a-divider type="vertical" />
            <a-popconfirm title="确定删除吗？" @confirm="() => handleDelete(record.id)">
              <a>删除</a>
            </a-popconfirm>
          </span> -->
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
import Zailiangchart from './component/zailiangchart.vue'
import Absolutechart from './component/absolutechart.vue'
import Relativechart from './component/relativechart.vue'
import { JeecgListMixin } from '@/mixins/JeecgListMixin'
import JDictSelectTag from '@/components/dict/JDictSelectTag'

export default {
  name: 'SysPositionList',
  mixins: [JeecgListMixin],
  components: {
    SysPositionModal,
    JDictSelectTag,
    Zailiangchart,
    Absolutechart,
    Relativechart
  },
  data() {
    return {
      datearr: [],
      description: '职务表管理页面',
      aspectOptions: [
        { value: '南坡', label: '南坡' },
        { value: '东坡', label: '东坡' },
        { value: '东南坡', label: '东南坡' },
        { value: '东北坡', label: '东北坡' },
        { value: '西坡', label: '西坡' },
        { value: '西北坡', label: '西北坡' },
        { value: '北坡', label: '北坡' }
      ],
       dominantTreeSpeciesOptions: [
      { value: '木荷', label: '木荷' },
      { value: '马尾松', label: '马尾松' },
      { value: '松树', label: '松树' },
      { value: '杉树', label: '杉树' },
      { value: '松-竹', label: '松-竹' },
      { value: '竹', label: '竹' },
      { value: '油茶', label: '油茶' }
    ],
     activeTab: 'zailiang',
      selectedPlot: 'all',
      chartCategories: [
        '天府监测站-YD-1',
        '玉峰山监测站-YD-1',
        '歇马监监测站-YD-1',
        '复盛监测站-YD-1',
        '奇峰寺监测站-YD-1',
        '金凤监测站-YD-1',
        '箕山监测站-YD-1',
        '箕山监测站-YD-2',
        '箕山监测站-YD-3',
        '箕山监测站-YD-4',
        '阴山分场监测站-YD-1',
        '虎头山实验监测站-YD-3',
        '十字坡监测站-YD-1',
        '大兴监测站-YD-1',
        '大路监测站-YD-1',
        '南山监测站-YD-1',
        '桥口坝监测站-YD-1',
        '金刀峡监测站-YD-1',
        '放牛坪监测站-YD-1',
        '井口监测站-YD-1',
        '楠木苗圃监测站-YD-1',
        '红旗分场监测站-YD-1',
        '歌乐山监测站-YD-1',
        '水天池监测站-YD-1'
      ],
      // 表头
      columns: [],
      columns1: [
        {
          title: '样地编号',
          align: 'center',
          dataIndex: 'samplePlotNo'
        },
        {
          title: '样地名称',
          align: 'center',
          dataIndex: 'samplePlotNo'
        },

        {
          title: '区划',
          align: 'center',
          dataIndex: 'county'
        },
        {
          title: '小地名',
          align: 'center',
          dataIndex: 'toponymy'
        },
        {
          title: '经度',
          align: 'center',
          dataIndex: 'lat'
        },

        {
          title: '纬度',
          align: 'center',
          dataIndex: 'lng'
        },

        {
          title: '海拔',
          align: 'center',
          dataIndex: 'elevation'
        },
        {
          title: '坡向',
          align: 'center',
          dataIndex: 'stationX'
        },
        {
          title: '坡度',
          align: 'center',
          dataIndex: 'aspect'
        },
        {
          title: '树种组成',
          align: 'center',
          dataIndex: 'treeSpeciesComposition'
        },
        {
          title: '优势树种',
          align: 'center',
          dataIndex: 'dominantTreeSpecies'
        },
        {
          title: '郁闭度',
          align: 'center',
          dataIndex: 'canopyDensity'
        },
        {
          title: '平均树高',
          align: 'center',
          dataIndex: 'averageTreeHeight'
        },
        {
          title: '平均胸径',
          align: 'center',
          dataIndex: 'meanDbh'
        },
        {
          title: '土壤类型',
          align: 'center',
          dataIndex: 'agrotype'
        },
        {
          title: '土壤厚度',
          align: 'center',
          dataIndex: 'thicknessOfSoil'
        },
        {
          title: '土壤质地',
          align: 'center',
          dataIndex: 'soilTexture'
        }

        // {
        //   title: '操作',
        //   dataIndex: 'action',
        //   align: 'center',
        //   scopedSlots: { customRender: 'action' }
        // }
      ],
      columns2: [
        {
          title: '样地编号',
          align: 'center',
          dataIndex: 'samplePlotNo'
        },

        {
          title: '类型',
          align: 'center',
          dataIndex: 'testType'
        },
        {
          title: '样方1',
          align: 'center',
          dataIndex: 'samplePlot1'
        },
        // {
        //     title: '平均厚度',
        //     align: 'center',
        //     dataIndex: 'averageThickness1'
        // },
        {
          title: '样方2',
          align: 'center',
          dataIndex: 'samplePlot2'
        },
        // {
        //     title: '平均厚度',
        //     align: 'center',
        //     dataIndex: 'averageThickness2'
        // },
        {
          title: '样方3',
          align: 'center',
          dataIndex: 'samplePlot3'
        },
        // {
        //     title: '平均厚度',
        //     align: 'center',
        //     dataIndex: 'averageThickness3'
        // },
        {
          title: '样方4',
          align: 'center',
          dataIndex: 'samplePlot4'
        },
        // {
        //     title: '平均厚度',
        //     align: 'center',
        //     dataIndex: 'averageThickness4'
        // },
        {
          title: '样方5',
          align: 'center',
          dataIndex: 'samplePlot5'
        },
        // {
        //     title: '平均厚度',
        //     align: 'center',
        //     dataIndex: 'averageThickness5'
        // },
        {
          title: '调查人员',
          align: 'center',
          dataIndex: 'investigatingOfficer'
        },
        {
          title: '调查结果',
          align: 'center',
          dataIndex: 'investigatingDate'
        },
        {
          title: '2022年较2021年新增',
          align: 'center',
          dataIndex: 'investigatingDate'
        },
        {
          title: '调查日期',
          align: 'center',
          dataIndex: 'investigatingDate'
        }
        // {
        //   title: '操作',
        //   dataIndex: 'action',
        //   align: 'center',
        //   scopedSlots: { customRender: 'action' }
        // }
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
    searchResets() {
      this.datearr = []
      this.investigatingDate = ''
      this.queryParam.createTime_begin = null
      this.queryParam.createTime_end = null
      this.queryParam.aspect = ''  // 清空坡度
      this.queryParam.dominantTreeSpecies = ''  // 清空优势树种
      this.searchReset()
    },
    onChange(a, b, c) {
      this.queryParam.createTime_begin = b[0]
      this.queryParam.createTime_end = b[1]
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
  padding: 13px 13px;
}
.zailiang {
  width: 100%;
  height: 620px;
  background-color: white;
  padding: 15px;
  padding-top: 5px;
  position: relative;
  box-shadow: 0px 2px 10px 0px rgba(0, 0, 0, 0.1);
  margin-bottom: 10px;
}
.zailiang-header {
  margin-top: 15px;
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
  font-size: 14px;
  color: #333;
  font-weight: 500;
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
  margin-top: 20px;
  height: 500px;
  display: flex;
  justify-content: center;
  align-items: center;
}
@import '~@assets/less/common.less';
</style>
