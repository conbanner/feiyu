<template>
    <div>
        <a-modal
                title="地图"
                :width="800"
                style="height: 800px"
                :visible="mapVisible"
                cancelText="关闭"
                @cancel="mapHandleCancel"
                @ok="mapOk"
                :footer='null'
        >
            <div style="z-index: 1; position: relative" id="map">

            </div>
            <div v-if="deviceId" class="opendevice">
                <a-switch checked-children="开" un-checked-children="关" default-checked @change="onChange"/>
            </div>
        </a-modal>
    </div>
</template>
<script>
  import { getAction } from '@/api/manage'

  export default {
    props: {
      guijiDaolu:{
        type: Object
      },
      patrolObject: {
        type: Object
      },
      areaPatrolObject: {
        type: Object
      },
      centerLatLng: {
        type: Array
      },
      edit: {
        type: Boolean
      },
      deviceId: {
        type: Object
      }
    },
    data() {
      return {
        alarmLayer: null,
        map: null,
        marker: null,
        control: 1,
        mapVisible: true,
        ev: null,
        center: [],
        layers: null,
        lines:null,
      }
    },
    created() {
      if (!this.centerLatLng[0] || !this.centerLatLng[1]) {
        this.center = [29.35, 106.33]
      } else {
        this.center = this.centerLatLng
      }

    },
    mounted() {
      let that = this
      setTimeout(() => {
        that.initMap()
      }, 200)
    },
    methods: {
      addDaoLu(obj){
        if(obj.geometry){
          let arr = JSON.parse('['+obj.geometry+']')
          let points = []
          arr.map(item=>{
            points.push([item.lat,item.lng])
          })
          let lines = new L.polyline(points,{color:'red'}).addTo(this.map)
                this.map.fitBounds(lines.getBounds())
        }
        
      },
      getRegionalPatrolDel(obj){
        let that = this;
        getAction('/ffw-patorl-alarm/pa/paArea/paArea/getAllCode', {sysOrgCode:obj.sysOrgCode}).then(res => {
          if(res.success){
            if(res.result.length > 0){
              res.result.map((item) => {
                for(let i = 0; i < item.lngAndLat.length; i++){
                  item.lngAndLat[i] = [item.lngAndLat[i].lat,item.lngAndLat[i].lng]
                }
                console.log(item)
                let linespolygon = new L.polygon(item.lngAndLat,{color:'#41C542'}).addTo(that.map)
              })


            }
          }else{
            this.$message.error(res.message)
          }
        })
      },
      addLu(obj) {
        let that = this;
        let par = {
          userId: obj.userId,
          time: obj.patrolTime,
          terminal: 'pc'
        }
        getAction('/ffw-patorl-alarm/pa/patrolTarck/newPatrolTarckWaveFilter', par).then(res => {
          
          if (res.success) {
            let customIcons = L.icon({
              // iconUrl: require('../../assets/tc/rf_qdian.svg'), // 自定义图标路径
              iconSize: [38, 95], // 自定义图标大小
            });
            let customIcon = L.icon({
              // iconUrl: require('../../assets/tc/rf_zhongdian.svg'), // 自定义图标路径
              iconSize: [38, 95], // 自定义图标大小
            });
            if(res.result.startPlace){
              res.result.startPlace = res.result.startPlace.split('-')
              L.marker( [res.result.startPlace[1],res.result.startPlace[0]], { icon: customIcons }).addTo(that.map)
            }
            if(res.result.endPlace){
              res.result.endPlace = res.result.endPlace.split('-')
              L.marker([res.result.endPlace[1],res.result.endPlace[0]], {icon: customIcon}).addTo(that.map);
            }
            if (res.result.valid.length > 0) {
              res.result.valid.map((item, index) => {
                let array = [];
                item.map( (items,index) => {
                  let itemss = [items[1],items[0]]
                  array.push(itemss)
                })
                item = array
                let lines = new L.polyline(item,{color:'red'}).addTo(that.map)
                this.map.fitBounds(lines.getBounds())
              })
            }
          } else {
            this.$message.error(res.message)
          }
        })
      },
      onChange(checked) {
        if (checked) {
          this.addLayers()
        } else {
          this.addLayers(1)
        }
        console.log(`a-switch to ${checked}`)
      },
      mapOk() {
        if (this.edit) {
          let parms = {}
          if (this.ev) {
            parms = {
              lat: this.ev.latlng.lat,
              lng: this.ev.latlng.lng
            }
          } else {
            parms = {
              lat: this.center[0],
              lng: this.center[1]
            }
          }
          this.$emit('changeMap', parms)
        } else {
          this.$emit('changeMap', '无')
        }
        this.mapVisible = false
      },
      mapHandleCancel() {
        this.$emit('changeMap', '无')
        this.mapVisible = false
      },
      addLayers(num) {
        let that = this
        if (that.deviceId) {
          if (num == 1) {
            this.map.removeLayer(this.layers)
            this.map.removeLayer(this.alarmLayer)
            this.layers = null
            this.alarmLayer = null
            return
          }
          let DefaultIcon = L.icon({
            iconUrl: require('./hd(1).svg'),
            shadowUrl: require('./hd(1).svg'),
            iconAnchor: [10, 40]
          })
          this.alarmLayer = L.marker([that.deviceId.lat, that.deviceId.lng], { icon: DefaultIcon }).addTo(that.map)
          that.layers = L.tileLayer.wms(that.handleRequestUrl(`http://36.133.109.100:18060/geoserver/fph/wms`) + '?', {
            layers: window._CONFIG['khquLayers'],//需要加载的图层
            format: 'image/png',//返回的数据格式
            transparent: true,
            cql_filter: `id = '${that.deviceId.deviceId ? that.deviceId.deviceId : that.deviceId.source}'`,
            id: 'devlayer'
            //crs: L.CRS.EPSG4326
          })
          this.map.addLayer(this.layers)
        }
      },
      initMap() {
        let that = this
        this.map = L.map('map', {
          center: that.center,
          zoom: 8,
          zoomControl: false,
          attributionControl: false
        })
        L.tileLayer(
          'https://t{s}.tianditu.gov.cn/img_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILECOL={x}&TILEROW={y}&TILEMATRIX={z}&tk=88f43917129aff96f871ac3fed279d7d',
          { subdomains: ['0', '1', '2', '3', '4', '5', '6', '7'] }
        ).addTo(that.map)
        L.tileLayer(
          'https://t{s}.tianditu.gov.cn/cia_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=cia&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILECOL={x}&TILEROW={y}&TILEMATRIX={z}&tk=88f43917129aff96f871ac3fed279d7d',
          { subdomains: ['0', '1', '2', '3', '4', '5', '6', '7'] }
        ).addTo(that.map)
        that.addLayers()
        if (that.patrolObject) {
          that.addLu(that.patrolObject)
        }else if(that.areaPatrolObject){
          that.addLu(that.areaPatrolObject)
          that.getRegionalPatrolDel(that.areaPatrolObject)
        }else if(that.guijiDaolu){
          that.addDaoLu(that.guijiDaolu)
        }else{
          that.marker = L.marker(that.center).addTo(that.map)
        }
        if (!this.edit) {
          return
        }
        that.map.on('click', function(ev) {
          that.ev = ev
          that.marker.setLatLng([ev.latlng.lat, ev.latlng.lng])
        })
      }
    }
  }
</script>
<style lang="less" scoped>
    .opendevice {
        position: absolute;
        top: 100px;
        left: 50px;
        z-index: 2;
    }

    #map {
        width: 756px;
        height: 500px;
    }
</style>
