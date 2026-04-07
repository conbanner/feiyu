<template>
  <div class="mapcontainer">
    <div class="mars3d-container" id="mars3dContainer"></div>
  </div>
</template>

<script>
import 'mars3d/dist/mars3d.css'
import * as mars3d from 'mars3d'
window.mars3d = mars3d
import 'mars3d-widget'

export default {
  props:{

    lan:{
      type:Boolean,
      default:false
    },
    mode:{//二维三维切换默认3维
      type:Boolean,
      default:false
    }
  },
  data() {
    return {
      widgetUrl: 'config/widget.json',
    }
  },
  created() {
    this.initMap()
  },
  methods: {

    initMap() {
      let that = this
      // 读取 config.json 配置文件
      return mars3d.Util.fetchJson({ url: 'config/config.json' }).then(function (json) {
        console.log('读取 config.json 配置文件完成', json) // 打印测试信息

        // 创建三维地球场景
        const mapOptions = json.map3d
        mapOptions.scene.center = {"y":25.966377,"x":107.391342,"z":786652.1,"heading":3.5,"pitch":-61.8}
        mapOptions.control.geocoder = false 
        mapOptions.control.locationBar=false
        mapOptions.control.distanceLegend=false
        mapOptions.scene.backgroundImage = "http://mars3d.cn/img/tietu/backGroundImg.jpg"
        if(that.lan){
          mapOptions.basemaps[1].show = false
          mapOptions.basemaps[2].show = false
          mapOptions.basemaps[3].show = true
        }
        if(that.mode){
          // mapOptions.scene.cameraController.enableRotate = false
          mapOptions.scene.sceneMode = 2
        }
        var map = new mars3d.Map('mars3dContainer', mapOptions)
        map.on(mars3d.EventType.renderError, function (event) {
          window.location.reload()
        })
        // widget处理
        // mars3d.Resource.fetchJson({ url: that.widgetUrl }).then((data) => {
        //   that.initStaticWidget(map, data)//暂时注释掉widget模块
        // })

        // 打印测试信息
        // console.log('mars3d的Map主对象构造完成', map, mars3d)
        // console.log('其中Cesium原生的Cesium.Viewer为', map.viewer)
        that.$emit('onMapload',map);
        //风向
        // let scripts = document.createElement('script')
        // scripts.type = 'text/javascript'
        // scripts.src = '/lib/mars3d/plugins/wind/netcdfjs.js'
        // document.body.appendChild(scripts)
        // let scriptss = document.createElement('script')
        // scriptss.type = 'text/javascript'
        // scriptss.src = '/lib/mars3d/plugins/wind/mars3d-wind.js'
        // document.body.appendChild(scriptss)
        const geoJsonLayer = new mars3d.layer.GeoJsonLayer({
          url: "/cq.json",
          mask: false, // 标识为遮罩层【重点参数】
          symbol: {
            styleOptions: {
              fill: false,
              color: "rgb(2,26,79)",
              opacity: 0.9,
              outline: true,
              outlineColor: "#00FFFB",
              outlineWidth: 5,
              outlineOpacity: 0.8,
              arcType: Cesium.ArcType.GEODESIC,
              clampToGround: true
            }
          }
          // flyTo: true
        })
        map.addLayer(geoJsonLayer)
        return map
      })
    },
    initStaticWidget(map, widget) {
      mars3d.widget.init(map, widget, window.basePathUrl || '/') // basePathUrl定义在public/index.html
    },
  },
  destroyed(){

      mars3d.widget.destroy()
    },
  beforeDestroy(){
    mars3d.widget.destroy()
  }
}
</script>

<style scoped lang='less'>
.mars3d-container {
  height: 100%;
  overflow: hidden;
}
.mapcontainer {
  position: relative;
  height: 100%;
  overflow: hidden;
}
</style>
