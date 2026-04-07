<template>
  <div class="mapindex" :class="token?'':'mapindexunLogin'">
    <div class="left-panel">
      <CoreIndicatorStats class="panel-item-top" />
      <BusinessMonitoringStats class="panel-item-bottom" />
    </div>
    <div class="right-panel">
      <FireRiskTrend class="panel-item-top-right" />
      <ReportingCompletionRate class="panel-item-middle-right" />
      <RiskAreaRanking class="panel-item-bottom-right" />
    </div>
    <div v-if="!token" class="toptis">
      <div class="toptis-logo">
        <img src="./img/logo.svg" alt="" />
      </div>
      <div class="toptis-login">
        <img @click="ToLogin()" v-if="!token" src="./img/login.svg" alt="" />
        <div v-if="token" class="toptis-login-logins">
          <div @click="Togzt()">
            <div></div>
            工作台
          </div>
          <div><img :src="getAvatar()" alt="" /> 欢迎您,{{ getName() }}</div>
          <div @click="handleLogout">退出登录</div>
        </div>
      </div>
    </div>
    <div v-if="detailStatus" class="yjxhStyle">
      <div class="yjxhStyle-top">
        <span>{{ detailData.name }}</span>
        <img v-if="detailData.signalLevel == 3" src="./img/cstit.svg" alt="" />
        <img v-if="detailData.signalLevel == 4" src="./img/hstit.svg" alt="" />
      </div>
      <div class="yjxhStyle-fbnr">
        <img src="./img/fbnr.svg" alt="" />
        <template>
          <div v-html="detailData.warningDes"></div>
        </template>
      </div>
      <div class="yjxhStyle-fyzn">
        <img src="./img/fyzn.svg" alt="" />
        <template>
          <div v-html="detailData.defenseGuidelines"></div>
        </template>
      </div>
    </div>

    <Mars3d @onMapload="onMapload" :mode="true" :geocoder="false" ref="mars3d"></Mars3d>
<!--    <div v-if="selMenu.colors" class="mapindex-tl" :class="[{pbot:!token&&selMenu.name=='等级预报'}]">-->
<!--      <div class="mapindex-tl-top">-->
<!--        <span>{{ selMenu.title }}</span>-->
<!--        <div v-if="selMenu.name != '雷达'">-->
<!--          <a-checkbox v-if="selMenu.id!=10" v-model="isShow.value" @change="onChangeVlaue"> 数值 </a-checkbox>-->
<!--          <a-checkbox v-model="isShow.color" @change="onChangeColor"> 填色 </a-checkbox>-->
<!--        </div>-->
<!--      </div>-->
<!--      <div v-if="selMenu.name != '风力'" class="mapindex-tl-center">-->
<!--        <div v-for="item in selMenu.colors" :style="{ background: item.color, width: itemWidth }" :key="item.color">-->
<!--          <span>{{ item.num }}</span>-->
<!--        </div>-->
<!--      </div>-->
<!--      <div v-else class="mapindex-tl-centers">-->
<!--        <div v-for="item in selMenu.colors" :key="item.name">-->
<!--          <span>{{ item.name }}</span>-->
<!--          <span>m/s</span>-->
<!--          <img :src="item.img" alt="" />-->
<!--        </div>-->
<!--      </div>-->
<!--    </div>-->
<!--    <div-->
<!--      v-if="selMenu.timeType"-->
<!--      class="mapindex-timeType"-->
<!--      :class="[{timeTypes:selMenu.name == '降水' || selMenu.name == '辐射' },{timetybot:!token}]"-->
<!--    >-->
<!--      <div-->
<!--        @click="changeTimeType(item)"-->
<!--        :class="querParam.timeType == item.value ? 'active' : ''"-->
<!--        v-for="(item, index) in selMenu.timeType"-->
<!--        :key="index"-->
<!--      >-->
<!--        {{ item.name }}-->
<!--      </div>-->
<!--    </div>-->
<!--    <div v-if="selMenu.name && selMenu.name != '雷达'" class="mapindex-topContent">-->
<!--      <div>{{ topTitle.label }}</div>-->
<!--      <div>-->
<!--        <span>{{ topTitle.startTime }}</span> <span v-if="topTitle.endTime">-</span><span>{{ topTitle.endTime }}</span>-->
<!--      </div>-->
<!--    </div>-->
<!--    <QxBotVue-->
<!--      :selMenu="selMenu"-->
<!--      ref="seTimeLine"-->
<!--      :querParam="querParam"-->
<!--      v-if="selMenu.name && selMenu.id != '6' && selMenu.id != '10'"-->
<!--      :currentTime="currentTime"-->
<!--    ></QxBotVue>-->
<!--    <div v-if="selMenu.id == '20'&&token" class="mapindex-hisTimeline">-->
<!--      <div class="mapindex-hisTimeline-top">-->
<!--        <div :class="hisParam.activeTime=='08'?'activedivs':''" @click="selTime('08')">-->
<!--          <span>08:00</span>-->
<!--          <div :class="timeData[8]?'activediv':''"></div>-->
<!--        </div>-->
<!--        <div :class="hisParam.activeTime=='12'?'activedivs':''" @click="selTime('12')">-->
<!--          <span>12:00</span>-->
<!--          <div :class="timeData[12]?'activediv':''"></div>-->
<!--        </div>-->
<!--        <div :class="hisParam.activeTime=='16'?'activedivs':''" @click="selTime('16')">-->
<!--          <span>16:00</span>-->
<!--          <div :class="timeData[16]?'activediv':''"></div>-->
<!--        </div>-->
<!--        <div :class="hisParam.activeTime=='20'?'activedivs':''" @click="selTime('20')">-->
<!--          <span>20:00</span>-->
<!--          <div :class="timeData[20]?'activediv':''"></div>-->
<!--        </div>-->
<!--      </div>-->
<!--      <div class="mapindex-hisTimeline-bot">-->
<!--        {{timeData.date}}-->
<!--      </div>-->
<!--    </div>-->
<!--    <LdBotVue ref="ldTimes" v-if="selMenu.name && selMenu.id == '6'"></LdBotVue>-->
<!--    <Tenweather @changeBotstaus="changeBotstaus" :stationId="besData.stationId" v-if="botStatus"></Tenweather>-->
  </div>
</template>

<script>
var mapBg = null
var graphicLayerBg = null
var graphicLayerbill = null
var arrTileLayers = []
var canvasWindLayer = null
import Mars3d from '@/components/mars-map/index.vue'
import QxBotVue from './components/qxBot.vue'
import BotDjyb from './components/qxBotdjyb.vue'
import LdBotVue from './components/ldTime.vue'
import Tenweather from './components/qxBotTen.vue'
import moment from 'moment'
import { mapActions } from 'vuex'
import { getAction, postAction } from '../../api/manage'
import { DEPART, USER_CODE, ORGCODE, USER_INFO, ACCESS_TOKEN } from '@/store/mutation-types'
import Vue from 'vue'
import CoreIndicatorStats from '../../components/Dashboard/CoreIndicatorStats.vue'
import BusinessMonitoringStats from '../../components/Dashboard/BusinessMonitoringStats.vue'
import FireRiskTrend from '../../components/Dashboard/FireRiskTrend.vue'
import ReportingCompletionRate from '../../components/Dashboard/ReportingCompletionRate.vue'
import RiskAreaRanking from '../../components/Dashboard/RiskAreaRanking.vue'

export default {
  components: {
    CoreIndicatorStats,
    BusinessMonitoringStats,
    FireRiskTrend,
    ReportingCompletionRate,
    RiskAreaRanking,
    Mars3d,
    QxBotVue,
    LdBotVue,
    BotDjyb,
    Tenweather,
  },
  data() {
    return {
      hisParam:{
        date:null,
        activeTime:'08'
      },
      timeData:{},
      token: Vue.ls.get(ACCESS_TOKEN),
      detailData: {},
      detailStatus: false,
      besData: {
        addressAndOrgCodeVO: {},
      },
      botStatus: false,
      topTitle: {
        label: null,
        startTime: null,
        endTime: null,
        lastValidHour:null,
      },
      pointData: [],
      // 添加风力数据相关变量
      windData: [], // 存储原始风力数据
      filteredWindData: [], // 存储过滤后的风力数据
      currentMapLevel: 0, // 当前地图层级
      currentTime: moment().format('YYYY-MM-DD HH') + ':00:00',
      querParam: {
        timeType: null,
        stationDeed: 1,
        date:new Date()
      },
      selMenu: {},
      isShow: {
        value: true,
        color: true,
      },
      menu: [
        {
          id: 1,
          name: '降水',
          title: '降水量(mm)',
          img: require('./img/js.svg'),
          selImg: require('./img/seljs.svg'),
          layers: 'fph:gis_rain',
          colors: [
            { color: 'rgb(255, 255, 240)', num: 0.1 },
            { color: 'rgb(183, 239, 154)', num: 2.5 },
            { color: 'rgb(115, 216, 110)', num: 5 },
            { color: 'rgb(61, 185, 61)', num: 10 },
            { color: 'rgb(45, 139, 45)', num: 25 },
            { color: 'rgb(97, 184, 255)', num: 50 },
            { color: 'rgb(0, 2, 253)', num: 100 },
            { color: 'rgb(250, 0, 250)', num: null },
          ],
          timeType: [
            { name: '1h', value: 1 },
            { name: '3h', value: 3 },
            { name: '6h', value: 6 },
            { name: '12h', value: 12 },
            { name: '24h', value: 24 },
            { name: '48h', value: 48 },
            { name: '72h', value: 72 },
          ],
        },
        {
          id: 2,
          name: '气温',
          title: '温度(℃)',
          img: require('./img/qw.svg'),
          selImg: require('./img/selqw.svg'),
          layers: 'fph:gis_temp_level',
          maxLayers: 'fph:gis_maxTemp',
          minLayers: 'fph:gis_minTemp',
          colors: [
            { color: 'rgb(0, 48, 133)', num: -12 },
            { color: 'rgb(26, 92, 170)', num: -8 },
            { color: 'rgb(36, 115, 210)', num: -4 },
            { color: 'rgb(58, 160, 242)', num: 0 },
            { color: 'rgb(127, 210, 255)', num: 4 },
            { color: 'rgb(172, 231, 247)', num: 8 },
            { color: 'rgb(210, 251, 255)', num: 12 },
            { color: 'rgb(242, 255, 238)', num: 16 },
            { color: 'rgb(209, 255, 209)', num: 20 },
            { color: 'rgb(193, 255, 132)', num: 24 },
            { color: 'rgb(253, 254, 150)', num: 28 },
            { color: 'rgb(254, 243, 198)', num: 32 },
            { color: 'rgb(255, 206, 163)', num: 35 },
            { color: 'rgb(250, 149, 137)', num: 37 },
            { color: 'rgb(255, 85, 0)', num: 40 },
            { color: 'rgb(230, 0, 0)', num: null },
          ],
          timeType: [
            { name: '逐时', value: 1 },
            { name: '日最高气温', value: '最高' },
            { name: '日最低气温', value: '最低' },
          ],
        },
        {
          id: 3,
          name: '风力',
          title: '风向对照表',
          img: require('./img/fl.svg'),
          selImg: require('./img/selfl.svg'),
          colors: [
            { name: '0.1-2', img: require('./img/newfIcon/1.svg') },
            { name: '2-3', img: require('./img/newfIcon/2.svg') },
            { name: '3-4', img: require('./img/newfIcon/3.svg') },
            { name: '4-5', img: require('./img/newfIcon/4.svg') },
            { name: '5-6', img: require('./img/newfIcon/5.svg') },
            { name: '6-7', img: require('./img/newfIcon/6.svg') },
            { name: '7-8', img: require('./img/newfIcon/7.svg') },
            { name: '8-9', img: require('./img/newfIcon/8.svg') },
            { name: '9-10', img: require('./img/newfIcon/9.svg') },
            { name: '10-11', img: require('./img/newfIcon/10.svg') },
          ],
        },
        {
          id: 4,
          name: '湿度',
          title: '湿度(%)',
          img: require('./img/sd.svg'),
          selImg: require('./img/selsd.svg'),
          layers: 'fph:gis_humidity',
          maxLayers: 'fph:gis_maxHumi',
          minLayers: 'fph:gis_minHumi',
          colors: [
            { color: 'rgb(174, 110, 56)', num: 30 },
            { color: 'rgb(174, 131, 56)', num: 50 },
            { color: 'rgb(101, 164, 82)', num: 80 },
            { color: 'rgb(55, 170, 157)', num: 90 },
            { color: 'rgb(54, 111, 155)', num: 100 },
            { color: 'rgb(56, 71, 116)', num: null },
          ],
          timeType: [
            { name: '逐时', value: 1 },
            { name: '日最高湿度', value: '最高' },
            { name: '日最低湿度', value: '最低' },
          ],
        },
        // {
        //   id: 5,
        //   name: '气压',
        //   title: '气压(hPa)',
        //   img: require('./img/qy.svg'),
        //   selImg: require('./img/selqy.svg'),
        //   layers: 'fph:gis_pressure',
        //   maxLayers: 'fph:gis_maxPress',
        //   minLayers: 'fph:gis_minPress',
        //   colors: [
        //     { color: 'rgb(0, 103, 148)', num: 800 },
        //     { color: 'rgb(47, 142, 145)', num: 850 },
        //     { color: 'rgb(165, 177, 161)', num: 900 },
        //     { color: 'rgb(158, 122, 78)', num: 950 },
        //     { color: 'rgb(160, 82, 44)', num: null },
        //   ],
        //   timeType: [
        //     { name: '逐时', value: 1 },
        //     { name: '日最高气压', value: '最高' },
        //     { name: '日最低气压', value: '最低' },
        //   ],
        // },
        {
          id: 6,
          name: '雷达',
          title: '反射率(dBZ)',
          img: require('./img/ld.svg'),
          selImg: require('./img/selld.svg'),
          colors: [
            { color: 'rgb(255, 255, 240)', num: 0 },
            { color: 'rgb(0, 2, 245)', num: 5 },
            { color: 'rgb(0, 162, 249)', num: 10 },
            { color: 'rgb(2, 242, 232)', num: 15 },
            { color: 'rgb(0, 253, 0)', num: 20 },
            { color: 'rgb(0, 220, 1)', num: 25 },
            { color: 'rgb(0, 146, 0)', num: 30 },
            { color: 'rgb(248, 250, 7)', num: 35 },
            { color: 'rgb(240, 190, 5)', num: 40 },
            { color: 'rgb(255, 135, 7)', num: 45 },
            { color: 'rgb(255, 1, 3)', num: 50 },
            { color: 'rgb(230, 0, 6)', num: 55 },
            { color: 'rgb(208, 1, 3)', num: 60 },
            { color: 'rgb(248, 2, 245)', num: 65 },
            { color: 'rgb(162, 0, 191)', num: 70 },
            { color: 'rgb(177, 142, 237)', num: null },
          ],
          timeType: [
            { name: '组合反射率', value: 'combin' },
            { name: '基本反射率', value: 'base' },
          ],
        },
        {
          id: 7,
          name: '无雨日',
          title: '无雨日(日)',
          img: require('./img/wyr.svg'),
          selImg: require('./img/selwyr.svg'),
          layers: 'fph:gis_noRainDays',
          colors: [
            { color: 'rgb(255, 255, 240)', num: 0 },
            { color: 'rgb(144, 190, 109)', num: 4 },
            { color: 'rgb(249, 199, 79)', num: 8 },
            { color: 'rgb(243, 114, 44)', num: 15 },
            { color: 'rgb(249, 65, 68)', num: null },
          ],
        },
        // {
        //   id: 8,
        //   name: '辐射',
        //   title: '辐射(W/m2)',
        //   img: require('./img/fs.svg'),
        //   selImg: require('./img/selfs.svg'),
        //   layers: 'fph:gis_zfs',
        //   colors: [
        //     { color: 'rgb(212, 56, 13)', num: 0 },
        //     { color: 'rgb(250, 84, 28)', num: 250 },
        //     { color: 'rgb(255, 122, 69)', num: 500 },
        //     { color: 'rgb(255, 156, 110)', num: 750 },
        //     { color: 'rgb(255, 187, 150)', num: 1000 },
        //     { color: 'rgb(255, 242, 232)', num: null },
        //   ],
        //   timeType: [
        //     { name: '1h', value: 1 },
        //     { name: '3h', value: 3 },
        //     { name: '6h', value: 6 },
        //     { name: '12h', value: 12 },
        //     { name: '24h', value: 24 },
        //     { name: '48h', value: 48 },
        //     { name: '72h', value: 72 },
        //   ],
        // },
      ],
      menus2: [
        {
          id: 9,
          name: '可燃物(MC)',
          title: '可燃物含水率(%)',
          img: require('./img/krw.svg'),
          selImg: require('./img/selkrw.svg'),
          layers: 'fph:gis_fzz',
          colors: [
            { color: 'rgba(219, 0, 0, 1)', num: 10 },
            { color: 'rgba(233, 162, 38, 1)', num: 15 },
            { color: 'rgba(255, 255, 151, 1)', num: 20 },
            { color: 'rgba(103, 219, 255, 1)', num: 25 },
            { color: 'rgba(108, 167, 252, 1)', num: 30 },
            { color: 'rgba(181, 207, 246, 1)', num: null },
          ],
        },
      ],
      menus3: [
        {
          id: 10,
          name: '等级预报',
          title: '危险等级',
          img: require('./img/djyb.svg'),
          selImg: require('./img/seldjyb.svg'),
          // layers: 'fph:gis_fireLevel',
          layers:'fph:gis_fire_level_change',
          colors: [
            { color: 'rgb(255, 255, 226)', num: '低' },
            { color: 'rgb(114, 223, 255)', num: '较低' },
            { color: 'rgb(255, 255, 0)', num: '较高' },
            { color: 'rgb(255, 173, 10)', num: '高' },
            { color: 'rgb(255, 0, 0)', num: '极高' },
          ],
          timeType: [
            { name: '未来24小时', value: 24 },
            { name: '未来48小时', value: 48 },
            { name: '未来72小时', value: 72 },
          ],
        },
        {
          id: 11,
          name: '预警信号',
          title: '预警信号',
          img: require('./img/yjxh.svg'),
          selImg: require('./img/selyjxh.svg'),
          layers: 'fph:gis_WarningSignal',
          colors: [
            { color: '#FFFFE2', num: '无' },
            { color: '#FFAD0A', num: '橙色预警' },
            { color: '#FF0000', num: '红色预警' },
          ],
        },
      ],
      menu4: [
        {
          id: 1,
          name: '底图',
          img: require('./img/dt.svg'),
          selImg: require('./img/dt.svg'),
        },
        {
          id: 2,
          name: '工具',
          img: require('./img/gj.svg'),
          selImg: require('./img/gj.svg'),
        },
      ],
      menu5: [
        {
          id: 3,
          name: '全屏',
          img: require('./img/qp.svg'),
          selImg: require('./img/qp.svg'),
        },
      ],
      dtArr: ['C'],
    }
  },
  methods: {
    initFeng(arr) {
      // 风场
      let that = this
      canvasWindLayer = new mars3d.layer.CanvasWindLayer({
        id: 'qxwd',
        worker: '/lib/mars3d/plugins/wind/windWorker.js', // 启用多线程模式，注释后是单线程模式(非必须)
        frameRate: 5, // 每秒刷新次数
        speedRate: 65, // 风前进速率
        particlesNumber: 10000,
        reverseY: true,
        maxAge: 120,
        lineWidth: 2,
        // 单颜色
        color: '#ffffff',
        // 多颜色
        // colors: ["rgb(0, 228, 0)", "rgb(256, 256, 0)", "rgb(256, 126, 0)", "rgb(256, 0, 0)", "rgb(153, 0, 76)", "rgb(126, 0, 35)"],
        // steps: [1.0, 2.0, 5.4, 7.9, 10.7, 13.8]
      })
      mapBg.addLayer(canvasWindLayer)
      var dongnanWindData = that.convertWindData(arr)
      canvasWindLayer.data = dongnanWindData
    },
    convertWindData(arr) {
      const arrU = []
      const arrV = []

      let xmin = arr[0].lng
      let xmax = arr[0].lng
      let ymin = arr[0].lat
      let ymax = arr[0].lat

      // 风向是以y轴正方向为零度顺时针转，0度表示北风。90度表示东风。
      // u表示经度方向上的风，u为正，表示西风，从西边吹来的风。
      // v表示纬度方向上的风，v为正，表示南风，从南边吹来的风。
      for (let i = 0, len = arr.length; i < len; i++) {
        const item = arr[i]

        if (xmin > item.lng) {
          xmin = item.lng
        }
        if (xmax < item.lng) {
          xmax = item.lng
        }
        if (ymin > item.lat) {
          ymin = item.lat
        }
        if (ymax < item.lat) {
          ymax = item.lat
        }

        // let d = (mars3d.WindUtil.getDirection(item.windUu, item.windVv)).toFixed(1)
        // const u = mars3d.WindUtil.getU(item.windSpeed, d)
        arrU.push(item.dataWindUu)

        // const v = mars3d.WindUtil.getV(item.windSpeed, d)
        arrV.push(item.dataWindVv)
      }

      const rows = this.getKeyNumCount(arr, 'lat') // 计算 行数
      const cols = this.getKeyNumCount(arr, 'lng') // 计算 列数

      return {
        xmin: xmin,
        xmax: xmax,
        ymax: ymax,
        ymin: ymin,
        rows: 20,
        cols: 79,
        udata: arrU, // 横向风速
        vdata: arrV, // 纵向风速
      }
    },
    getKeyNumCount(arr, key) {
      const obj = {}
      arr.forEach((item) => {
        obj[item[key]] = true
      })

      let count = 0
      for (const col in obj) {
        count++
      }
      return count
    },
    changeTools(obj) {
      if (obj.id == 2) {
        let opt = {
          name: '图上量算',
          icon: 'fa fa-calculator',
          uri: 'widgets/measure/widget.js',
        }
        mars3d.widget.activate(opt)
      }
      if (obj.id == 3) {
        let element = document.documentElement // 获取整个文档
        if (document.fullscreenElement) {
          document.exitFullscreen()
        } else {
          element.webkitRequestFullscreen()
        }
      }
    },
    onChangeGroup(a, b) {
      let basemaps = mapBg.getBasemaps()
      if (a.length >= 1) {
        this.dtArr = [a[a.length - 1]]
      } else {
        this.dtArr = []
      }
      if (this.dtArr.length == 0) {
        mapBg.basemap = null
        return
      }
      if (this.dtArr[0] == 'A') {
        let foundItem = basemaps.find((item) => item.name === '黑色底图')
        mapBg.basemap = foundItem
      } else if (this.dtArr[0] == 'B') {
        let foundItem = basemaps.find((item) => item.name === '天地图电子')
        mapBg.basemap = foundItem
      } else if (this.dtArr[0] == 'C') {
        let foundItem = basemaps.find((item) => item.name === '天地图影像')
        mapBg.basemap = foundItem
      } else {
      }
      var flag = mapBg.getLayerById('qxwd')
        if (flag) {
          flag.show = false
          flag.destroy()
        }
        arrTileLayers.map((item) => {
        mapBg.removeLayer(item, true)
      })
      this.detailStatus = false
        graphicLayerBg.clear()
        graphicLayerbill.clear()
        this.selMenu = {}
    },
    ...mapActions(['Logout']),
    handleLogout() {
      const that = this

      this.$confirm({
        title: '提示',
        content: '真的要注销登录吗 ?',
        onOk() {
          return that
            .Logout({})
            .then(() => {
              // update-begin author:scott date:20211223 for:【JTC-198】退出登录体验不好
              //that.$router.push({ path: '/user/login' });
              window.location.reload()
              // update-end author:scott date:20211223 for:【JTC-198】退出登录体验不好
            })
            .catch((err) => {
              that.$message.error({
                title: '错误',
                description: err.message,
              })
            })
        },
        onCancel() {},
      })
    },
    Togzt() {
      this.$router.push('/fireFactor')
    },
    getAvatar() {
      let src = Vue.ls.get(USER_INFO)
      if (src) {
        return src.avatar
      } else {
        return require('./img/ava.svg')
      }
    },
    getName() {
      let src = Vue.ls.get(USER_INFO)
      if (src) {
        return src.realname
      }
    },
    ToLogin() {
      this.$router.push('/user/login')
    },
    changeBotstaus() {
      this.botStatus = false
    },
    onChangeVlaue(e) {
      graphicLayerBg.clear()
      if (this.isShow.value) {
        this.addPoint()
      } else {
        graphicLayerBg.clear()
      }
    },
    onChangeColor(e) {
      if (this.isShow.color) {
        if(this.selMenu.id==10){
          this.selTime('回显')
          return
        }
        var flag = mapBg.getLayerById('qxwd')
        if (flag) {
          flag.show = true
        }
      } else {
        var flag = mapBg.getLayerById('qxwd')
        // mapsqx.off('click', this.clickmap)
        if (flag) {
          flag.show = false
        }
      }
    },
    // changeLdTYpe(type) {
    //   this.ldparams.dataType = type
    //   this.$refs.ldTimes.initStatus()
    //   this.getLD(1)
    // },
    datefor(datetimeStr) {
      // 提取年份、月份、日期、小时和分钟
      const year = datetimeStr.substring(0, 4) // 2025
      const month = datetimeStr.substring(4, 6) // 04
      const day = datetimeStr.substring(6, 8) // 14
      const hour = datetimeStr.substring(8, 10) // 13
      const minute = datetimeStr.substring(10, 12) // 30

      // 格式化输出
      const dateFormatted = `${month}/${day}` // 04/14
      const timeFormatted = `${hour}:${minute}` // 13:30
      return {
        // date: dateFormatted,
        time: timeFormatted,
      }
    },
    chengLdTU(old, index) {
      if (old == -1) {
      } else {
        const layer1 = arrTileLayers[old]
        if (layer1) {
          layer1.alpha = 0
        }
      }
      const layer2 = arrTileLayers[index]
      if (layer2) {
        layer2.alpha = 1
      }
    },
    getLD(num) {
      arrTileLayers.map((item) => {
        mapBg.removeLayer(item)
      })
      arrTileLayers = []
      let par = {
        dataType: this.querParam.timeType,
        startTime: moment().format('YYYYMMDD') + '0000',
        endTime: moment().format('YYYYMMDD') + '2359',
      }
      getAction('/fgfws-factor-module/weather/weather2/radarsk', par).then((res) => {
        let obj = JSON.parse(res.result)
        // let host = obj.host.replace('http', 'https')
        let host = obj.host.replace('http://bizoss.mojicb.com', 'http://58.144.147.215:90')
        let arr = []
        // 获取对象的键并排序
        const sortedKeys = Object.keys(obj.values).sort((a, b) => {
          return a - b
        })
        // 根据排序后的键构建一个新的对象
        const sortedObj = {}
        sortedKeys.forEach((key) => {
          sortedObj[key] = obj.values[key]
        })
        let times = {
          hours: [],
          date: moment().format('MM/DD'),
        }
        Object.entries(sortedObj).forEach(([key, value]) => {
          times.hours.push({ ...this.datefor(key), img: host + value })
        })
        arr.push(times)
        this.$refs.ldTimes.getHourlyData(arr)

        for (let i = 0, len = times.hours.length; i < len; i++) {
          const tileLayer = new mars3d.layer.ImageLayer({
            url: times.hours[i].img,
            rectangle: { xmin: 63.8148899733, xmax: 143.536486117, ymin: 12.7700338517, ymax: 56.3833398551 },
            crs: mars3d.CRS.EPSG3857,
            alpha: 0,
          })
          mapBg.addLayer(tileLayer)
          arrTileLayers.push(tileLayer)
        }
        // console.log(JSON.parse(res.result))
      })
    },
    changeArea(num) {
      this.querParam.stationDeed = num
      this.getData()
    },
    changeTimes(time) {
      this.currentTime = time
      this.getData()
    },
    changeTimeType(obj) {
      // this.currentTime = moment().format('YYYY-MM-DD HH')+':00:00'
      this.querParam.timeType = obj.value
      if (this.selMenu.name == '雷达') {
        this.$refs.ldTimes.initStatus()
        this.getLD()
        return
      }
      if (this.selMenu.name == '降水' || this.selMenu.name == '辐射') {
      } else {
        if (this.querParam.timeType == 1) {
          this.currentTime = moment().format('YYYY-MM-DD HH') + ':00:00'
        }
        if (this.querParam.timeType == '最高' || this.querParam.timeType == '最低') {
          this.currentTime = moment().format('YYYY-MM-DD')
        }
      }
      if(this.selMenu.id==10){
        this.hisParam.activeTime='08'
      }
      this.getData()

    },
    changeMenu(obj) {
      this.querParam.date = new Date()
      graphicLayerbill.clear()
      graphicLayerBg.clear()
      this.detailStatus = false
      this.timeData.dateHasRecord=null //等级预报里面没有数据,查找最近的有发预报的日子

      // 重置风力数据相关变量
      if (obj.name === '风力') {
        this.windData = []
        this.filteredWindData = []
        if (mapBg) {
          this.currentMapLevel = mapBg.camera.level || 0
        } else {
          this.currentMapLevel = 0
        }
      }

      if (
        obj.name == '无雨日' ||
        obj.name == '辐射' ||
        obj.name == '可燃物(MC)' ||
        obj.name == '风力' ||
        obj.name == '湿度' ||
        obj.name == '气压' ||
        obj.name == '雷达'
      ) {
        let token = Vue.ls.get(ACCESS_TOKEN)
        if (!token) {
          this.$message.warning('请登录！')
          return
        }
      }
      arrTileLayers.map((item) => {
        mapBg.removeLayer(item, true)
      })
      if (obj.id === this.selMenu.id) {
        var flag = mapBg.getLayerById('qxwd')
        if (flag) {
          flag.show = false
          flag.destroy()
        }
        graphicLayerBg.clear()
        this.selMenu = {}
        return
      }
      this.selMenu = obj
      if (obj.timeType) {
        this.querParam.timeType = obj.timeType[0].value
      } else {
        this.querParam.timeType = null
      }
      if (obj.id == 6) {
        var flag = mapBg.getLayerById('qxwd')
        if (flag) {
          flag.show = false
          flag.destroy()
        }
        graphicLayerBg.clear()
        this.getLD()
        return
      }
      if (obj.name == '等级预报') {
        this.currentTime = moment().format('YYYY-MM-DD') + ' 08:00:00'
      } else if (obj.name == '预警信号') {
        this.currentTime = moment().format('YYYY-MM-DD HH') + ':00:00'
      }else if (obj.id == 9) {
        console.log(11111111111111111111111)
        this.currentTime = (moment().subtract(1, 'hours')).format('YYYY-MM-DD HH') + ':00:00'
      } else {
        this.currentTime = moment().format('YYYY-MM-DD HH') + ':00:00'
      }
      this.getData()
    },
    isEmptyResponse(response) {
      // 检查response是否存在且包含result字段
      if (!response || typeof response !== 'object') {
        return true;
      }
      // 检查result是否为数组且长度为0
      if (Array.isArray(response.result) && response.result.length === 0) {
        return true;
      }
      return false;
    },
    getYjxh() {},
    getData() {
      let shadow = layer.load(0, {
        shade: [0.5, '#000'],
        content: '数据加载中,请稍后...',
      })

      var flag = mapBg.getLayerById('qxwd')
      if (flag) {
        flag.show = false
        flag.destroy()
      }
      let par = {
        time: this.currentTime,
        sysOrgCode: Vue.ls.get(USER_INFO) ? Vue.ls.get(USER_INFO).orgCode : 'A01',
        dataSource: '-1',
        factor: this.selMenu.name,
        stationDeed: this.querParam.stationDeed,
      }

      if (this.selMenu.name == '降水') {
        par.timeLevel = this.querParam.timeType
      }
      if (this.querParam.timeType == '最高') {
        par.numState = 1
        par.time = moment(this.currentTime).format('YYYY-MM-DD')
      }
      if (this.querParam.timeType == '最低') {
        par.numState = 2
        par.time = moment(this.currentTime).format('YYYY-MM-DD')
      }
      let url
      if (this.selMenu.name == '预警信号') {
        url = 'fgfws-factor-module/warningSignal/warningSignal/pagelist'
        getAction(url, par)
          .then((res) => {
            layer.close(shadow)
            // console.log("res.result:"+res.result)
            if (this.isEmptyResponse(response)) {
              console.log("返回结果为空");
              this.$message.warning("当前时间没有发布预警信号")
            } else {
              console.log("返回结果不为空");
              this.pointData = res.result
              this.addPoint(res.result)
              this.addWmsLayer()
            }
          })
          .catch(() => {
            layer.close(shadow)
          })
      } else if (this.selMenu.name == '等级预报') {
        let pars = {
        time:par.time.substr(0,10),
        timeRange:this.querParam.timeType,
        code:Vue.ls.get(USER_INFO) ? Vue.ls.get(USER_INFO).orgCode : 'A01'
      }
      getAction('/fgfws-factor-module/tedFireNotice/tedFireNotice/getHistoryTimeRange',pars).then(res=>{
        layer.close(shadow)
        console.log('getHistoryTimeRange:{}',res)
        this.timeData = res.result?res.result[0]:{}
        // this.timeData.date = moment().format('MM/DD')
        const hours = this.timeData;
        console.log('hours:{}',hours)
        let lastValidHour = null;
        //找到最近一条的数据并显示.
        for (const [hour, isAvailable] of Object.entries(hours)) {
          if (hour !== "date" && isAvailable) {
            const hourNum = parseInt(hour);
            if (lastValidHour === null || hourNum > lastValidHour) {
              lastValidHour = hourNum;
            }
          }
        }
        console.log("Last non-false hour:", lastValidHour);
        this.selTime(lastValidHour);

        this.topTitle.lastValidHour = lastValidHour;

        // this.addWmsLayer()
      }).catch(() => {
            layer.close(shadow)
          })
      } else if (this.selMenu.name == '可燃物(MC)') {
        url = '/fgfws-factor-module/weather/weather/getQxCombustible'
        par.modelType = this.querParam.timeType
        par.stationType = 1
        postAction(url, par)
          .then((res) => {
            console.log(res, '4===============可燃物')
            layer.close(shadow)
            this.pointData = res.result
            let iKrwCount = 0
            this.pointData.forEach(item => {
              if (item.dataFzz === null || item.dataFzz === undefined) {
                iKrwCount++;
                console.log(`点位ID ${item.stationId || '未知'}: 可燃物含水率为空值`);
                return;
              }
              if (item.dataFzz === 0) {
                iKrwCount++;
                console.log(`点位ID ${item.stationId || '未知'}: 可燃物含水率为0`);
                return;
              }
            })
            if(iKrwCount > 10 && type == '可燃物(MC)')
            {
              this.$message.info("未获取到数据")
              return
            }
            this.addPoint(res.result)
            this.addWmsLayer()
          })
          .catch(() => {
            // layer.close(shadow)
          })
      } else {
        url = '/fgfws-factor-module/weather/weather/getQxProfessional'
        postAction(url, par)
          .then((res) => {
            layer.close(shadow)
            this.pointData = res.result
            this.addPoint(res.result)
            if (this.selMenu.name == '风力') {
              res.result.forEach(item=>{
                console.log(item.source);

              })
              // 存储原始风力数据
              this.windData = res.result
              // 根据当前地图层级过滤数据
              this.filterWindDataByLevel()
              // 使用过滤后的数据
              this.addPoint(this.filteredWindData)
              this.initFeng(res.result)
            } else {
              this.addWmsLayer()
            }
          })
          .catch(() => {
            layer.close(shadow)
          })
      }
      this.topLabel(2)
    },
    selTime(time){
      var flag = mapBg.getLayerById('qxwd')
      if (flag) {
        flag.destroy()
      }
      if(time=='回显'){
        if(!this.timeData[this.hisParam.activeTime*1]){
          this.$message.warning('暂未发布！')
          return
        }
      }else{
        this.hisParam.activeTime = time
        this.topLabel(2)
        if(!this.timeData[time*1]){
          this.$message.warning('暂未发布！')
          return
        }
      }

      let times = moment().format("YYYY-MM-DD")+' '+this.hisParam.activeTime+':00:00'
      console.log('获得地图的时间', this.timeData.dateHasRecord)
      if(this.timeData.dateHasRecord != null || this.timeData.dateHasRecord != undefined){
        times = this.timeData.dateHasRecord+' '+ this.hisParam.activeTime+':00:00'
      }
      var cql = `level_time = '${times}' and type = '2' and sysOrgCode like '${Vue.ls.get(USER_INFO)?Vue.ls.get(USER_INFO).orgCode:'A01'}%' and model = ${this.querParam.timeType}`
      var tileLayer = new mars3d.layer.WmsLayer({
        id: 'qxwd',
        url: 'http://58.144.147.215:90/geoservers/geoserver/fph/wms',
        layers: 'fph:gis_fire_level_change',
        parameters: {
          transparent: true,
          format: 'image/png',
          cql_filter: cql,
        },
        zIndex: 1,
        getCapabilities: false,
        enablePickFeatures: false,
        popup: false,
        show: true,
      })
      mapBg.addLayer(tileLayer)
    },
    addWmsLayer() {
      var layers
      if (this.querParam.timeType == '最高') {
        layers = this.selMenu.maxLayers
      } else if (this.querParam.timeType == '最低') {
        layers = this.selMenu.minLayers
      } else {
        layers = this.selMenu.layers
      }
      var cql = `sysOrgCode like '${Vue.ls.get(USER_INFO)?Vue.ls.get(USER_INFO).orgCode:'A01'}%' and type = '${this.selMenu.name =="可燃物(MC)"?1:2}' and level_time='${this.currentTime}' and region like '${this.querParam.stationDeed}%'`
      if (this.selMenu.name == '降水' || this.selMenu.name == '等级预报') {
        cql = cql + ` and type = '2' and model = '${this.querParam.timeType}'`
      }
      if(this.selMenu.name=='等级预报'){
        let time = moment().format("YYYY-MM-DD")+' '+this.hisParam.activeTime+':00:00'
        cql = `level_time = '${time}' and type = '2' and sysOrgCode like '${Vue.ls.get(USER_INFO)?Vue.ls.get(USER_INFO).orgCode:'A01'}%' and model = ${this.querParam.timeType}`
      }
      // if (this.selMenu.name == '等级预报') {
      //   cql = cql + ` and model = ${this.querParam.timeType}`
      // }
      var tileLayer = new mars3d.layer.WmsLayer({
        id: 'qxwd',
        url: 'http://58.144.147.215:90/geoservers/geoserver/fph/wms',
        layers: layers,
        parameters: {
          transparent: true,
          format: 'image/png',
          cql_filter: cql,
        },
        getCapabilities: false,
        enablePickFeatures: false,
        popup: false,
        show: true,
        zIndex: 17,
        flyTo: false,
      })
      mapBg.addLayer(tileLayer)
    },
    addPoint() {
      graphicLayerBg.clear()
      if (this.selMenu.name == '风力') {
        // 使用过滤后的风力数据
        const dataToUse = this.filteredWindData.length > 0 ? this.filteredWindData : this.pointData
        dataToUse.map((item) => {
          this.addPoints(item)
        })
      } else if (this.selMenu.name == '预警信号') {
        this.pointData.map((item) => {
          this.addPointYjxh(item)
        })
      } else if (this.selMenu.name == '等级预报') {
        this.pointData.map((item) => {
          this.addPointDjyb(item)
        })
      } else {
        this.pointData.map((item) => {
          this.addLabel(item)
        })
      }
    },
    addPointDjyb(obj) {
      let str
      switch (obj.dataFire) {
        case '一':
          str = '低'
          break
        case '二':
          str = '较低'
          break
        case '三':
          str = '较高'
          break
        case '四':
          str = '高'
          break
        case '五':
          str = '极高'
          break
        default:
          break
      }
      const graphics = new mars3d.graphic.LabelPrimitive({
        name: '贴地文字',
        position: new mars3d.LngLatPoint(obj.lng, obj.lat),
        style: {
          text: str,
          font_size: 12,
          font_weight: 'bold',
          color: 'black',
          outline: true,
          outlineColor: 'white',
          clampToGround: false,
          distanceDisplayCondition: true,
          distanceDisplayCondition_near: 0,
          distanceDisplayCondition_far: 109348.2,
        },
        attr: { data: obj },
      })
      graphicLayerBg.addGraphic(graphics)
    },
    addLabel(obj) {
      let str
      switch (this.selMenu.name) {
        case '降水':
          str = obj.rain + 'mm'
          break
        case '气温':
          str = obj.temp + '℃'
          break
        case '湿度':
          str = obj.humidity + '%'
          break
        case '气压':
          str = obj.pressure + 'hpa'
          break
        case '辐射':
          str = obj.zfs + 'W/m2'
          break
        case '无雨日':
          str = obj.noraindays + ''
          break
        case '可燃物(MC)':
          str = obj.dataFzz + '%'
          break
        default:
          break
      }
      const graphics = new mars3d.graphic.LabelPrimitive({
        name: '贴地文字',
        position: new mars3d.LngLatPoint(obj.lng, obj.lat),
        style: {
          text: str,
          font_size: 12,
          font_weight: 'bold',
          color: 'black',
          outline: true,
          outlineColor: 'white',
          clampToGround: false,
          distanceDisplayCondition: true,
          distanceDisplayCondition_near: 0,
          distanceDisplayCondition_far: 109348.2,
        },
        attr: { data: obj },
      })
      graphicLayerBg.addGraphic(graphics)
    },
    addPoints(obj) {
      let img
      let index
      let arr = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
      if (obj.windSpeed >= 0 && obj.windSpeed < 2) {
        index = 1
      } else if (obj.windSpeed >= 2 && obj.windSpeed < 3) {
        index = 2
      } else if (obj.windSpeed >= 3 && obj.windSpeed < 4) {
        index = 3
      } else if (obj.windSpeed >= 4 && obj.windSpeed < 5) {
        index = 4
      } else if (obj.windSpeed >= 5 && obj.windSpeed < 6) {
        index = 5
      } else if (obj.windSpeed >= 6 && obj.windSpeed < 7) {
        index = 6
      } else if (obj.windSpeed >= 7 && obj.windSpeed < 8) {
        index = 7
      } else if (obj.windSpeed >= 8 && obj.windSpeed < 9) {
        index = 8
      } else if (obj.windSpeed >= 9 && obj.windSpeed < 10) {
        index = 9
      } else if (obj.windSpeed >= 10 && obj.windSpeed < 11) {
        index = 10
      } else {
      }

      switch (obj.windDir) {
        case '东风':
          img = require(`./img/风/${obj.windDir}/${index}.svg`)
          break
        case '南风':
          img = require(`./img/风/${obj.windDir}/${index}.svg`)
          break
        case '西风':
          img = require(`./img/风/${obj.windDir}/${index}.svg`)
          break
        case '北风':
          img = require(`./img/风/${obj.windDir}/${index}.svg`)
          break
        case '东南风':
          img = require(`./img/风/${obj.windDir}/${index}.svg`)
          break
        case '东北风':
          img = require(`./img/风/${obj.windDir}/${index}.svg`)
          break
        case '西南风':
          img = require(`./img/风/${obj.windDir}/${index}.svg`)
          break
        case '西北风':
          img = require(`./img/风/${obj.windDir}/${index}.svg`)
          break

        default:
          break
      }
      const graphic = new mars3d.graphic.BillboardPrimitive({
        position: new mars3d.LngLatPoint(obj.lng, obj.lat),
        style: {
          image: img,
          horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          // distanceDisplayCondition:true,
          // distanceDisplayCondition_far:80000,
          // distanceDisplayCondition_near:0,
          label: {
            text: obj.windSpeed + 'm/s',
            font_size: 12,
            font_weight: 'bold',
            color: 'black',
            outline: true,
            outlineWidth: 20,
            outlineColor: 'white',
            clampToGround: false,
            pixelOffset: new Cesium.Cartesian2(0, -30), // 偏移量
            distanceDisplayCondition: true,
            distanceDisplayCondition_near: 0,
            distanceDisplayCondition_far: 109348.2,
          },
        },
        attr: { data: obj },
      })
      graphicLayerBg.addGraphic(graphic)
    },
    addPointYjxh(obj) {
      let img
      var label
      switch (obj.grade) {
        case '极度危险':
          img = require('./img/5.svg')
          label = '红色预警'
          obj.signalLevel = 4
          break
        case '高度危险':
          img = require('./img/3.svg')
          label = '橙色预警'
          obj.signalLevel = 3
          break

        default:
          break
      }
      const graphic = new mars3d.graphic.BillboardPrimitive({
        position: new mars3d.LngLatPoint(obj.lng, obj.lat),
        style: {
          image: img,
          horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          width: 70,
          height: 35,
          label: {
            text: label,
            font_size: 12,
            font_weight: 'bold',
            color: 'black',
            outline: true,
            outlineWidth: 20,
            outlineColor: 'white',
            clampToGround: false,
            pixelOffset: new Cesium.Cartesian2(0, -60), // 偏移量
            distanceDisplayCondition: true,
            distanceDisplayCondition_near: 0,
            distanceDisplayCondition_far: 109348.2,
          },
        },
        attr: { data: obj },
      })
      graphicLayerBg.addGraphic(graphic)
    },
    async clickmap(point) {
      let that = this
      // const cartesian = event.cartesian
      // const point = mars3d.LngLatPoint.fromCartesian(cartesian)
      let timelevel = null
      let modelType = null
      if (this.selMenu.name == '降水' || this.selMenu.name == '辐射') {
        timelevel = this.querParam.timeType
      }
      if (this.selMenu.name == '等级预报') {
        modelType = this.querParam.timeType
      }
      let par = {
        lng: point.lng,
        lat: point.lat,
        time: moment(this.currentTime).format('YYYY-MM-DD HH') + ':00:00',
        timeLevel: timelevel,
        factor: this.selMenu.name,
        modelType: modelType,
      }
      if(par.factor === "等级预报"){
        par.factor = "火险等级"
        par.timeLevel = modelType
      }
      //获取最近检查站的天气 小地名
      let res = await getAction('/fgfws-factor-module/weather/weather/findQxByCoordinates?dataType=2', par)
      if (res.code == 200) {
        this.besData = res.result ? res.result : { addressAndOrgCodeVO: {} }
      } else {
        this.$message.warning(res.message)
        this.besData = { addressAndOrgCodeVO: {} }
        // return
      }
      await this.addDemoGraphic1(par)
    },
    addDemoGraphic1(par) {
      graphicLayerbill.clear()
      let that = this
      const graphic = new mars3d.graphic.BillboardEntity({
        id: 'billqx',
        position: [par.lng, par.lat],
        style: {
          image: require('./img/bill.png'),
          horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
        },
      })
      graphicLayerbill.addGraphic(graphic) // 还可以另外一种写法: graphic.addTo(graphicLayer)
      let value
      switch (this.selMenu.name) {
        case '气温':
          value = '气温：' + (that.besData.temp ? that.besData.temp : 0) + '℃'
          break
        case '湿度':
          value = '湿度：' + (that.besData.humidity ? that.besData.humidity : 0) + '%'
          break
        case '风力':
          value = '风速：' + (that.besData.windSpeed ? that.besData.windSpeed : 0) + 'm/s'
          break
        case '降水':
          value = '降水：' + (that.besData.rain ? that.besData.rain : 0) + 'mm'
          break
        case '气压':
          value = '气压：' + (that.besData.pressure ? that.besData.pressure : 0) + 'hpa'
          break
        case '辐射':
          value = '辐射：' + (that.besData.zfs ? that.besData.zfs : 0) + 'w/㎡'
          break
        case '可燃物(MC)':
          value = '可燃物：' + (that.besData.dataFzz ? that.besData.dataFzz : 0) + '%'
          break
        case '无雨日':
          value = '无雨日：' + (that.besData.noraindays ? that.besData.noraindays : 0)
          break
        case '等级预报':
          value = '火险等级：' + (that.besData.dataFire ? that.besData.dataFire : '') + '级'
          break
        default:
          break
      }
      if (value) {
      } else {
        value = '0'
      }
      const inthtml = `<div>
        <div style='font-size: 14px;margin-bottom:9px;'>${
          this.besData.addressAndOrgCodeVO.address ? this.besData.addressAndOrgCodeVO.address : '暂无数据'
        }</div>
          <div style='display:flex;width: 100%;justify-content: space-between;align-items: center;'>
            <span style='font-size: 16px;font-weight:bold;margin-right:5px;' id='typeValue'>${
              value == 0 ? '0' : value
            }</span>
            <img id="imgselec" style='cursor: pointer;' src=${require('./img/jiantou.svg')} />
          </div>
        </div>`

      graphic.on(mars3d.EventType.popupOpen, function (event) {
        const container = event.container // popup对应的DOM
        const btnDetails = container.querySelector('#imgselec')
        if (btnDetails) {
          btnDetails.addEventListener('click', (e) => {
            that.botStatus = true
          })
        }
      })

      graphic
        .bindPopup(inthtml, {
          // offsetY: -5,
          closeOnClick: false,
          closeButton: false,
          horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          clampToGround: true,
          minWidth: 80,
        })
        .openPopup()

      // 刷新局部DOM,不影响popup面板的其他控件操作
      return
      graphic.on(mars3d.EventType.postRender, function (event) {
        const containers = event.container // popup对应的DOM
        const tdTime = containers.querySelector('#typeValue')
        if (tdTime) {
          var values
          switch (that.selmenu) {
            case 1:
              values = '气温：' + (that.besData.temp ? that.besData.temp : 0) + '℃'
              break
            case 2:
              values = '湿度：' + (that.besData.humidity ? that.besData.humidity : 0) + '%'
              break
            case 3:
              values = '风速：' + (that.besData.windSpeed ? that.besData.windSpeed : 0) + 'm/s'
              break
            case 4:
              values = '降水：' + (that.besData.rain ? that.besData.rain : 0) + 'mm'
              break
            case 5:
              values = '气压：' + (that.besData.pressure ? that.besData.pressure : 0) + 'hpa'
              break
            case 6:
              values = 0
              break
            case 7:
              values = 0
              break
            case 8:
              values = '无雨日：' + (that.besData.noraindays ? that.besData.noraindays : 0)
              break
            default:
              break
          }
          if (!that.selmenu) {
            switch (that.querParam.sources) {
              case '气温':
                values = '气温：' + (that.besData.temp ? that.besData.temp : 0) + '℃'
                break
              case '湿度':
                values = '湿度：' + (that.besData.humidity ? that.besData.humidity : 0) + '%'
                break
              case '风力':
                values = '风速：' + (that.besData.windSpeed ? that.besData.windSpeed : 0) + 'm/s'
                break
              case '降水':
                values = '降水：' + (that.besData.rain ? that.besData.rain : 0) + 'mm'
                break
              case '气压':
                values = '气压：' + (that.besData.pressure ? that.besData.pressure : 0) + 'hpa'
                break
              case '辐射':
                values = '辐射：' + (that.besData.zfs ? that.besData.zfs : 0) + 'w/㎡'
                break
              case 6:
                values = 0
                break
              case 7:
                values = 0
                break
              case '无雨日':
                values = '无雨日：' + (that.besData.noraindays ? that.besData.noraindays : 0)
                break
              default:
                break
            }
          }
          tdTime.innerHTML = values == 0 ? '0' : values
        }
      })
    },
    onMapload(map) {
      let that = this
      mapBg = map
      graphicLayerbill = new mars3d.layer.GraphicLayer({})
      mapBg.addLayer(graphicLayerbill)
      graphicLayerBg = new mars3d.layer.GraphicLayer({})
      mapBg.addLayer(graphicLayerBg)

      // 添加地图缩放监听
      mapBg.on(mars3d.EventType.wheel, function (event) {
        that.onMapZoomChange(event.target.level)
      })

      graphicLayerBg.on(mars3d.EventType.click, function (event) {
        let obj = event.graphic.attr.data
        let param = {
          lng: obj.lng,
          lat: obj.lat,
        }
        if (that.selMenu.name == '预警信号') {
          graphicLayerbill.clear()
          // 添加安全检查，避免substring错误
          if (obj.warningDes && typeof obj.warningDes === 'string') {
            const index = obj.warningDes.indexOf('经综合研判')
            if (index !== -1) {
              obj.warningDes = obj.warningDes.substring(index, obj.warningDes.length)
            }
          }
          that.detailData = obj
          that.detailData.defenseGuidelines = obj.warningDes.substring(
            obj.warningDes.indexOf('响应措施')+5,obj.warningDes.length)
          that.detailData.warningDes = obj.warningDes.substring(
            0, obj.warningDes.indexOf('响应措施'))
          that.detailStatus = true
        } else {
          that.clickmap(param)
        }
      })
      mapBg.on('click', function (event) {
        if (!event.graphic) {
          that.botStatus = false
          that.detailStatus = false
          graphicLayerbill.clear()
        }
      })
      this.changeMenu(this.menus3[0])
    },
    topLabel(num) {
      // 创建一个表示特定日期时间的Date对象（2024年9月2日15:00:00）
      const specificDate = moment(this.currentTime, 'YYYY-MM-DD HH:mm:ss')
      // 创建一个表示当前日期时间的Date对象
      const currentDate = moment().format('yyyy-MM-DD HH') + ':00:00'
      // 比较特定日期和当前日期
      let str
      if (specificDate.isAfter(currentDate)) {
        str = '预报'
      } else if (specificDate.isBefore(currentDate)) {
        str = '实况'
      } else {
        str = '实况'
      }
      if (num == 2) {
        if (this.selMenu.name == '降水') {
          if (str == '预报') {
            this.topTitle.label = this.querParam.timeType + 'h' + this.selMenu.name + str
            this.topTitle.startTime = moment(this.currentTime).format('yyyy-MM-DD HH') + ':00'
            this.topTitle.endTime = specificDate.add(this.querParam.timeType, 'hours').format('YYYY-MM-DD HH') + ':00'
          } else {
            this.topTitle = {
              label: this.querParam.timeType + 'h' + this.selMenu.name + str,
              startTime: specificDate.subtract(this.querParam.timeType, 'hours').format('YYYY-MM-DD HH') + ':00',
              endTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
            }
          }
        }
        if (this.selMenu.name == '气温') {
          if (this.querParam.timeType == '1') {
            if (str == '预报') {
              this.topTitle.label = this.querParam.timeType + this.selMenu.name + str
              this.topTitle.startTime = moment(this.currentTime).format('yyyy-MM-DD HH') + ':00'
              this.topTitle.endTime = specificDate.add(1, 'hours').format('YYYY-MM-DD HH') + ':00'
            } else {
              this.topTitle = {
                label: '逐小时气温' + str,
                startTime: specificDate.subtract(1, 'hours').format('YYYY-MM-DD HH') + ':00',
                endTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
              }
            }
          } else {
            this.topTitle = {
              label: this.querParam.timeType + '气温' + str,
              startTime: moment(this.currentTime).format('yyyy-MM-DD'),
            }
          }
        }
        if (this.selMenu.name == '风力') {
          if (str == '预报') {
            this.topTitle.label = '逐小时风速' + str
            this.topTitle.startTime = moment(this.currentTime).format('yyyy-MM-DD HH') + ':00'
            this.topTitle.endTime = specificDate.add(1, 'hours').format('YYYY-MM-DD HH') + ':00'
          } else {
            this.topTitle = {
              label: '逐小时风速' + str,
              startTime: specificDate.subtract(1, 'hours').format('YYYY-MM-DD HH') + ':00',
              endTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
            }
          }
        }
        if (this.selMenu.name == '无雨日') {
          if (str == '预报') {
            this.topTitle.label = '无雨日' + str
            this.topTitle.startTime = moment(this.currentTime).format('yyyy-MM-DD HH') + ':00'
            this.topTitle.endTime = specificDate.add(1, 'hours').format('YYYY-MM-DD HH') + ':00'
          } else {
            this.topTitle = {
              label: '无雨日' + str,
              startTime: specificDate.subtract(1, 'hours').format('YYYY-MM-DD HH') + ':00',
              endTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
            }
          }
        }
        if (this.selMenu.name == '湿度') {
          if (this.querParam.timeType == '1') {
            if (str == '预报') {
              ;(this.topTitle.label = '逐小时湿度' + str),
                (this.topTitle.startTime = moment(this.currentTime).format('yyyy-MM-DD HH') + ':00')
              this.topTitle.endTime = specificDate.add(1, 'hours').format('YYYY-MM-DD HH') + ':00'
            } else {
              this.topTitle = {
                label: '逐小时湿度' + str,
                startTime: specificDate.subtract(1, 'hours').format('YYYY-MM-DD HH') + ':00',
                endTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
              }
            }
          } else {
            this.topTitle = {
              label: this.querParam.timeType + '湿度' + str,
              startTime: moment(this.currentTime).format('yyyy-MM-DD'),
            }
          }
        }
        if (this.selMenu.name == '气压') {
          if (this.querParam.timeType == '1') {
            if (str == '预报') {
              ;(this.topTitle.label = '逐小时气压' + str),
                (this.topTitle.startTime = moment(this.currentTime).format('yyyy-MM-DD HH') + ':00')
              this.topTitle.endTime = specificDate.add(1, 'hours').format('YYYY-MM-DD HH') + ':00'
            } else {
              this.topTitle = {
                label: '逐小时气压' + str,
                startTime: specificDate.subtract(1, 'hours').format('YYYY-MM-DD HH') + ':00',
                endTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
              }
            }
          } else {
            this.topTitle = {
              label: this.querParam.timeType + '气压' + str,
              startTime: moment(this.currentTime).format('yyyy-MM-DD'),
            }
          }
        }
        if (this.selMenu.name == '辐射') {
          if (str == '预报') {
            this.topTitle.label = this.querParam.timeType + 'h' + this.selMenu.name + str
            this.topTitle.startTime = moment(this.currentTime).format('yyyy-MM-DD HH') + ':00'
            this.topTitle.endTime = specificDate.add(this.querParam.timeType, 'hours').format('YYYY-MM-DD HH') + ':00'
          } else {
            this.topTitle = {
              label: this.querParam.timeType + 'h' + this.selMenu.name + str,
              startTime: specificDate.subtract(this.querParam.timeType, 'hours').format('YYYY-MM-DD HH') + ':00',
              endTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
            }
          }
        }
        if (this.selMenu.name == '可燃物(MC)') {
          if (str == '预报') {
            ;(this.topTitle.label = '逐小时可燃物含水率' + str),
              (this.topTitle.startTime = moment(this.currentTime).format('yyyy-MM-DD HH') + ':00')
            this.topTitle.endTime = specificDate.add(1, 'hours').format('YYYY-MM-DD HH') + ':00'
          } else {
            this.topTitle = {
              label: '逐小时可燃物含水率' + str,
              startTime: specificDate.subtract(1, 'hours').format('YYYY-MM-DD HH') + ':00',
              endTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
            }
          }
        }
        if (this.selMenu.name == '等级预报') {
          this.topTitle = {
            label: '未来' +this.querParam.timeType +'小时森林火险等级预报',
            startTime: moment().format("YYYY-MM-DD")+' '+this.hisParam.activeTime+':00',
            // endTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
          }
        }
        if (this.selMenu.name == '预警信号') {
          this.topTitle = {
            label: '森林火险预警信号',
            startTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
            // endTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
          }
        }
      }
      if (this.topTitle.startTime && this.topTitle.endTime) {
        let stdate = moment(this.topTitle.startTime)
        let endate = moment(this.topTitle.endTime)
        const sameDay = stdate.isSame(endate, 'day')
        if (sameDay) {
          this.topTitle.startTime = stdate.format('MM月DD日 HH时')
          this.topTitle.endTime = endate.format('HH时')
        } else {
          this.topTitle.startTime = stdate.format('MM月DD日 HH时')
          this.topTitle.endTime = endate.format('MM月DD日 HH时')
        }
      } else if (this.selMenu.name == '等级预报' || this.selMenu.name == '预警信号') {
        // 显示取回来的时间
        // if(this.topTitle.lastValidHour != null){
        const hours = this.timeData;
        let lastValidHour = null;
        //找到最近一条的数据并显示.
        for (const [hour, isAvailable] of Object.entries(hours)) {
          if (hour !== "date" && isAvailable) {
            const hourNum = parseInt(hour);
            if (lastValidHour === null || hourNum > lastValidHour) {
              lastValidHour = hourNum;
            }
          }
        }
        console.log('等级预报开始时间'+this.timeData.date + lastValidHour+'时')
        this.topTitle.startTime = this.timeData.date.replace('/','月') +'日 '+ lastValidHour+'时'
        // }else {
        //   let stdate = moment(this.topTitle.startTime)
        //   this.topTitle.startTime = stdate.format('MM月DD日 HH时')
        // }

      } else {
        let stdate = moment(this.topTitle.startTime)
        this.topTitle.startTime = stdate.format('MM月DD日')
      }
    },

    // 监听地图缩放事件
    onMapZoomChange(level) {
      if (this.selMenu.name === '风力' && mapBg) {
        // 使用传入的地图层级
        const currentLevel = level || mapBg.camera.level || 0

        // 当层级变化时更新显示
        if (this.currentMapLevel !== currentLevel) {
          this.currentMapLevel = currentLevel
          this.filterWindDataByLevel()
          // 重新绘制风力点
          graphicLayerBg.clear()
          this.addPoint(this.filteredWindData)
        }
      }
    },
    // 根据地图层级过滤风力数据
    filterWindDataByLevel() {
      if (!this.windData || this.windData.length === 0) {
        this.filteredWindData = []
        return
      }

      // 根据地图层级决定显示的数据
      if (this.currentMapLevel < 9) {
        // 低层级时，只显示source等于1的数据
        this.filteredWindData = this.windData.filter(item => {
          return item.source === 1
        })
      } else {
        // 高层级时，显示全部数据
        this.filteredWindData = this.windData
      }

      console.log('风力数据过滤结果:', {
        totalData: this.windData,
        filteredData: this.filteredWindData,
        mapLevel: this.currentMapLevel,
        sourceFilter: this.currentMapLevel < 9 ? 'source === 1' : '显示全部数据'
      })
    },
  },
  computed: {
    itemWidth() {
      return 100 / this.selMenu.colors.length + '%' // 计算每个项的宽度
    },

  },
  mounted() {
    console.log("page load success")
    // this.changeMenu(this.menus3[0]);
    //this.selMenu = this.menus3[0]; // 默认选中第一个菜单项"等级预报"
  }
}
</script>

<style lang="less" scoped>
.left-panel {
  position: absolute;
  left: 20px;
  top: 15px;
  width: 400px;
  height: calc(100% - 40px);
  display: flex;
  flex-direction: column;
  z-index: 10;
  gap:5px;
}

.right-panel {
  position: absolute;
  right: 20px;
  top: 15px;
  width: 430px;
  height: calc(100% - 40px);
  display: flex;
  flex-direction: column;
  z-index: 10;
  gap:5px;
}

.panel-item-top {
  height: 60%;
}
.panel-item-bottom {
  height: 40%;
}

.panel-item-top-right {
  height: 40%;
}

.panel-item-middle-right {
  height: 30%;
}

.panel-item-bottom-right {
  height: 30%;
}

.mapssty {
  height: calc(100% - 64px) !important;
}
.tipStyle {
  width: 72px;
  height: 97px;
  color: white;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  ::v-deep {
    .ant-checkbox-group {
      height: 100%;
    }
    .ant-row {
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: space-around;
    }
    .ant-checkbox-wrapper {
      color: white;
    }
  }
}
.mapindexunLogin{
  position: fixed !important;
  top: 0 !important;
  left: 0 !important;
  height: 100vh !important;
}
.mapindex {
  overflow: hidden;
  width: 100%;
  height: calc(100vh - 64px);
  position: relative;
  &-hisTimeline{
    height: 77px;
  padding: 5px 10px;
  width: 376px;
  position: absolute;
  z-index: 2;
  left: 4.5%;
  // transform: translateX(-50%);
  bottom: 40px;
  background: rgba(24, 24, 24, 0.75);
  display: flex;
  flex-direction: column;
  align-items: center;
  &-bot {
        height: 30px;
        display: flex;
        justify-content: center;
        align-items: center;
        color: white;
      }
  &-top {
    width: 100%;
        display: flex;
        height: 37px;
        align-items: center;
        > div {
          height: 100%;
          width: 25%;
          padding: 0 16px;
          display: flex;
          border-radius: 5px;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          color: white;
          font-size: 14px;
          line-height: 14px;
          cursor: pointer;
          > div {
            width: 33px;
            margin-top: 4px;
            height: 5px;
            border-radius: 100px;
            background: rgba(255, 255, 255, 0.2);
          }
          >.activediv{
            background: rgba(35, 114, 176, 1);
          }
          &:hover {
            background: rgba(255, 255, 255, 0.1);
          }
        }
      }
  }
  .toptis {
     position: absolute;
      z-index: 2;
      top: 0;
      height: 64px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
      padding: 0 20px;
      // background: #181818;
    &-login {
      cursor: pointer;
      > img {
        width: 87px;
      }
      &-logins {
        height: 40px;
        display: flex;
        > :first-child {
          // width: 78px;
          padding: 0 9px;
          display: flex;
          align-items: center;
          justify-content: center;

          > div {
            width: 20px;
            height: 20px;
            margin-right: 5px;
            background: url('./img/gzt.svg') no-repeat;
            background-size: cover;
          }
          &:hover {
            background: rgb(45, 91, 255);
            > div {
              background: url('./img/gzts.svg');
            }
          }
        }
        > div:nth-child(2) {
          margin: 0 9px;
          width: 137px;
          > img {
            width: 26px;
            height: 26px;
            border-radius: 50%;
          }
        }
        > :last-child {
          padding: 0 9px;
        }
        > div {
          color: white;
          height: 40px;
          border-radius: 6px;
          background: rgba(24, 24, 24, 0.75);
          backdrop-filter: blur(15px);
          display: flex;
          align-items: center;
          border: 1px solid rgba(255, 255, 255, 0.1);
          font-size: 16px;
          justify-content: center;
          > img {
            margin-right: 5px;
          }
        }
      }
    }
    &-logo {

      > img {
        width: 354px;
      }
    }
  }

  &-topContent {
    position: absolute;
    z-index: 2;
    top: 10.5%;
    left: 6%;
    text-shadow: 2px 2px rgba(0, 0, 0, 1);
    > :nth-child(1) {
      text-align: center;
      color: white;
      font-size: 28px;
      letter-spacing: 2px;
      font-weight: bold;
    }
    > :nth-child(2) {
      text-align: center;
      color: white;
      font-size: 18px;
      font-weight: bold;
    }
  }
  &-classfy {
    position: absolute;
    z-index: 5;
    width: 148px;
    top: 5%;
    left: 92px;
    height: 33px;
    background: rgba(24, 24, 24, 0.75);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 8px;
    display: flex;
    > :first-child {
      border-radius: 8px 0 0 8px;
    }
    > :last-child {
      border-radius: 0 8px 8px 0px;
    }
    > span {
      display: flex;
      cursor: pointer;
      width: 50%;
      justify-content: center;
      align-items: center;
      font-size: 14px;
      color: white;
    }
    > .activespan {
      background: #2d5bff;
      color: white;
    }
  }
  &-timeType {
    position: absolute;
    border-radius: 4px;
    left: 4.5%;
    bottom: 215px;
    width: 376px;
    min-height: 46px;
    background: rgba(24, 24, 24, 0.75);
    backdrop-filter: blur(15px);
    padding: 8px 8px;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-gap: 8px;
    > div {
      border-radius: 2px;
      cursor: pointer;
      background: rgba(255, 255, 255, 0.1);
      color: white;
      font-size: 16px;
      height: 30px;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    > .active {
      background: #2d5bff;
    }
  }
  >.timetybot{
    bottom: 134px;
  }
  > .timeTypes {
    grid-template-columns: repeat(4, 1fr);
  }
  &-tl {
    position: absolute;
    z-index: 2;
    min-height: 82px;
    border-radius: 4px;
    background: rgba(24, 24, 24, 0.75);
    backdrop-filter: blur(15px);
    bottom: 125px;
    left: 4.5%;
    padding: 0 15px;
    &-top {
      color: white;
      display: flex;
      height: 43px;
      justify-content: space-between;
      align-items: center;
      > div {
        ::v-deep {
          .ant-checkbox-wrapper {
            color: white;
          }
        }
      }
    }
    &-center {
      display: flex;
      width: 346px;
      align-items: center;
      justify-content: space-between;
      > div {
        position: relative;
        height: 12px;
        > span {
          position: absolute;
          bottom: -20px;
          right: 0;
          color: white;
        }
      }
    }
    &-centers {
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: white;
      width: 500px;
      padding-bottom: 10px;
      > div {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        > span {
          font-size: 12px;
          line-height: 12px;
        }
        > img {
          margin-top: 4px;
          height: 22px;
        }
      }
    }
  }
  >.pbot{
    bottom: 40px;
  }

  &-menus {
    position: absolute;
    z-index: 2;
    top: calc(7% + 20px);
    right: 26px;
  }
  .loginbmenus{
    top:calc(7% - 44px);
  }
  &-rmenu {
    position: absolute;
    top: 50%;
    left: 24px;
    z-index: 2;
    transform: translateY(-50%);
  }
  &-menu {
    margin-bottom: 20px;
    overflow: hidden;
    background: rgba(24, 24, 24, 0.75);
    border: 1px solid rgba(255, 255, 255, 0.2);
    backdrop-filter: blur(15px);
    border-radius: 8px;
    display: flex;
    width: 48px;
    flex-direction: column;
    &-item {
      // border-radius: 100px;
      width: 100%;
      height: 65px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: rgb(255, 255, 255);
      font-size: 14px;
      position: relative;
      // border-bottom: 1px dashed #D6D6D6;
      > img {
        width: 22px;
        height: 22px;
      }
      &-line {
        position: absolute;
        bottom: 0;
        width: 24px;
        height: 1px;
        border-bottom: 1px dashed rgba(255, 255, 255, 0.35);
      }
      > span {
        text-align: center;
      }
      &:hover {
        opacity: 0.5;
      }
    }
    > .active {
      background: rgb(45, 91, 255);
      color: rgb(255, 255, 255);
    }
  }
  .spea {
    > div {
      height: 90px !important;
    }
  }
}
.yjxhStyle {
  position: absolute;
  z-index: 20;
  top: 200px;
  left: 800px;
  padding: 10px 10px;
  width: 479px;
  height: 180px;
  overflow: hidden;
  overflow-y: auto;
  background: rgba(24, 24, 24, 0.5);
  backdrop-filter: blur(15px);
  border: 1px solid rgba(255, 255, 255, 0.1);

  &::-webkit-scrollbar {
    display: none; /* 隐藏滚动条 */
  }

  &-fbnr {
    > img {
      margin: 11px 0;
    }

    > div {
      text-align: justify;
      color: white;
    }
  }

  &-fyzn {
    > img {
      margin: 11px 0;
    }

    > div {
      text-align: justify;
      color: white;
    }
  }

  &-top {
    height: 20px;
    width: 100%;
    position: relative;
    font-size: 15px;
    color: white;
    z-index: 1;

    > span {
      position: absolute;
      z-index: 2;
    }

    > img {
      position: absolute;
      bottom: 0;
      left: 0;
    }
  }
}
.activedivs{
  background: rgba(255, 255, 255, 0.1);
  >div{
    background: rgba(100, 182, 79, 1) !important;
  }
}
</style>