<template>
  <div class="newdetailModules" :class="collapsedSlider ? 'newdetailModulesshou' : 'newdetailModulesexpand'">
    <div class="ptkrw">
      <div class="ptkrw-title">
        <div>
          <span :class="typeNum == 1 ? 'selspan' : ''" @click="changeStatus(1)">天气趋势</span>
          <span :class="typeNum == 2 ? 'selspan' : ''" @click="changeStatus(2)">物候趋势</span>
          <span :class="typeNum == 3 ? 'selspan' : ''" @click="changeStatus(3)">火险等级趋势</span>
        </div>
        <img @click="closeModal()" class="closebot" src="./close1.svg" alt="" />
      </div>
      <template v-if="typeNum == 1">
        <div class="ptkrw-filt">
          <span @click="changeTypeWeather(1)" :class="WeatherquerParam.flag == 1 ? 'activespan' : ''">近24H</span>
          <span @click="changeTypeWeather(2)" :class="WeatherquerParam.flag == 2 ? 'activespan' : ''">近48H</span>
          <span @click="changeTypeWeather(3)" :class="WeatherquerParam.flag == 3 ? 'activespan' : ''">近72H</span>
          <div></div>
          <span @click="changeTypeWeatherchild('降水')" :class="WeatherquerParam.type == '降水' ? 'activespan' : ''"
            >降水</span
          >
          <span @click="changeTypeWeatherchild('气温')" :class="WeatherquerParam.type == '气温' ? 'activespan' : ''"
            >气温</span
          >
          <span @click="changeTypeWeatherchild('风力')" :class="WeatherquerParam.type == '风力' ? 'activespan' : ''"
            >风力</span
          >
        </div>
        <div class="ptkrw-content">
          <Weather idnum="krwweat" :datas="datas"></Weather>
        </div>
      </template>
      <template v-if="typeNum == 2">
        <div class="ptkrw-filt">
          <span @click="changeType(1)" :class="querParam.dayType == 1 ? 'activespan' : ''">近12h</span>
          <span @click="changeType(2)" :class="querParam.dayType == 2 ? 'activespan' : ''">近24h</span>
          <span @click="changeType(3)" :class="querParam.dayType == 3 ? 'activespan' : ''">近48h</span>
          <span @click="changeType(4)" :class="querParam.dayType == 4 ? 'activespan' : ''">近72h</span>
          <span @click="changeType(5)" :class="querParam.dayType == 5 ? 'activespan' : ''">近7日</span>
          <span @click="changeType(6)" :class="querParam.dayType == 6 ? 'activespan' : ''">近14日</span>
        </div>
        <div class="ptkrw-content">
          <QxArea idnum="krwjczs" :datas="zhudata"></QxArea>
        </div>
      </template>
      <template v-if="typeNum == 3">
        <div class="ptkrw-filt">
          <span @click="changeTypeLevel(1)" :class="LevelquerParam.dayNum == 1 ? 'activespan' : ''">近24h</span>
          <span @click="changeTypeLevel(7)" :class="LevelquerParam.dayNum == 7 ? 'activespan' : ''">近7日</span>
          <span @click="changeTypeLevel(14)" :class="LevelquerParam.dayNum == 14 ? 'activespan' : ''">近14日</span>
        </div>
        <div class="ptkrw-content">
          <Firelevel idnum="Firelevels" :datasbar="firedata"></Firelevel>
        </div>
      </template>
    </div>
  </div>
</template>

<script>
import { mapActions, mapState } from 'vuex'
import GfzSeven from '@/components/highCharts/gfzSeven.vue'
import { getAction } from '@/api/manage'
import QxArea from './quxainarea.vue'
import Firelevel from './hiswea.vue'
import Weather from './quxainareaWeather.vue'
export default {
  components: { GfzSeven, QxArea, Firelevel, Weather },
  data() {
    return {
      firedata:{
        label:[],
        value:[]
      },
      datas:{
        label:[],
        value:[],
        name:null,
        colors:null
      },
      stationId: null,
      LevelquerParam: {
        dayNum: 1,
      },
      WeatherquerParam: {
        flag: 1,
        type: '降水',
      },
      typeNum: 1,
      zyrg: false,
      selecrObj: {},
      gfzSevenData: [],
      querParam: {
        stationId: null,
        dayType: 1,
      },
      zhudata: {
        label: [],
        value: [],
      },
    }
  },
  created() {
  },

  methods: {
    getLevel(){
      let par = {
        stationid: this.stationId,
        flag: this.LevelquerParam.dayNum,
      }
      getAction('/fgfws-factor-module/weather/weather/diffDataByStation',par).then(res=>{
        console.log(res)
        let label = []
        let value = []
        res.result.map((item)=>{
          label.push(item.skTime)
          let str
          switch (item.dataFire) {
            case '一':
              str = 1
              break;
            case '二':
              str = 2
              break;
            case '三':
              str = 3
              break;
            case '四':
              str = 4
              break;
            case '五':
              str = 5
              break;
            default:
              break;
          }
          value.push(str)
        })
        this.firedata.label = label
        this.firedata.value = value
      })
    },
    getData() {
      let par = {
        stationid: this.stationId,
        flag: this.WeatherquerParam.flag,
      }
      let label = []
      let value = []
      if(!par.stationid){
        return
      }
      switch (this.WeatherquerParam.type) {
        case '气温':
          this.datas.colors = '#F09D00'
          this.datas.name='气温'
          break
        case '降水':
          this.datas.colors = '#37AA9D'
          this.datas.name='降水'
          break
        case '风力':
          this.datas.colors = '#76DF6F'
          this.datas.name='风力'
          break
        
        default:
          break
      }
      getAction('/fgfws-factor-module/weather/weather/diffDataByStation', par).then((res) => {
        res.result.map((item) => {
          label.push(item.skTime)
          switch (this.WeatherquerParam.type) {
            case '气温':
              value.push(item.temp)
              break
            case '降水':
              value.push(item.rain)
              break
            case '风力':
              value.push(item.windSpeed)
              break
            default:
              break
          }
        })
        let obj = {
          label:label,
          value:value,
          colors:this.datas.colors,
          name:this.datas.name
        }
        this.datas=obj
      })
   },

    changeStatus(num) {
      this.typeNum = num
      if(num==1){
        this.getData()
      }
      if(num==2){
        this.getKrwjcz()
      }
      if(num==3){
        this.getLevel()
      }
    },
    changeTypeWeatherchild(type) {
      this.WeatherquerParam.type = type
      this.getData()
    },
    changeType(num) {
      this.querParam.dayType = num
      this.getKrwjcz()
    },
    changeTypeWeather(num) {
      this.WeatherquerParam.flag = num
      this.getData()
    },
    changeTypeLevel(num) {
      this.LevelquerParam.dayNum = num
      this.getLevel()
    },
    setData(obj, num) {
      this.stationId = obj
      this.typeNum = 1
      this.WeatherquerParam.flag = 1
      this.LevelquerParam.dayNum = 1
      this.querParam.dayType = 1

      this.getData()
    },
    getKrwjcz() {
      if (!this.stationId) {
        this.$message.warning('附近暂无监测点数据')
        return
      }
      getAction('/fgfws-factor-module/weather/weather/qxCombustibleForecast', {
        ...this.querParam,
        stationId: this.stationId,
      }).then((res) => {
        // this.zhudata = res.result
        let label = []
        let value = []
        res.result.map((item) => {
          label.push(item.time)
          value.push(item.dataFzz ? item.dataFzz : 0)
        })
        this.zhudata.label = label
        this.zhudata.value = value
      })
    },
    getgfzSevenData() {
      let par = {
        sysOrgCode: this.selecrObj.sysOrgCode,
      }
      getAction('/fgfws-factor-module/webCombustible/webCombustible/trendStationStatistics', par).then((res) => {
        this.gfzSevenData = res.result
      })
    },
    closeModal() {
      this.$parent.changeBotstaus({})
    },
  },
  computed: {
    ...mapState({
      collapsedSlider: (state) => state.user.collapsedSlider,
    }),
  },
}
</script>

<style scoped lang='less'>
.ptkrw {
  width: 100%;
  height: 100%;
  background: rgba(24, 24, 24, 0.85);
  &-title {
    padding: 0 29px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.2);
    display: flex;
    align-items: center;
    height: 45px;
    position: relative;
    font-size: 15px;
    color: white;
    > div {
      display: flex;
      height: 100%;
      > span {
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-right: 15px;
        cursor: pointer;
      }
      > .selspan {
        border-bottom: 2px solid rgb(45, 91, 255);
      }
    }
    > .closebot {
      cursor: pointer;
      position: absolute;
      top: -20px;
      right: 30px;
    }
  }
  &-filt {
    height: 58px;
    padding: 13px 0;
    display: flex;
    align-items: center;
    padding-left: 36px;
    > span {
      cursor: pointer;
      border-radius: 20px;
      display: flex;
      justify-content: center;
      align-items: center;
      width: 60px;
      height: 32px;
      color: rgba(255, 255, 255, 0.5);
      margin-right: 10px;
    }
    > div {
      width: 1px;
      height: 100%;
      background: rgba(255,255,255,.2);
      margin: 0 5px;
    }
    > .activespan {
      background: rgb(45, 91, 255);
      color: rgba(255, 255, 255, 1);
    }
  }
  &-content {
    width: 100%;
    height: calc(100% - 45px - 58px);
  }
}
.newdetailModulesshou {
  width: calc(100% - 52px);
}
.newdetailModulesexpand {
  width: calc(100% - 171px);
}
.newdetailModules {
  position: fixed;
  bottom: 26px;
  height: 289px;
  z-index: 5;
  box-shadow: 2px 1px 20px rgba(0, 0, 0, 0.2);
  display: flex;
  &-left {
    width: 60%;
    height: 100%;
    background: white;

    border-right: 1px solid #f0f0f0;
    &-tit {
      height: 47px;
      display: flex;
      align-items: center;
      color: #181818;
      font-size: 15px;
      font-weight: 700;
      padding-left: 21px;
      border-bottom: 1px solid #f0f0f0;
    }
    &-content {
      font-size: 15px;
      width: 100%;
      padding: 0 21px;
      height: calc(100% - 47px);
      display: flex;
      &-one {
        width: 17%;
        color: #a6a6a6;
        display: flex;
        flex-direction: column;
        span {
          height: 50px;
          line-height: 50px;
        }
      }
      &-two {
        width: 25%;
        color: #181818cc;
        display: flex;
        flex-direction: column;
        span {
          height: 50px;
          line-height: 50px;
        }
      }
      &-last {
        width: 16%;
        padding-top: 16px;
        display: flex;
        > div:nth-child(1) {
          width: 40px;
        }
        > div:nth-child(2) {
          width: calc(100% - 40px);
          img {
            width: 100%;
          }
        }
      }
    }
  }
  &-right {
    background: white;

    height: 100%;
    width: 40%;
    &-tit {
      height: 47px;
      display: flex;
      padding-left: 21px;
      align-items: center;
      justify-content: space-between;
      color: #181818;
      font-size: 15px;
      font-weight: 700;
      padding-right: 21px;
      border-bottom: 1px solid #f0f0f0;
      > img {
        cursor: pointer;
      }
    }
    &-content {
      width: 100%;
      height: calc(100% - 45px);
    }
  }
  .spanss {
    display: flex;
    align-items: center;
  }
  .level1,
  .level2,
  .level3,
  .level4,
  .level5 {
    width: 59px;
    height: 27px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #ffffff;
  }
}
</style>