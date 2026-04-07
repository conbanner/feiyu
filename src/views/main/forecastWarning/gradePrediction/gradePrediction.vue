<template>
  <div class="marsfa">
    <a-tabs v-model="activekey">
      <a-tab-pane key="1" tab="人工发布">
        <div class="tableDiv">
          <rgfb></rgfb>
        </div>
      </a-tab-pane>
      <a-tab-pane key="2" tab="自动预测">
        <div v-if="activekey == '2'" class="tableDiv tableDivs">
          <Mars3d @onMapload="onMapload" :mode="true" ref="mars3d"></Mars3d>
          <TimeLine @changeTimes='changeTimes' :querParam='querParam' :currentTime="currentTime"></TimeLine>
          <div class="marsfa-tl">
            <div class="marsfa-tl-top">
              <span>等级图例</span>
              <div>
                <a-checkbox v-model="isShow.value" @change="onChangeVlaue"> 数值 </a-checkbox>
                <a-checkbox v-model="isShow.color" @change="onChangeColor"> 填色 </a-checkbox>
              </div>
            </div>
            <div  class="marsfa-tl-center">
              <div
                v-for="item in colorDiv['等级图例'].colors"
                :style="{ background: item.color, width: itemWidth }"
                :key="item.color"
              >
                <span>{{ item.num }}</span>
              </div>
            </div>
          </div>
        </div>
      </a-tab-pane>
    </a-tabs>
  </div>
</template>

<script>
import rgfb from './rgfb'
import Mars3d from '@/components/mars-map/index.vue'
import TimeLine from './timeline.vue'
import moment from 'moment'
import { DEPART, USER_CODE, ORGCODE, USER_INFO } from '@/store/mutation-types'
import Vue from 'vue'
import { getAction, postAction } from '@/api/manage'
var mapsdg
var graphicLayerDj
export default {
  name: 'gradePrediction',
  components: {
    rgfb,
    Mars3d,
    TimeLine,
  },
  data() {
    return {
      isShow: {
        value: true,
        color: true,
      },
      querParam: {
        sources: null,
        type: null,
        date: null,
      },
      currentTime: new Date(moment().format('YYYY-MM-DD HH:mm:ss')),
      activekey: '1',
      colorDiv: {
        等级图例: {
          name: '等级图例',
          colors: [
            { color: 'rgb(255, 255, 226)', num: '低' },
            { color: 'rgb(114, 223, 255)', num: '较低' },
            { color: 'rgb(255, 255, 0)', num: '较高' },
            { color: 'rgb(255, 173, 10)', num: '高' },
            { color: 'rgb(255, 0, 0)', num: '极高' },
          ],
        },
      },
    }
  },
  methods: {
    moment,
    changeTimes(times) {
       var flag = mapsdg.getLayerById('qxwd')
        if (flag) {
          flag.show = false
          flag.destroy()
        }
      this.isShow.value = true
      this.isShow.color = true
      this.currentTime = new Date(times)
      graphicLayerDj.clear()
      var flag = mapsdg.getLayerById('qxwd')
          if (flag) {
            flag.show = false
            flag.destroy()
          }
      this.addLayer()
      this.addPoint()
    },
    onMapload(map) {
      mapsdg = map
      graphicLayerDj = new mars3d.layer.GraphicLayer({})
      mapsdg.addLayer(graphicLayerDj) 
      this.addLayer()
      this.addPoint()
    },
    addLayer(){
      let time = moment(this.currentTime).format('YYYY-MM-DD HH') + ':00:00'
      var tileLayer = new mars3d.layer.WmsLayer({
        id: 'qxwd',
        url: 'http://58.144.147.215:90/geoservers/geoserver/fph/wms',
        layers: 'gis_fireLevel',
        parameters: {
          transparent: true,
          format: 'image/png',
          cql_filter: `level_time='${time}'`,
        },
        enablePickFeatures: false,
        popup: false,
        zIndex:1,
        show: true,
        flyTo: false,
      })
      mapsdg.addLayer(tileLayer)
    },
    onChangeVlaue(e) {
      graphicLayerDj.clear()
      if (this.isShow.value) {
        this.addPoint()
      } else {
        graphicLayerDj.clear()
      }
    },
    addPoint(){
      let time = moment(this.currentTime).format('YYYY-MM-DD HH') + ':00:00'
      getAction('/fgfws-factor-module/weather/weather/getQxDataBytime',{time:time}).then(res=>{
        res.result.map(item=>{
          this.addlabels(item)
        })
      })
    },
    addlabels(obj){
      let str
      switch (obj.dataFire) {
        case '一':
          str = '低'
          break;
          case '二':
          str = '较低'
          break;
          case '三':
          str = '较高'
          break;
          case '四':
          str = '高'
          break;
          case '五':
          str = '极高'
          break;
        default:
          break;
      }
      const graphics = new mars3d.graphic.LabelPrimitive({
        name: '贴地文字',
        position: new mars3d.LngLatPoint(obj.lng, obj.lat),
        style: {
          text: str,
          font_size: 14,
          // font_weight: 'bold',
          color: 'black',
          outline: false,
          outlineColor: 'black',
          clampToGround: false,
          distanceDisplayCondition: true,
          distanceDisplayCondition_near: 0,
          distanceDisplayCondition_far: 20000,
        },
      })
      graphicLayerDj.addGraphic(graphics)
    },
    onChangeColor(e) {
      if (this.isShow.color) {
          var flag = mapsdg.getLayerById('qxwd')
          if (flag) {
            flag.show = true
          }
      } else {
        var flag = mapsdg.getLayerById('qxwd')
        if (flag) {
          flag.show = false
        }
      }
    },
  },
  computed: {
    itemWidth() {
      return 100 / this.colorDiv['等级图例'].colors.length + '%' // 计算每个项的宽度
    },
  },
}
</script>

<style scoped lang='less'>
.marsfa {
  height: calc(100vh - 64px);
  .marsfa-tl {
    position: absolute;
    z-index: 2;
    width: 376px;
    min-height: 82px;
    border-radius: 4px;
    background: rgba(24, 24, 24, 0.75);
    bottom: 150px;
    left: 3%;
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
  .ant-tabs {
    height: 100%;
    width: 100%;
    .tableDiv {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    /*background: #fff;*/
    /deep/.ant-tabs-bar {
      margin: 0;
      background: #fff;
    }
    /deep/.ant-tabs-nav {
      margin-left: 20px;
      .ant-tabs-tab {
        margin-right: 12px;
        padding: 12px 6px;
        color: #191919;
        font-size: 15px;
      }
      .ant-tabs-tab-active {
        font-weight: bold;
        text-shadow: inherit;
      }
      .ant-tabs-tab:hover {
        color: #2575e6;
      }
    }
    /deep/.ant-tabs-content {
      height: calc(100% - 50px);
      background: #f3f4f7;
    }
  }
  .tableDivs {
  }
}
</style>
