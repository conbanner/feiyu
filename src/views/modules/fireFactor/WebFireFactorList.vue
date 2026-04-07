<template>
    <div  class="fire-factor">
      <firefactor-chart  ref="firefactor" style="padding: 13px 13px 7px 13px;"  v-if="modelType === '列表'"/>

      <div style="padding:0 13px 13px 13px;" v-if="modelType === '列表'">
      <a-card :bordered="false">
        <!-- <div class="change-content"> -->
        <div class="list-content">
          <!-- 查询区域 -->
          <div class="table-page-search-wrapper">
            <a-form layout="inline" @keyup.enter.native="searchQuery">
              <a-row :gutter="24">
                <a-col :span='3'>
                  <a-form-item label="部门">
                    <j-select-depart
                      customReturnField="orgCode"
                      placeholder="请选择所属部门"
                      v-model="queryParam.sysOrgCode"
                    />
                  </a-form-item>
                </a-col>
                <a-col :span='4'>
                  <a-form-item label="时间">
                    <a-range-picker class="rangestyle" v-model="datearr" @change="onChange" />
                  </a-form-item>
                </a-col>
                <a-col :span='4'>
                  <a-form-item label="可燃物类型">
                    <JSelectMultiple placeholder="全部" v-model="queryParam.combustibleType" :options='typeArr'></JSelectMultiple>
                  </a-form-item>
                </a-col>
                <a-col :span='4'>
                  <a-form-item label="可燃物干湿程度">
                    <JSelectMultiple placeholder="全部" v-model="queryParam.wetDryLevel" :options='typeArrLevel'></JSelectMultiple>
                  </a-form-item>
                </a-col>
                <a-col :span='3'>
                  <a-form-item label="上报人">
                    <j-input  v-model="queryParam.createName"  ></j-input>
                  </a-form-item>
                </a-col>
                <a-col :span='3'>
                  <span style="float: left; overflow: hidden" class="table-page-search-submitButtons">
                    <a-button type="primary" @click="searchQuery" icon="search">查询</a-button>
                    <a-button style="margin-left:8px;" type="primary" @click="searchResets" class="btn-gray">重置</a-button>
                  </span>
                </a-col>

              <!-- <a-col :span="3" style="margin-left: auto; text-align: right">
                <a-radio-group v-model="modelType" button-style="solid">
                  <a-radio-button value="地图"> 地图 </a-radio-button>
                  <a-radio-button value="列表"> 列表 </a-radio-button>
                </a-radio-group>
              </a-col> -->
              </a-row>
              <div class="map-list-switch">
                    <a-radio-group v-model="modelType" button-style="solid">
                      <a-radio-button value="地图"> 地图 </a-radio-button>
                      <a-radio-button value="列表"> 列表 </a-radio-button>
                    </a-radio-group>
              </div>
              <a-row>
                <!-- <a-col :span='4'> -->
                  <span style="float: left; overflow: hidden" class="table-page-search-submitButtons">
                    <a-button type="primary" style="margin-right: 8px" @click="handleExportXls('可燃物干湿度')"
                      >导出</a-button
                    >
                    <a-button @click="handleAdd" type="primary" icon="plus">新增</a-button>
                  </span>
                <!-- </a-col> -->
              </a-row>
            </a-form>
          </div>
          <!-- table区域-begin -->
          <div class="table-head">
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

            <template slot="wetDryLevels" slot-scope="text, record">
              <div :class="'color' + text">
                  <span >{{text}}</span>
              </div>
                  
                </template>
             <template slot="countys" slot-scope="text, record">
                  <span>{{text?text:'/'}}</span>
                </template>
                <template slot="townForests" slot-scope="text, record">
                  <span>{{text?text:'/'}}</span>
                </template>
                <template slot="villageStations" slot-scope="text, record">
                  <span>{{text?text:'/'}}</span>
                </template>
              <template slot="latslot" slot-scope="text, record">
                <div class="anty-img-wrap">
                  <img shape="square" src="../../../assets/main/latlng.png" @click="showLocation(record)" />
                </div>
              </template>
              <template slot="imgslot" slot-scope="text, record">
                <div v-if="record.img" class="anty-img-wrap">
                  <img shape="square" :src="getImgView(record.img)" @click="imgshow(record.img)" />
                </div>
                <div v-else>/</div>
              </template>
              <span slot="action" slot-scope="text, record">
                <a @click="handleEdit(record)" style="color: #1890FF;">编辑</a>
                <a-divider type="vertical" />
                <a @click="handleDetailMoudle(record)" style="color: #1890FF;">详情</a>
                <a-divider type="vertical" />
                <!-- <a-dropdown>
                  <a class="ant-dropdown-link">更多 <a-icon type="down" /></a> -->
                  <!-- <a-menu slot="overlay"> -->
                    <!-- <a-menu-item> -->
                      <a-popconfirm title="确定删除吗?" @confirm="() => handleDelete(record.id)">
                        <a>删除</a>
                      </a-popconfirm>
                    <!-- </a-menu-item> -->
                  <!-- </a-menu> -->
                <!-- </a-dropdown> -->
              </span>
            </a-table>
          </div>
          <!-- table区域-end -->
        <Map
          v-if="mapVisible"
          @changeMap="changeMap"
          :edit="false"
          :centerLatLng="centers"
          @mapHandleCancel="mapHandleCancel"
          :mapVisible="mapVisible"
          :special="3"
        ></Map>

        </div>
        <!-- </div> -->
      </a-card>
    </div>

    <div v-if="modelType === '地图'" class="map-container">
      <FireFactorForecastMap 
        :mapData="mapDataSource"
        :queryParams="queryParam" 
        @switchToList="handleSwitchToList"
      />
    </div>
    
      <!-- 表单区域 -->
    <webFireFactor-modal :dituStatus="dituStatus" ref="modalForm" @ok="modalFormOk"></webFireFactor-modal>
    <a-modal v-model="imgShows" :width="700" title="图片" :footer="null" class="modals">
      <div style="width: 100%; height: 100%; overflow: hidden">
        <viewer :images="[imgsrc]">
          <img
            :src="imgsrc"
            style="width: 100%; "
          />
        </viewer>
      </div>
    </a-modal>
    <Map v-if="mapVisible" @changeMap='changeMap' :edit='true' :centerLatLng="centers" @mapHandleCancel='mapHandleCancel' :mapVisible='mapVisible' :special="3"></Map>
    <Detail  ref="detailk" v-if="detailModules"></Detail> 
  </div>
    
</template>

<script>
// import Maps from './map.vue'
import MarsMap from '@/components/mars-map/index.vue'
import '@assets/less/TableExpand.less'
import FirefactorChart from './compoent/firefactorchart.vue'
import JSuperQuerys from './modules/JSuperQuery'
import WebFireFactorModal from './modules/WebFireFactorModal'
import { JeecgListMixin } from '@/mixins/JeecgListMixin'
import { getAction, getFileAccessHttpUrl } from '@api/manage'
import { DataFilterSelf } from '@/utils/util'
import { mapActions, mapState } from 'vuex'
import Map from '@comp/mars-map/map.vue'
import { DEPART, USER_CODE, ORGCODE } from '@/store/mutation-types'
import Vue from 'vue'
import Detail from './compoent/details.vue'
  import JSelectMultiple from '@/components/jeecg/JSelectMultiple'
import FireFactorForecastMap from './FireFactorForecastMap.vue'
var maps = null
var graphicLayer = null
const mapping = {
  dryNum: '干',
  normalNum: '一般',
  veryDryNum: '很干',
  veryWetNum: '很湿',
  wetNum: '湿',
  totalNum: '总数',
}
export default {
  name: 'WebFireFactorList',
  mixins: [JeecgListMixin],
  components: {
    Detail,
    MarsMap,
    Map,
    // Maps,
    WebFireFactorModal,
    JSuperQuerys,
    FirefactorChart,
    JSelectMultiple,
    FireFactorForecastMap
  },
  data() {
    return {
      mapDataSource: [], // 新增：用于地图的全量数据
      modelType:'列表',
      // showForecastMap: true, // 新增地图推演页面显示控制
      queryParam: {
      combustibleType: '', // 默认显示“全部”
      wetDryLevel: '',    // 默认显示“全部”

      createName: '',
      sysOrgCode: '',
      createTime_begin: null,
      createTime_end: null,
    },
      typeArrLevel:[
        {text: '全部', value: ''},
        {text:'很干',value:'很干'},
        {text:'干',value:'干'},
        {text:'一般',value:'一般'},
        {text:'湿',value:'湿'},
        {text:'很湿',value:'很湿'},
      ],
      typeArr:[
        {text: '全部', value: ''},
        {text:'针叶',value:'针叶'},
        {text:'阔叶',value:'阔叶'},
        {text:'竹叶',value:'竹叶'},
        {text:'草本',value:'草本'},
        {text:'其他',value:'其他'},
      ],
      selecrObj:{},
      detailModules:false,
      clickedDay: 0,
      sum: 0,
      // 日期
      datearr: [],
      // 部门的
      departData: [],
      replaceFieldss: {
        title: 'departName',
        value: 'orgCode',
        key: 'id',
      },
      description: '火险因子管理页面',
      imgShows: false,
      imgsrc: '',
      centers: [],
      mapVisible: false,
      // 表格和图表联动
      tagnum: '',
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
          title: '区县',
          align: 'center',
          dataIndex: 'county',
          scopedSlots: { customRender: 'countys' },
        },
        {
          title: '乡镇/国有林场',
          align: 'center',
          dataIndex: 'townForest',
          scopedSlots: { customRender: 'townForests' },
        },
        {
          title: '管护站/村社',
          align: 'center',
          dataIndex: 'villageStation',
          scopedSlots: { customRender: 'villageStations' },
        },
        {
          title: '可燃物类型',
          align: 'center',
          dataIndex: 'combustibleType',
        },
        {
          title: '可燃物干湿程度',
          align: 'center',
          dataIndex: 'wetDryLevel',
          scopedSlots: { customRender: 'wetDryLevels' },
        },
        
        {
          title: '上报图片',
          align: 'center',
          dataIndex: 'img',
          scopedSlots: { customRender: 'imgslot' },
        },
        {
          title: '上报人',
          align: 'center',
          dataIndex: 'createBy_dictText',
        },
        {
          title: '上报时间',
          align: 'center',
          dataIndex: 'createTime',
          sorter: true,
        },
        // {
        //   title: '上报位置',
        //   align: 'center',
        //   dataIndex: 'lat',
        //   scopedSlots: { customRender: 'latslot' },
        // },
        {
          title: '操作',
          dataIndex: 'action',
          align: 'center',
          scopedSlots: { customRender: 'action' },
        },
      ],
      baroptions: null,
      // 柱状图
      lineoption: {
        title: {
          text: '区县完成情况统计',
        },
        grid: {
          // show: true,
          left: 20,
          width: '97%',
          height: '65%',
        },
        xAxis: {
          type: 'category',
          data: [],
          axisTick: {
            show: false,
          },
          axisLine: {
            show: true,
            lineStyle: {
              type: 'solid', 
              color: '#E5E5EF',
            },
          },
          axisLabel: {
            color: '#615E83',
          },
          splitLine: {
            show: false,
          }
        },
        yAxis: {
          type: 'value',
          axisLine: {
            // show: true,
            lineStyle: {
              type: 'solid', 
              color: '#E5E5EF',
            },
          },
          splitLine: {
            show: true,
            lineStyle: {
              type: 'dashed', //y轴分割线类型
              color: '#999',
              width: 1,
            },
          },
        },
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow',
          },
        },
        series: [
          {
            itemStyle: {
              normal: {
                barBorderRadius: [3, 3, 3, 3],
              },
            },
            data: [],
            type: 'bar',
            showBackground: true,
            barWidth: 10,
            backgroundStyle: {
              color: '#E5E5EF',
              borderRadius: 3,
            },
            label: {
              show: true,
              position: 'top',
              color: '#333',
              fontSize: '12px',
              formatter: (params) => {
                return params.value[params.encode.x[0]]
              },
              backgroundColor: {
                width: 10,
                height: 10,
                image: '../../../assets/tip.svg',
              },
            },
            markPoint: {
              symbol: 'pin',
              itemStyle: {
                color: '#F00',
                borderWidth: 1,
                backgroundColor: {
                  image: '../../../assets/tip.svg',
                },
              },
            }
          },
        ],
      },
      url: {
        list: '/fgfws-factor-module/webCombustible/webCombustible/list?order=desc&column=createTime',
        delete: '/fgfws-factor-module/webCombustible/webCombustible/delete',
        deleteBatch: '/fgfws-factor-module/webCombustible/webCombustible/deleteBatch',
        exportXlsUrl: '/fgfws-factor-module/webCombustible/webCombustible/exportXls',
        importExcelUrl: '/fgfws-factor-module/webCombustible/webCombustible/importExcel',
      },
    }
  },
  created() {
    this.departData = [Vue.ls.get(DEPART)] //初始化部门选择
  },
  computed: {
    importExcelUrl: function () {
      return `${window._CONFIG['domianURL']}/${this.url.importExcelUrl}`
    },
      ...mapState({
      collapsedSlider: (state) => state.user.collapsedSlider,
    }),
  },
  watch: {
    queryParam: {
      immediate: true,
      handler(newVal, oldVal) {
        this.handler({ ...newVal, ...this.superQueryParams }, oldVal)
      },
      deep: true,
    },
    dataSource: {
      immediate: true,
      handler(newVal, oldVal) {
        this.handler({ ...this.queryParam, ...this.superQueryParams }, oldVal)
      },
      deep: true,
    },
  },
  methods: {
      // 修改搜索方法
    async searchQuery() {
      this.ipagination.current = 1;
      await this.loadData(); // 加载表格数据
      await this.loadMapData(); // 加载地图数据
    },
    
    // 新增：获取地图全量数据
    async loadMapData() {
      let params = {
        ...this.queryParam,
        pageNo: 1,
        pageSize: 10000,
        order: 'desc',
        column: 'createTime'
      };
      
      try {
        const res = await getAction(this.url.list, params);
        if (res.success) {
          this.mapDataSource = [...(res.result.records || [])];
        }
      } catch (error) {
        console.error("加载地图数据失败:", error);
      }
    },
    
    // 重置时也重新加载地图数据
    searchResets() {
      this.queryParam.createTime_begin = null
      this.queryParam.createTime_end = null
      this.datearr = []
      this.searchReset()
      this.loadMapData(); // 重置后重新加载地图数据
    },
    handleDetailMoudle(obj){
      this.detailModules = true
      if(this.detailModules){
        this.$nextTick(()=>{
        this.$refs.detailk.setData(obj)

        })
      }
    },
    closeeDetailMoudle(){
      this.detailModules = false
    },
    getPosition(id) {
      let that = this
      this.$message.success('请在地图上拾取点位')
      maps.once(mars3d.EventType.click, function (event) {
        maps.setCursor(false)
        const cartesian = event.cartesian
        const point = mars3d.LngLatPoint.fromCartesian(cartesian)
        that.$refs.modalForm.model.lng = point.lng
        that.$refs.modalForm.model.lat = point.lat
        var obj = graphicLayer.getGraphicById(id)
        obj.setOptions({ position: new mars3d.LngLatPoint(point.lng, point.lat) })
      })
    },
    onMapload(viewer) {
      let that = this
      maps = viewer
      graphicLayer = new mars3d.layer.GraphicLayer()
      graphicLayer.on(mars3d.EventType.click, function (event) {
        console.log('监听layer，单击了矢量对象', event.graphic.attr.data)
        that.handleEdit(event.graphic.attr.data)
      })
      maps.addLayer(graphicLayer)
      this.init()
    },
    async init() {
      graphicLayer.clear()
      let { records } = await this.getData()
      if (records) {
        records.map((item) => {
          item.tag = '/img/keranwu.svg'
          item.id = item.stationId
          item.lng = item.stationX?item.stationX:item.lng
          item.lat = item.stationY?item.stationY:item.lat
          this.addBillboard(graphicLayer, item)
        })
      }
    },
    handleSuperQuerys(obj) {
      this.handler({ ...this.queryParam, ...obj })
      this.handleSuperQuery(obj)
    },
    async handler(newVal, oldVal) {
      return
      let that = this;
      // 饼图
      const res1 = await getAction('/fgfws-factor-module/webCombustible/webCombustible/pieChart', {
        ...newVal,
        tag: this.tagnum,
      })
      that.sum = res1.result.totalNum;
      // console.log( 'shu', res1.result.totalNum, that.sum );
      
      // console.log('饼图',this.baroption.series[0].data, this.baroptions );
      // 柱状图
      const res2 = await getAction('/fgfws-factor-module/webCombustible/webCombustible/histogram', {
        startTime: this.queryParam.createTime_begin,
        endTime: this.queryParam.createTime_end,
        tag: this.tagnum,
        // sysOrgCode: this.queryParam.orgCode,
        sysOrgCode: 'A01A02',
      })
      
      // this.lineoption.series[0].data = res2.result.map((item) => Math.floor(Math.random() * 100))
      this.tagnum = ''
    },
    haha(obj) {
      this.superQueryParams = obj
      this.loadData()
    },
    // 今天 昨天 前天 查询
    async getTodayList(num) {
      this.clickedDay = num;
      this.datearr = []
      this.tagnum = num
      this.queryParam.tag = num
      this.queryParam.createTime_begin = null
      this.queryParam.createTime_end = null
      const res = await this.searchQuery()
    },
    async mysearchQuery() {
      this.clickedDay = '0';
      this.queryParam.tag = '';
      let par = {
        startTime:this.queryParam.createTime_begin,
        endTime:this.queryParam.createTime_end,
        sysOrgCode:this.queryParam.sysOrgCode.replace(/\*/g, ""),
      }
      const res = await this.searchQuery();
    },
    // 日期
    onChange(a, b, c) {
      this.queryParam.createTime_begin = b[0]?b[0]:null
      this.queryParam.createTime_end = b[1]?b[1]:null
    },

    // 获取所有区县
    async getAllArea() {
      const res = await getAction('/sys/sysDepart/queryNextList', par)
      console.log(res)
    },
    departChange() {
      console.log('query-orgcode=', this.queryParam.orgCode)
      this.queryParam.orgCode = item;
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
    //获得指定数据
    getDetail(a, b) {
      return DataFilterSelf(a, b)
    },
    mapHandleCancel() {
      this.mapVisible = false
    },
    getImgView: function (avatar) {
      return getFileAccessHttpUrl(avatar)
    },
    changeMap() {
      this.mapVisible = false
    },
    showLocation(record) {
      this.centers = [record.lat, record.lng]
      this.mapVisible = true
    },
    //图片预览
    imgshow(t) {
      this.imgShows = true
      this.imgsrc = t
    },
    handleSwitchToList() {
      this.modelType = '列表'
      this.showForecastMap = false
    },
  },
   mounted() {
    // 初始化时加载地图数据
    this.loadMapData();
  },
}
</script>
<style scoped lang="less">
.color湿{
  margin: 0 auto;
  width: 40%;
background: #60A6A6;
color: white;
}
.color很湿{
   margin: 0 auto;
  width: 40%;
  background: #6CA7FC;
  color: white;
}
.color一般{
   margin: 0 auto;
  width: 40%;
  background: #2D5BFF;
  color: white;
}
.color干{
   margin: 0 auto;
  width: 40%;
  background: #E9A226;
  color: white;
}
.color很干{
   margin: 0 auto;
  width: 40%;
  background: #DB0000;
  color: white;
}
@import '~@assets/less/common.less';
  .u-pic{
    width: 40px;
  }
.table-page-search-wrapper {
  margin-top: 16px;
  display: flex;
}
.chart-wrapper {
  height: 240px;
}
.map-list-switch {
  position: absolute;
  top: 40px;
  right: 13px;
  z-index: 2;
  border-radius: 6px;
  // box-shadow: 0 2px 8px rgba(0,0,0,0.04);
  padding: 4px 12px;
}
.fire-factor {
  width: 100%;
  // padding: 13px 13px;
}
.btn-gray {
  background-color: #262F3E;
  border-color: #262F3E;
  color: #fff;
}
.btn-primary {
  background-color: #0052D9;
   border-color: #0052D9;
   color: #fff;
}
</style>