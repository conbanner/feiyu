<template>
  <div class="qxbot">
    <div class="qxbot-tit">
      <span @click="changeTit(1)" :class="activeNum == 1 ? 'activeTit' : ''">天气趋势</span>
      <span @click="changeTit(2)" :class="activeNum == 2 ? 'activeTit' : ''">七天分时数值</span>
      <img @click="closeBot()" class="closebot" src="../img/close.svg" alt="" />
    </div>
    <div v-if="activeNum == 1" class="qxbot-tqqs">
      <div class="qxbot-tqqs-tit">
        <div class="qxbot-tqqs-tit-left">
          <span @click="changeTime('1')" :class="param.flag == '1' ? 'activespan' : ''">24h</span>
          <span @click="changeTime('2')" :class="param.flag == '2' ? 'activespan' : ''">48h</span>
        </div>
        <div class="qxbot-tqqs-tit-line"></div>
        <div class="qxbot-tqqs-tit-items">
          <div
            @click="changeType(item)"
            :class="param.type == item.id ? 'activeitem' : ''"
            v-for="item in menu"
            :key="item.id"
            class="qxbot-tqqs-tit-items-item"
          >
            <img :src="item.selimg" alt="" /><span>{{ item.name }}</span>
          </div>
        </div>
      </div>
      <div class="qxbot-tqqs-content">
        <QxArea :datas="datas" idnum="qxarea"></QxArea>
      </div>
    </div>
    <div v-if="activeNum == 2" class="qxbot-tenWeather">
      <div class="qxbot-tenWeather-content">
        <div class="qxbot-tenWeather-content-left">
          <div>
            <img src="./img/rq.svg" alt="" />
            <span>日期</span>
          </div>
          <div>
            <img src="./img/shiduan.svg" alt="" />
            <span>时段</span>
          </div>
          <div>
            <img src="./img/tianqi.svg" alt="" />
            <span>天气</span>
          </div>
          <div>
            <img src="./img/wd.svg" alt="" />
            <span>温度</span>
          </div>
          <div>
            <img src="./img/sd.svg" alt="" />
            <span>湿度</span>
          </div>
          <div>
            <img src="./img/fs.svg" alt="" />
            <span>风速</span>
          </div>
          <div>
            <img src="./img/yl.svg" alt="" />
            <span>雨量</span>
          </div>
          <div>
            <img src="./img/qy.svg" alt="" />
            <span>气压</span>
          </div>
        </div>
        <div class="qxbot-tenWeather-content-right">
          <div class="qxbot-tenWeather-content-right-items">
            <div v-for="(item,index) in tenData" :key="index"  class="qxbot-tenWeather-content-right-items-item">
              <div class="tit">{{item.weekday}}</div>
              <div>
                <span v-for="(items,index) in item.list" :key="index">{{items.skTime | datefilter}}</span>
              </div>
              <div class="tp">
                <span v-for="(items,index) in item.list" :key="index">
                  <img v-if="items.weather" :src="require('./weathericon/'+items.weather+'.svg')" alt="" />
                  <span v-else>/</span>
                </span>
                <!-- <span><img src="./weathericon/晴.svg" alt="" /></span>
                <span><img src="./weathericon/晴.svg" alt="" /></span>
                <span><img src="./weathericon/晴.svg" alt="" /></span>
                <span><img src="./weathericon/晴.svg" alt="" /></span>
                <span><img src="./weathericon/晴.svg" alt="" /></span> -->
              </div>
              <div class="wd">
                <span v-for="(items,index) in item.list" :key="index">{{items.temp}}℃</span>
              </div>
              <div class="sd">
                <span v-for="(items,index) in item.list" :key="index">{{items.humidity}}%</span>
              </div>
              <div class="fs">
                <span v-for="(items,index) in item.list" :key="index">{{items.windSpeed}}m/s</span>
              </div>
              <div class="yl">
                <span v-for="(items,index) in item.list" :key="index">{{items.rain}}mm</span>
              </div>
              <div class="qy">
                <span v-for="(items,index) in item.list" :key="index">{{items.ps}}pa</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import QxArea from '@/components/highCharts/quxainarea.vue'
import { getAction } from '../../../api/manage'
export default {
  components: {
    QxArea,
  },
  props: {
    selmenu:String|Number,
    
    stationId: String,
  },
  watch: {
    '$parent.selmenu': {
      immediate: true,
      handler(a, b) {
        if(a==1||a==3||a==4){
          this.changeType({id:a})
        }else{
          this.changeType({id:4})
        }
      },
    },
    '$parent.besData.stationId': {
      immediate: true,
      handler(a, b) {
        this.getData()
      },
    },
  },
  data() {
    return {
      menu: [
        {
          id: 4,
          name: '降水',
          title: '降水量(mm)',
          img: require('../img/js.svg'),
          selImg: require('../img/seljs.svg'),
          
        },
        {
          id: 1,
          name: '气温',
          title: '温度(℃)',
          img: require('../img/qw.svg'),
          selImg: require('../img/selqw.svg'),
          
        },
        {
          id: 3,
          name: '风力',
          title: '风向对照表',
          img: require('../img/fl.svg'),
          selImg: require('../img/selfl.svg'),
          
        }
      ],
      tenData:[],
      datas: {
        label: [],
        value: [],
        colors: '#FFFFFF',
        name:'雨量'
      },
      activeNum: 1,
      param: {
        flag: '1',
        type: 4,
      },
    }
  },
  created() {
    this.getData()
  },
  filters:{
    datefilter(dateString) {
        const date = new Date(dateString);
        if (isNaN(date.getTime())) {
            throw new Error('Invalid date string');
        }
        if(date.getHours()<=9){
          return '0'+date.getHours()+':00'
        }else{
          return date.getHours()+':00'
        }
        ; // 返回小时数（0-23）
    }
  },
  methods: {
    getData() {
      let par = {
        stationid: this.stationId,
        flag: this.param.flag,
      }
      let label = []
      let value = []
      if(!par.stationid){
        return
      }
      getAction('/fgfws-factor-module/weather/weather/diffDataByStation', par).then((res) => {
        res.result.map((item) => {
          label.push(item.skTime)
          switch (this.param.type) {
            case 1:
              value.push(item.temp)
              break
            case 2:
              value.push(item.humidity)
              break
            case 3:
              value.push(item.windSpeed)
              break
            case 4:
              value.push(item.rain)
              break
            case 5:
              value.push(item.pressure)
              break
            case 6:
              value.push(0)
              break
            case 7:
              value.push(0)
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
      getAction('/fgfws-factor-module/weather/weather/tenDaysDatabyStation',par).then(Res=>{
        console.log(Res)
        this.tenData = Res.result?Res.result:[]
      }).catch(a=>{
        this.tenData = []
      })
   },
    closeBot() {
      this.$emit('changeBotstaus')
    },
    changeType(item) {
      this.param.type = item.id
      switch (item.id) {
        case 1:
          this.datas.colors = '#F09D00'
          this.datas.name='温度'
          break
        case 2:
          this.datas.colors = '#37AA9D'
          this.datas.name='湿度'
          break
        case 3:
          this.datas.colors = '#76DF6F'
          this.datas.name='风速'
          break
        case 4:
          this.datas.colors = '#FFFFFF'
          this.datas.name='雨量'
          break
        case 5:
          this.datas.colors = '#CDAA63'
          this.datas.name='气压'
          break
        case 7:
          this.datas.colors = '#B65653'
          this.datas.name='辐射'
          break
        default:
          break
      }
      this.getData()
      // this.$parent.changeMenu(item)

    },
    changeTime(time) {
      this.param.flag = time
      this.getData()
    },
    changeTit(num) {
      this.activeNum = num
    },
  },
}
</script>

<style scoped lang='less'>
.qxbot {
  position: absolute;
  z-index: 2;
  width: 100%;
  bottom: 26px;
  height: 100%;
  background: rgba(24, 24, 24);
  // padding: 0 29px;
  height: 290px;
  &-tenWeather {
    width: 100%;
    height: calc(100% - 45px);
    &-content {
      width: 100%;
      height: 100%;
      overflow: hidden;
      overflow-y: scroll;
      overflow-x: auto;
      display: flex;
      font-size: 15px;
      color: white;
      &::-webkit-scrollbar {
        width: 8px;
      }
      &::-webkit-scrollbar-track {
        background: rgba(0, 0, 0, 0.75);
      }
      &::-webkit-scrollbar-thumb {
        background: rgb(45, 91, 255);
      }
      &-right {
        // display: flex;
        flex: 1;
        width: calc(100% - 128px);
        height: 100%;
        //   &::-webkit-scrollbar {
        //   width: 8px;
        // }
        // &::-webkit-scrollbar-track {
        //   background: rgba(0, 0, 0, 0.75);
        // }
        // &::-webkit-scrollbar-thumb {
        //   background: rgb(45, 91, 255);
        // }
        &-items {
          display: flex;
          &-item {
            // padding: 0 18px;
            border-right: 1px solid rgba(255, 255, 255, 0.2);
            > .tit {
              height: 41px;
              display: flex;
              justify-content: center;
              align-items: center;
            }
            > div {
              display: flex;
              > span {
                width: 84px;
                display: flex;
                align-items: center;
                justify-content: center;
                height: 41px;
              }
            }
            .wd {
              background: rgba(240, 157, 0, 0.7);
            }
            .sd {
              background: rgba(55, 170, 157, 0.7);
            }
            .fs {
              background: rgba(118, 223, 111, 0.7);
            }
            .yl {
              background: rgba(255, 255, 255, 0.7);
            }
            .qy {
              background: rgba(205, 170, 99, 0.7);
            }
          }
        }
      }
      &-left {
        position: sticky;
        left: 0;
        width: 128px;
        // height: 100%;

        > div {
          background: rgba(24, 24, 24, 0.8);
          border-right: 1px solid rgba(255, 255, 255, 0.2);
          width: 100%;
          height: 41px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          color: rgba(255, 255, 255, 0.6);
          > span {
            margin-left: 3px;
          }
        }
      }
      // &::-webkit-scrollbar {
      //   width: 0px;
      // }
      // &::-webkit-scrollbar-track {
      //   background: transparent;
      // }
      // &::-webkit-scrollbar-thumb {
      //   background: transparent;
      // }
    }
  }
  &-tit {
    height: 45px;
    padding: 0 29px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.2);
    display: flex;
    align-items: center;
    font-size: 15px;
    color: white;
    position: relative;
    > span {
      height: 100%;
      display: flex;
      align-items: center;
      margin-right: 22px;
      cursor: pointer;
    }
    > .activeTit {
      font-weight: bold;
      border-bottom: 2px solid rgb(45, 91, 255);
    }
    > .closebot {
      cursor: pointer;
      position: absolute;
      top: -20px;
      right: 30px;
    }
  }
  &-tqqs {
    height: calc(100% - 45px);
    &-content {
      width: 100%;
      height: calc(100% - 58px);
      // background: red;
    }
    &-tit {
      display: flex;
      align-items: center;
      height: 58px;
      color: rgba(255, 255, 255, 0.5);
      font-size: 14px;
      padding-left: 36px;
      &-line {
        width: 1px;
        height: 32px;
        margin: 0 14px;
        background: rgba(255, 255, 255, 0.2);
      }
      &-items {
        display: flex;
        align-items: center;
        &-item {
          cursor: pointer;
          width: 68px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          > img {
            margin-right: 5px;
          }
        }
        > .activeitem {
          background: rgb(45, 91, 255);
          border-radius: 10px;
          color: white;
        }
      }
      &-left {
        display: flex;
        > span {
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 59px;
          height: 32px;
        }
        > .activespan {
          background: rgb(45, 91, 255);
          border-radius: 10px;
          color: white;
        }
      }
    }
  }
}
</style>