<template>
  <div class="marsfa">
    <div v-if="mxxz" class="marsfa-tl">
      <div class="marsfa-tl-top">
        <span>{{ colorDiv['危险等级'].name }}</span>
        <div>
          <a-checkbox v-model="isShow.value" @change="onChangeVlaue"> 数值 </a-checkbox>
          <a-checkbox v-model="isShow.color" @change="onChangeColor"> 填色 </a-checkbox>
        </div>
      </div>
      <div class="marsfa-tl-center">
        <div
          v-for="item in colorDiv['危险等级'].colors"
          :style="{ background: item.color, width: itemWidth }"
          :key="item.color"
        >
          <span>{{ item.num }}</span>
        </div>
      </div>
    </div>
    <Mars3d @onMapload="onMapload" :terrain="true" :mode="true" ref="mars3d"></Mars3d>
    <template>
      <QxBotVue
        :selmenu="selmenu"
        ref="seTimeLine"
        :querParam="querParam"
        v-if="mxxz"
        :timeType="timeType"
      ></QxBotVue>
    </template>
    <div class="marsfa-topContent">
      <div>{{ topTitle.label }}</div>
      <div>
        <span>{{ topTitle.startTime | datefilter }}</span> <span v-if="topTitle.endTime"> - </span>
        <span>{{ topTitle.endTime | datefilter }}</span>
      </div>
    </div>
  </div>
</template>

<script>
var mapsqx
var graphicLayerQx
var canvasWindLayer
var graphicLayerFeng
// import { kriging_bounds, kriging_colors } from './kriging/krigingConfig'
// import { kriging } from './kriging/kriging'
import Mars3d from '@/components/mars-map/index.vue'
import QxBotVue from './qxBotwh.vue'
import { getAction, postAction } from '@/api/manage'
import Jsons from '../../../rwimg/cq.json'
// import Tenweather from './newComponent/krwdetail.vue'
import moment from 'moment'
import { DEPART, USER_CODE, ORGCODE, USER_INFO } from '@/store/mutation-types'
import Vue from 'vue'
// import { classfyData } from './newComponent/krwClassfy'
export default {
  components: { Mars3d,
    QxBotVue
  },
  props:{
    propParams: {},
  },
  watch: {
    'propParams': {
      immediate: true,
      deep: true,
      handler(news, olds) {
        // console.log('map,父页面参数变化', JSON.stringify(news))
        this.model = news
        // this.model.mxxzparams = news.mxxzparams
        this.stationDeed = news.stationDeed
        this.dataSource = news.dataSource
        this.timeline = news.timeline
        // console.log('currentTime.'+this.currentTime)
      },
    },
  },
  data() {
    return {
      mxxz:false,
      stationDeed: 1,
      dataSource: '-1',
      timeline: '1h',
      topTitle: {
        label: null,
        startTime: null,
        endTime: null,
      },
      model: {},
      publishStatus: false,
      zylayer: null,
      pointData: [],
      isShow: {
        value: true,
        color: true,
      },
      selectTuli: null,
      tuliStatus: false,
      colorDiv: {
        危险等级: {
          name: '危险等级',
          colors: [
            { color: 'rgb(255, 255, 226)', num: '低' },
            { color: 'rgb(114, 223, 255)', num: '较低' },
            { color: 'rgb(255, 255, 0)', num: '较高' },
            { color: 'rgb(255, 173, 10)', num: '高' },
            { color: 'rgb(255, 0, 0)', num: '极高' },
          ],
        },
      },
      zhuanyestatus: false,
      querParam: {
        sources: null,
        type: null,
        date: null,
      },
      currentTime: moment().format('YYYY-MM-DD HH:mm:ss'),
      timeType: '1',
      besData: {
        addressAndOrgCodeVO: {},
      },
      openfeng: 1,
      botStatus: false,
      selmenu: 0,
      seltype: 1,
      type: [
        { id: 1, name: '实况' },
        { id: 2, name: '2h' },
        { id: 3, name: '12h' },
        { id: 4, name: '24h' },
        { id: 5, name: '48h' },
      ],
      typefeng: [
        { id: 1, name: '开启效果' },
        { id: 2, name: '关闭效果' },
      ],
      toolbar: [
        { id: 1, img: require('../img/tc.svg'), selimg: null, title: '图层' },
        { id: 3, img: require('../img/ls.svg'), selimg: null, title: '工具' },
        { id: 4, img: require('../img/qp.svg'), selimg: null, title: '全屏' },
        { id: 5, img: require('../img/zy.svg'), selimg: null, title: '专业' },
        // { id: 6, img: require('../krwimg/dx.svg'), selimg: require('../krwimg/dx.svg'), title: '地形' },
      ],
      menu: [
        { id: 1, img: require('../img/lsicon.svg'), selimg: require('../img/lsiconsel.svg'), title: '历史' },
        { id: 2, img: require('../img/fx.svg'), selimg: require('../img/fxsel.svg'), title: '推演' },
        { id: 3, img: require('../img/fb.svg'), selimg: require('../img/fbsel.svg'), title: '发布' },
      ],
      layerList: {
        中心城区: [],
        渝西地区: [],
        渝东新城: [],
        渝东北: [],
        渝东南: [],
      },
    }
  },
  methods: {
    getcurtimebytimeline(times){
      const day = moment().format('YYYY-MM-DD HH:mm')
      switch (times) {
        // case '1h':{return moment().format('YYYY-MM-DD HH:mm:ss')}
        // case '3h':{
        //   const hour = moment(day).add(3, 'hours')
        //   return hour.format('YYYY-MM-DD HH:mm:ss')}
        // case '6h':{
        //   const hour = moment(day).add(6, 'hours')
        //   return hour.format('YYYY-MM-DD HH:mm:ss')}
        // case '24h':{
        //   const tomorrow = moment(day).add(1, 'days')
        //   return tomorrow.format('YYYY-MM-DD HH:mm:ss')}
        // case '48h':{
        //   const tomorrow = moment(day).add(2, 'days')
        //   return tomorrow.format('YYYY-MM-DD HH:mm:ss')}
        // case '72h':{
        //   const tomorrow = moment(day).add(3, 'days')
        //   return tomorrow.format('YYYY-MM-DD HH:mm:ss')}
        default:return moment().format('YYYY-MM-DD HH:mm:ss')
      }
    },
    mxchange() {
      graphicLayerFeng.clear()
      graphicLayerQx.clear()
      this.botStatus = false
      var flag = mapsqx.getLayerById('qxwd')
      if (flag) {
        flag.destroy()
      }
      this.mxxz = false
      this.selectTuli = '危险等级'
    },
    // 模型选择之后触发
    mxxzSearch(){
      this.mxxz = true
      console.log('开始分析'+this.mxxz+" name="+this.model.mxxzparams)
      this.querParam.type = this.propParams.timeline
      this.querParam.sources = this.model.mxxzparams
      this.querParam.dataSource = this.dataSource
      this.currentTime = this.getcurtimebytimeline(this.propParams.timeline)
      // this.topLabel(1, 1)

      graphicLayerFeng.clear()
          graphicLayerQx.clear()
          this.botStatus = false
          var flag = mapsqx.getLayerById('qxwd')
          if (flag) {
            flag.destroy()
          }
      this.addWmsLayer()
    },
    topLabel(type, num) {
      // 创建一个表示特定日期时间的Date对象（2024年9月2日15:00:00）
      const specificDate = moment(this.currentTime, 'YYYY-MM-DD HH:mm:ss')
      // 创建一个表示当前日期时间的Date对象
      const currentDate = moment().format('yyyy-MM-DD HH') + ':00:00'
      // 比较特定日期和当前日期
      let  str = '预报'
      // if (specificDate.isAfter(currentDate)) {
      //   str = '预报'
      // } else if (specificDate.isBefore(currentDate)) {
      //   str = '实况'
      // } else {
      //   str = '实况'
      // }
      // console.log(str)
      if (num == 1) {
        const day = moment(this.currentTime).format('YYYY-MM-DD HH:00')
        if (this.timeline === '24h') {
          console.log('24h,'+moment(this.currentTime).format('yyyy-MM-DD HH:00')+',' +moment(day).add(1,'days').format('MM月DD HH:00'))
          this.topTitle = {
            label: (this.querParam.type.replace('h','小时') + this.model.mxxzparams + str).replace('模型', '等级'),
            startTime: moment(this.currentTime).format('yyyy-MM-DD HH:00'),
            endTime: moment(day).add(1,'days').format('MM月DD日 HH:00'),
          }
        } else if (this.timeline === '48h') {
          this.topTitle = {
            label: (this.querParam.type.replace('h','小时') + this.model.mxxzparams + str).replace('模型', '等级'),
            startTime: moment(this.currentTime).format('yyyy-MM-DD HH:00'),
            endTime: moment(day).add(2,'days').format('MM月DD日 HH:00'),
          }
        }else if (this.timeline === '72h') {
          this.topTitle = {
            label: (this.querParam.type.replace('h','小时') + this.model.mxxzparams + str).replace('模型', '等级'),
            startTime: moment(this.currentTime).format('yyyy-MM-DD HH:00'),
            endTime: moment(day).add(3,'days').format('MM月DD日 HH:00'),
          }
        }
        else {
          this.topTitle = {
            label:  (this.model.mxxzparams + str).replace('模型', '等级'),
            startTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
            endTime: moment(this.currentTime).format('MM-DD HH') + ':00',
          }
        }
      }
    },
    publics() {
      layer.title('编辑', parent.$('#zhuanyesss123').parent().attr('id').replace('layui-layer', ''))
      this.publishStatus = !this.publishStatus
    },
    addKrwLayer(type, num) {
      let arr = this.layerList[type]
      if (num == 1) {
        arr.map((item) => {
          var flag = mapsqx.getLayerById(item)
          if (flag) {
            mapsqx.removeLayer(flag)
          }
        })
        return
      }

      let weiadd = this.classfyData[type].filter((element) => !arr.includes(element.name))
      weiadd.map((item) => {
        var flag = mapsqx.getLayerById(item.name)
        if (flag) {
          mapsqx.removeLayer(flag)
        } else {
        }
      })

      arr.map((item) => {
        var flag = mapsqx.getLayerById(item)
        if (flag) {
        } else {
          let result = this.classfyData[type].find((items) => items.id === item)
          if (!result.url) {
            return
          }
          var tileLayer = new mars3d.layer.WmsLayer(result)
          mapsqx.addLayer(tileLayer)
        }
      })
    },
    krwadd(a, b) {
      this.addKrwLayer('中心城区')
    },
    krwadd1(a, b) {
      this.addKrwLayer('渝西地区')
    },
    krwadd4(a, b) {
      this.addKrwLayer('渝东新城')
    },
    krwadd2(a, b) {
      this.addKrwLayer('渝东北')
    },
    krwadd3(a, b) {
      this.addKrwLayer('渝东南')
    },
    setTime() {
      this.currentTime = moment().format('YYYY-MM-DD HH:mm:ss')
    },
    sourcesChanges(e) {
      this.querParam.type = null
      this.querParam.date = null
      if (this.querParam.dataSource == 2 && this.querParam.sources == '可燃物(MC)') {
        var flag = mapsqx.getLayerById('qxwd')
        if (flag) {
          flag.show = false
          flag.destroy()
        }
      }
    },
    disabledDate(date) {
      if (!date) {
        return false
      }
      const currentDate = new Date()
      const diff = Math.floor((date - currentDate) / (1000 * 60 * 60 * 24)) // 计算日期差值
      console.log(diff)
      return diff > 3 || diff < -8
    },
    onChangedates() {},
    onChangeVlaue(e) {
      graphicLayerFeng.clear()
      if (this.isShow.value) {
        this.addPoint()
      } else {
        graphicLayerFeng.clear()
      }
    },
    onChangeColor(e) {
      console.log(e)
      if (this.isShow.color) {
        if (!this.zhuanyestatus) {
          this.getImg('分析')
          // mapsqx.on('click', this.clickmap)
        } else {
          var flag = mapsqx.getLayerById('qxwd')
          if (flag) {
            flag.show = true
          }
        }
      } else {
        var flag = mapsqx.getLayerById('qxwd')
        mapsqx.off('click', this.clickmap)
        if (flag) {
          flag.show = false
        }
      }
    },
    sourcesChange() {
      this.querParam.date = null
      this.querParam.type = null
      this.currentTime = moment().format('YYYY-MM-DD HH:mm:ss')
      var flag = mapsqx.getLayerById('qxwd')
      if (flag) {
        flag.show = false
        flag.destroy()
      }
      graphicLayerFeng.clear()
      this.clearKrwclassfy()
    },
    clearKrwclassfy() {
      // 清除可燃物分类图层
      this.addKrwLayer('中心城区', 1)
      this.addKrwLayer('渝西地区', 1)
      this.addKrwLayer('渝东新城', 1)
      this.addKrwLayer('渝东南', 1)
      this.addKrwLayer('渝东北', 1)
      this.layerList = {
        中心城区: [],
        渝西地区: [],
        渝东新城: [],
        渝东北: [],
        渝东南: [],
      }
    },
    changeTimes(times) {
      // console.log('map changeTimes:'+times)
      this.isShow.value = true
      this.isShow.color = true
      const timePart = times.split(' ')[1]; // 得到 "22:00:00"
      const hour = timePart.split(':')[0]; // 得到 "22"
      console.log('map hour:'+hour)
      this.$parent.model.s2a.pointHour = hour
      this.$parent.model.s2a.timeRange = this.querParam.type.replace('h','')

      //判断市级是否已发布
      let hour1 = ''
      if( hour === '08'){
        hour1 = '8'
      }else{
        hour1 = hour
      }
      // // 安全访问嵌套属性
      const hasTrue =  this.$parent.model.hasCqData[hour1] === true;
      // console.log(`当前小时 ${hour1} 的值是:`, hasTrue);
      let orgCode = Vue.ls.get(USER_INFO).orgCode
      if(orgCode.length ===3)//市级账号不限制
      {
        this.step1over = true
      }else if(hasTrue){
        // console.log('当前小时:'+hour1+'点 的市级数据已发布')
        this.$message.info('当前选中小时:'+hour1+'点 的市级数据已发布')
        this.$parent.step1over= true
      }else{
        console.log('市级数据未发布')
        this.$message.error('当前选中小时:'+hour1+'点 的市级数据还未发布,请在市级数据的基础上修改')
        this.$parent.step1over= false
      }

      if(this.currentTime != times){
        this.currentTime = times
        return
      }
      console.log('mxxz:'+this.mxxz)
      graphicLayerFeng.clear()
      graphicLayerQx.clear()
      this.botStatus = false
      var flag = mapsqx.getLayerById('qxwd')
      if (flag) {
        flag.destroy()
      }
      if(this.mxxz){
        this.addWmsLayer()
        return
      }
      if (this.zhuanyestatus) {//专业模式
        this.getZydata()
        return
      }
      this.topLabel(this.selmenu, 1)
    },
    getZydata() {
      this.isShow.color = true
      var flag = mapsqx.getLayerById('qxwd')
      if (flag) {
        flag.show = false
        flag.destroy()
      }
      let par = {
        time: moment(this.currentTime).format('YYYY-MM-DD HH') + ':00:00',
        sysOrgCode: Vue.ls.get(USER_INFO).orgCode,
        // factor: this.querParam.sources,
        dataSource: this.querParam.dataSource,
      }
    },
    changeBotstaus() {
      this.botStatus = false
    },

    addWmsLayer(layersIn) {
      this.selectTuli = '危险等级'
      this.isShow.value = true
      this.isShow.color = true
      let shadow = layer.load(0, {
        shade: [0.5, '#000'],
        content: '数据加载中,请稍后...'
      })
      let that = this
      let layers
      console.log(this.querParam, 'wwww')
      console.log(this.model,'modle')
      switch (this.querParam.sources) {
        case '火险模型':{
          layers = layersIn?layersIn:'fph:gis_fire_level_origin'
        }
          break
        case '因子权重':
          layers = 'fph:gis_factorFire'
          break
        default:
          break
      }
      console.log('layers:{}',layers)
      let str
      if (this.querParam.sources == '火险模型') {
        switch (this.querParam.type) {
          case '24h':
            str = 24
            break
          case '48h':
            str = 48
            break
          case '72h':
            str = 72
            break
          default:
            str = 24
            break
        }
      }
      if (!layers) {
        return
      }
      let time = moment(this.currentTime).format('YYYY-MM-DD HH') + ':00:00'
      console.log('当前查询时间:{}',time)

      this.topLabel(1,1)

      let cql
      if (this.querParam.sources == '火险模型') {
        cql = `type = '${this.querParam.dataSource == -1 ? 2 : this.querParam.dataSource}' and model = '${str}' and level_time='${
          moment(time).format('YYYY-MM-DD HH') + ':00:00'
        }' and sysOrgCode like '${Vue.ls.get(USER_INFO).orgCode}%'  and region like '${
          that.stationDeed
        }%' `
      } else {
        cql = `type = '${this.querParam.dataSource == -1 ? 2 : this.querParam.dataSource}'  and level_time='${
          moment(time).format('YYYY-MM-DD HH') + ':00:00'
        }' and sysOrgCode like '${Vue.ls.get(USER_INFO).orgCode}%'  and region like '${
          that.stationDeed
        }%' `
      }
      var flag = mapsqx.getLayerById('qxwd')
      if (flag) {
        flag.show = false
        flag.destroy()
      }

      var tileLayer = new mars3d.layer.WmsLayer({
        id: 'qxwd',
        url: 'http://58.144.147.215:90/geoservers/geoserver/fph/wms',
        layers: layers,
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
      mapsqx.addLayer(tileLayer)
      layer.close(shadow)
    },
    downloadImg() {
      // mapsqx.expImage()
      let layer
      if (this.mxxz) {
        if (this.model.mxxzparams == '火险模型') {
          layer = 'gis_fireLevel'
        } else {
          layer = 'fph:gis_factorFire'
        }
      } else {
        layer = 'fph:gis_fireLevel'
      }
      let url =
        'http://58.144.147.215:90/geoservers/geoserver/fph/wms?service=WMS&version=1.1.0&request=GetMap&layers=' + layer
        + '&bbox=105.28806298518072%2C28.16350353113062%2C110.1956422753128%2C32.204168050232944&width=768&height=632&srs=EPSG%3A4490&styles=&format=image%2Fpng'
      let urls = url + '&cql_filter=' + `level_time='${moment(this.currentTime).format('YYYY-MM-DD HH') + ':00:00'}' `
      // and region like '%${this.stationDeed}%' and type like '%2%'
      window.open(urls)
      return
      // 创建一个a标签
      const link = document.createElement('a')
      link.href = urls
      link.download = '火险等级.png' // 设置要下载的文件名

      // 模拟点击a标签来触发下载
      document.body.appendChild(link) // 将a标签添加到页面中
      link.click() // 模拟点击

      // 下载完成后移除a标签
      document.body.removeChild(link)
    },
    isPointInsideMultiPolygon(multiPolygons, point) {
      for (const polygons of multiPolygons) {
        for (const polygon of polygons) {
          let inside = false
          for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
            const xi = polygon[i][0]
            const yi = polygon[i][1]
            const xj = polygon[j][0]
            const yj = polygon[j][1]

            const intersect =
              yi > point[1] !== yj > point[1] && point[0] < ((xj - xi) * (point[1] - yi)) / (yj - yi) + xi
            if (intersect) inside = !inside
          }
          if (inside) return true
        }
      }
      return false
    },
    async clickmap(event) {
      let that = this
      const cartesian = event.cartesian
      const point = mars3d.LngLatPoint.fromCartesian(cartesian)
      let par = {
        lng: point.lng,
        lat: point.lat,
        time: moment(this.currentTime).format('YYYY-MM-DD HH') + ':00:00',
      }
      let polygon = Jsons.features[0].geometry.coordinates
      let points = [point.lng, point.lat]
      let flag = await this.isPointInsideMultiPolygon(polygon, points)
      if (!flag) {
        this.botStatus = false
        graphicLayerQx.clear()
        // this.$message.warning('请拾取白线边界以内的坐标！')
      } else {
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
      }
    },
    changeTypefeng(item) {
      this.openfeng = item.id
      if (item.id == 1) {
        var flag = mapsqx.getLayerById('qxwd')
        if (flag) {
          flag.show = true
        }
      }
      if (item.id == 2) {
        var flag = mapsqx.getLayerById('qxwd')
        if (flag) {
          flag.show = false
        }
      }
    },
    changeType(item) {
      if (item.id == this.seltype) {
        return
      }
      this.seltype = item.id
      this.changeMenu({ id: this.selmenu }, 1)
    },
    // zhuanyeSearch() {
    //   console.log(this.querParam)
    //   // return
    //   this.zhuanyestatus = true
    //   this.tuliStatus = true
    //   this.selectTuli = this.querParam.sources
    //   var flag = mapsqx.getLayerById('qxwd')
    //   if (flag) {
    //     flag.show = false
    //     flag.destroy()
    //   }
    //   this.pointData = []
    //   if (this.querParam.type == '最高' || this.querParam.type == '最低') {
    //   } else {
    //    // this.getZydata()
    //   }
    // },
    changeMenu(item, num) {
      let that = this
      console.log(item,num,this.propParams.timeline)
      if (this.zylayer) {
        this.$message.warning('请关闭专业模式窗口')
        return
      }
      this.currentTime = moment().format('yyyy-MM-DD HH') + ':00:00'
      this.$nextTick(() => {
        if (this.tuliStatus == true) {
          // this.getHourlyData(1)

        }
      })
      // mapsqx.on('click', this.clickmap)
      // mapsqx.off('click',this.clickmap)
      if (num == 1) {
      } else
      {
        this.tuliStatus = true
        if (item.id == '1') {
          this.selectTuli = '危险等级'
        } else if (item.id == '2') {
          this.selectTuli = '危险等级'
          // mapsqx.off('click', this.clickmap)
        } else if (item.id == '3') {
          layer.open({
            id: `zhuanyesss123`,
            title: '发布',
            skin: 'layer_styleback',
            type: 1,
            offset: 'r',
            shade: false,
            resize: false,
            content: $(`#zhuanye`),
            end: function (a, b) {
              // that.selmenu = null
              // that.tuliStatus = false
              that.model = {
                digest: null,
                cs: null,
                sh: null,
              }
              that.publishStatus = false
              layer.close(that.zylayer)
            },
            success: function (layero, index) {},
          })
          this.selectTuli = '危险等级'
          return
        }
        this.isShow.value = true
        this.isShow.color = true
        this.$nextTick(() => {
          if (this.tuliStatus == true) {
            // this.getHourlyData(1)
            this.$refs.seTimeLine.getHourlyData(1)
          }
        })
        this.seltype = 1

        if (item.id == this.selmenu) {
          this.topTitle = {
            label: null,
            startTime: null,
            endTime: null,
          }
          this.tuliStatus = false
          // mapsqx.off('click', this.clickmap)
          this.seltype = 1
          this.selmenu = 0
          graphicLayerFeng.clear()
          graphicLayerQx.clear()
          this.botStatus = false
          var flag = mapsqx.getLayerById('qxwd')
          if (flag) {
            flag.destroy()
          }
          return
        }
      }
      this.botStatus = false
      this.selmenu = item.id
      this.topLabel(this.selmenu, 1)
      switch (item.id) {
        case 1:
          //历史
          this.getImg('历史', window._CONFIG['wd'])
          break
        case 2:
          //分析
          this.getImg('分析', window._CONFIG['土壤(MC)'])
          break
        case 3:
          //发布
          this.getImg('发布', window._CONFIG['jyl'])
          break
        default:
          break
      }
    },
    getKrwRG(obj) {
      //获取可燃物人工上报数据详情
      let par = {
        id: obj.id,
      }
      getAction('/fgfws-factor-module/webCombustible/webCombustible/stationDetail', par).then((res) => {
        this.$refs.detailsrg.setData(res.result, 1)
      })
    },
    onMapload(map) {
      let that = this
      mapsqx = map
      mapsqx.scene.morphTo2D()
      graphicLayerQx = new mars3d.layer.GraphicLayer({})
      mapsqx.addLayer(graphicLayerQx)
      graphicLayerFeng = new mars3d.layer.GraphicLayer({})
      graphicLayerFeng.on(mars3d.EventType.click, function (event) {
        console.log('监听layer，单击了矢量对象123', event)
        let obj = event.graphic
        if (obj) {
          if (obj.attr.data.combustibleType) {
            let flag = obj.attr.data
            that.botStatus = true
            that.getKrwRG(flag)
            console.log(flag)
          }
        }
      })
      mapsqx.addLayer(graphicLayerFeng)
      graphicLayerQx.on(mars3d.EventType.click, function (event) {
        console.log('监听layer，单击了矢量对象', event)
      })
    },
    addDemoGraphic1(par) {
      graphicLayerQx.clear()
      let that = this
      const graphic = new mars3d.graphic.BillboardEntity({
        id: 'billqx',
        position: [par.lng, par.lat],
        style: {
          image: null,
          horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
        },
      })
      graphicLayerQx.addGraphic(graphic) // 还可以另外一种写法: graphic.addTo(graphicLayer)

      let value
      switch (this.selmenu) {
        case 1:
          value = '土壤(MC)：' + (that.besData.dataHsl ? that.besData.dataHsl : 0) + '%'
          break
        case 3:
          value = '可燃物载量：' + (that.besData.windSpeed ? that.besData.windSpeed : 0) + 'm/s'
          break
        case 4:
          value = '可燃物(MC)：' + (that.besData.dataFzz ? that.besData.dataFzz : 0) + '%'
          break
        case 8:
          value = 0
          break
        default:
          break
      }
      if (value) {
      } else {
        value = 0
      }
      const inthtml = `<div>
        <div style='font-size: 14px;margin-bottom:9px;'>${
          this.besData.addressAndOrgCodeVO.address ? this.besData.addressAndOrgCodeVO.address : '暂无数据'
        }</div>
          <div style='display:flex;width: 100%;justify-content: space-between;align-items: center;'>
            <span style='font-size: 16px;font-weight:bold;' id='typeValue'>${value}</span>
            <img id="imgselec" style='cursor: pointer;'  />
          </div>
        </div>`

      graphic.on(mars3d.EventType.popupOpen, function (event) {
        const container = event.container // popup对应的DOM
        const btnDetails = container.querySelector('#imgselec')
        if (btnDetails) {
          btnDetails.addEventListener('click', (e) => {
            if (that.selectTuli == '可燃物(MC)') {
              that.botStatus = true
              that.$nextTick(() => {
                that.$refs.detailsrg.setData(that.besData.stationId)
              })
            } else {
              that.$message.warning('排档开发中')
            }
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
      graphic.on(mars3d.EventType.postRender, function (event) {
        const containers = event.container // popup对应的DOM
        const tdTime = containers.querySelector('#typeValue')
        if (tdTime) {
          var values
          switch (that.selmenu) {
            case 1:
              values = '土壤(MC)：' + (that.besData.dataHsl ? that.besData.dataHsl : 0) + '%'
              break
            case 3:
              values = '可燃物载量：' + (that.besData.windSpeed ? that.besData.windSpeed : 0) + 'm/s'
              break
            case 4:
              values = '可燃物(MC)：' + (that.besData.dataFzz ? that.besData.dataFzz : 0) + '%'
              break
            case 8:
              values = 0
              break
            default:
              break
          }
          tdTime.innerHTML = values
        }
      })
    },
    performIDW(coordinates, colors) {
      const canvas = mars3d.DomUtil.create('canvas')
      canvas.width = 100
      canvas.height = 100
      // 获取Canvas的2D上下文
      const ctx = canvas.getContext('2d')
      // 使用IDW插值计算每个像素点的值
      for (let x = 0; x < canvas.width; x++) {
        for (let y = 0; y < canvas.height; y++) {
          const lat = (y / canvas.height) * 180 - 90
          const lon = (x / canvas.width) * 360 - 180
          const value = this.idwInterpolation(coordinates, { lat, lon })
          console.log(value)
          const index = Math.floor((value / 100) * colors.length)

          const color = colors[index] // 根据值选择颜色的函数
          ctx.fillStyle = color
          ctx.fillRect(x, y, 1, 1)
        }
      }
      const image = canvas.toDataURL('image/png')
      return image
    },
    // 使用IDW插值计算指定坐标点的值
    idwInterpolation(coordinates, targetCoordinate) {
      const power = 4 // IDW的幂次方
      const epsilon = 1e-6 // 避免除零错误的小值
      let weightedSum = 0
      let weightSum = 0
      for (let i = 0; i < coordinates.length; i++) {
        const distance = Math.sqrt(
          (coordinates[i].lat - targetCoordinate.lat) ** 2 + (coordinates[i].lng - targetCoordinate.lon) ** 2
        )
        const weight = 1 / Math.pow(distance + epsilon, power)
        console.log(distance, weight)
        weightedSum += weight * coordinates[i].temp
        weightSum += weight
      }

      return weightedSum / weightSum
    },
    // 根据 克里金法 插值绘制图片
    loadkriging(tempture, bounds, colors, type) {
      // let img = this.performIDW(tempture, colors)
      // return img
      const canvas = mars3d.DomUtil.create('canvas')
      canvas.width = 1000
      canvas.height = 1000
      const t = []
      const x = []
      const y = []
      let lens = tempture.length
      if (lens >= 150) {
        lens = 150
      }

      for (let i = 0, len = lens; i < len; i++) {
        switch (type) {
          case '土壤(MC)':
            t.push(tempture[i].dataHsl) // 权重值

            break
          case '可燃物载量':
            t.push(tempture[i].humidity) // 权重值
            break

          case '可燃物(MC)':
            t.push(tempture[i].dataFzz) // 权重值
            break
          case '可燃物分类':
            t.push(tempture[i].pressure) // 权重值
            break
          default:
            break
        }
        x.push(tempture[i].lng) // x
        y.push(tempture[i].lat) // y
      }
      // 1.用克里金训练一个variogram对象,exponential,spherical
      const variogram = kriging.train(t, x, y, 'spherical', 0, 100)
      const grid = kriging.grid(bounds, variogram, (32.20344237 - 28.16365812) / 500)
      kriging.plot(canvas, grid, [105.28641073, 110.19485425000001], [28.16365812, 32.20344237], colors)
      const image = canvas.toDataURL('image/png')

      return image
    },
    getNewArray(array, subGroupLength) {
      let index = 0
      let newArray = []
      while (index < array.length) {
        newArray.push(array.slice(index, (index += subGroupLength)))
      }
      return newArray
    },
    chaifen(tempture, bounds, type) {
      const t = []
      const x = []
      const y = []
      for (let i = 0, len = tempture.length; i < len; i++) {
        switch (type) {
          case '土壤(MC)':
            t.push(tempture[i].dataHsl) // 权重值

            break
          case '可燃物载量':
            t.push(tempture[i].humidity) // 权重值
            break

          case '可燃物(MC)':
            t.push(tempture[i].dataFzz) // 权重值
            break
          case '可燃物分类':
            t.push(tempture[i].pressure) // 权重值
            break
          default:
            break
        }
        x.push(tempture[i].lng) // x
        y.push(tempture[i].lat) // y
      }
      const variogram = kriging.train(t, x, y, 'spherical', 0, 100)
      const grid = kriging.grid(bounds, variogram, 0.01)
      return { grid, t, x, y }
    },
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
      mapsqx.addLayer(canvasWindLayer)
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
    addPoint(num) {
      graphicLayerFeng.clear()
      console.log(this.selectTuli)

      this.pointData.map((item) => {
        this.addLabel(item)
      })
    },
    addLabel(obj) {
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
      })
      graphicLayerFeng.addGraphic(graphics)
    },
    addPointskrw(obj) {
      let img

      const graphic = new mars3d.graphic.BillboardPrimitive({
        position: new mars3d.LngLatPoint(obj.lng, obj.lat),
        style: {
          image: img,
          horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          // distanceDisplayCondition:true,
          // distanceDisplayCondition_far:80000,
          // distanceDisplayCondition_near:0,
        },
        attr: { data: obj },
      })
      graphicLayerFeng.addGraphic(graphic)
    },
    addPoints(obj) {
      let img

      const graphic = new mars3d.graphic.BillboardPrimitive({
        id: obj.id + Math.random(0, 10000),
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
            font_size: 14,
            font_weight: 'bold',
            color: 'white',
            outline: true,
            outlineColor: 'black',
            clampToGround: false,
            pixelOffset: new Cesium.Cartesian2(0, -30), // 偏移量
            distanceDisplayCondition: true,
            distanceDisplayCondition_near: 0,
            distanceDisplayCondition_far: 20000,
          },
        },
        attr: { data: obj },
      })
      graphicLayerFeng.addGraphic(graphic)
    },
  },
  beforeDestroy(){
    layer.closeAll()
  },
  created() {},
  filters: {
    datefilter(dates) {
      if (!dates) {
        return null
      }
      return dates.replace(/(\d{4})-(\d{2})-(\d{2})/, '$1年$2月$3日')
    },
  },
  computed: {
    itemWidth() {
      return 100 / this.colorDiv[this.selectTuli].colors.length + '%' // 计算每个项的宽度
    },
  },
}
</script>

<style scoped lang='less'>
#mxxz{
}
::v-deep {
  .tox-silver-sink {
    z-index: 2147483647 !important;
  }
}
.publicsty {
  width: 550px;
  // height: 600px;
  &-editor {
    padding: 10px 0;
  }
}
.zhuanyeLayer {
  // width: 300px;

  padding: 0 17px;
  &-info {
    max-height: 500px;
    overflow: hidden;
    overflow: auto;
  }
  &-date {
    margin-top: 10px;
    width: 100%;
    ::v-deep {
      .ant-input {
        box-shadow: none !important;
        color: white !important;
        background: rgba(255, 255, 255, 0.1) !important;
        border: none;
      }
      .ant-calendar-range-picker-separator {
        color: white !important;
      }
    }
  }
  &-title {
    color: rgb(255, 255, 255);
    font-size: 14px;
    font-weight: 500;
    margin: 14px 0;
  }
  &-contentup {
    padding: 10px 10px;
    border-radius: 4px;
    background: rgba(255, 255, 255, 0.1);
    display: flex;
    color: white;
    ::v-deep {
      .ant-radio-wrapper {
        color: white;
      }
    }
  }
  &-contents {
    padding: 17px 10px;
    border-radius: 4px;
    background: rgba(255, 255, 255, 0.1);
    display: flex;
    > div {
      display: flex;
      align-items: center;
      color: white;
      font-size: 13px;
      > span {
        margin-right: 4px;
      }
      ::v-deep {
        .ant-input-number {
          color: white;
          border-radius: 5px;
          border: 1px solid rgba(255, 255, 255, 0.5) !important;
          background: transparent;
          width: 42%;
        }
      }
    }
  }
  &-content {
    padding: 17px 17px;
    border-radius: 4px;
    background: rgba(255, 255, 255, 0.1);
    display: flex;
    flex-direction: column;
    ::v-deep {
      .ant-col {
        height: 31px;
        display: flex;
        align-items: center;
      }
      .ant-radio-wrapper {
        color: white;
      }
      .ant-checkbox-wrapper {
        color: white;
      }
      .ant-checkbox + span {
        padding-left: 0px;
      }
      .dates {
        .ant-input {
          box-shadow: none !important;
          color: white !important;
          background: rgba(255, 255, 255, 0.1) !important;
          border: none;
        }
        .ant-calendar-range-picker-separator {
          color: white !important;
        }
        .ant-calendar-picker-icon {
          color: white;
        }
      }
    }
  }
  .pddlr {
    padding: 17px 17px;
  }
  &-bottoms {
    margin: 30px 0 20px 0;
    display: flex;
    justify-content: center;
    > div {
      width: 74px;
      height: 32px;
      color: white;
      font-size: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    > div:nth-child(1) {
      background: rgb(35, 114, 176);
      margin-right: 10px;
    }
  }
  &-bottom {
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 20% 0 10% 0;
    > div {
      width: 74px;
      height: 32px;
      color: white;
      font-size: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    > div:nth-child(1) {
      border: 1px solid rgb(35, 114, 176);
      margin-right: 10px;
    }
    > div:nth-child(2) {
      background: rgb(35, 114, 176);
      margin-right: 10px;
    }
    > div:nth-child(3) {
      background: rgb(35, 114, 176);
    }
  }
}
.marsfa {
  width: 100%;
  position: relative;
  height: calc(100vh - 230px);
  &-classfy {
    position: absolute;
    z-index: 5;
    width: 148px;
    top: 17px;
    left: 50%;
    margin-left: -74px;
    height: 33px;
    background: white;
    border: 2px solid white;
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
      color: #606060;
    }
    > .activespan {
      background: #2d5bff;
      color: white;
    }
  }
  &-topContent {
    position: absolute;
    z-index: 2;
    top: 10.5%;
    left: 6%;
    // transform: translateX(-50%);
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
  &-tl {
    position: absolute;
    z-index: 2;
    width: 376px;
    min-height: 82px;
    border-radius: 4px;
    background: rgba(24, 24, 24, 0.75);
    bottom: 130px;
    //top: 5%;
    left: 1%;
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

      align-items: center;
      justify-content: space-between;
      > div {
        position: relative;
        height: 12px;
        > span {
          position: absolute;
          bottom: -20px;
          left: 50%;
          transform: translateX(-50%);
          color: white;
        }
      }
    }
    &-centers {
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: white;
      padding-bottom: 10px;
      > div {
        display: flex;
        flex-direction: column;
        > img {
          height: 22px;
        }
      }
    }
  }
  &-menu {
    position: absolute;
    z-index: 2;
    top: 5%;
    right: 26px;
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
      height: 68px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: white;
      position: relative;
      // border-bottom: 1px dashed #D6D6D6;
      > span {
        text-align: center;
      }
      &-line {
        position: absolute;
        bottom: 0;
        width: 24px;
        height: 1px;
        border-bottom: 1px dashed rgba(255, 255, 255, 0.35);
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
  &-toolbar {
    position: absolute;
    z-index: 2;
    top: calc(5% + 208px + 10px);
    right: 26px;
    background: rgba(24, 24, 24, 0.75);
    border: 1px solid rgba(255, 255, 255, 0.2);
    backdrop-filter: blur(15px);
    border-radius: 8px;
    overflow: hidden;
    display: flex;
    width: 48px;
    // height: 39px;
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
      color: white;
      position: relative;
      // border-bottom: 1px dashed #D6D6D6;
      &-line {
        position: absolute;
        bottom: 0;
        width: 24px;
        height: 1px;
        border-bottom: 1px dashed rgba(255, 255, 255, 0.35);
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
  .fullsceen {
    top: calc(5% + 208px + 10px + 144px);
  }
  .dx {
    top: calc(5% + 334px);
  }
  .fullsceens {
    top: calc(5% + 208px + 10px + 144px);
  }
  .zhuanye {
    top: calc(5% + 208px + 10px + 144px + 80px);
  }
}
</style>