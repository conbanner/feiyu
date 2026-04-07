<template>
  <div class="weather">
    <a-card>
      <a-tabs default-active-key="1" @change="weatherTabChange">
        <a-tab-pane key="1" tab="气象预报">
          <hour />
        </a-tab-pane>
        <!-- <a-tab-pane key="天气预报" tab="天气预报" force-render>
          <weather-alarm />
        </a-tab-pane>
        <a-tab-pane key="天气实况" tab="天气实况" force-render>
          <weather-now />
        </a-tab-pane> -->
      </a-tabs>
      <!-- <my-tab :currentTab="currentTab" @mytabClick="mytabClick"></my-tab>
      <hours v-show="currentTab === '24小时天气预报'"></hours> -->
    </a-card>
  </div>
</template>
  
<script>
import Hour from './compoent/hour.vue'
import WeatherAlarm from './compoent/weatherAlarm.vue'
import WeatherNow from './compoent/weatherNow.vue'
import '@assets/less/TableExpand.less'
import { JeecgListMixin } from '@/mixins/JeecgListMixin'
import { getAction, getFileAccessHttpUrl } from '@api/manage'
import { DataFilterSelf } from '@/utils/util'
import { DEPART, USER_CODE, ORGCODE } from '@/store/mutation-types'
import Vue from 'vue'
// var maps = null
// var graphicLayer = null
export default {
  name: 'Inkblotweather',
  mixins: [JeecgListMixin],
  components: {
    // MyTab,
    // Hours,
    Hour,
    WeatherAlarm,
    WeatherNow,
  },
  data() {
    return {
      weatherTab: '24小时天气预报',
      showRightStation: false,
      rightStationData: null,
      rightStationContentData: null,
      stations: [],
      stationId: '',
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
          title: '设备名称',
          align: 'center',
          dataIndex: 'device_name',
        },
        {
          title: '获取时间',
          align: 'center',
          dataIndex: 'dataTime',
          sorter: true,
        },
        {
          title: '数据来源',
          align: 'center',
          dataIndex: 'dataSource',
        },
        {
          title: '温度(℃)',
          align: 'center',
          dataIndex: 'dataTemperature',
          scopedSlots: { customRender: 'dataTemperatureSlot' },
        },
        {
          title: '湿度(%)',
          align: 'center',
          dataIndex: 'dataHumidity',
          scopedSlots: { customRender: 'dataHumiditySlot' },
        },
        {
          title: '风速(m/s)',
          align: 'center',
          dataIndex: 'dataWindspeed',
          scopedSlots: { customRender: 'dataWindspeedSlot' },
        },
        {
          title: '风向',
          align: 'center',
          dataIndex: 'dataWindirect',
        },
        {
          title: '雨量(mm)',
          align: 'center',
          dataIndex: 'dataRain',
          scopedSlots: { customRender: 'dataRainSlot' },
        },
        {
          title: '气压(hpa)',
          align: 'center',
          dataIndex: 'dataPressure',
          scopedSlots: { customRender: 'dataPressureSlot' },
        },
        {
          title: '操作',
          dataIndex: 'action',
          align: 'center',
          scopedSlots: { customRender: 'action' },
        },
      ],
      url: {
        list: '/fgfws-factor-module/txDataHourCq/txDataHourCq/queryByCondition?dataSources=1',
      },
    }
  },
  created() {
    this.departData = [Vue.ls.get(DEPART)] //初始化部门选择
    // 站点下拉框
    this.getStation()
  },
  computed: {
    importExcelUrl: function () {
      return `${window._CONFIG['domianURL']}/${this.url.importExcelUrl}`
    },
  },

  methods: {
    weatherTabChange(keyName) {
      if (keyName === '气象预报') {
        this.weatherTab = 1
      }
      if (keyName === '天气预报') {
        this.weatherTab = 2
      }
      if (keyName === '天气实况') {
        this.weatherTab = 2
      }
    },
    mytabClick(item) {
      this.currentTab = item
      console.log(item)
    },
    async getStationInfo(stationId) {
      const res = await getAction('/fgfws-factor-module/txStation/txStation/stationNewData', {
        stationId: stationId,
      })
      this.rightStationContentData = res.result;
      // console.log(this.rightStationContentData);
    },
    onShowRightStation(stationData) {
      this.showRightStation = true;
      this.rightStationData = stationData;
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
        that.getStationInfo(event.graphic.attr.data.stationId)
        // that.handleEdit(event.graphic.attr.data)
        that.onShowRightStation(event.graphic.attr.data)
      })
      maps.addLayer(graphicLayer)
      this.init()
    },
    async init() {
      graphicLayer.clear()
      let { records } = await this.getData('/fgfws-factor-module/txStation/txStation/list')
      // console.log(records);
      if (records) {
        records.map((item) => {
          item.tag = '/img/qixiang.svg'
          item.id = item.stationId
          item.lng = item.stationX
          item.lat = item.stationY
          this.addBillboard(graphicLayer, item)
        })
      }
    },
    // 获取站点
    getStation() {
      getAction('/fgfws-factor-module/txStation/txStation/list', { pageSize: 1000 }).then((res) => {
        // console.log('站点',res.result.records)
        this.stations = res.result.records
      })
    },
    mytabClick(item) {
      this.currentTab = item
      console.log(item)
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
      this.queryParam.dataTime_begin = ''
      this.queryParam.dataTime_end = ''
      const res = await this.searchQuery()
      // this.queryParam.tag = ''
    },
    async mysearchQuery() {
      this.queryParam.tag = '';
      const res = await this.searchQuery();
    },
    // 日期
    onChange(a, b, c) {
      this.queryParam.dataTime_begin = b[0]
      this.queryParam.dataTime_end = b[1]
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
.weather {
  padding: 13px;
}
// .table-page-search-wrapper {
//   margin-top: 16px;
// }
// .chart-wrapper {
//   height: 240px;
// }
// .meteorological {
//   padding: 20px 20px;
// }
</style>