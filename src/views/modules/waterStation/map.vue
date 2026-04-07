<template>
  <div class="ywystyle">
    <!-- 液位仪 -->
    <div v-if="ywyStatus" class="ywydataStyle">
      <div class="ywydataStyle-top">
        <span>{{ywylayerData.waterName}}</span>
        <img src="./qximg/bg.svg" alt="" />
      </div>
      <div class="shuidi" ref="shuidi"></div>
      <div class="ywydataStyle-title">
        <div>
          <span>水位值(米)</span>
          <span :class="
                  ywylayerData.sper >= 80
                    ? 'ywyC1'
                    : ywylayerData.sper >= 30
                    ? 'ywyC2'
                    : 'ywyC3'
                ">{{ ywylayerData.curWater }}</span>
        </div>
        <div>
          <span>电量</span>
          <span
            :class="
              ywylayerData.curBarry >= 60 ? 'ywygreen' : ywylayerData.curBarry >= 20 ? 'ywyyellow' : 'ywyred'
            "
            >{{ ywylayerData.curBarry }}%</span
          >
        </div>
      </div>
      <div class="ywydataStyle-content">
        <div>
          <span>编 号</span>
          <span>{{ ywylayerData.waterId }}</span>
        </div>
        <div>
          <span>型 号</span>
          <span>{{ ywylayerData.type==1?'消防水箱':ywylayerData.type==2?'消防水池':'' }}</span>
        </div>
        
        <div>
          <span>蓄 水 量</span>
          <span>{{ ywylayerData.capacity }}m³</span>
        </div>
        <div>
          <span>最大深度</span>
          <span>{{ ywylayerData.heigh }}m</span>
        </div>
        <div>
          <span>蓄水面积</span>
          <span>{{ ywylayerData.area }}m</span>
        </div>
        <div>
          <span>所属区域</span>
          <span>{{ ywylayerData.county }}</span>
        </div>
        <!-- <div>
          <span>实时水位</span>
          <span :class="ywylayerData.sper >= 80 ? 'ywyC1' : ywylayerData.sper >= 30 ? 'ywyC2' : 'ywyC3'"
            >{{ ywylayerData.curWater }}m</span
          >
        </div>
        <div>
          <span>底座面积</span>
          <span>{{ ywylayerData.area }}(m²)</span>
        </div> -->
        <div>
          <span>经 度</span>
          <span>{{ ywylayerData.lng }}</span>
        </div>
        <div>
          <span>纬 度</span>
          <span>{{ ywylayerData.lat }}</span>
        </div>
      </div>
    </div>
    <Mars3d @onMapload="onMapload" :mode="true"></Mars3d>
    <div class="ywystyle-type">
      <a-radio-group @change="changType" v-model="modelType" button-style="solid">
        <a-radio-button value="地图"> 地图 </a-radio-button>
        <a-radio-button value="列表"> 列表 </a-radio-button>
      </a-radio-group>
    </div>
    <div class="ywystyle-tl">
      <img src="./qximg/tl.svg" alt="" />
    </div>
    <div class="ywystyle-menu">
      <div
        @click="changeMenu(item)"
        class="ywystyle-menu-item"
        :class="selmenu == item.id ? 'active' : ''"
        v-for="item in menu"
        :key="item.id"
      >
        <img :src="selmenu == item.id ? item.selimg : item.img" :title="item.title" />
        <span>{{ item.title }}</span>
        <div v-if="item.title != '预警'" class="ywystyle-menu-item-line"></div>
      </div>
    </div>
    <div class="ywystyle-toolbar fullsceens">
      <div class="ywystyle-toolbar-item" @click="leftMenu(item)" v-for="item in toolbar" :key="item.id">
        <img :src="item.img" :title="item.title" />
        <span>{{ item.title }}</span>
      </div>
    </div>
  </div>
</template>

<script>
var ywyGraphicLayer = null
var ywyMap = null
import Mars3d from '@/components/mars-map/index.vue'
import * as echarts from 'echarts'
import 'echarts-liquidfill'
import { getAction } from '../../../api/manage'
import { DEPART, USER_CODE, USER_INFO, ORGCODE, ROLELIST } from '@/store/mutation-types'
import Vue from 'vue'
export default {
  props: {
    modelType: String,
  },
  components: {
    Mars3d,
  },
  data() {
    return {
      ywyData: [],
      ywyStatus: false,
      ywylayerData: {},
      selmenu: null,
      menu: [
        { id: 1, img: require('./qximg/dw.svg'), selimg: require('./qximg/dwsel.svg'), title: '点位' },
        { id: 2, img: require('./qximg/yw.svg'), selimg: require('./qximg/ywsel.svg'), title: '预警' },
      ],
      toolbar: [{ id: 1, img: require('./qximg/qp.svg'), selimg: require('./qximg/qp.svg'), title: '全屏' }],
      option: {
        series: [
          {
            radius: '85%',
            type: 'liquidFill',
            shape: 'container',
            data: [0.6],
            color: ['rgba(1, 166, 252, 0.5)'],
            backgroundStyle: {
              borderWidth: 5,
              borderColor: 'rgba(4, 156, 251, 0.2)',
              color: 'transparent',
            },
            outline: {
              show: false,
            },
            label: {
              color: 'white',
              fontSize: 28,
            },
          },
        ],
      },
    }
  },
  methods: {
    leftMenu() {
      let element = document.documentElement // 获取整个文档
      if (document.fullscreenElement) {
        document.exitFullscreen()
      } else {
        element.webkitRequestFullscreen()
      }
    },
    changeMenu(obj) {
      ywyGraphicLayer.clear()
      if (obj.id == this.selmenu) {
        
        this.selmenu = null
        this.ywyStatus = false
        return
      }
      this.selmenu = obj.id
      // if (obj.id == 1) {
        this.getYwydataList()
      // }
    },
    getYwydataList() {
      // this.addYjBillboard({
      //   lng: 107.280581,
      //   lat: 29.785067,
      //   name: '123',
      // })
      let par = {
        sysOrgCode:Vue.ls.get(USER_INFO).orgCode,
        cate:this.selmenu
      }
      getAction('/fgfws-factor-module/waterStation/waterStation/getWarnPointList',par).then((res) => {
        console.log(res)
        res.result.map(item=>{
          item.sper = (item.curWater/item.heigh)*100
          if(this.selmenu==1){
            this.addBillboard(item)
          }else if(this.selmenu==2){
            this.addYjBillboard(item)
          }
        })
      })
    },
    addBillboard(obj) {
      let resouseImg
      if (obj.sper >= 80) {
          resouseImg = require('./qximg/blue.svg')
        } else if (obj.sper >= 30) {
          resouseImg = require('./qximg/green.svg')
        } else {
          resouseImg = require('./qximg/red.svg')
        }
      
      const graphic = new mars3d.graphic.BillboardPrimitive({
        position: new mars3d.LngLatPoint(obj.lng, obj.lat),
        style: {
          image: resouseImg,
          horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          // distanceDisplayCondition:true,
          // distanceDisplayCondition_far:80000,
          // distanceDisplayCondition_near:0,
          label: {
            text: obj.waterName,
            font_size: 12,
            // font_weight: 'bold',
            background:true,
            color: 'white',
            outline: false,
            outlineWidth: 20,
            outlineColor: 'white',
            clampToGround: false,
            pixelOffset: new Cesium.Cartesian2(0, -30), // 偏移量
            distanceDisplayCondition: true,
            distanceDisplayCondition_near: 0,
            distanceDisplayCondition_far: 109348.2,
          },
        },
        attr: { data: obj },
      })
      ywyGraphicLayer.addGraphic(graphic)
    },
    addYjBillboard(obj) {
      const graphic = new mars3d.graphic.DivLightPoint({
        position: new mars3d.LngLatPoint(obj.lng, obj.lat),
        style: {
          color: '#f33349',
          size: 15,
          // distanceDisplayCondition: new Cesium.DistanceDisplayCondition(0, 200000) // 按视距距离显示
          // label: {
          //   text: item["高校名称"], // 内容
          //   color: "#ffffff"
          // }
        },
        attr: { data: obj },
      })
      ywyGraphicLayer.addGraphic(graphic)
    },
    changType(a) {
      console.log(a.target.value)
      this.$parent.modelType = a.target.value
    },
    onMapload(map) {
      ywyMap = map
      let that = this
      ywyMap.on('click', function (event) {
        if (!event.graphic) {
          if (that.myChart) {
            that.myChart.dispose()
            that.myChart = null
          }
          that.ywyStatus = false
        }
      })
      ywyGraphicLayer = new mars3d.layer.GraphicLayer({})
      ywyMap.addLayer(ywyGraphicLayer)
      ywyGraphicLayer.on(mars3d.EventType.click, function (event) {
        console.log('监听layer，单击了矢量对象1', )
        let obj = event.graphic.attr.data
        that.ywylayerData = obj
        that.ywyStatus = true
        if (that.myChart) {
          that.myChart.dispose()
          that.myChart = null
        }
        that.$nextTick(() => {
          that.myChart = echarts.init(that.$refs.shuidi)
          // let per = obj.curWater/obj.heigh
          that.option.series[0].data = [obj.sper/100]
          that.option && that.myChart.setOption(that.option)
        })
      })
    },
  },
}
</script>

<style lang="less" scoped>
.ywygreen {
  color: #18ffc3 !important;
}
.ywyyellow {
  color: #ffe700 !important;
}
.ywyred {
  color: #ff6c6c !important;
}

.ywyC1 {
  color: #5fbefa !important;
}
.ywyC2 {
  color: #03e66b !important;
}
.ywyC3 {
  color: #ff6c6c !important;
}
.ywystyle {
  position: relative;
  width: 100%;
  height: calc(100vh - 64px);
  &-tl {
    position: absolute;
    bottom: 17px;
    z-index: 2;
    left: 0px;
  }
  &-type {
    position: absolute;
    z-index: 2;
    right: 21px;
    top: 22px;
  }
  &-toolbar {
    position: absolute;
    z-index: 2;
    top: 230px;
    right: 21px;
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
      color: rgb(255, 255, 255);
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
  &-menu {
    position: absolute;
    z-index: 2;
    top: 80px;
    right: 21px;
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
      height: 65px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: rgb(255, 255, 255);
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
}
.ywydataStyle {
  position: absolute;
  z-index: 2;
  top: 10px;
  left: 10px;
  width: 344px;
  background: rgba(24, 24, 24, 0.75);
  padding: 16px 10px;
  padding-top: 10px;
  &-top {
    position: relative;
    height: 20px;
    color: white;
    > span {
      position: absolute;
      left: 0;
      bottom: 0;
      font-size: 16px;
      z-index: 1;
    }
    > img {
      position: absolute;
      left: 0;
      bottom: 0;
    }
  }

  &-content {
    background: rgba(255, 255, 255, 0.15);
    border-radius: 10px;
    padding: 20px 10px;
    > div {
      margin-bottom: 10px;
      display: flex;
      justify-content: space-between;
      color: rgba(255, 255, 255, 0.75);
      font-size: 14px;
      > :last-child {
        color: white;
      }
    }
    > :last-child {
      margin-bottom: 0;
    }
  }
  &-title {
    display: flex;
    justify-content: space-between;
    margin: 16px 0;
    > div {
      height: 65px;
      width: calc(50% - 8px);
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: rgba(255, 255, 255, 0.15);
      border-radius: 10px;
      padding: 0 13px;
      > :first-child {
        font-size: 14px;
        color: rgba(255, 255, 255, 0.75);
      }
      > :last-child {
        color: white;
        font-size: 28px;
      }
    }
  }
  > .shuidi {
    height: 164px;
    margin-top: 10px;
  }
}
</style>