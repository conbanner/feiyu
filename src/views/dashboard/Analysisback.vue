<template>
  <div class="mydashboard">
    <div class="conten">
      <div style="height: 60%;">
        <div class="topclass">
          <div class="topleftclass">
            <a-tabs defaultActiveKey="1" @change="callback">
              <a-tab-pane tab="等级预报" key="1"></a-tab-pane>
              <a-tab-pane tab="趋势预测" key="2"></a-tab-pane>
              <a-tab-pane tab="预警信号" key="3"></a-tab-pane>
            </a-tabs>
            <div style="padding: 0 27px;" v-if="topstatus == '1'">
              <div style="margin: auto;width: 455px;height: 360px;margin-bottom: 10px;">
                <img :src="listone[0].img" style="width: 455px;height: 360px;" alt="">
              </div>
              <div v-for="(item, index) in listone" :key="index"
                style="display: flex;justify-content: space-between;width: 100%;" @click="goDengji(item,index)">
                <span class="font-16">{{ item.tittle }}</span>
                <span class="font-16" style="opacity: 0.35;">{{ item.createTime }}</span>
              </div>
            </div>
            <div style="padding: 0 27px;" v-else-if="topstatus == '2'">
              <div v-for="(item, index) in listtow" :key="index"
                style="display: flex;justify-content: space-between;width: 100%;margin-top: 10px;">
                <span class="font-16 ovefo" style="width: 200px;">{{ item.tittle }}</span>
                <span class="font-16" style="opacity: 0.35;">{{ item.createTime }}</span>
              </div>
            </div>
            <div style="padding: 0 27px;" v-else>
              <div v-for="(item, index) in listtherr" :key="index"
                style="display: flex;justify-content: space-between;width: 100%;margin-top: 10px;">
                <span class="font-16 ovefo" style="width: 200px;">{{ item.name }}</span>
                <span class="font-16" style="opacity: 0.35;">{{ item.createTime }}</span>
              </div>

            </div>
          </div>
          <div class="toprrghtclass">
            <div style="height: 48%;">
              <firefactor-chart ref="firefactor" style="height: 100%;" />
            </div>
            <div style="height: 48%;margin-top: 1.4%;">
              <FirefactorChartds ref="firefactords" style="height: 100%" />
            </div>
          </div>
        </div>
      </div>
      <div class="bootomclass" style="padding: 19px;">
        <div>
          <div class="barsty-top" style="display: flex;justify-content: space-between;">
            <a-radio-group @change="typeChange" v-model="params.typeTag">
              <a-radio-button value="1"> 综合 </a-radio-button>
              <a-radio-button value="2"> 温度 </a-radio-button>
              <a-radio-button value="3"> 湿度 </a-radio-button>
              <a-radio-button value="4"> 风速 </a-radio-button>
              <a-radio-button value="5"> 雨量 </a-radio-button>
              <a-radio-button value="6"> 气压 </a-radio-button>
            </a-radio-group>
            <a-radio-group @change="typeChange" v-model="params.timeTag">
              <a-radio-button value="1"> 年 </a-radio-button>
              <a-radio-button value="2"> 近30日 </a-radio-button>
              <a-radio-button value="3"> 近7日 </a-radio-button>
            </a-radio-group>
          </div>
          <div class="barsty-content" style="height: 270px;">
            <Zonghe :datasbar='datasbar' v-if="params.typeTag == '1'" idnum="zonghe"></Zonghe>
            <Wendu :datasbar='datasbar' v-if="params.typeTag == '2'" idnum="wendu"></Wendu>
            <Shidu :datasbar='datasbar' v-if="params.typeTag == '3'" idnum="shidu"></Shidu>
            <Fengsu :datasbar='datasbar' v-if="params.typeTag == '4'" idnum="fengsu"></Fengsu>
            <Yuliang :datasbar='datasbar' v-if="params.typeTag == '5'" idnum="yuliang"></Yuliang>
            <QIya :datasbar='datasbar' v-if="params.typeTag == '6'" idnum="qiya"></QIya>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>
<script>
// import Map from ''
import { getAction } from '@api/manage'
import FirefactorChart from './compoent/firefactorchart.vue'
import FirefactorChartds from './compoentTow/firefactorchartds.vue'
import Zonghe from './chart/zonghe.vue'
import Wendu from './chart/wendu.vue'
import Shidu from './chart/shidu.vue'
import Fengsu from './chart/fengshu.vue'
import Yuliang from './chart/yuliang.vue'
import QIya from './chart/qiya.vue'
import { query } from 'mars3d'
export default {
  components: {
    FirefactorChart,
    FirefactorChartds,
    QIya,
    Yuliang,
    Zonghe,
    Wendu,
    Shidu,
    Fengsu,
  },
  data() {
    return {
      visible: false,
      topstatus: '1',
      params: {
        timeTag: '1',
        typeTag: '1',
        stationId: null,
      },
      listone: [],
      listtow: [],
      listtherr: [],
      datasbar: {
        label: [],
        value: [],
        wendu: [],
        shidu: [],
        yuliang: [],
      },
    }
  },
  created() {
    this.chartData()
    this.tedFireNotice('fgfws-factor-module/tedFireNotice/tedFireNotice/list?_t=1695728262&sysOrgCode=A01*&pageNo=1&pageSize=10')
  },
  methods: {
    goDengji(item,index){ 
      this.$router.push({ name: 'djyb',params:{'data':item,'index':index,childRoute:true}});
    },
    callback(value) {
      console.log(value, '111111')
      this.topstatus = value
      let url = ''
      if (value == '1') {
        url = 'fgfws-factor-module/tedFireNotice/tedFireNotice/list?_t=1695728262&sysOrgCode=A01*&pageNo=1&pageSize=10'
      } else if (value == '2') {
        url = 'fgfws-factor-module/tedTrendPrediction/tedTrendPrediction/list?orgCode=A01&flag=1&pageNo=1&pageSize=10'
      } else {
        url = '/fgfws-factor-module/warningSignal/warningSignal/list?_t=1695729890&code=A01&pageNo=1&flag=1&pageSize=10'
      }
      this.tedFireNotice(url)
    },
    //等级预警数据
    tedFireNotice(url) {
      getAction(url).then(res => {
        console.log(res, '点击后的数据')
        if (this.topstatus == '1') {
          console.log('xxxxxxxx', res.result.records)
          this.listone = res.result.records.slice(0, 3)
          this.listone.map(item => {
            item.img = this.firstImageUrl(item.digest);
          })
        } else if (this.topstatus == '2') {
          this.listtow = res.result.records
        } else {
          this.listtherr = res.result.records
        }
      })
    },
    //取第一张图片
    firstImageUrl(item) {
      const regex = /<img[^>]+src="([^"]+)"[^>]*>/;
      const match = item.match(regex);
      return match ? match[1] : null;
    },
    typeChange() {
      this.chartData(this.params.stationId)
    },
    chartData(stationId) {
      // if(stationId){
      // this.params.stationId = stationId
      // }
      getAction('/fgfws-factor-module/txDataHourCq/txDataHourCq/weatherStat', this.params).then(res => {
        console.log(res, '数据数据数据')
        if (this.params.typeTag == '1') {
          this.datasbar.label = res.result.dates
          this.datasbar.wendu = res.result.temp
          this.datasbar.shidu = res.result.humi
          this.datasbar.yuliang = res.result.rain
        } else {
          this.datasbar.label = res.result.dates
          switch (this.params.typeTag) {
            case "2":
              this.datasbar.value = res.result.temp
              break;
            case "3":
              this.datasbar.value = res.result.humi
              break; case "4":
              this.datasbar.value = res.result.wind
              break; case "5":
              this.datasbar.value = res.result.rain
              break; case "6":
              this.datasbar.value = res.result.pres
              break;
            default:
              break;
          }

        }
      })
    },
  }
}
</script>
<style scoped lang="less"> .conten {
   width: 100%;
   height: calc(100vh - 59px);
   //  height: 100%;
   background-color: #E9F2FF;
   padding: 17px;
   //  padding-top: 87px;
 }

 .topclass {
   display: flex;
   justify-content: space-between;
   height: 100%;
 }

 .topleftclass {
   width: 510px;
   height: 100%;
   box-shadow: 0px 2px 6px 0px rgba(13, 10, 44, 0.08);
   border-radius: 4px;
   background: rgb(255, 255, 255)
 }


 .toprrghtclass {
   width: 1350px;
   height: 100%;
   border-radius: 4px;
   background: #E9F2FF
 }

 .bootomclass {
   width: 100%;
   height: 37%;
   box-shadow: 0px 2px 6px 0px rgba(13, 10, 44, 0.08);
   border-radius: 4px;
   background: rgb(255, 255, 255);
   margin-top: 18px;
 }

 .fl-sb {
   display: flex;
   justify-content: space-between;
 }


 .font-16 {
   color: rgb(38, 47, 62);
   font-family: PingFang SC;
   font-size: 16px;
   font-weight: 400;
   letter-spacing: 0px;
 }

 @import '~@assets/less/common.less';

 .u-pic {
   width: 40px;
 }

 .table-page-search-wrapper {
   margin-top: 16px;
 }

 .chart-wrapper {
   height: 240px;
 }

 .fire-factor {
   padding: 13px 13px;
 }

 .btn-gray {
   background-color: #262F3E;
   border-color: #262F3E;
   color: #fff;
 }

 .btn-primary {
   background-color: #0052D9;
   border-color: #0052D9;
   color: #fff;
 }

 .ovefo {
   overflow: hidden;
   text-overflow: ellipsis;
   white-space: nowrap;
 }
</style>
