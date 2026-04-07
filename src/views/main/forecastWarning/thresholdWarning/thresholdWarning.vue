<template>
  <div class="marsfas">
    <template v-if="selmenu==1">
      <div class="marsfas-menu">
        <div
          @click="changeMenu(item)"
          class="marsfas-menu-item"
          :class="selmenu == item.id ? 'active' : ''"
          v-for="item in menu"
          :key="item.id"
        >
          <img :src="selmenu == item.id ? item.selimg : item.img" :title="item.title" />
          <span>{{ item.title }}</span>
          <div v-if="item.title != '历史'" class="marsfas-menu-item-line"></div>
        </div>
      </div>
      <div class="marsfas-toolbar">
        <div
          class="marsfas-toolbar-item"
          v-if="item.title != '全屏' && item.title != '专业' && item.title != '地形'"
          @click="leftMenu(item)"
          v-for="item in toolbar"
          :key="item.id"
        >
          <img :src="item.img" :title="item.title" />
          <span>{{ item.title }}</span>
          <div v-if="item.title != '全屏' && item.title != '专业'&& item.title != '工具'" class="marsfas-toolbar-item-line"></div>
        </div>
      </div>
      <div class="marsfas-toolbar fullsceens">
        <div
          class="marsfas-toolbar-item"
          v-if="item.title == '全屏'"
          @click="leftMenu(item)"
          v-for="item in toolbar"
          :key="item.id"
        >
          <img :src="item.img" :title="item.title" />
          <span>{{ item.title }}</span>
        </div>
      </div>
      
      <Mars3d @onMapload="onMapload" ref="mars3d"></Mars3d>
    </template>
    <div class="yjszsty" v-if="selmenu==2">
      <div class="yjszsty-back">
        <span @click="changeMenu({id:1})">< 返回</span>
      </div>
      <div class="yjszsty-cont">
        <ThresholdSetting ></ThresholdSetting>
      </div>
    </div>
    <div class="yjszhis" v-if="selmenu==3">
      <div class="yjszsty-back">
        <span @click="changeMenu({id:1})">< 返回</span>
      </div>
      <div class="yjszsty-cont">
        <ThresholdHistory ></ThresholdHistory>
      </div>
    </div>
    <div id="jczdetailid" class="jczdetailsyj" >
        <div class="jczdetailsyj-header">
          <div class="jczdetailsyj-header-l">
            <span>{{ detailmodel.stationName?detailmodel.stationName:detailmodel.stationId }}</span>
            <!-- <span>连续无雨日 {{ detailmodel.weatherJson.dataNoraindays }}</span> -->
          </div>
          <!-- <div :class="'border-' + detailmodel.level" class="jczdetail-header-r">
            <span>{{ detailmodel.weatherJson.dataFire | levels }}</span>
            <span>{{ detailmodel.weatherJson.dataFire }}级</span>
          </div> -->
        </div>
        <div  class="jczdetailsyj-level" :class="'border-' + detailmodel.weatherJson.dataFire">
          <span>{{ detailmodel.weatherJson.dataFire | levels }}</span>
            <span>{{ detailmodel.weatherJson.dataFire }}级</span>
        </div>
        <div class="jczdetailsyj-cont">
          <div class="jczdetailsyj-cont-box">
            <span>温度</span>
            <span :style="detailmodel.triggerParam.indexOf('温度') != '-1' ? 'color:#FF4E4E' : ''"
              >{{ detailmodel.weatherJson.dataTemperature }}℃</span
            >
          </div>
          <div class="jczdetailsyj-cont-box">
            <span>湿度</span>
            <span :style="detailmodel.triggerParam.indexOf('湿度') != '-1' ? 'color:#FF4E4E' : ''"
              >{{ detailmodel.weatherJson.dataHumidity }}%</span
            >
          </div>
          <div class="jczdetailsyj-cont-box">
            <span>风速</span>
            <span :style="detailmodel.triggerParam.indexOf('风速') != '-1' ? 'color:#FF4E4E' : ''"
              >{{ detailmodel.weatherJson.dataWindspeed }}m/s</span
            >
          </div>
          <div class="jczdetailsyj-cont-box">
            <span>风向</span>
            <span :style="detailmodel.triggerParam.indexOf('风向') != '-1' ? 'color:#FF4E4E' : ''">{{
              detailmodel.weatherJson.dataWindirect
            }}</span>
          </div>
          <div class="jczdetailsyj-cont-box">
            <span>雨量</span>
            <span :style="detailmodel.triggerParam.indexOf('雨量') != '-1' ? 'color:#FF4E4E' : ''"
              >{{ detailmodel.weatherJson.dataRain }}mm/h</span
            >
          </div>
          <div class="jczdetailsyj-cont-box">
            <span>气压</span>
            <span :style="detailmodel.triggerParam.indexOf('气压') != '-1' ? 'color:#FF4E4E' : ''"
              >{{ detailmodel.weatherJson.dataPressure ? detailmodel.weatherJson.dataPressure : '暂无' }}hpa</span
            >
          </div>
          <div class="jczdetailsyj-cont-box">
            <span>无雨日</span>
            <span :style="detailmodel.triggerParam.indexOf('无雨日') != '-1' ? 'color:#FF4E4E' : ''"
              >{{ detailmodel.weatherJson.dataNoraindays ? detailmodel.weatherJson.dataNoraindays : 0 }}</span
            >
          </div>
          <div class="jczdetailsyj-cont-box">
            <span>可燃物含水率</span>
            <span :style="detailmodel.triggerParam.indexOf('可燃物含水率') != '-1' ? 'color:#FF4E4E' : ''"
              >{{ detailmodel.weatherJson.dataFzz ? detailmodel.weatherJson.dataFzz : 0 }}%</span
            >
          </div>
          
        </div>
        <div  class="jczdetailsyj-cont-foot">
            <span>采集时间：{{detailmodel.createTime}}</span>
          </div>
      </div>
  </div>
</template>

<script>
var mapsqx
import Mars3d from '@/components/mars-map/index.vue'
import { getAction, getFileAccessHttpUrl } from '@api/manage'
import { DEPART, USER_CODE, ORGCODE, USER_INFO } from '@/store/mutation-types'
import ThresholdSetting from './thresholdSetting'
import ThresholdHistory from './thresholdHistory'
import Vue from 'vue'
var graphicLayer = null
export default {
  name: 'thresholdNotification',
  components: { Mars3d, ThresholdSetting, ThresholdHistory },
  data() {
    return {
      selmenu: 1,
      menu: [
        { id: 1, img: require('./img/yj.svg'), selimg: require('./img/selyj.svg'), title: '预警' },
        { id: 2, img: require('./img/sz.svg'), selimg: require('./img/sz.svg'), title: '设置' },
        { id: 3, img: require('./img/his.svg'), selimg: require('./img/his.svg'), title: '历史' },
      ],
      toolbar: [
        { id: 1, img: require('./img/tc.svg'), selimg: null, title: '图层' },
        { id: 3, img: require('./img/ls.svg'), selimg: null, title: '工具' },
        { id: 4, img: require('./img/qp.svg'), selimg: null, title: '全屏' },
        { id: 5, img: require('./img/zy.svg'), selimg: null, title: '专业' },
      ],
      thresholdData: [],
      thresholdIndex: -1,
      detailmodel: {
        triggerParam:'',
        weatherJson:{}
      },
      positionXY: {
        top: '120px',
        left: '50%',
      },
    }
  },
  filters: {
    levels(num) {
      let str
      switch (num) {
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
      return str
    },
  },
  created() {
    
  },
  methods: {
    changeMenu(obj) {
      layer.closeAll()
      if (obj.id == this.selmenu) {
        this.selmenu = 1
        graphicLayer.clear()
        this.getThresholdData()
        return
      }
      this.selmenu = obj.id
      if (this.selmenu == 1) {
        
        this.getThresholdData()
      }
    },
    //获取预警阈值
    getThresholdData() {
      graphicLayer.clear()
      let par = {
        pageSize: 10000,
        pageNo: 1,
        column: 'createTime',
        order: 'desc',
        sysOrgCode: Vue.ls.get(USER_INFO).orgCode,
      }
      getAction('/fgfws-factor-module/ewThresholdWarning/ewThresholdWarning/getLatestStationList', par).then((res) => {
        if (res.success) {
          this.thresholdData = res.result
          for (let i = 0, len = this.thresholdData.length; i < len; i++) {
            const item = this.thresholdData[i]
            const postions = new mars3d.LngLatPoint(item.lng, item.lat) // 取到经纬度坐标
            const pointColor = '#f33349'
            const graphic = new mars3d.graphic.DivLightPoint({
              id: item.id,
              position: postions,
              style: {
                color: pointColor,
                size: 15,
                // distanceDisplayCondition: new Cesium.DistanceDisplayCondition(0, 200000) // 按视距距离显示
                // label: {
                //   text: item["高校名称"], // 内容
                //   color: "#ffffff"
                // }
              },
              attr: { data: item },
            })
            graphicLayer.addGraphic(graphic)
          }
        } else {
          this.$message.warning(res.message)
        }
      })
    },
    thresholdBtn(item, index) {
      if (this.thresholdIndex == index) {
        this.detailmodel = {}
        this.thresholdIndex = -1
        return
      }
      this.positionXY = {
        top: '120px',
        left: '50%',
      }
      this.thresholdIndex = index
      this.detailmodel = item
      console.log(this.detailmodel)
      this.addBillboard(graphicLayer, item, require('./img/threshold_icon.svg'))
      this.flyto(item)
    },

    flyto(item) {
      let postition = {
        duration: 0.5,
      }
      let cameraView = {
        lat: item.lat,
        lng: item.lng,
        alt: 90000,
      }
      mapsqx.setCameraView(cameraView, postition)
    },
    onMapload(map) {
      let that = this
      mapsqx = map
      // mapsqx.on(mars3d.EventType.click, async function (event) {
      //   console.log('地图', event)
      //   if (event.graphic) {
      //     that.positionXY.top = event.windowPosition.y - 380 + 'px'
      //     that.positionXY.left = event.windowPosition.x + 'px'
      //     that.detailmodel = event.graphic.options.attr.data
      //   } else {
      //     that.detailmodel = {}
      //   }
      // })
      graphicLayer = new mars3d.layer.GraphicLayer()
      graphicLayer.on(mars3d.EventType.click, function (event) {
        if(event.graphic){
          that.opdetail(event.graphic.attr.data)
        }
      })
      mapsqx.addLayer(graphicLayer)
      this.getThresholdData()
    },
    opdetail(obj){
      this.detailmodel = obj
      layer.open({
          id: `jczdetail123`,
          title: '详情',
          skin: 'layer_styleback',
          type: 1,
          offset: 'c',
          shade: false,
          resize: false,
          content: $(`#jczdetailid`),
          end: function (a, b) {}
      })
    },
    leftMenu(obj) {
      if (obj.id == 6) {
        let opt = {
          name: '态势分析',
          icon: 'fa fa-object-group',
          uri: 'widgets/denggaoxian/widget.js',
        }
        mars3d.widget.activate(opt)
      }
      if (obj.id == 4) {
        let element = document.documentElement // 获取整个文档
        if (document.fullscreenElement) {
          document.exitFullscreen()
        } else {
          element.webkitRequestFullscreen()
        }
      }
      if (obj.id == 1) {
        let opt = {
          name: '图层',
          icon: 'fa fa-tasks',
          uri: 'widgets/manageLayers/widget.js',
        }
        mars3d.widget.activate(opt)
      }
      if (obj.id == 3) {
        let opt = {
          name: '图上量算',
          icon: 'fa fa-calculator',
          uri: 'widgets/measure/widget.js',
        }
        mars3d.widget.activate(opt)
      }
      console.log(obj)
    },
  },
  destroyed(){
    layer.closeAll()
  }
}
</script>

<style scoped lang='less'>
.yjszsty{
  &-back{
    width: 100%;
    height: 41px;
    background: white;
    display: flex;
    padding-left: 26px;
    align-items: center;
    >span{
      cursor: pointer;
    }
  }
  &-cont{
    margin-top: 28px;
    width: 100%;
    height: calc(100vh - 64px - 100px);
    display: flex;
    justify-content: center;
  }
}
.marsfas {
  height: calc(100vh - 64px);
  width: 100%;
  position: relative;
  &-tl {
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
      font-size: 14px;
      >img{
        width: 22px;
        height: 22px;
      }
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
      font-size: 14px;
      >img{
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

      &:hover {
        opacity: 0.5;
      }
    }
    > .active {
      background: rgb(45, 91, 255);
      color: rgb(255, 255, 255);
    }
  }

  .dx {
    top: calc(5% + 334px + 208px);
  }
  .fullsceens {
    top: calc(5% + 144px + 208px + 10px);
  }
  .jczdetailsyj {
    // position: absolute;
    display: none;
    z-index: 1;
    width: 292px;
    // height: 220px;
    // border: 1px solid rgb(35, 114, 176);
    // backdrop-filter: blur(42px);
    background: rgba(24, 24, 24, 0.75);
    // top: 70px;
    // left: 50%;
    // transform: translateX(-50%);
    &-level{
      height: 50px;
      width: 254px;
      color: white;
      display: flex;
      margin: 0 auto;
      margin-top: 20px;
      margin-bottom: 10px;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      border-radius: 2px;
      >span:nth-child(1){
        font-size: 12px;
        font-weight: bold;
        line-height: 12px;
      }
      >span:nth-child(2){
        line-height: 20px;
        font-weight: bold;
        font-size: 20px;
      }
    }
    &-header {
      height: 44px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 11px;
      border-bottom: 1px solid rgb(35, 114, 176);
      &-l {
        color: white;
        display: flex;
        flex-direction: column;
        > span:nth-child(1) {
          font-size: 15px;
        }
        // > span:nth-child(2) {
        //   font-size: 12px;
        // }
      }
      &-r {
        color: white;
        width: 62px;
        height: 50px;
        display: flex;
        border: 1px solid rgb(255, 255, 255);
        flex-direction: column;
        align-items: center;
        justify-content: flex-start;
        border-radius: 2px;
        overflow: hidden;
        > span:nth-child(1) {
          font-size: 12px;
          line-height: 17px;
          margin-top: 5px;
        }
        > span:nth-child(2) {
          font-weight: 600;
          font-size: 20px;
          line-height: 20px;
        }
      }
    }
    &-cont {
      position: relative;
      width: 100%;
      height: calc(100% - 71px);
      display: flex;
      flex-wrap: wrap;
      .jczdetailsyj-cont-box {
        width: 33.33%;
        height: 64px;
        color: white;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        > span:nth-child(1) {
          font-size: 12px;
          // font-weight: 600;
        }
        > span:nth-child(2) {
          font-size: 16px;
          font-weight: 600;
        }
      }
      
    }
    .jczdetailsyj-cont-foot {
      display: flex;
      align-items: center;
      justify-content: center;
      border-top: 1px solid rgb(35, 114, 176);
        height: 39px;
        color: white;
      }
    .border-一 {
      background: rgba(255, 255, 255, 0.2);
      border:1px solid rgb(255, 255, 255);
    }
    .border-二 {
      background: rgba(114, 223, 254, 0.2);
      border:1px solid rgb(114, 223, 254);
    }
    .border-三 {
      background: rgba(255, 255, 0, 0.2);
      border:1px solid rgb(255, 255, 0);
    }
    .border-四 {
      background: rgba(255, 164, 0, 0.2);
      border:1px solid rgb(255, 164, 0);
    }
    .border-五 {
      background: rgba(254, 0, 0, 0.2);
      border:1px solid rgb(254, 0, 0);
    }
  }
}
</style>
