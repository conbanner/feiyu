<template>
  <div class="change-content">
    <div v-if="!dituStatus" class="list-content">
      <!-- 查询区域 -->
<!--      <div class="table-page-search-wrapper">-->
<!--        <a-form layout="inline" @keyup.enter.native="searchQuery">-->
<!--          <a-row :gutter="24">-->
<!--            <a-col :xl="6" :lg="7" :md="8" :sm="24">-->
<!--              <a-form-model-item label="类型">-->
<!--                <div class="select-wrap">-->
<!--                  <a-input class="rangestyle"></a-input>-->
<!--                </div>-->
<!--              </a-form-model-item>-->
<!--            </a-col>-->
<!--            <a-col :xl="6" :lg="7" :md="8" :sm="24">-->
<!--              <span style="float: left; overflow: hidden" class="table-page-search-submitButtons">-->
<!--                <a-button type="primary" @click="mysearchQuery" icon="search">查询</a-button>-->
<!--              </span>-->
<!--            </a-col>-->
<!--            &lt;!&ndash; <a-col :xl="6" :lg="7" :md="8" :sm="24" style="float: right">-->
<!--              <span style="float: right; overflow: hidden" class="table-page-search-submitButtons">-->
<!--                <j-super-querys-->
<!--                  :stations="stations"-->
<!--                  ref="superQueryModal"-->
<!--                  style="margin-right: 8px"-->
<!--                  @haha="haha"-->
<!--                  @handleSuperQuery="handleSuperQuery"-->
<!--                ></j-super-querys>-->
<!--              </span>-->
<!--            </a-col> &ndash;&gt;-->
<!--          </a-row>-->
<!--        </a-form>-->
<!--      </div>-->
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
          class="j-table-force-nowrap"
          @change="handleTableChange"
        >
          <template slot="dataTemperatureSlot" slot-scope="text, record">
            <span>{{ record.dataTemperature }} ℃</span>
          </template>

          <template slot="lngLat" slot-scope="text, record">
            <span>{{ record.lng }},{{ record.lat }} </span>
          </template>
          <template slot="dataHumiditySlot" slot-scope="text, record">
            <span>{{ record.dataHumidity }} %</span>
          </template>
          <template slot="dataWindspeedSlot" slot-scope="text, record">
            <span>{{ record.dataWindspeed }} m/s</span>
          </template>
          <template slot="dataRainSlot" slot-scope="text, record">
            <span>{{ record.dataRain }} %</span>
          </template>
          <template slot="dataPressureSlot" slot-scope="text, record">
            <span>{{ record.dataPressure }} Pa</span>
          </template>
          <span slot="action" slot-scope="text, record">
            <a @click="handleEdit(record)" style="color: #1890ff">详情</a>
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
        <!-- table区域-end -->
      </div>
    </div>
    <div v-if="dituStatus">
      <MarsMap @onMapload="onMapload" :style="{ height: height + 'px' }"></MarsMap>
    </div>
    <div class="modes" v-if="false">
      <img @click="changeDtStatus" v-if="dituStatus" src="img/liebiao.svg" alt="" />
      <img @click="changeDtStatus" v-else src="img/ditu.svg" alt="" />
    </div>
  </div>
</template>

<script>
import MarsMap from '@/components/mars-map/index.vue'
import '@assets/less/TableExpand.less'
import JSuperQuerys from './modules/RealDataJSuperQuery'
import { JeecgListMixin } from '@/mixins/JeecgListMixin'
import { getAction, getFileAccessHttpUrl } from '@api/manage'
import { DataFilterSelf } from '@/utils/util'
import { DEPART, USER_CODE, ORGCODE } from '@/store/mutation-types'
import Vue from 'vue'
var maps = null
var graphicLayer = null
export default {
  name: 'WebFireFactorList',
  mixins: [JeecgListMixin],
  components: {
    MarsMap,
    JSuperQuerys,
  },
  props: {
    stations: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      // stations: [],
      currentTab: '历史数据',
      // 日期
      datearr: [],
      // 部门的
      departData: [],
      replaceFieldss: {
        title: 'departName',
        value: 'orgCode',
        key: 'id',
      },
      description: '气象监测',
      // 表头
      columns: [
        {
          title: '序号',
          dataIndex: '',
          key: 'rowIndex',
          width: 60,
          align: 'center',
          customRender: function (t, r, index) {
            return parseInt(index) + 1
          },
        },
        {
          title: '样地ID',
          align: 'center',
          dataIndex: 'plotId',
        },
        {
          title: '地类',
          align: 'center',
          dataIndex: 'landClass',
        },
        {
          title: '乔木类型',
          align: 'center',
          dataIndex: 'arborCombustibleType',
          customRender: (text) => {
            return text && text !== '' ? text : '/'
          }
        },
      {
        title: '乔木载量(t·hm⁻²)',
          align: 'center',
        dataIndex: 'arborUnitAreaCapacity',
        customRender: (text) => {
          return text && text !== '' ? text : '/'
        }
      },
        {
          title: '灌木类型',
          align: 'center',
          dataIndex: 'shrubCombustibleType',
          customRender: (text) => {
            return text && text !== '' ? text : '/'
          }
        },
        {
          title: '灌木载量(t·hm⁻²)',
          align: 'center',
          dataIndex: 'shrubUnitAreaCapacity',
          customRender: (text) => {
            return text && text !== '' ? text : '/'
          }
        },
        {
          title: '植被类型',
          align: 'center',
          dataIndex: 'vegetationalForm',
          customRender: (text) => {
            return text && text !== '' ? text : '/'
          }
        },
        {
          title: '优势树种（组）',
          align: 'center',
          dataIndex: 'dominantTreeSpecies',
          customRender: (text) => {
            return text && text !== '' ? text : '/'
          }
        },
        {
          title: '面积（平方米）',
          align: 'center',
          dataIndex: 'area',
          // scopedSlots: { customRender: '' },
          customRender: (text) => {
            return text && text !== '' ? text : '/'
          }
        },
        {
          title: '龄组',
          align: 'center',
          dataIndex: 'ageGroup',
          customRender: (text) => {
            return text && text !== '' ? text : '/'
          }
        },
        {
          title: '土壤类型',
          align: 'center',
          dataIndex: 'agrotype',
          // scopedSlots: { customRender: '' },
          customRender: (text) => {
            return text && text !== '' ? text : '/'
          }
        },
        {
          title: '乔木株数',
          align: 'center',
          dataIndex: 'arborNum',
          // scopedSlots: { customRender: '' },
          customRender: (text) => {
            return text && text !== '' ? text : '/'
          }
        },

        {
          title: '坡向',
          align: 'center',
          dataIndex: 'aspect',
          customRender: (text) => {
            return text && text !== '' ? text : '/'
          }
        },
        {
          title: '平均胸径（厘米）',
          align: 'center',
          dataIndex: 'averageTreeDbh',
          // scopedSlots: { customRender: '' },
          customRender: (text) => {
            return text && text !== '' ? text : '/'
          }
        },
        {
          title: '平均树高（米）',
          align: 'center',
          dataIndex: 'averageTreeHeight',
          // scopedSlots: { customRender: '' },
          customRender: (text) => {
            return text && text !== '' ? text : '/'
          }
        },
        {
          title: '郁闭度',
          align: 'center',
          dataIndex: 'canopyDensity',
          customRender: (text) => {
            return text && text !== '' ? text : '/'
          }
        },
        {
          title: '省（自治区）',
          align: 'center',
          dataIndex: 'province',
          customRender: (text) => {
            return text && text !== '' ? text : '/'
          }
        },
        {
          title: '市',
          align: 'center',
          dataIndex: 'city',
          customRender: (text) => {
            return text && text !== '' ? text : '/'
          }
        },
        {
          title: '县（旗）',
          align: 'center',
          dataIndex: 'county',
          customRender: (text) => {
            return text && text !== '' ? text : '/'
          }
        },
        {
          title: '乡（林场）',
          align: 'center',
          dataIndex: 'town',
          customRender: (text) => {
            return text && text !== '' ? text : '/'
          }
        },
        {
          title: '村（林区）',
          align: 'center',
          dataIndex: 'village',
          customRender: (text) => {
            return text && text !== '' ? text : '/'
          }
        },
        {
          title: '群落类型',
          align: 'center',
          dataIndex: 'coenotype',
          customRender: (text) => {
            return text && text !== '' ? text : '/'
          }
        },
        {
          title: '经纬度',
          align: 'center',
          dataIndex: 'lng',
          scopedSlots: { customRender: 'lngLat' },
        },
        // {
        //   title: '平均胸径修改原因',
        //   align: 'center',
        //   dataIndex: 'dbhUpdateReason',
        //   customRender: (text) => {
        //     return text && text !== '' ? text : '/'
        //   }
        // },
        // {
        //   title: '备注',
        //   align:"center",
        //   dataIndex: 'des',
        // },

        {
          title: '海拔',
          align: 'center',
          dataIndex: 'elevation',
          customRender: (text) => {
            return text && text !== '' ? text : '/'
          }
        },
        {
          title: '林龄（可选）',
          align: 'center',
          dataIndex: 'forestAge',
          customRender: (text) => {
            return text && text !== '' ? text : '/'
          }
        },
        {
          title: '干扰程度',
          align: 'center',
          dataIndex: 'interferenceDegree',
          customRender: (text) => {
            return text && text !== '' ? text : '/'
          }
        },
        {
          title: '干扰类型',
          align: 'center',
          dataIndex: 'interferenceType',
          customRender: (text) => {
            return text && text !== '' ? text : '/'
          }
        },
        {
          title: '是否为一类样地',
          align: 'center',
          dataIndex: 'isPrimaryPlot',
          customRender: (text) => {
            return text && text !== '' ? text : '/'
          }
        },

        {
          title: '分层码',
          align: 'center',
          dataIndex: 'layeredCode',
        },
        {
          title: '枯落物和腐殖质损失程度',
          align: 'center',
          dataIndex: 'lossDegree',
          customRender: (text) => {
            return text && text !== '' ? text : '/'
          }
        },
        {
          title: '经营管理措施',
          align: 'center',
          dataIndex: 'managementMeasure',
          customRender: (text) => {
            return text && text !== '' ? text : '/'
          }
        },
        {
          title: '起源',
          align: 'center',
          dataIndex: 'origin',
          customRender: (text) => {
            return text && text !== '' ? text : '/'
          }
        },
        {
          title: '地貌',
          align: 'center',
          dataIndex: 'physiognomy',
          customRender: (text) => {
            return text && text !== '' ? text : '/'
          }
        },
        {
          title: '植被区域',
          align: 'center',
          dataIndex: 'preparationRegion',
          customRender: (text) => {
            return text && text !== '' ? text : '/'
          }
        },
        {
          title: '真实植被分区分层码',
          align: 'center',
          dataIndex: 'realLayeredCode',
          customRender: (text) => {
            return text && text !== '' ? text : '/'
          }
        },
        {
          title: '行政区域编码',
          align: 'center',
          dataIndex: 'regionCode',
          customRender: (text) => {
            return text && text !== '' ? text : '/'
          }
        },
        {
          title: '规格（方形、矩形或圆形）',
          align: 'center',
          dataIndex: 'shape',
          customRender: (text) => {
            return text && text !== '' ? text : '/'
          }
        },
        {
          title: '坡度',
          align: 'center',
          dataIndex: 'slope',
          customRender: (text) => {
            return text && text !== '' ? text : '/'
          }
        },
        {
          title: '坡位',
          align: 'center',
          dataIndex: 'slopePosition',
          customRender: (text) => {
            return text && text !== '' ? text : '/'
          }
        },
        {
          title: '土壤亚类',
          align: 'center',
          dataIndex: 'soilSubclass',
          customRender: (text) => {
            return text && text !== '' ? text : '/'
          }
        },
        {
          title: '树种组成',
          align: 'center',
          dataIndex: 'treeSpeciesComposition',
          customRender: (text) => {
            return text && text !== '' ? text : '/'
          }
        },
        {
          title: '林分密度（株每公顷）',
          align: 'center',
          dataIndex: 'standDensity',
          customRender: (text) => {
            return text && text !== '' ? text : '/'
          }
        },

      ],
      url: {
        list: '/fgfws-factor-module/webPlotSurvey/webPlotSurvey/query3table',
      },
    }
  },
  created() {
    this.departData = [Vue.ls.get(DEPART)] //初始化部门选择
    // this.ipagination.pageSize = 10
  },
  computed: {
    importExcelUrl: function () {
      return `${window._CONFIG['domianURL']}/${this.url.importExcelUrl}`
    },
  },
  methods: {
    onMapload(viewer) {
      let that = this
      maps = viewer
      graphicLayer = new mars3d.layer.GraphicLayer({
        clustering: {
          enabled: true,
          pixelRange: 20,
          clampToGround: true,
        },
      })
      graphicLayer.on(mars3d.EventType.click, function (event) {
        that.handleEdit(event.graphic.attr.data)
      })
      maps.addLayer(graphicLayer)
      this.init()
    },
    async init() {
      graphicLayer.clear()
      let { records } = await this.getData('/fgfws-factor-module/webPlotSurvey/webPlotSurvey/list')
      if (records) {
        records.map((item) => {
          item.tag = require('./modules/yangdi.png')
          item.id = item.plotId
          // item.lng = item.stationX
          // item.lat = item.stationY
          this.addBillboard(graphicLayer, item)
        })
      }
    },
    mytabClick(item) {
      this.currentTab = item
    },
    haha(obj) {
      this.superQueryParams = obj
      this.loadData()
    },
    // 今天 昨天 前天 查询
    async getTodayList(num) {
      this.datearr = []
      this.tagnum = num
      this.queryParam.tag = num
      this.queryParam.date_begin = ''
      this.queryParam.date_end = ''
      const res = await this.searchQuery()
    },
    async mysearchQuery() {
      this.queryParam.tag = ''
      const res = await this.searchQuery()
    },
    // 日期
    onChange(a, b, c) {
      this.queryParam.date_begin = b[0]
      this.queryParam.date_end = b[1]
    },

    // 获取所有区县
    async getAllArea() {
      const res = await getAction('/sys/sysDepart/queryNextList', par)
      console.log(res)
    },
    departChange() {
      console.log('query-orgcode=', this.queryParam.orgCode)
      //this.queryParam.orgCode = item;
    },
    //部门查询
    onLoadData(treeNode) {
      let that = this
      let par = {
        orgCode: treeNode.dataRef.orgCode,
      }
      return getAction('/sys/sysDepart/queryNextList', par).then((a) => {
        console.log('动态查询pid下面所有部门')
        //a.result = a.result.sort(this.sortBy('numMax'))
        return new Promise((resolve) => {
          setTimeout(() => {
            treeNode.dataRef.children = a.result
            that.departData = [...that.departData]
            resolve()
          }, 300)
        })
      })
    },
  },
}
</script>
<style scoped lang="less">
@import '~@assets/less/common.less';
.table-page-search-wrapper {
  margin-top: 16px;
}
// .chart-wrapper{
//   height: 240px;
// }
</style>