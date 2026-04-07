<template>
  <div class="mainIndex">
    <div class="mainIndex-top">
      <div class="mainIndex-top-dj">
        <div class="bingChart-l-top">
          <div>
            <span>{{djData.tittle}}</span>
            <span>{{ djData.updateTime }}</span>
          </div>
        </div>
        <div class="mainIndex-top-dj-cen">
          <div class="mainIndex-top-dj-cen-img">
            <img :src="djData.img" alt="">
          </div>
          <div class="mainIndex-top-dj-cen-des">
            <TextScroll :val='djData.content'></TextScroll>
            <!-- <div class="scrolling-text">{{djData.content}}</div> -->
          </div>
        </div>
        <div class="mainIndex-top-dj-bot">
          <span  @click="goDengji()">查看更多</span>
        </div>
      </div>
      <div class="mainIndex-top-wd">
        <div class="bingChart-l-top">
          <div>
            <span>温度分布情况</span>
            <span>{{ dateRange }}</span>
          </div>
          <!-- <img src="./img/tip.svg" alt="" /> -->
        </div>
        <div class="bingChart-l-content">
          <Wendu :huanData="huanDataWd" idnum="iwds"></Wendu>
        </div>
      </div>
      <div class="mainIndex-top-jy">
        <div class="bingChart-l-top">
          <div>
            <span>降雨分布情况</span>
            <span>{{ dateRange }}</span>
          </div>
          <a-popover  placement="bottom">
              <template slot="content">
                  <img src="./img/tl.svg" alt="">
              </template>
              
                <img src="./img/tip.svg" alt="" />
            </a-popover>
        </div>
        <div class="bingChart-l-content">
          <Jyl :huanData="huanDataJyl" idnum="iJyls"></Jyl>
        </div>
      </div>
      <div class="mainIndex-top-wy">
        <div class="bingChart-l-top">
          <div>
            <span>无雨日分布情况</span>
            <span>{{ dateRange }}</span>
          </div>
          <!-- <img src="./img/tip.svg" alt="" /> -->
        </div>
        <div class="bingChart-l-content">
          <Wyr :huanData="huanDataWyr" idnum="iWyrs"></Wyr>
        </div>
      </div>
    </div>
    <div class="mainIndex-bot">
      <div class="mainIndex-bot-l">
        <div class="barsty-top">
          <div class="barsty-top-l">
            <span>气象物候预报</span>
            <span
              >{{ moment(datasbar.label[0]).format('yyyy/MM/DD') }} -
              {{ moment(datasbar.label[datasbar.label.length - 1]).format('yyyy/MM/DD') }}</span
            >
          </div>
          <div class="barsty-top-r">
            <j-select-depart
              class="rrp"
              @change="codeChange"
              customReturnField="orgCode"
              placeholder="请选择所属区划"
              v-model="params.sysOrgCode"
            />
            <a-radio-group @change="typeChange" v-model="params.dayType">
              <a-radio-button value="5"> 7日 </a-radio-button>
              <a-radio-button value="6"> 14日 </a-radio-button>
            </a-radio-group>
          </div>
        </div>
        <div class="barsty-content">
          <Zonghe :datasbar="datasbar" idnum="izonghe"></Zonghe>
        </div>
      </div>
      <div class="mainIndex-bot-r">
        <div class="timesty">
          <span class="timesty-tit">区域含水率统计</span>
          <a-range-picker valueFormat="yyyy-MM-DD" format="MM-DD" style="width: 24%" @change="onChange" />
        </div>
        <div class="ddcontent">
          <Duidie v-if="rolePerrmission==1" :duidieData="duidieData" idnum="iduidie"></Duidie>
          <Huan :huanData="huanData" v-if="rolePerrmission==2||rolePerrmission==3" idnum="huans"></Huan>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getAction } from '@/api/manage'
import Jyl from './chart/jy.vue'
import Wyr from './chart/wyr.vue'
import Wendu from './chart/wend.vue'
import Vue from 'vue'
import moment from 'moment'
import Zonghe from './chart/bewzonghe.vue'
import Duidie from '@/components/highCharts/duidie.vue'
import Huan from '@/components/highCharts/hxzhanbi.vue'
import TextScroll from './compoent/textScroll.vue'
import { DEPART, USER_CODE, USER_INFO, ORGCODE,ROLELIST } from '@/store/mutation-types'
export default {
  components: {
    Wendu,
    Jyl,
    Wyr,
    Zonghe,
    Duidie,
    Huan,
    TextScroll
  },
  data() {
    return {
      defaultOption: {
        step: 0.3, // 数值越大速度滚动越快
        limitMoveNum: 0, // 开始无缝滚动的数据量 this.dataList.length
        hoverStop: true, // 是否开启鼠标悬停stop
        direction: 2, // 0向下 1向上 2向左 3向右
        openWatch: true, // 开启数据实时监控刷新dom
        singleHeight: 0, // 单步运动停止的高度(默认值0是无缝不停止的滚动) direction => 0/1
        singleWidth: 0, // 单步运动停止的宽度(默认值0是无缝不停止的滚动) direction => 2/3
        waitTime: 1000 // 单步运动停止的时间(默认值1000ms)
      },
      rolePerrmission:1,
      djData:{},
      huanData:[],
      duidieData: {},
      charParams: {
        dayNum: '7', //时间
        sysOrgCode: Vue.ls.get(USER_INFO).orgCode,
      },
      huanDataWd: [],
      huanDataJyl: [],
      huanDataWyr: [],
      dateRange: null,
      params: {
        dayType: '6',
        sysOrgCode: Vue.ls.get(USER_INFO).orgCode,
      },
      datasbar: {
        label: [],
        maxwendu: [],
        minwendu: [],
        yuliang: [],
        hsl: [],
      },
    }
  },
  methods: {
    goDengji(){
      this.$router.push({ name: 'djyb',params:{childRoute:true}});
    },
    //取第一张图片
    firstImageUrl(item) {
      const regex = /<img[^>]+src="([^"]+)"[^>]*>/;
      const match = item.match(regex);
      return match ? match[1] : null;
    },
    //等级预警数据
    tedFireNotice() {
      getAction('/fgfws-factor-module/tedFireNotice/tedFireNotice/list?_t=1695728262&sysOrgCode=A01*&pageNo=1&pageSize=10').then(res => {
        // 筛选 checkStatus > 2 的记录
        const filteredData = res.result.records
        let djDatas = filteredData.filter(item => item.checkStatus > 2);
        console.log(djDatas); // 输出符合条件的记录

        this.djData = djDatas[0]
          console.log('djData'+this.djData.digest)
          this.djData.img = this.firstImageUrl(this.djData.digest)
          this.djData.content = this.djData.digest?this.htmlToText(this.djData.digest):''
        console.log('content'+this.djData.content)
      })
    },
    htmlToText(html) {
      const doc = new DOMParser().parseFromString(html, 'text/html')
      return doc.body.textContent || ''
    },

    extractFirstPTagText(str) {
  // 使用正则表达式匹配第一个 <p> 标签中间的文字
  const regex = /<p style="text-align: center;">(.*?)<\/p>/;
  
  // 使用 match 方法提取第一个匹配的内容
  const match = str.match(regex);
  
  // 如果有匹配，则提取文字并返回
  if (match) {
    const extractedText = match[1].replace(/<p>|<\/p>/g, '');
    return extractedText;
  } else {
    return '';
  }
},
    onChange(date, b) {
      if (date.length >= 1) {
        this.getDuidie(date)
      } else {
        this.getDuidie()
      }
    },
    moment,
    codeChange(a, b, c) {
      this.getQuYu()
    },
    getQuYu() {
      getAction('/fgfws-factor-module/weather/weather/regionWeatherList', this.params).then((res) => {
        let obj = {
          label: [],
          maxwendu: [],
          minwendu: [],
          yuliang: [],
          hsl: [],
        }
        res.result.map((item) => {
          obj.label.push(item.day)
          obj.maxwendu.push(item.maxDataTemperature)
          obj.minwendu.push(item.minDataTemperature)
          obj.yuliang.push(item.rain)
          obj.hsl.push(item.combustibleMaterials)
        })
        this.datasbar = obj
      })
    },
    typeChange() {
      this.getQuYu()
      // this.chartData(this.params.stationId)
    },
    getBingData() {
      getAction('/fgfws-factor-module/weather/weather/weatherDistributionStat', this.charParams).then((res) => {
        let wd = res.result.temperatureList
        let jyl = res.result.rainfallList
        let wy = res.result.noRainDaysList
        this.dateRange = res.result.dateCycle
        this.huanDataWd = [
          { name: '<0℃', y: wd[0], color: 'rgb(67, 170, 139)' },
          { name: '0~20℃', y: wd[1], color: 'rgb(144, 190, 109)' },
          { name: '20~30℃', y: wd[2], color: 'rgb(248, 150, 30)' },
          { name: '30~40℃', y: wd[3], color: 'rgb(243, 114, 44)' },
          { name: '>40℃', y: wd[4], color: 'rgb(249, 65, 68)' },
        ]
        this.huanDataJyl = [
          { name: '无降雨', y: jyl[0], color: '#F8F8F8' },
          { name: '无效降雨', y: jyl[1], color: '#DEF7D0' },
          { name: '小雨', y: jyl[2], color: '#74DE6D' },
          { name: '中雨', y: jyl[3], color: '#65B8F9' },
          { name: '大雨', y: jyl[4], color: '#131FF3' },
          { name: '暴雨', y: jyl[5], color: '#F305F8' },
        ]
        this.huanDataWyr = [
          { name: '1~3日无雨', y: wy[0], color: 'rgb(144, 190, 109)' },
          { name: '4~7日无雨', y: wy[1], color: 'rgb(249, 199, 79)' },
          { name: '8~15日无雨', y: wy[2], color: 'rgb(243, 114, 44)' },
          { name: '>15日无雨', y: wy[3], color: 'rgb(249, 65, 68)' },
        ]
      })
    },
    getDuidie(date) {
      let par = {
        sysOrgCode: Vue.ls.get(USER_INFO).orgCode,
        startTime: date ? date[0] : null,
        endTime: date ? date[1] : null,
      }
      
        getAction('/fgfws-factor-module/webCombustible/webCombustible/stackStatistics', par).then((res) => {
        let obj = res.result

        if(this.rolePerrmission==2||this.rolePerrmission==3){
          this.huanData = []
          this.huanData.push(
            {
              name: '很湿',
              y: obj.single['很湿']?obj.single['很湿']:0,
              color: '#6CA7FC',
            },
            {
              name: '湿',
              y: obj.single['湿']?obj.single['湿']:0,
              color: '#60A6A6',
            },
            {
              name: '一般',
              y: obj.single['一般']?obj.single['一般']:0,
              color: '#2D5BFF',
            },
            {
              name: '干',
              y: obj.single['干']?obj.single['干']:0,
              color: '#E9A226',
            },
            {
              name: '很干',
              y: obj.single['很干']?obj.single['很干']:0,
              color: '#DB0000',
            }
          )
        }else{
          this.duidieData = {
            湿: [],
            干: [],
            一般: [],
            很湿: [],
            很干: [],
          }
          let data = {}
        data.很湿 = [obj[1][0], obj[2][0], obj[3][0], obj[4][0], obj[5][0]]
        data.湿 = [obj[1][1], obj[2][1], obj[3][1], obj[4][1], obj[5][1]]
        data.一般 = [obj[1][2], obj[2][2], obj[3][2], obj[4][2], obj[5][2]]
        data.干 = [obj[1][3], obj[2][3], obj[3][3], obj[4][3], obj[5][3]]
        data.很干 = [obj[1][4], obj[2][4], obj[3][4], obj[4][4], obj[5][4]]
        this.duidieData = data
        }
        
      })
    },
  },
  created() {
    let roleName = Vue.ls.get(ROLELIST) ? Vue.ls.get(ROLELIST)[0] : null
    //1市级视角-堆叠图2区县/乡镇/国有林场视角3管护站视角
    let shiji = ['总管理员', '市级预报员', '市级管理员', '开发/运维/测试人员', '三方平台对接', '无权限角色']
    let qx = ['区县预报员', '乡镇/街道/国有林场预报员', '区县管理员']
    let ghz = ['村社/管护站预报员']
    if (shiji.includes(roleName)) {
      this.rolePerrmission = 1
    } else if (qx.includes(roleName)) {
      this.rolePerrmission = 2
    } else if (ghz.includes(roleName)) {
      this.rolePerrmission = 3
    }else{
      this.rolePerrmission = 1
    }
    this.getBingData()
    this.getQuYu()
    this.getDuidie()
    this.tedFireNotice()
  },
}
</script>

<style scoped lang='less'>
.scrolling-text {
  white-space: nowrap;
  // overflow: hidden;
}

.mainIndex {
  width: 100%;
  padding: 14px 14px;
  height: calc(100vh - 64px);
  background: rgb(233, 242, 255);
  &-top {
    width: 100%;
    height: 50%;
    display: flex;
    justify-content: space-between;
    margin-bottom: 11px;
    &-dj {
      width: 425px;
      height: 100%;
      background: white;
      &-cen{
        width: 100%;
        height: calc(100% - 127px);
        padding: 0px 10px;
        &-img{
          width: 100%;
          height: calc(100% - 30px);
          >img{
            width: 100%;
            height: 100%;
          }
        }
        &-des{
          height: 30px;
          width: 100%;
          overflow: hidden;
          display: flex;
          align-items: center;
          >div{
            width: 100%;
            // overflow: hidden;
            // white-space: nowrap;
            // text-overflow: ellipsis;
          }
        }
      }
      &-bot{
        height: 40px;
        width: calc(100% - 20px);
        margin: 0 auto;
        border-top: 1px solid rgb(240, 240, 240);
        display: flex;
        justify-content: center;
        align-items: center;
        >span{
          color: rgb(45, 91, 255);
          font-size: 12px;
          cursor: pointer;
        }
      }
      > .bingChart-l-top {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0 25px;
        height: 87px;
        border-bottom: 1px solid rgb(240, 240, 240);
        > div {
          display: flex;
          flex-direction: column;
          > span:nth-child(1) {
            font-size: 20px;
            font-weight: 700;
            color: rgb(0, 0, 0);
          }
          > span:nth-child(2) {
            font-size: 12px;
            font-weight: 400;
            color: rgb(79, 79, 79);
          }
        }
      }
    }
    &-wd,
    &-jy,
    &-wy {
      width: calc((100% - 425px - 33px) / 3);
      height: 100%;
      background: white;
      > .bingChart-l-top {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0 25px;
        height: 87px;
        border-bottom: 1px solid rgb(240, 240, 240);
        > div {
          display: flex;
          flex-direction: column;
          > span:nth-child(1) {
            font-size: 20px;
            font-weight: 700;
            color: rgb(0, 0, 0);
          }
          > span:nth-child(2) {
            font-size: 12px;
            font-weight: 400;
            color: rgb(79, 79, 79);
          }
        }
        > img {
          width: 24px;
          height: 27px;
        }
      }
      > .bingChart-l-content {
        height: calc(100% - 87px);
        width: 100%;
      }
    }
  }
  &-bot {
    width: 100%;
    height: calc(50% - 11px);
    display: flex;
    justify-content: space-between;
    &-l {
      width: calc(60% - 11px);
      height: 100%;
      background: white;
      padding: 18px 18px;
      > .barsty-top {
        height: 40px;
        width: 100%;
        display: flex;
        justify-content: space-between;
        align-items: center;
        > .barsty-top-l {
          display: flex;
          flex-direction: column;
          > span:nth-child(1) {
            font-size: 20px;
            font-weight: 700;
            color: rgb(0, 0, 0);
          }
          > span:nth-child(2) {
            font-size: 12px;
            font-weight: 400;
            color: rgb(79, 79, 79);
          }
        }
        > .barsty-top-r {
          display: flex;
          .rrp {
            margin-right: 14px;
          }
        }
      }

      > .barsty-content {
        width: 100%;
        height: calc(100% - 40px);
      }
    }
    &-r {
      width: 40%;
      height: 100%;
      background: white;
      // position: relative;
      padding: 18px 18px;
      .timesty {
        width: 100%;
        height: 40px;
        z-index: 2;
        // position: absolute;
        display: flex;
        justify-content: space-between;
        align-items: center;
        top: 0;
        &-tit {
          font-size: 20px;
          color: #000;
          font-weight: bold;
        }
      }
      .ddcontent{
        width: 100%;
        height: calc(100% - 40px);
      }
    }
  }
}
</style>