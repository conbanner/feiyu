<template>
  <div class="rwsty">
    <div v-if="selmenu || (topTitle.startTime && topTitle.endTime)" class="rwsty-topContent">
      <div>{{ topTitle.label }}</div>
      <div>
        <span>{{ topTitle.startTime | datefilter }}</span> <span v-if="topTitle.endTime">-</span
        ><span>{{ topTitle.endTime | datefilter }}</span>
      </div>
    </div>
    <div class="rwsty-menu">
      <div
        @click="changeMenu(item)"
        class="rwsty-menu-item"
        :class="selmenu == item.id ? 'active' : ''"
        v-for="item in menu"
        :key="item.id"
      >
        <img :src="selmenu == item.id ? item.selimg : item.img" :title="item.title" />
        <span>{{ item.title }}</span>
        <div v-if="item.title != '人为活动'" class="rwsty-menu-item-line"></div>
      </div>
    </div>
    <div class="rwsty-toolbar fullsceen">
      <div
        class="rwsty-toolbar-item"
        v-if="item.title == '专业'"
        :class="zylayer ? 'active' : ''"
        @click="leftMenu(item)"
        v-for="item in toolbar"
        :key="item.id"
      >
        <img :src="zylayer ? item.selimg : item.img" :title="item.title" />
        <span>{{ item.title }}</span>
      </div>
    </div>
    <div class="rwsty-toolbar fullsceens">
      <div
        class="rwsty-toolbar-item"
        v-if="item.title == '全屏'"
        @click="leftMenu(item)"
        v-for="item in toolbar"
        :key="item.id"
      >
        <img :src="item.img" :title="item.title" />
        <span>{{ item.title }}</span>
      </div>
    </div>
    <div v-if="zylayer" class="zhuanyeLayerStyle">
      <div class="zhuanyeLayerStyle-top">
        <div class="zhuanyeLayerStyle-top-title">
          <img src="./qximg/fxypt.svg" alt="" />
        </div>
        <div class="zhuanyeLayerStyle-top-yz">
          <img src="./qximg/rwys.svg" alt="" />
          <div class="zhuanyeLayerStyle-top-yz-content">
            <span :class="zyquerParam.sources == '野外用火' ? 'activeSpan' : ''" @click="sourcesChange('野外用火')"
              >野外用火</span
            >
            <span :class="zyquerParam.sources == '人为活动' ? 'activeSpan' : ''" @click="sourcesChange('人为活动')"
              >人为活动</span
            >
          </div>
        </div>
        <div v-if="zyquerParam.sources == '人为活动'" class="zhuanyeLayerStyle-top-ly">
          <img src="./qximg/lx.svg" alt="" />
          <div class="zhuanyeLayerStyle-top-ly-content">
            <span
              @click="dataSourceChange('重大活动')"
              :class="zyquerParam.activeType == '重大活动' ? 'activeSpan' : ''"
              >重大活动</span
            >
            <span
              @click="dataSourceChange('重大事件')"
              :class="zyquerParam.activeType == '重大事件' ? 'activeSpan' : ''"
              >重大事件</span
            >
            <span @click="dataSourceChange('其他')" :class="zyquerParam.activeType == '其他' ? 'activeSpan' : ''"
              >其他</span
            >
          </div>
        </div>

        <div class="zhuanyeLayerStyle-top-sjfw">
          <img src="./qximg/sjfw.svg" alt="" />
          <div class="zhuanyeLayerStyle-top-sjfw-content">
            <a-range-picker
              :allowClear="false"
              formt="YYYY-MM-DD"
              valueFormat="yyyy-MM-DD"
              v-model="zyquerParam.date"
              :popupStyle="{ zIndex: 55555550, 'border-radius': '4px' }"
            />
          </div>
        </div>
        <div v-if="zyquerParam.sources == '野外用火'" class="zhuanyeLayerStyle-top-yz">
          <img src="./qximg/yhlx.svg" alt="">
          <div class="zhuanyeLayerStyle-top-yz-content">
            <span @click="labelChange('生产性用火')" :class="zyquerParam.labelName.indexOf('生产性用火')!==-1?'activeSpan':''">生产性用火</span>
            <span @click="labelChange('非生产性用火')" :class="zyquerParam.labelName.indexOf('非生产性用火')!==-1?'activeSpan':''">非生产性用火</span>
            <span @click="labelChange('天然火源')" :class="zyquerParam.labelName.indexOf('天然火源')!==-1?'activeSpan':''">天然火源</span>
            <span @click="labelChange('设备设施起火')" :class="zyquerParam.labelName.indexOf('设备设施起火')!==-1?'activeSpan':''">设备设施起火</span>
            <span @click="labelChange('人为纵火')" :class="zyquerParam.labelName.indexOf('人为纵火')!==-1?'activeSpan':''">人为纵火</span>
            <span @click="labelChange('其他')" :class="zyquerParam.labelName.indexOf('其他')!==-1?'activeSpan':''">其他</span>
          </div>
        </div>
      </div>
      <div class="zhuanyeLayerStyle-bot">
        <div @click="zhuanyeSearchReset()">重置</div>
        <div @click="handSure()">查询</div>
      </div>
    </div>
    <div id="rwzhuanye" class="rwzhuanye">
      <div class="rwzhuanye-tit">因子</div>
      <div>
        <a-radio-group @change="sourcesChange" v-model="zyquerParam.sources">
          <a-row>
            <a-col :span="12">
              <a-radio value="野外用火"> 野外用火 </a-radio>
            </a-col>
            <a-col :span="12">
              <a-radio value="人为活动"> 人为活动 </a-radio>
            </a-col>
          </a-row>
        </a-radio-group>
      </div>
      <template v-if="zyquerParam.sources == '人为活动'">
        <div class="rwzhuanye-tit">类型</div>
        <div>
          <a-radio-group v-model="zyquerParam.activeType">
            <a-row>
              <a-col :span="9">
                <a-radio value="重大活动"> 重大活动 </a-radio>
              </a-col>
              <a-col :span="9">
                <a-radio value="重大事件"> 重大事件 </a-radio>
              </a-col>
              <a-col :span="6">
                <a-radio value="其他"> 其他 </a-radio>
              </a-col>
            </a-row>
          </a-radio-group>
        </div>
      </template>
      <div class="rwzhuanye-tit">时间</div>
      <div class="rwzhuanye-date">
        <a-range-picker
          formt="YYYY-MM-DD"
          :allowClear="false"
          valueFormat="yyyy-MM-DD"
          v-model="zyquerParam.date"
          :popupStyle="{ zIndex: 55555550, 'border-radius': '4px' }"
        />
      </div>
      <div class="rwzhuanye-bottom">
        <!-- <div>重置</div> -->
        <div @click="handSure()">确认</div>
      </div>
    </div>
    <RwdetailVue ref="detail" v-if="botStatus"></RwdetailVue>
    <div ref="mapContainer" id="mapsrl" class="mapsrl"></div>
  </div>
</template>

<script>
import { Scene, HeatmapLayer, LineLayer, Popup, RasterLayer, Marker, PointLayer } from '@antv/l7'
import { Map } from '@antv/l7-maps'
import { getAction } from '../../api/manage'
import Jsons from './rwimg/cq.json'
import RwdetailVue from './newComponent/rwdetail.vue'
import moment from 'moment'
var scense
export default {
  components: {
    RwdetailVue,
  },
  props: {},
  data() {
    return {
      zylayer: false,
      topTitle: {
        label: null,
        startTime: null,
        endTime: null,
      },
      ywselect: {},
      zyquerParam: {
        sources: '野外用火',
        date: [],
        startDay: null,
        endDay: null,
        activeType: null,
        labelName:[]
      },
      querParam: {
        startDay: null,
        endDay: null,
      },
      zylayer: null,
      botStatus: false,
      selmenu: null,
      year: 2024,
      menu: [
        { id: 1, img: require('./rwimg/yw.svg'), selimg: require('./rwimg/ywsel.svg'), title: '野外用火' },
        { id: 2, img: require('./rwimg/rw.svg'), selimg: require('./rwimg/rwsel.svg'), title: '人为活动' },
      ],
      toolbar: [
        { id: 4, img: require('./qximg/qp.svg'), selimg: require('./qximg/ylsel.svg'), title: '全屏' },
        { id: 5, img: require('./qximg/zy.svg'), selimg: require('./qximg/selzy.svg'), title: '专业' },
      ],
      type: [
        { id: 2024, name: '2024' },
        { id: 2023, name: '2023' },
        { id: 2022, name: '2022' },
      ],
    }
  },
  methods: {
    labelChange(type){
      const index = this.zyquerParam.labelName.indexOf(type);
      if (index !== -1) {
          // 如果数组中存在该值，删除它
          this.zyquerParam.labelName.splice(index, 1);
      } else {
          // 如果数组中不存在该值，添加它
          this.zyquerParam.labelName.push(type);
      }
    },
    zhuanyeSearchReset() {
      this.zyquerParam.labelName = []
      let that = this
      that.topTitle = {
        label: null,
        startTime: null,
        endTime: null,
      }
      that.botStatus = false
      let layer1 = scense.getLayerByName('relitu')
      if (layer1) {
        scense.removeLayer(layer1)
      }
      let layer2 = scense.getLayerByName('rwhd')
      if (layer2) {
        scense.removeLayer(layer2)
      }
      scense.removeAllMarkers()
      // scense.off('click', this.mapClick)
    },
    dataSourceChange(type) {
      this.zyquerParam.activeType = type
    },
    handSure() {
      this.botStatus = false
      let layer1 = scense.getLayerByName('relitu')
      if (layer1) {
        scense.removeLayer(layer1)
      }
      let layer2 = scense.getLayerByName('rwhd')
      if (layer2) {
        scense.removeLayer(layer2)
      }
      scense.removeAllMarkers()
      // scense.off('click', this.mapClick)
      if (this.zyquerParam.sources == '野外用火') {
        let par = {
          startDay: this.zyquerParam.date[0] + ' 00:00:00',
          endDay: this.zyquerParam.date[1] + ' 23:59:59',
          labelName:this.zyquerParam.labelName.toString()?this.zyquerParam.labelName.toString():null
        }
        this.topTitle = {
          label: '野外用火情况',
          startTime: moment(this.zyquerParam.date[0]).format('MM月DD日 HH时') ,
          endTime: moment(this.zyquerParam.date[1]).format('MM月DD日 HH时') ,
        }
        this.init(par)
      } else if (this.zyquerParam.sources == '人为活动') {
        let par = {
          startDay: this.zyquerParam.date[0] + ' 00:00:00',
          endDay: this.zyquerParam.date[1] + ' 23:59:59',
          activeType: this.zyquerParam.activeType,
        }
        this.topTitle = {
          label: '人为活动情况',
          startTime: moment(this.zyquerParam.date[0]).format('MM月DD日 HH时') ,
          endTime: moment(this.zyquerParam.date[1]).format('MM月DD日 HH时') ,
        }
        this.rwHd(par)
      }
    },
    sourcesChange(type) {
      this.zyquerParam.sources = type
      if (this.zyquerParam.sources == '野外用火') {
        this.zyquerParam.date = [moment().subtract(1, 'days').format('YYYY-MM-DD'), moment().format('YYYY-MM-DD')]
      } else if (this.zyquerParam.sources == '人为活动') {
        this.zyquerParam.date = [moment().subtract(30, 'days').format('YYYY-MM-DD'), moment().format('YYYY-MM-DD')]
        this.zyquerParam.activeType = '重大活动'
      }
      console.log(this.zyquerParam.sources)
    },
    leftMenu(obj) {
      let that = this
      if (obj.id == 4) {
        let element = document.documentElement // 获取整个文档
        if (document.fullscreenElement) {
          document.exitFullscreen()
        } else {
          element.webkitRequestFullscreen()
        }
      }
      if (obj.id == 5) {
        if (this.zylayer) {
          that.topTitle = {
            label: null,
            startTime: null,
            endTime: null,
          }
          that.zylayer = null
          that.botStatus = false
          let layer1 = scense.getLayerByName('relitu')
          if (layer1) {
            scense.removeLayer(layer1)
          }
          let layer2 = scense.getLayerByName('rwhd')
          if (layer2) {
            scense.removeLayer(layer2)
          }
          scense.removeAllMarkers()
          // scense.off('click', this.mapClick)
          this.zylayer = false
          return
        }
        this.zylayer = true
        this.botStatus = false
        let layer1 = scense.getLayerByName('relitu')
        if (layer1) {
          scense.removeLayer(layer1)
        }

        let layer2 = scense.getLayerByName('rwhd')
        if (layer2) {
          scense.removeLayer(layer2)
        }
        scense.removeAllMarkers()
        // scense.off('click', this.mapClick)
        this.selmenu = null
        this.zyquerParam.sources = '野外用火'
        this.zyquerParam.date = [moment().subtract(1, 'days').format('YYYY-MM-DD'), moment().format('YYYY-MM-DD')]

        return
        this.zylayer = layer.open({
          id: `rwzhuanyesss123`,
          title: '风险研判',
          skin: 'layer_styleback',
          type: 1,
          offset: 'r',
          shade: false,
          resize: false,
          content: $(`#rwzhuanye`),
          end: function (a, b) {
            that.topTitle = {
              label: null,
              startTime: null,
              endTime: null,
            }
            that.zylayer = null
            that.botStatus = false
            let layer1 = scense.getLayerByName('relitu')
            if (layer1) {
              scense.removeLayer(layer1)
            }
            let layer2 = scense.getLayerByName('rwhd')
            if (layer2) {
              scense.removeLayer(layer2)
            }
            scense.removeAllMarkers()
            scense.off('click', this.mapClick)
          },
          success: function (layero, index) {},
        })
      }
    },
    changeMenu(obj) {
      console.log(scense.getCenter())
      if (this.zylayer) {
        this.$message.warning('请先关闭专业模式！')
        return
      }
      this.botStatus = false
      if (this.selmenu == obj.id) {
        this.topTitle = {
          label: null,
          startTime: null,
          endTime: null,
        }
        let layer = scense.getLayerByName('relitu')
        if (layer) {
          scense.removeLayer(layer)
        }

        scense.removeAllMarkers()
        let layer2 = scense.getLayerByName('rwhd')
        if (layer2) {
          scense.removeLayer(layer2)
        }
        // scense.off('click', this.mapClick)
        this.selmenu = null
        return
      }
      if (obj.id == 1) {
        let layer2 = scense.getLayerByName('rwhd')
        if (layer2) {
          scense.removeLayer(layer2)
        }
        this.querParam.startDay = moment().subtract(1, 'days').format('YYYY-MM-DD') + ' 00:00:00'
        this.querParam.endDay = moment().format('YYYY-MM-DD') + ' 23:59:59'
        this.querParam.activeType = null
        this.topTitle = {
          label: '野外用火情况',
          startTime: moment(this.querParam.startDay).format('MM月DD日 HH时') ,
          endTime: moment(this.querParam.endDay).format('MM月DD日 HH时') ,
        }
        this.init()
      } else if (obj.id == 2) {
        this.topTitle = {
          label: '人为活动情况',
          startTime: moment(this.querParam.startDay).format('MM月DD日 HH时') ,
          endTime: moment(this.querParam.endDay).format('MM月DD日 HH时') ,
        }
        // scense.off('click', this.mapClick)
        let layer1 = scense.getLayerByName('relitu')
        if (layer1) {
          scense.removeLayer(layer1)
        }
        scense.removeAllMarkers()
        this.querParam.startDay = moment().subtract(30, 'days').format('YYYY-MM-DD') + ' 00:00:00'
        this.querParam.endDay = moment().format('YYYY-MM-DD') + ' 23:59:59'
        this.querParam.activeType = null
        this.rwHd()
      } else {
      }
      this.selmenu = obj.id
    },
    async rwHd(par) {
      var shadow = layer.load(0, {
        shade: [0.5, '#000'],
        content: '数据加载中,请稍后...',
      })
      let that = this
      var arr = await getAction(
        '/fgfws-factor-module/webActivityMonitoring/webActivityMonitoring/rangeList',
        par ? par : this.querParam
      )
      console.log(arr)
      scense.addImage('marker', require('./qximg/rwbill.svg'))
      var data = [
        { lng: 107.979605, lat: 30.191865, id: '123' },
        { lng: 108.857019, lat: 29.322428, id: '22223' },
        { lng: 120.15, lat: 30.3 },
        { lng: 120.14, lat: 30.28 },
        // 添加更多点...
      ]
      const imageLayer = new PointLayer({ name: 'rwhd', zIndex: 8 })
        .source(arr.result ? arr.result : [], {
          parser: {
            type: 'json',
            x: 'lng',
            y: 'lat',
          },
        })
        .shape('marker')
        .size(12)
      scense.addLayer(imageLayer)
      imageLayer.on('click', (e) => {
        console.log(e)
        const feature = e.feature // 获取点击的特征

        // const { lng, lat, id } = feature // 提取经纬度和其他属性
        that.botStatus = true
        that.$nextTick(() => {
          that.$refs.detail.setData(feature, 2)
        })
      })
      layer.close(shadow)
    },
    init(par) {
      let that = this
      var shadow = layer.load(0, {
        shade: [0.5, '#000'],
        content: '数据加载中,请稍后...',
      })
      var obj = {
        type: 'FeatureCollection',
        crs: {
          type: 'name',
          properties: {
            name: 'urn:ogc:def:crs:OGC:1.3:CRS84',
          },
        },
        features: [],
      }

      getAction('/fgfws-factor-module/pa/fireAlarm/fireAlarm/rangeList', par ? par : this.querParam)
        .then((res) => {
          let arr = []

          res.result.map((item) => {
            let ob = {
              type: 'Feature',
              geometry: {
                type: 'Point',
                coordinates: [],
              },
              properties: {
                id: 'ak16994521',
                mag: 1,
              },
            }
            ob.geometry.coordinates = [item.lng, item.lat, 0]
            ob.properties.id = item.id
            arr.push(ob)
          })

          obj.features = arr
          const layers = new HeatmapLayer({ zIndex: 3, name: 'relitu' })
            .source(obj)
            .shape('heatmap')
            .size('mag', [0, 1.0]) // weight映射通道
            .style({
              opacity: 0.7,
              intensity: 2,
              radius: 20,
              rampColors: {
                colors: ['#FF4818', '#F7B74A', '#FFF598', '#91EABC', '#2EA9A1', '#206C7C'].reverse(),
                positions: [0, 0.2, 0.4, 0.6, 0.8, 1.0],
              },
            })
            layers.on('click', (e) => {
              console.log(e,'123')
              let lnglats = {
                lng:e.lngLat.lng,
                lat:e.lngLat.lat
              }
              that.mapClick(lnglats)
            });
          scense.on('click',(e)=>{
            if(!e.featureId){
              scense.removeAllMarkers()
            }
          })
          scense.addLayer(layers)
          layer.close(shadow)
        })
        .catch(() => {
          layer.close(shadow)
        })
    },
    async mapClick(lnglat) {
      let that = this
      scense.removeAllMarkers()
      let polygon = Jsons.features[0].geometry.coordinates
      let points = [lnglat.lng, lnglat.lat]
      let flag = await this.isPointInsideMultiPolygon(polygon, points)
      if (!flag) {
        this.botStatus = false
        return
      }
      let par = {}
      if (!this.selmenu) {
        if (this.zyquerParam.date) {
          par.startDay = this.zyquerParam.date[0] + ' 00:00:00'
          par.endDay = this.zyquerParam.date[1] + ' 23:59:59'
        }
      } else {
        par = this.querParam
      }
      let res = await getAction('/fgfws-factor-module/pa/fireAlarm/fireAlarm/nearPoint', {
        ...par,
        lng: lnglat.lng,
        lat: lnglat.lat,
      })
      let obj = res.result ? res.result : {}
      this.ywselect = res.result ? res.result : {}
      // 创建自定义图标
      const popup = new Popup({
        offsets: [0, 10],
        closeButton: false,
      })
      popup.setLnglat(lnglat)
      popup.setHTML(`<div >
        <div style='font-size: 14px;margin-bottom:9px;color:#FFFFFF'>${obj.address ? obj.address : '暂无数据'}</div>
          <div style='display:flex;width: 100%;justify-content: space-between;align-items: center;'>
            <span style='font-size: 16px;margin-right:5px;font-weight:bold;color:#FFFFFF' id='typeValue'>${
              obj.labelName ? obj.labelName : '暂无数据'
            }</span>
            <img id="imgselec" style='cursor: pointer;' src=${require('./qximg/jiantou.svg')} />
          </div>
        </div>`)
      const customIcon = new Image()
      customIcon.src = require('./qximg/bill.png') // 替换为您的图标 URL
      const marker = new Marker({
        element: customIcon,
      })
        .setLnglat([lnglat.lng * 1,lnglat.lat])
        .setPopup(popup)
        .openPopup()

      scense.addMarker(marker)

      // scense.addPopup(popup)
      // 绑定点击事件
      document.getElementById('imgselec').addEventListener('click', (event) => {
        if (event.target && event.target.id === 'imgselec') {
          // alert('按钮被点击了！')
          that.botStatus = true
          that.$nextTick(() => {
            that.$refs.detail.setData(that.ywselect, 1)
          })
        }
      })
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
  },
  created() {
    // this.init()
  },
  mounted() {
    scense = new Scene({
      id: 'mapsrl',
      logoVisible: false,
      preserveDrawingBuffer: true,
      map: new Map({
        center: [108.36890542189747, 30.188678970626512],
        zoom: 7,
        maxZoom: 18, // 设置最大缩放级别
        minZoom: 7, // 设置最小缩放级别
      }),
      // map: new GaodeMap({
      //   style: 'amap://styles/dark',
      //   token: '9681398961453727a6870318c53ff05d',
      //   center: [107.149423, 29.912902],
      //   zoom: 8.032456779444394,
      // }),
    })
    const url1 = 'https://t0.tianditu.gov.cn/img_w/wmts?tk=88f43917129aff96f871ac3fed279d7d&'
    const layer1 = new RasterLayer({
      zIndex: 1,
    }).source(url1, {
      parser: {
        type: 'rasterTile',
        tileSize: 256,
        wmtsOptions: {
          layer: 'img',
          tileMatrixset: 'w',
          format: 'tiles',
        },
      },
    })
    const url2 = 'https://t0.tianditu.gov.cn/cia_w/wmts?tk=88f43917129aff96f871ac3fed279d7d&'
    const layer2 = new RasterLayer({
      zIndex: 2,
    }).source(url2, {
      parser: {
        type: 'rasterTile',
        tileSize: 256,
        wmtsOptions: {
          layer: 'cia',
          tileMatrixset: 'w',
          format: 'tiles',
        },
      },
    })

    scense.on('loaded', () => {
      scense.addLayer(layer1)
      scense.addLayer(layer2)
      const layer = new LineLayer({ zIndex: 6 }).source(Jsons).size(2).shape('line').style({
        opacity: 0.8,
        sourceColor: 'white',
        targetColor: 'white',
      })
      scense.addLayer(layer)
    })

    return
  },
  filters: {
    datefilter(dates) {
      return dates
      if (!dates) {
        return null
      }
      return dates.replace(/(\d{4})-(\d{2})-(\d{2})/, '$1年$2月$3日')
    },
  },
  beforeDestroy() {
    layer.closeAll()

    console.log(scense)
    if (scense) {
      scense.destroy()
      scense = null
    }
  },
}
</script>

<style scoped lang='less'>
.zhuanyeLayerStyle {
  position: absolute;
  z-index: 200;
  top: 5%;
  right: 100px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(24, 24, 24, 0.5);
  backdrop-filter: blur(15px);
  border-radius: 4px;
  width: 240px;
  height: 566px;
  &-top {
    padding: 0 8px;
    &-title {
      margin-top: 10px;
    }
    &-yz,
    &-ly,
    &-sj,
    &-sjfw {
      > img {
        margin-top: 16px;
        margin-bottom: 8px;
      }
    }
    &-yz,
    &-ly,
    &-sj {
      &-content {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        grid-gap: 6px;
        > span {
          height: 28px;
          display: flex;
          justify-content: center;
          align-items: center;
          cursor: pointer;
          background: rgba(45, 91, 255, 0.2);
          border: 2px;
          font-size: 14px;
          color: white;
        }
        > .activeSpan {
          background: rgb(45, 91, 255);
        }
      }
    }
    &-yz{
      &-content {
      grid-template-columns: repeat(2, 1fr);

      }
    }
    &-sjfw {
      &-content {
        ::v-deep {
          .ant-input {
            box-shadow: none !important;
            color: white !important;
            background: rgba(45, 91, 255, 0.2) !important;
            border: none;
          }
          .ant-calendar-range-picker-separator {
            color: white !important;
          }
        }
      }
    }
  }
  &-bot {
    position: absolute;
    bottom: 0;
    width: 100%;
    display: flex;
    > div {
      width: 50%;
      cursor: pointer;
      height: 30px;
      font-size: 15px;
      color: white;
      display: flex;
      justify-content: center;
      align-items: center;
      background: rgba(255, 255, 255, 0.15);
    }
    > :last-child {
      background: rgba(45, 91, 255, 0.8);
    }
  }
}
.rwzhuanye {
  display: none;
  color: white;
  background: rgba(24, 24, 24, 0.6);
  padding: 0 16px;
  width: 320px;
  overflow: hidden;
  > div {
    width: 100%;
  }
  &-tit {
    font-size: 14px;
    margin-top: 20px;
    margin-bottom: 8px;
  }
  ::v-deep {
    .ant-radio-group {
      width: 100%;
    }
    .ant-row {
      padding: 0 14px;
      background: rgba(255, 255, 255, 0.1);
    }
    .ant-col {
      height: 42px;
      display: flex;
      align-items: center;
    }
    .ant-radio-wrapper {
      color: white;
    }
  }
  &-date {
    // margin-top: 10px;
    width: 100%;
    ::v-deep {
      .ant-input {
        height: 42px;
        line-height: 42px;
        box-shadow: none !important;
        color: white !important;
        background: rgba(255, 255, 255, 0.1) !important;
        border: none;
      }
      .ant-calendar-range-picker-input {
        height: 42px;
        line-height: 42px;
      }
      .ant-calendar-range-picker-separator {
        color: white !important;
      }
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
    // > div:nth-child(1) {
    //   border: 1px solid rgb(35, 114, 176);
    //   margin-right: 20px;
    // }
    > div:nth-child(1) {
      background: rgb(35, 114, 176);
    }
  }
}
.rwsty {
  position: relative;
  width: 100%;
  height: 100%;
  &-topContent {
    position: absolute;
    z-index: 20;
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
  &-menu {
    position: absolute;
    z-index: 2000;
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
      height: 80px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: white;
      position: relative;
      font-size: 14px;
      >img{
        width: 22px;
        height: 22px;
      }
      // border-bottom: 1px dashed #D6D6D6;
      > span {
        text-align: center;
        width: 80%;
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
    z-index: 2000;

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
      font-size: 14px;
      >img{
        width: 22px;
        height: 22px;
      }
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
    top: calc(5% + 175px);
  }
  .fullsceens {
    top: calc(5% + 175px + 80px);
  }
  &-type {
    position: absolute;
    z-index: 2;
    top: 20px;
    left: 26px;
    height: 32px;
    background: white;
    border-radius: 100px;
    display: flex;
    &-item {
      border-radius: 100px;
      width: 191px;
      display: flex;
      justify-content: center;
      align-items: center;
      cursor: pointer;
      color: rgb(26, 26, 26);
      font-size: 14px;
      >img{
        width: 22px;
        height: 22px;
      }
    }
    > .active {
      background: rgb(45, 91, 255);
      color: rgb(255, 255, 255);
    }
  }
  &-type {
    top: 65px;
    .rwsty-menu-item {
      width: 128px;
      font-size: 14px;

      font-weight: bold;
    }
  }
}

.mapsrl {
  position: relative;
  overflow: hidden;
  width: 100%;
  height: calc(100vh - 64px);
}
.haha {
  height: 100vh;
}
</style>