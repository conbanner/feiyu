<template>
  <div>
    <a-modal
      title="地图"
      :width="860"
      style="height: 800px"
      :visible="mapVisible"
      cancelText="关闭"
      @cancel="mapHandleCancel"
      @ok="mapOk"
    >
      <div style="z-index: 1; position: relative" id="map"></div>
    </a-modal>
  </div>
</template>
<script>
export default {
  props: {
    centerLatLng: {
      type: Array,
    },
    edit: {
      type: Boolean,
    },
    mapVisible:Boolean
  },
  data() {
    return {
      map: null,
      marker: null,
      control: 1,

      ev: null,
      center: [],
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
    mapOk() {
      if (this.edit) {
        let parms = {}
        if (this.ev) {
          parms = {
            lat: (this.ev.latlng.lat).toFixed(6),
            lng: (this.ev.latlng.lng).toFixed(6),
          }
        } else {
          parms = {
            lat: this.center[0],
            lng: this.center[1],
          }
        }
        this.$emit('changeMap', parms)
      } else {
        this.$emit('changeMap', '无')
      }
      this.mapHandleCancel()
    },
    mapHandleCancel() {
      this.$emit('mapHandleCancel')
    },
    initMap() {
      let that = this
      let map = L.map('map', {
        center: that.center,
        zoom: 12,
        zoomControl: false,
        attributionControl: false,
      })
      this.map = map //data上需要挂载
      L.tileLayer(
        'http://t{s}.tianditu.gov.cn/img_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILECOL={x}&TILEROW={y}&TILEMATRIX={z}&tk=88f43917129aff96f871ac3fed279d7d',
        { subdomains: ['0', '1', '2', '3', '4', '5', '6', '7'] }
      ).addTo(map)
      L.tileLayer(
        'http://t{s}.tianditu.gov.cn/cia_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=cia&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILECOL={x}&TILEROW={y}&TILEMATRIX={z}&tk=88f43917129aff96f871ac3fed279d7d',
        { subdomains: ['0', '1', '2', '3', '4', '5', '6', '7'] }
      ).addTo(map)
      that.marker = L.marker(that.center).addTo(that.map)
      if(!this.edit){
        return
      }
      that.map.on('click', function (ev) {
        console.log(ev)
        that.ev = ev
        that.marker.setLatLng([ev.latlng.lat, ev.latlng.lng])
      })
    },
  },
}
</script>
<style lang="less" scoped>
#map {
  width: 756px;
  height: 500px;
}
</style>
