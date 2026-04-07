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
import { DEPART, USER_CODE, ORGCODE, USER_INFO } from '@/store/mutation-types'
import Vue from 'vue'

export default {
  props:{
    terrain:{
      type:Boolean,
      default:false
    },
    lan:{
      type:Boolean,
      default:false
    },
    mode:{//二维三维切换默认3维
      type:Boolean,
      default:false
    },
    geocoder:{
      type:Boolean,
      default:true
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
        if(that.lan){
          mapOptions.basemaps[1].show = false
          mapOptions.basemaps[2].show = false
          mapOptions.basemaps[3].show = true
        }
        if(that.mode){
          // mapOptions.scene.cameraController.enableRotate = false
          mapOptions.scene.sceneMode = 2
        }
        if(that.terrain){
          mapOptions.terrain.show = true
        }
        if(!that.geocoder){
          mapOptions.control.geocoder = false
        }
        var map = new mars3d.Map('mars3dContainer', mapOptions)
        map.on(mars3d.EventType.renderError, function (event) {
          window.location.reload()
        })
        // widget处理
        mars3d.Resource.fetchJson({ url: that.widgetUrl }).then((data) => {
          that.initStaticWidget(map, data)//暂时注释掉widget模块
        })

        // //地遥数据
        // let ad = document.createElement('script')
        // ad.type = 'text/javascript'
        // ad.src = '/lib/mars3d/thirdParty/pbf-mapbox/mapbox-gl.js'
        // document.body.appendChild(ad)
        // let dds = document.createElement('script')
        // dds.type = 'text/javascript'
        // dds.src = '/lib/mars3d/thirdParty/pbf-mapbox/PbfLayer.js'
        // document.body.appendChild(dds)
        // 打印测试信息
        // console.log('mars3d的Map主对象构造完成', map, mars3d)
        // console.log('其中Cesium原生的Cesium.Viewer为', map.viewer)
        that.$emit('onMapload',map);


        //风向
        let scripts = document.createElement('script')
        scripts.type = 'text/javascript'
        scripts.src = '/lib/mars3d/plugins/wind/netcdfjs.js'
        document.body.appendChild(scripts)
        let scriptss = document.createElement('script')
        scriptss.type = 'text/javascript'
        scriptss.src = '/lib/mars3d/plugins/wind/mars3d-wind.js'
        document.body.appendChild(scriptss)
        var tileLayer = new mars3d.layer.WmsLayer({
        url: 'http://58.144.147.215:90/geoservers/geoserver/fph/wms',
        layers: 'fph:gis_chongqing_xiangzhenjie',
        parameters: {
          transparent: true,
          format: 'image/png',
          cql_filter: `sysOrgCode = '${Vue.ls.get(USER_INFO)?Vue.ls.get(USER_INFO).orgCode:'A01'}'`,
        },
        getCapabilities: false,
        enablePickFeatures: false,
        popup: false,
        show: true,
        zIndex: 502,
        flyTo: false,
      })
        map.addLayer(tileLayer)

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
  width: 100%;
  height: 100%;
  overflow: hidden;
}
</style>
