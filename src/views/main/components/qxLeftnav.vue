<template>
  <div class="qxleft">
    <Timeslider @timeChange="timeChange" class="timeslider"></Timeslider>
    <div class="qxleft-nav">
      <div
        :class="[item.id == activeItem ? 'active' : '', type.id == item.id ? 'active' : '']"
        v-if="item.id == 1 || item.id == 2 || item.id == 3 || item.id == 4 || activeItem == item.pid"
        @click="selectItem(item)"
        class="qxleft-nav-item"
        v-for="item in nav"
        :key="item.id"
      >
        <img :src="item.img" alt="" />
        <span class="qxleft-nav-item-tit" :style="{ left: item.left }">{{ item.name }}</span>
      </div>
    </div>
    <img v-if="type.id == '1-2'" class="tuli" src="./tuli/wendu.svg" alt="" />
    <img v-if="type.id == '1-3'" class="tuli" src="./tuli/lshidu.png" alt="" />
    <img v-if="type.id == '1-6'" class="tuli" src="./tuli/lyl.png" alt="" />
    <img v-if="type.id == '1-7'" class="tuli" src="./tuli/qiyali.png" alt="" />
    <img v-if="type.id == '2-2'" class="tuli" src="./tuli/krwtuli.png" alt="" />
    <img v-if="type.id == '2-3'" class="tuli" src="./tuli/krwtuli.png" alt="" />
    <img v-if="type.id == '4-3'" class="tuli" src="./tuli/krwqh.png" alt="" />
  </div>
</template>

<script>
import { kriging_bounds, kriging_colors } from './kriging/krigingConfig'
import { kriging } from './kriging/kriging'
import Timeslider from './timeslider.vue'
import { getAction } from '../../../api/manage'
import moment from 'moment'
export default {
  components: {
    Timeslider,
  },
  data() {
    return {
      activeData: moment().format('YYYY-MM-DD'),
      type: {
        id: null,
      },
      activeItem: 0,
      nav: [
        { id: '1', name: '气象因子', pid: 1, img: require('./img/qx.png'), left: '-66px' },
        { id: '1-2', name: '温度', pid: 1, img: require('./img/wd.png'), left: '-38px' },
        { id: '1-3', name: '湿度', pid: 1, img: require('./img/sd.png'), left: '-38px' },
        { id: '1-4', name: '风速/风向', pid: 1, img: require('./img/fs.png'), left: '-70px' },
        // { id: '1-5', name: '风向', pid: 1, img: require('./img/fx.png'), left: '-38px' },
        { id: '1-6', name: '降雨量', pid: 1, img: require('./img/jy.png'), left: '-50px' },
        { id: '1-7', name: '气压', pid: 1, img: require('./img/qy.png'), left: '-38px' },
        { id: '2', name: '物候因子', pid: 2, img: require('./img/wh.png'), left: '-66px' },
        { id: '2-2', name: '土壤含水率', pid: 2, img: require('./img/tr.png'), left: '-80px' },
        { id: '2-3', name: '可燃物含水率', pid: 2, img: require('./img/hs.png'), left: '-94px' },
        { id: '2-4', name: '可燃物载量', pid: 2, img: require('./img/zl.png'), left: '-80px' },
        { id: '2-5', name: '地形因子', pid: 2, img: require('./img/dxyz.png'), left: '-66px' },
        { id: '3', name: '人为因子', pid: 3, img: require('./img/rw.png'), left: '-66px' },
        { id: '3-1', name: '用火行为', pid: 3, img: require('./img/yhxw.png'), left: '-66px' },
        { id: '3-2', name: '人为活动', pid: 3, img: require('./img/rwhd.png'), left: '-66px' },
        { id: '4', name: '更多图层...', pid: 4, img: require('./img/tc.png'), left: '-79px' },
        { id: '4-1', name: '实验区域', pid: 4, img: require('./img/syqu.png'), left: '-66px' },
        { id: '4-2', name: '样地区域', pid: 4, img: require('./img/ydqu.png'), left: '-66px' },
        { id: '4-3', name: '可燃物区划', pid: 4, img: require('./img/krwqh.png'), left: '-80px' },
      ],
    }
  },
  methods: {
    addFeng() {
      this.$parent.addF()
    },
    addMore(type){
      var tileLayer
      switch (type) {
        case '实验区域':
            tileLayer = new mars3d.layer.WmsLayer({
              id: 'qxwd',
              url: 'https://bkyuying.aifanghuobk.com/geoserver/geoserver/wms',
              layers: "fph:xiema_shiyanqu",
              parameters: {
                transparent: true,
                format: "image/png"
              },
              popup: 'all',
              show: true,
              flyTo: true,
              zIndex:1,
            })
            this.$emit('addQx', { tileLayer: tileLayer, geojson: [], type: type })
          break;
        case '样地区域':
          tileLayer = new mars3d.layer.WmsLayer({
              id: 'qxwd',
              url: 'https://bkyuying.aifanghuobk.com/geoserver/geoserver/wms',
              layers: "fph:test_combustible_msg",
              parameters: {
                transparent: true,
                format: "image/png"
              },
              popup: 'all',
              show: true,
              zIndex:1,
              flyTo: true,
            })
            this.$emit('addQx', { tileLayer: tileLayer, geojson: [], type: type })
          break;
        case '可燃物区划':
           tileLayer = new mars3d.layer.WmsLayer({
              id: 'qxwd',
              url: 'https://bkyuying.aifanghuobk.com/geoserver/geoserver/wms',
              layers: "fph:krw_beibei_1",
              parameters: {
                transparent: true,
                format: "image/png"
              },
              popup: 'all',
              show: true,
              zIndex:1,
              flyTo: true,
            })
            this.$emit('addQx', { tileLayer: tileLayer, geojson: [], type: type })
          break;
          case '可燃物载量':
           tileLayer = new mars3d.layer.WmsLayer({
              id: 'qxwd',
              url: 'https://bkyuying.aifanghuobk.com/geoserver/geoserver/wms',
              layers: "fph:test_combustible_msg",
              parameters: {
                transparent: true,
                format: "image/png"
              },
              popup: 'all',
              zIndex:1,
              show: true,
              flyTo: true,
            })
            this.$emit('addQx', { tileLayer: tileLayer, geojson: [], type: type })
          break;
        default:
          break;
      }
    },
    timeChange(val) {
      if (!this.type.id) {
        this.$message.warning('请选择右侧类型')
        return
      }
      if (val == '2-5') {
        return
      }
      this.activeData = val
      this.selectItem(this.type)
    },
    addLay(type) {
      layer.load(0, {
        shade: [0.5, '#000'],
        content: '数据加载中,请稍后...'
      })
      let par = {
        checkTime: this.activeData,
      }
      var colors
      switch (type) {
        case '温度':
        colors = [ '#80C1CB', '#649D73', '#639447']
          break
        case '湿度':
          colors = ['#EB832B', '#AE8838', '#51AA5D', '#36AB9B', '#3795A2', '#376B97']
          break
        case '雨量':
          colors = ['#FFF7F3', '#B7F6A6', '#6FDC69', '#5AA4FA']
          break
        case '气压':
          colors = ['#006794', '#006891', '#268694', '#84A89E', '#A38B67', '#A0552E', '#A0522C']
          break
        case '土壤含水率':
          colors = ['#6D1B07', '#BA5E2D', '#CEA862', '#93B183', '#288699', '#036899']
          break
        case '可燃物含水率':
          colors = ['#6D1B07', '#BA5E2D', '#CEA862', '#93B183', '#288699', '#036899']
          break
        default:
          break
      }
      if (type == '土壤含水率' || type == '可燃物含水率') {
        getAction('/fgfws-factor-module/weather/weather/moistureYj', par).then((res) => {
          console.log(res)
          if (res.result.length == 0) {
            this.$emit('addQx', { tileLayer: { id: 'qxwd' }, geojson: res.result, type: type })
            layer.closeAll()
            this.$message.success('暂无数据')
            return
          }
          const image = this.loadkriging(res.result, kriging_bounds, colors, type) // kriging_bounds, kriging_colors在js/temperature_data.js中定义
          const tileLayer = new mars3d.layer.ImageLayer({
            id: 'qxwd',
            url: image,
            rectangle: {
              xmin: 105.28641073,
              xmax: 110.19485425000001,
              ymin: 28.16365812,
              ymax: 32.20344237,
            },
            alpha: 0.8,
          })
          this.$emit('addQx', { tileLayer: tileLayer, geojson: res.result, type: type })
          layer.closeAll()
        })
        return
      }
      getAction('/fgfws-factor-module/weather/weather/mojiYj', par).then((res) => {
        if (res.result.length == 0) {
          this.$emit('addQx', { tileLayer: { id: 'qxwd' }, geojson: res.result, type: type })
          layer.closeAll()
          this.$message.success('暂无数据')
          return
        }
        const image = this.loadkriging(res.result, kriging_bounds, colors, type) // kriging_bounds, kriging_colors在js/temperature_data.js中定义
        const tileLayer = new mars3d.layer.ImageLayer({
          id: 'qxwd',
          url: image,
          rectangle: {
            xmin: 105.28641073,
            xmax: 110.19485425000001,
            ymin: 28.16365812,
            ymax: 32.20344237,
          },
          alpha: 0.8,
        })
        this.$emit('addQx', { tileLayer: tileLayer, geojson: res.result, type: type })
        layer.closeAll()
      })
    },
    selectItem(item) {
      this.$parent.addF(1)
      let flag = this.$parent.getLayerById('qxwd')
      if (flag) {
        flag.destroy()
      }

      switch (item.id) {
        case '1':
          this.activeItem = item.id
          break
        case '2':
          this.activeItem = item.id
          break
        case '3':
          this.activeItem = item.id
          break
        case '4':
          this.activeItem = item.id
          break
        case '1-2':
          this.type = {
            id: item.id,
          }
          this.addLay('温度')
          break
        case '1-3':
          this.type = {
            id: item.id,
          }
          this.addLay('湿度')
          break
        case '1-4':
          this.type = {
            id: item.id,
          }
          this.addFeng('风速')
          break
        case '1-5':
          this.type = {
            id: item.id,
          }
          this.addFeng('风速')
          break
        case '1-6':
          this.type = {
            id: item.id,
          }
          this.addLay('雨量')
          break
        case '1-7':
          this.type = {
            id: item.id,
          }
          this.addLay('气压')
          break
        case '2-2':
          this.type = {
            id: item.id,
          }
          this.addLay('土壤含水率')
          break
        case '2-3':
          this.type = {
            id: item.id,
          }
          this.addLay('可燃物含水率')
          break
        case '2-4':
          this.type = {
            id: item.id,
          }
          this.addMore('可燃物载量')
          break
        case '2-5':
          this.type = {
            id: item.id,
          }
          let opt = {
            name: '态势分析',
            icon: 'fa fa-object-group',
            uri: 'widgets/denggaoxian/widget.js',
          }
          mars3d.widget.activate(opt)
          break
        case '4-1':
          this.type = {
            id: item.id,
          }
          this.addMore('实验区域')
          break
        
          case '4-2':
          this.type = {
            id: item.id,
          }
          this.addMore('样地区域')
          break
        
          case '4-3':
          this.type = {
            id: item.id,
          }
          this.addMore('可燃物区划')
          break
        default:
          break
      }
    },
    // 根据 克里金法 插值绘制图片
    loadkriging(tempture, bounds, colors, type) {
      const canvas = document.createElement('canvas')
      canvas.width = 1000
      canvas.height = 1000
      const t = []
      const x = []
      const y = []
      for (let i = 0, len = tempture.length; i < len; i++) {
        switch (type) {
          case '温度':
            t.push(tempture[i].tc) // 权重值
            break
          case '湿度':
            t.push(tempture[i].hc) // 权重值
            break
          case '雨量':
            t.push(tempture[i].rc) // 权重值
            break
          case '气压':
            t.push(tempture[i].pc/100) // 权重值
            break
          case '土壤含水率':
            t.push(tempture[i].soilMoisture) // 权重值
            break
          case '可燃物含水率':
            t.push(tempture[i].fuelMoisture) // 权重值
            break
          default:
            break
        }
        x.push(tempture[i].lng) // x
        y.push(tempture[i].lat) // y
      }
      // 1.用克里金训练一个variogram对象
      const variogram = kriging.train(t, x, y, 'spherical', 0, 100)
      
      const grid = kriging.grid(bounds, variogram, 0.01)
      kriging.plot(canvas, grid, [105.28641073, 110.19485425000001], [28.16365812, 32.20344237], colors)
      const image = canvas.toDataURL('image/png')
      return image
    },
  },
}
</script>

<style scoped lang='less'>
.tuli {
  position: fixed;
  right: 14px;
  z-index: 3;
  bottom: 80px;
}

.qxleft {
  width: 134px;
  position: fixed;
  right: 0;
  top: 59px;
  background: linear-gradient(to right, rgba(38, 47, 62, 0), rgba(38, 47, 62, 0.7) 100%);
  height: calc(100vh - 60px);
  display: flex;
  justify-content: end;

  &-nav {
    margin-right: 17px;
    padding: 20px 0;
    margin-top: 30px;
    width: 30px;
    height: max-content;
    background: rgba(38, 47, 62, 0.7);
    border-radius: 100px;

    .active {
      background: rgb(0, 82, 217);
    }

    &-item {
      width: 30px;
      height: 30px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;

      &:hover {
        background: rgb(0, 82, 217);
      }

      > img {
        cursor: pointer;
      }

      &-tit {
        position: absolute;
        color: white;
      }
    }
  }
}

.loads {
  position: fixed;
  width: 100%;
  height: calc(100vh + 2px);
  z-index: 500;
  background: rgba(0, 0, 0, 0.5);

  /deep/.ant-spin {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
  }
}

.timeslider {
  width: 70%;
  position: fixed;
  z-index: 3;
  bottom: 80px;
  left: 50%;
  transform: translateX(-50%);
}
</style>
