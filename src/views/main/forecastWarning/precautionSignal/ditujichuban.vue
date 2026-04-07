<template>
  <div class="marsfa">
    <div class="marsfa-toolbar">
      <div
        class="marsfa-toolbar-item"
        v-if="item.title != '全屏' && item.title != '专业' && item.title != '地形'"
        @click="leftMenu(item)"
        v-for="item in toolbar"
        :key="item.id"
      >
        <img :src="item.img" :title="item.title" />
        <span>{{ item.title }}</span>
        <div v-if="item.title != '全屏' && item.title != '专业'" class="marsfa-toolbar-item-line"></div>
      </div>
    </div>
    <div class="marsfa-toolbar fullsceens">
      <div
        class="marsfa-toolbar-item"
        v-if="item.title == '全屏'"
        @click="leftMenu(item)"
        v-for="item in toolbar"
        :key="item.id"
      >
        <img :src="item.img" :title="item.title" />
        <span>{{ item.title }}</span>
      </div>
    </div>
    <Mars3d @onMapload="onMapload" :terrain="true" :mode="true" ref="mars3d"></Mars3d>
  </div>
</template>

<script>
var mapsyjxh
var graphicLayerYjxh
import Mars3d from '@/components/mars-map/index.vue'
import { getAction, postAction } from '@/api/manage'
import moment from 'moment'
import { DEPART, USER_CODE, ORGCODE, USER_INFO } from '@/store/mutation-types'
import Vue from 'vue'
export default {
  components: { Mars3d },
  data() {
    return {
      currentTime: new Date(moment().format('YYYY-MM-DD HH:mm:ss')),
      toolbar: [
        { id: 1, img: require('./img/tc.svg'), selimg: null, title: '图层' },
        { id: 3, img: require('./img/ls.svg'), selimg: null, title: '工具' },
        { id: 4, img: require('./img/qp.svg'), selimg: null, title: '全屏' },
        { id: 5, img: require('./img/zy.svg'), selimg: null, title: '专业' },
      ],
    }
  },
  methods: {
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
    onMapload(map) {
      let that = this
      mapsyjxh = map
      mapsyjxh.scene.morphTo2D()
      graphicLayerYjxh = new mars3d.layer.GraphicLayer({})
      graphicLayerYjxh.on(mars3d.EventType.click, function (event) {
        console.log('监听layer，单击了矢量对象123', event)
      })
      mapsyjxh.addLayer(graphicLayerYjxh)
      this.addPoint()
    },
    addPoint(num) {
      graphicLayerYjxh.clear()
      this.addPointskrw({lng:106.721647,lat:29.593049})
    },
    addPointskrw(obj) {
      let img = require('./img/gdwx.svg')
      const graphic = new mars3d.graphic.BillboardPrimitive({
        position: new mars3d.LngLatPoint(obj.lng, obj.lat),
        style: {
          image: img,
          horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          clampToGround: true,
          // distanceDisplayCondition:true,
          // distanceDisplayCondition_far:80000,
          // distanceDisplayCondition_near:0,
        },
        attr: { data: obj },
      })
      graphicLayerYjxh.addGraphic(graphic)
    },
  },
  created() {},
  computed: {
    itemWidth() {
      return 100 / this.colorDiv[this.selectTuli].colors.length + '%' // 计算每个项的宽度
    },
  },
}
</script>

<style scoped lang='less'>
.marsfa {
  width: 100%;
  position: relative;
  height: calc(100vh - 64px);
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
    top: calc(5% );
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
    top: calc(5% + 334px);
  }
  .fullsceens {
    top: calc(5% + 144px );
  }
}
</style>