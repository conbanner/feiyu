<template>
  <div class="ov" :style="{ width: width, height: height + 'px' }">
    <Mars3d @onMapload="onMapload" ref="mars3d"></Mars3d>
    <LeftNav ref="leftNav" @changRnav="changRnav"></LeftNav>
    <RightNav v-if="activeId >= 21" ref="rightNav" @changRnav="changRnav"></RightNav>
    <!-- <Layers @addLayers='addLayers' @getLayerById='getLayerById' :activeId="activeId" :yjxhstatus='yjxhstatus'></Layers> -->
    <!-- <Sliders v-if="activeId >= 22"></Sliders> -->
    <Yjxhdetail v-show="yjxhstatus" ref="yjxhdetail"></Yjxhdetail>
    <Qxleft v-if="activeId==1" @addQx="addQx"></Qxleft>
    <!-- <div v-if="activeId>=22" class="legengSty">
        <img src="./img/legend.svg" alt="">
      </div> -->
  </div>
</template>

<script>
import Mars3d from '@/components/mars-map/index.vue'
import LeftNav from './components/leftNav.vue'
import RightNav from './components/rightMenu.vue'
import Layers from './components/layers.vue'
import Sliders from './components/slider.vue'
import Yjxhdetail from './components/yjxhdetail.vue'
import { getAction, getFileAccessHttpUrl } from '@api/manage'
import Vue from 'vue'
import { ACCESS_TOKEN, TENANT_ID, USER_INFO } from '@/store/mutation-types'
import Qxleft from './components/qxLeftnav.vue'
var map = null
var graphicLayer = null
var linquqixiangGraphicLayer = null //林区气象分析
var linquwuhouGraphicLayer = null //林区物候分析
var renweiyinziGraphicLayer = null //人为因子分析
var fazhiyujingGraphicLayer = null //阈值预警
var yujingxinhaoGraphicLayer = null //预警信号
var canvasWindLayer 
export default {
  name: 'Analysis',
  components: {
    Qxleft,
    Mars3d,
    LeftNav,
    RightNav,
    Layers,
    Sliders,
    Yjxhdetail,
  },
  data() {
    return {
      activeLayer: [], //已加载图层
      activeId: null,
      width: window.innerWidth + 'px',
      height: window.innerHeight - 59,
      yjxhstatus: false,
    }
  },
  created() { },
  mounted() {
    let that = this
    window.addEventListener(
      'resize',
      () => {
        ; (that.width = window.innerWidth + 'px'), (that.height = window.innerHeight - 59)
      },
      false
    )
  },
  beforeDestroy() { },
  destroyed() { },
  methods: {
    addQx(obj) {
      let flag = this.getLayerById(obj.tileLayer.id)
      if (flag) {
        flag.destroy()
      }
      map.addLayer(obj.tileLayer)
      linquqixiangGraphicLayer.clear()
      obj.geojson.map((item) => {
        var text = null
        switch (obj.type) {
          case '温度':
            text = item.stationName + '温度' + item.tc + '℃'
            break;
          case '湿度':
            text = item.stationName + '湿度' + item.hc + '%'
            break;
          case '雨量':
            text = item.stationName + '雨量' + item.rc + 'mm'
            break;
          case '气压':
            text = item.stationName + '气压' + item.pc/100 + 'hpa'
            break;
            case '土壤含水率':
            text = item.stationName + '土壤含水率' + item.soilMoisture + '%'
            break;
            case '可燃物含水率':
            text = item.stationName + '可燃物含水率' + item.fuelMoisture + '%'
            break;
          default:
            break;
        }
        const graphic = new mars3d.graphic.LabelEntity({
          position: new mars3d.LngLatPoint(item.lng, item.lat),
          style: {
            text: text,
            font_size: 22,
            // scale: 0.5,
            font_family: '楷体',
            color: 'white',
            outline: true,
            outlineColor: '#000000',
            outlineWidth: 1,
            horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
            verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
            distanceDisplayCondition: new Cesium.DistanceDisplayCondition(0.0, 100000),
            visibleDepth: false,
          },
          attr: { remark: '示例1' },
        })
        linquqixiangGraphicLayer.addGraphic(graphic)
      })
    },
    addF(num) {
      var layers = map.getLayerById('fengchang')
      if (layers) {
        layers.show = false
        layers.destroy()
        canvasWindLayer = null
      }
      if (num == 1) {
        return
      }
      // 风场
      canvasWindLayer = new mars3d.layer.CanvasWindLayer({
        id: 'fengchang',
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
      map.addLayer(canvasWindLayer)
      let that = this
      getAction('/fgfws-factor-module/test/weatherUV').then(res => {
        var dongnanWindData = that.convertWindData(res.result)
        canvasWindLayer.data = dongnanWindData
      })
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

        let d = (mars3d.WindUtil.getDirection(item.windUu, item.windVv)).toFixed(1)
        console.log(d)
        const u = mars3d.WindUtil.getU(item.windSpeed, d)
        console.log(item.windSpeed, u)
        arrU.push(u)

        const v = mars3d.WindUtil.getV(item.windSpeed, d)
        arrV.push(v)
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
    getyujingxinhao() {
      let par = {
        orgCode: Vue.ls.get(USER_INFO).orgCode,
      }
      getAction('/fgfws-factor-module/warningSignal/warningSignal/getWarningSignal', par).then((res) => {
        res.result.map((item) => {
          this.addBillboard(yujingxinhaoGraphicLayer, item, item.url, 0.4)
        })
      })
    },
    addqixiang(arr) {
      this.resetGraph('气象')
      this.activeLayer = arr
      arr.map((item) => {
        const tileLayer = new mars3d.layer.WmsLayer({
          id: item.id,
          url: item.url,
          popup: 'all',
          show: true,
          flyTo: true,
          zIndex:1,
        })
        // tileLayer.flyTo()
        map.addLayer(tileLayer)
      })
    },
    resetGraph(type) {
      switch (type) {
        case '气象':
          if (this.activeLayer.length >= 0) {
            this.activeLayer.map((item) => {
              var layers = map.getLayerById(item.id)
              if (layers) {
                layers.show = false
                layers.destroy()
              }
            })
          }
          this.activeLayer = []
          linquqixiangGraphicLayer.clear()
          break
        case '物候':
          linquwuhouGraphicLayer.clear()
          break
        case '人为':
          renweiyinziGraphicLayer.clear()
          break
        default:
          break
      }
    },
    getLayerById(id) {
      var layers = map.getLayerById(id)
      return layers
    },
    addLayers(data, isCreate) {
      let that = this
      if (data.indexType == '1') {
        // if (isCreate == 0) {
        data.flyTo = true
        // } else {
        // data.flyTo = false
        // }
        // that.map.flyToGraphic(layer)
        if (data.layerType == 'wms') {
          const tileLayer = new mars3d.layer.WmsLayer({
            id: data.id,
            type: data.layerType,
            url: data.url,
            layers: data.layers,
            crs: data.crs,
            opacity: data.opacity,
            brightness: data.brightness,
            minimumLevel: data.minimumLevel,
            maximumLevel: data.maximumLevel,
            zIndex: data.zindex,
            parameters: JSON.parse(data.parameters),
            center: JSON.parse(data.center),
            popup: data.popup,
            show: true,
            flyTo: data.flyTo,
          })
          // tileLayer.flyTo()
          map.addLayer(tileLayer)
        } else if (data.layerType == 'KML') {
          const tileLayer = new mars3d.layer.KmlLayer({
            id: data.id,
            name: data.layerName,
            url: data.url,
            symbol: {
              styleOptions: {
                color: '#00FF00',
                width: 2,
              },
            },
            opacity: data.opacity,
            brightness: data.brightness,
            minimumLevel: data.minimumLevel,
            maximumLevel: data.maximumLevel,
            zIndex: data.zindex,
            popup: data.popup,
            show: true,
            flyTo: data.flyTo,
          })
          map.addLayer(tileLayer)
        } else if (data.layerType == 'GeoJSON') {
          const tileLayer = new mars3d.layer.GeoJsonLayer({
            id: data.id,
            name: data.layerName,
            url: data.url,
            queryParameters: JSON.parse(data.parameters),
            symbol: JSON.parse(data.symbol),
            popup: data.popup,
            center: JSON.parse(data.center),
            opacity: data.opacity,
            brightness: data.brightness,
            minimumLevel: data.minimumLevel,
            maximumLevel: data.maximumLevel,
            zIndex: data.zindex,
            show: true,
            flyTo: data.flyTo,
          })
          map.addLayer(tileLayer)
        } else if (data.layerType == 'xyz') {
          const tileLayer = new mars3d.layer.XyzLayer({
            id: data.id,
            name: data.layerName,
            url: data.url,
            layers: data.layers,
            crs: data.crs,
            opacity: data.opacity,
            brightness: data.brightness,
            minimumLevel: data.minimumLevel,
            maximumLevel: data.maximumLevel,
            zIndex: data.zindex,
            queryParameters: JSON.parse(data.parameters),
            enablePickFeatures: false,
            chinaCRS: 'GCJ02',
            popup: data.popup,
            center: JSON.parse(data.center),
            bbox: JSON.parse(data.symbol),
            show: true,
            flyTo: data.flyTo,
          })
          map.addLayer(tileLayer)
        }
      }
    },
    changRnav(item, num) {
      if(item.id!=1){
        let flag = this.getLayerById('qxwd')
        if (flag) {
          flag.destroy()
        }
        linquqixiangGraphicLayer.clear()
         var layers = map.getLayerById('fengchang')
          if (layers) {
            layers.show = false
            layers.destroy()
            canvasWindLayer = null
          }
      }
      // console.log(item,num)
      // if(this.activeId == 13){
      //   renweiyinziGraphicLayer.clear()
      // }
      this.activeId = item.id
      if (num == 1) {
        this.$refs.rightNav.chengeMenu(item.id)
      } else if (num == 2) {
        this.$refs.leftNav.chengeMenu(item)
      }
      if (item.id == 24) {
        this.getyujingxinhao()
      } else {
        this.yjxhstatus = false
        yujingxinhaoGraphicLayer.clear()
      }
      // 阈值预警时，的标记
      if (item.id == 21) {
        this.init()
      } else {
        fazhiyujingGraphicLayer.clear()
      }
    },
    onMapload(viewer) {
      let that = this
      map = viewer
      yujingxinhaoGraphicLayer = new mars3d.layer.GraphicLayer()
      yujingxinhaoGraphicLayer.on(mars3d.EventType.click, function (event) {
        that.yjxhstatus = true
        that.$refs.yjxhdetail.init(event.graphic.attr.data)
        console.log('监听layer，单击了矢量对象', event.graphic.attr.data)
      })
      map.addLayer(yujingxinhaoGraphicLayer)
      fazhiyujingGraphicLayer = new mars3d.layer.GraphicLayer()
      fazhiyujingGraphicLayer.on(mars3d.EventType.click, function (event) {
        console.log('监听layer，单击了矢量对象', event)
      })
      map.addLayer(fazhiyujingGraphicLayer)
      linquqixiangGraphicLayer = new mars3d.layer.GraphicLayer()
      linquqixiangGraphicLayer.on(mars3d.EventType.click, function (event) {
        console.log('监听layer，单击了矢量对象', event)
      })
      map.addLayer(linquqixiangGraphicLayer)
      linquwuhouGraphicLayer = new mars3d.layer.GraphicLayer()
      linquwuhouGraphicLayer.on(mars3d.EventType.click, function (event) {
        console.log('监听layer，单击了矢量对象', event)
      })
      map.addLayer(linquwuhouGraphicLayer)
      renweiyinziGraphicLayer = new mars3d.layer.GraphicLayer()
      renweiyinziGraphicLayer.on(mars3d.EventType.click, function (event) {
        console.log('监听layer，单击了矢量对象', event)
      })
      map.addLayer(renweiyinziGraphicLayer)
      graphicLayer = new mars3d.layer.GraphicLayer()
      graphicLayer.on(mars3d.EventType.click, function (event) {
        console.log('地图', event.graphic.attr.data)
      })
      map.addLayer(graphicLayer)
    },
    async init() {
      graphicLayer.clear()
      // 假的, 要换请求地址
      let par = {
        pageNo: 1,
        pageSize: 10000,
      }
      const { result } = await getAction('/fgfws-factor-module/txStation/txStation/list', par)
      if (result.records) {
        result.records.map((item) => {
          item.tag = '/img/yzyj.svg'
          item.id = item.stationId
          item.lng = item.stationX
          item.lat = item.stationY
          this.addBillboard(fazhiyujingGraphicLayer, item, '/img/yzyj.svg')
        })
      }
    },

    datamap(classfy, arr) {
      if (classfy == '人为因子分析') {
        renweiyinziGraphicLayer.clear()
        arr.map((item) => {
          this.addBillboard(renweiyinziGraphicLayer, item, require('./img/rwyzmap.svg'))
        })
      }
    },
    addBillboard(graphicLayers, obj, c, d) {
      const graphic = new mars3d.graphic.BillboardPrimitive({
        id: obj.id,
        position: new mars3d.LngLatPoint(obj.lng, obj.lat),
        style: {
          image: c ? c : '/img/yzyj.svg',
          horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          clampToGround: true,
          scale: d ? d : 1,
        },
        attr: { data: obj },
      })

      graphicLayers.addGraphic(graphic)
    },
    navStatus() {
      let that = this
      this.navstatus = !this.navstatus
      if (this.navstatus) {
        mars3d.Resource.fetchJson({ url: 'config/widget.json' }).then((data) => {
          that.$refs.mars3d.initStaticWidget(map, data)
        })
      } else {
        this.$refs.mars3d.destroy()
      }
    },
  },
}
</script>
<style scoped lang='less'>
.ov {
  overflow: hidden;
  position: relative;
}

.legengSty {
  position: fixed;
  right: 69px;
  bottom: 41px;
  z-index: 3;
}
</style>
