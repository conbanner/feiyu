<template>
  <div class="ywyDetail">
    <div class="ywyDetail-tit" @click="listspage()">＜返回</div>
    <div class="ywyDetail-tits">
      <div class="infole">
        <span>编号</span>
        <span> {{ ywylayerData.waterId }}</span>
      </div>
      <div class="infole">
        <span>名称</span>
        <span>{{ ywylayerData.waterName }}</span>
      </div>
      <div class="infole">
        <span>类型</span>
        <span>{{ ywylayerData.type == 1 ? '消防水箱' : ywylayerData.type == 2 ? '消防水池' : '其他' }}</span>
      </div>
      <div class="infole">
        <span>蓄水量</span>
        <span>{{ ywylayerData.capacity }}m³</span>
      </div>
      <div class="infole">
        <span>最大深度</span>
        <span>{{ ywylayerData.heigh }}m</span>
      </div>
      <div class="infole">
        <span>蓄水面积</span>
        <span>{{ ywylayerData.area }}m</span>
      </div>
      <div class="infole">
        <span>所属区域</span>
        <span>{{ ywylayerData.town }}</span>
      </div>
      <div class="infole">
        <span>地图位置</span>
        <span @click="showLocation">
          <img src="./qximg/ditu.svg" alt="" />
        </span>
      </div>
      <div class="infole">
        <span>经纬度</span>
        <span>{{ ywylayerData.lng }},{{ ywylayerData.lat }}</span>
      </div>
    </div>
    <div class="ywyDetail-total">
      <div class="ywyDetail-total-l">
        <div ref="shuidi"></div>
      </div>
      <div class="ywyDetail-total-c">
        <div>
          <span>{{ ywylayerData.curBarry ? ywylayerData.curBarry : 0 }}%</span>
          <span>当前电量</span>
        </div>
      </div>
      <div class="ywyDetail-total-r">
        <div class="ywyDetail-total-r-tit">近7日告警趋势统计</div>
        <div class="ywyDetail-total-r-content">
          <SevenLine :datasbar="datasbar" idnum="sevenalarm"></SevenLine>
        </div>
      </div>
    </div>
    <div class="ywyDetail-tabsInfor">
      <div class="ywyDetail-tabsInfor-tit">实时预警记录</div>
      <div class="ywyDetail-tabsInfor-tab">
        <Tabyj :waterStationId="ywylayerData.waterId"></Tabyj>
      </div>
    </div>
    <Map
      v-if="mapVisible"
      @changeMap="changeMap"
      :edit="false"
      :centerLatLng="centers"
      @mapHandleCancel="mapHandleCancel"
      :mapVisible="mapVisible"
      :special="3"
    ></Map>
  </div>
</template>

<script>
import * as echarts from 'echarts'
import 'echarts-liquidfill'
import SevenLine from './sevenLine.vue'
import Tabyj from './detailTab.vue'
import Map from '@comp/mars-map/map.vue'
import { getAction } from '../../../api/manage'
export default {
  components: {
    SevenLine,
    Map,
    Tabyj,
  },
  data() {
    return {
      mapVisible: false,
      centers: [],
      datasbar: {
        label: [],
        value: [],
      },
      myChart: null,
      ywylayerData: {},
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
              borderColor: 'transparent',
              color: 'transparent',
            },
            outline: {
              show: false,
            },
            label: {
              color: 'black',
              fontSize: 50,
            },
          },
        ],
      },
    }
  },
  methods: {
    mapHandleCancel() {
      this.mapVisible = false
    },
    changeMap() {
      this.mapVisible = false
    },
    showLocation(record) {
      this.centers = [this.ywylayerData.lat, this.ywylayerData.lng]
      this.mapVisible = true
    },
    listspage() {
      this.$parent.modelType = '列表'
    },
    init(obj) {
      this.ywylayerData = obj
      if (this.myChart) {
        this.myChart.dispose()
        this.myChart = null
      }
      this.$nextTick(() => {
        this.myChart = echarts.init(this.$refs.shuidi)
        let per = obj.curWater / obj.heigh
        this.option.series[0].data = [per]
        this.option && this.myChart.setOption(this.option)
      })
      this.getSevenData()
    },
    getSevenData(){
      getAction('/fgfws-factor-module/waterStation/waterStation/detail',{waterId:this.ywylayerData.waterId}).then(res=>{
        console.log(res)
        let label = []
        let value = []
        res.result.warnStatistics.map(item=>{
          label.push(item.date)
          value.push(item.num)
        })
        this.datasbar.label = label
        this.datasbar.value = value
      })
    }
  },
}
</script>

<style lang="less" scoped>
.ywyDetail {
  padding: 13px 16px;
  &-tabsInfor {
    width: 100%;
    background: white;
    padding: 0 25px;
    &-tit {
      color: rgb(38, 47, 62);
      height: 50px;
      display: flex;
      font-size: 18px;
      align-items: center;
    }
  }
  &-total {
    width: 100%;
    height: 244px;
    display: flex;
    justify-content: space-between;
    margin-bottom: 12px;

    &-l,
    &-c {
      width: 360px;
      height: 244px;
      background: white;
      border-radius: 5px;
    }
    &-l {
      > div {
        width: 100%;
        height: 100%;
        border-radius: 5px;
      }
    }
    &-c {
      > div {
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        > :first-child {
          font-size: 50px;
          font-weight: bold;
          line-height: 50px;
          color: rgb(67, 199, 146);
        }
        > :last-child {
          font-size: 15px;
          color: rgb(0, 0, 0);
        }
      }
    }
    &-r {
      width: calc(100% - 748px);
      height: 244px;
      border-radius: 5px;
      background: white;
      padding: 0 17px;
      &-tit {
        height: 49px;
        display: flex;
        align-items: center;
        color: rgb(122, 122, 122);
        font-size: 18px;
      }
      &-content {
        width: 100%;
        height: calc(100% - 49px);
      }
    }
  }
  &-tit {
    margin-bottom: 12px;
    padding-left: 21px;
    border-radius: 5px;
    display: flex;
    cursor: pointer;
    color: #252525;
    font-size: 14px;
    font-weight: 500;
    align-items: center;
    height: 50px;
    background: white;
  }
  &-tits {
    margin-bottom: 12px;
    padding-left: 21px;
    border-radius: 5px;
    display: flex;
    justify-content: space-between;
    color: #252525;
    font-size: 14px;
    font-weight: 500;
    align-items: center;
    height: 50px;
    background: white;
    > .infole {
      margin-right: 30px;
      line-height: 32px;
      > span:nth-child(1) {
        display: inline-block;
        color: #a6a6a6;
        font-size: 15px;
      }
      > span:nth-child(2) {
        margin-left: 10px;
        font-weight: 500;
        color: #252525;
        font-size: 15px;
        > img {
          cursor: pointer;
        }
      }
    }
  }
}
</style>