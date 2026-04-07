<template>
<div class="yjxhzzStyle">
  <div class="yjxhzzStyle-top">
    <span @click="toYjxh()">
      < 返回</span>
        <div class="hintBox" @click="handleHint">
          <img src="./img/hint.svg" alt="">
          <span>制作流程使用引导</span>
        </div>
  </div>
  <div class="yjxhzzStyle-content">
    <Fbyjxh :pointData="pointData" @currentStepChange='currentStepChange' :currentTime="currentTime"></Fbyjxh>
  </div>
  <div class="hintMask" v-if="isMask" @click="handleMask">
    <div class="hintMaskContent" @click.stop>
      <img src="./img/hintImg.svg" alt="" class="hintImg">
      <div class="beginMake" @click="handleMask">
        开始发布制作 →
      </div>
      <img src="./img/hintClose.svg" alt="" class="hintClose" @click="handleMask">
    </div>
  </div>
</div>
</template>
<script>
import Mars3d from '@/components/mars-map/index.vue'
import SlEVEL from './stationLevel.vue'
import Fbyjxh from '../component/makePrecation.vue'
import { getAction } from '../../../../../api/manage'
import Vue from 'vue'
import { USER_INFO } from '@/store/mutation-types'
import QxbT from './qxBoTime.vue'
import moment from 'moment'
var mapYjxh = null
var graphicLayerYjxh
export default {
  components: {
    Mars3d,
    SlEVEL,
    Fbyjxh,
    QxbT
  },
  data() {
    return {
      isMask: 0,
      hasCqData: [],    //当前市级数据
      typeStatus: {
        one: true,
        two: false
      },
      levelList: [0, 0, 0, 0, 0],
      fireLevel: [
        { id: '0', name: '一级', color: '#FFFFFF' },
        { id: '1', name: '二级', color: '#0000FE' },
        { id: '2', name: '三级', color: '#FFFF00' },
        { id: '3', name: '四级', color: '#FFAD0A' },
        { id: '4', name: '五级', color: '#FF0000' },
      ],
      currentTime: moment().format('YYYY-MM-DD HH') + ':00:00',
      isShow: {
        value: true,
        color: true,
      },
      colorDiv: {
        预警信号: {
          name: '预警信号',
          colors: [
            { color: '#FFFFFF', num: '低度危险' },
            { color: '#0000FE', num: '中度危险' },
            { color: '#FFFF00', num: '较高危险' },
            { color: '#FFAD0A', num: '高度危险' },
            { color: '#FF0000', num: '极度危险' },
          ],
        },
      },
      pointData: [],
      model: {
        dataSource: '2',
        timeline: '1'
      },
      sources: [],
      currentStep: 2,
      plainOptions: [
        '全部', '国家站', '实体站', '虚拟站'
      ]
    }
  },
  methods: {
    handleHint() {
      this.isMask = 1
    },
    handleMask() {
      sessionStorage.setItem('fireRiskWarningFireInsuranceChildTich', JSON.stringify(true))
      this.isMask = 0
    },
    s1aChange(num) {
      switch (num) {
        case 1: {
          this.typeStatus.two = false
          break
        }
        case 2: {
          this.typeStatus.one = false
          break
        }

      }
    },
    changeTimes(dat) {
      this.currentTime = dat
      this.addWmsLayer()
    },
    onMapload(map) {
      mapYjxh = map
      graphicLayerYjxh = new mars3d.layer.GraphicLayer({})
      mapBg.addLayer(graphicLayerYjxh)
    },
    getCqStatus() {
      let par = {
        time: moment().format('YYYY-MM-DD'),
        code: 'A01'
      }
      getAction('/fgfws-factor-module/warningSignal/warningSignal/getHistoryTimeRange', par).then(res => {
        //console.log('aa:'+res)
        this.hasCqData = res.result ? res.result[0] : {}
        console.log(this.hasCqData)
        // let hasTrue = Object.values(this.hasCqData).some(value => value === true);
        const currentHour = new Date().getHours() || "0"; // 0转为"0";
        // // 安全访问嵌套属性
        const hasTrue = this.hasCqData[currentHour] === true;
        console.log(`当前小时 ${currentHour} 的值是:`, hasTrue);
        if (hasTrue) {
          console.log('当前小时:' + currentHour + '点 的市级数据已发布')
          this.addWmsLayer()
        } else {
          console.log('市级数据未发布')
          this.$message.error('当前小时:' + currentHour + '点 的市级数据还未发布,请在市级数据的基础上修改', currentHour)
        }
      })
    },
    fxjg() {
      let orgCode = Vue.ls.get(USER_INFO).orgCode
      if (orgCode.length === 3)//市级账号不限制
      {
        console.log('市级账号不限制')
        this.addWmsLayer()
      }
      else {
        this.getCqStatus()
      }

    },
    addWmsLayer(layers) {
      this.getPointdata()
      var flag = mapYjxh.getLayerById('qxwd')
      if (flag) {
        flag.destroy()
      }
      let time
      time = moment(this.currentTime).format('YYYY-MM-DD HH') + ':00:00'
      var tileLayer = new mars3d.layer.WmsLayer({
        id: 'qxwd',
        url: 'http://58.144.147.215:90/geoservers/geoserver/fph/wms',
        layers: layers ? layers : 'fph:gis_warningsignal_level_origin',
        parameters: {
          transparent: true,
          format: 'image/png',
          cql_filter: `sysOrgCode like '${Vue.ls.get(USER_INFO).orgCode}%' and type='${this.model.dataSource == -1 ? 2 : this.model.dataSource}'  and level_time='${time}' and region like '%1%'`,
        },
        getCapabilities: false,
        enablePickFeatures: false,
        popup: false,
        zIndex: 1,
        show: true,
      })
      mapYjxh.addLayer(tileLayer)
    },
    onChangeVlaue(e) {

    },
    onChangeColor(e) {
      if (this.isShow.color) {
        this.addWmsLayer()
      } else {
        var flag = mapYjxh.getLayerById('qxwd')
        if (flag) {
          flag.destroy()
        }
      }
    },
    getPointdata() {
      let par = {
        sysOrgCode: Vue.ls.get(USER_INFO).orgCode,
        // time: time
      }
      getAction('fgfws-factor-module/warningSignal/warningSignal/pagelist', par).then(res => {
        this.pointData = res.result
        this.pointData.map(item => {
          this.addPointYjxh(item)
        })
      }).catch(() => {
      })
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
      graphicLayerYjxh.addGraphic(graphic)
    },
    scjg() {
      let par = {
        sysOrgCode: Vue.ls.get(USER_INFO).orgCode,
        width: 762,
        height: 638,
        model: 24,
        dataType: 2,
        bbox: '105.28806298518072,28.16350353113062,110.1956422753128,32.204168050232944',
        levelTime: moment(this.currentTime).format('YYYY-MM-DD HH') + ':00:00',
        type: 'warningSignal',
        increment: null
      }
      if (this.typeStatus.one) {
        par.increment = this.levelList.toString()
        getAction('/fgfws-factor-module/gis/getDesignatedWms', par).then(res => {
          console.log(res)
          this.addWmsLayer('fph:gis_warningsignal_level_change')
        })
      } else {
        let list1 = this.$refs.dstationlevel.rightItems
        let obj = {}
        list1.map(item => {
          obj[item.sysOrgCode] = item.level
        })
        par.increment = JSON.stringify(obj)
        getAction('/fgfws-factor-module/gis/getTownDesignatedWms', par).then(res => {
          console.log(res)
          this.addWmsLayer('fph:gis_warningsignal_level_change')
        })
      }
    },
    currentStepChange(num) {
      this.currentStep = num
    },
    toYjxh() {
      this.$router.push('/yjxh')
    }
  },
  created() {
    // this.getPointdata()

  },
  mounted() {
    let childTich = sessionStorage.getItem('fireRiskWarningFireInsuranceChildTich')
    if (!childTich) {
      this.isMask = 1
    }
  },
  computed: {
    itemWidth() {
      return 100 / this.colorDiv['预警信号'].colors.length + '%' // 计算每个项的宽度
    },
  },
}
</script>
<style scoped
       lang="less">
      .marsfa-tl {

        position: absolute;
        z-index: 2;
        width: 376px;
        min-height: 82px;
        border-radius: 4px;
        background: rgba(24, 24, 24, 0.75);
        bottom: 130px;
        left: 18px;
        padding: 0 15px;

        &-top {
          color: white;
          display: flex;
          height: 43px;
          justify-content: space-between;
          align-items: center;

          >div {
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

          >div {
            position: relative;
            height: 12px;

            >span {
              white-space: nowrap;
              position: absolute;
              font-size: 12px;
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

          >div {
            display: flex;
            flex-direction: column;

            >img {
              height: 22px;
            }
          }
        }
      }

      .yjxhzzStyle {
        width: 100%;

        .hintMask {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: rgba(0, 0, 0, 0.5);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000;
          .hintMaskContent{
            width: 1342px;
            height: 759px;
            position: relative;
            .hintImg{
              width: 100%;
              height: 100%;
              object-fit: cover;
              position: absolute;
              top: 50%;
              left: 50%;
              transform: translate(-50%, -50%);
            }
            .beginMake{
              width: 133px;
              height: 35px;
              position: absolute;
              background-color: rgba(0, 82, 217, 1);
              bottom: 28px;
              left: 50%;
              transform: translateX(-50%);
              border-radius: 4px;
              text-align: center;
              line-height: 35px;
              color: #fff;
              font-size: 14px;
              font-weight: 500;
              cursor: pointer;
              &:hover{
                background-color: rgba(0, 82, 217, 0.8);
              }
            }
            .hintClose{
              width: 22px;
              height: 22px;
              position: absolute;
              top: 24px;
              right: 24px;
              cursor: pointer;
            }
          }
        }

        &-content {
          margin: 0 10px;
          width: calc(100% - 20px);
          height: calc(100vh - 150px);
          display: flex;
          justify-content: space-between;

          &-map {
            width: calc(100% - 435px);
            height: 100%;
            background: white;
            border-radius: 4px;
            position: relative;
          }

          &-rightPanel {
            margin-left: 10px;
            width: 425px;
            height: 100%;
            background: white;
            border-radius: 4px;
            position: relative;

            .botten {
              width: 100%;
              position: absolute;
              bottom: 0;
              left: 0;
              height: 53px;
              box-shadow: 0px -4px 20px 0px rgba(0, 0, 0, 0.1);
              border-radius: 0px 0px 5px 5px;
              display: flex;
              justify-content: center;
              align-items: center;

              >span {
                cursor: pointer;
                width: 66px;
                height: 35px;
                display: flex;
                justify-content: center;
                align-items: center;
                margin: 0 5px;
              }

              .solid {
                background: rgba(0, 82, 217, 1);
                color: white;
                font-size: 13px;
                letter-spacing: 3%;
              }

              .nosolid {
                border: 1px solid rgba(0, 82, 217, 1);
                color: rgba(0, 82, 217, 1);
                font-size: 13px;
                letter-spacing: 3%;
              }
            }

            .fxpz {
              &-level {
                display: flex;
                justify-content: center;
                margin-top: 10px;
                margin-bottom: 10px;
              }

              &-items {
                display: flex;
                align-items: center;

                height: 43px;
                margin: 20px 20px;
                border-radius: 4px;
                padding-left: 10px;
                background: rgba(245, 249, 250, 1);
              }

              &-item {
                padding-right: 20px;
                justify-content: space-between;

                >span {
                  margin-left: 28px;
                  display: flex;
                  height: 15px;
                  border-left: 3px solid rgba(0, 82, 217, 1);
                  padding-left: 10px;
                  line-height: 15px;
                }

                display: flex;
                align-items: center;
                height: 42px;
                background: rgba(245, 249, 250, 1);
                color: rgba(3, 10, 34, 0.8);
                font-size: 15px;

              }

              &-title {
                display: flex;
                align-items: center;
                height: 55px;
                font-size: 18px;
                padding-left: 17px;
              }
            }
          }
        }

        &-steps {
          background: #ffffff;
          margin: 10px 10px;
          width: calc(100% - 20px);
          padding: 0px 50px;
          height: 96px;
          display: flex;
          border-radius: 4px;
          flex-wrap: wrap;
          align-content: center
        }

        &-top {
          width: 100%;
          height: 40px;
          background: white;
          font-size: 15px;
          padding-left: 15px;
          display: flex;
          justify-content: space-between;
          align-items: center;

          .hintBox {
            width: 200px;
            display: flex;
            align-items: center;
            cursor: pointer;
            font-size: 15px;
            font-weight: 550;
            color: rgba(25, 25, 25, 1);

            img {
              width: 18px;
              height: 18px;
              margin-right: 4px;
            }
          }

          >span {
            cursor: pointer;
          }
        }
      }

      .fire {
        width: 18%;
        height: 80%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-around;
        background: #F5F9FA;
        border-radius: 5px;

        >span {
          font-size: 13px;
        }

        &-item {
          width: 20px;
          height: 20px;
          border-radius: 5px;
        }
      }

      .inputnum {
        width: 50px;
        border-radius: 5px;
      }

      .divradiogroupfb {
        /deep/ .ant-radio-group {
          width: 100%;
          align-items: start;
          justify-items: start;
          justify-content: space-around;
          //display: flex;

          .ant-radio-button-wrapper {
            border-radius: 0;
            background-color: rgb(245, 249, 250);
            text-align: center;
          }

          .ant-radio-wrapper {
            margin-right: 8px;
            /* 根据需要调整 */
          }

          .ant-radio {
            border-radius: 2px !important;
            /* 设置边框圆角为方形 */
          }

          .ant-radio-inner {
            width: 14px !important;
            /* 设置内部圆点的大小 */
            height: 14px !important;
            border-radius: 2px !important;
            /* 设置内部圆点的圆角为方形 */
          }

          .ant-radio-checked .ant-radio-inner::after {
            margin-left: -3px;
            margin-top: -3px;
            width: 12px !important;
            /* 设置选中时内部圆点的大小 */
            height: 12px !important;
            border-radius: 2px !important;
            /* 设置选中时内部圆点的圆角为方形 */
          }
        }
      }
    </style>