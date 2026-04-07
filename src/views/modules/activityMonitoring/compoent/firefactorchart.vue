<template>
  <div class="actichart">
    <div class="actichart-l">
      <div class="actichart-l-tit">
        <span>活动类型分布</span>
      </div>
      <div class="actichart-l-content">
      <Barchart :huanData='huanData' idnum='qxzhanbi'></Barchart>

      </div>
    </div>
    <div class="actichart-r">
      <div class="actichart-r-tit">
        <span>近15日趋势统计</span>
      </div>
      <div class="actichart-r-content">
      <Quxians idnum='qxquxian' :quxainData='quxainData'></Quxians>

      </div>
    </div>
  </div>
</template>

<script>
import { getAction } from '@/api/manage'
import Vue from 'vue'
import { USER_FIRELABEL, ACCESS_TOKEN, USER_INFO, ROLELIST, USER_ID, USER_CODE, LAT_LNG } from '@/store/mutation-types'
import Barchart from '../chart/hxzhanbi.vue'
import Quxians from '../chart/muiQuxian.vue'
export default {
  components:{
    Barchart,
    Quxians
  },
  data(){
    return {
      sysOrgCode:Vue.ls.get(USER_INFO).orgCode,
      huanData:{
        "重大活动":0,
        "重大事件":0,
        "其他":0,
        total:0
      },
      quxainData:{
        label:[],
        "重大活动":[],
        "重大事件":[],
        "其他":[]
      }

    }
  },
  created(){
    this.getData()
  },
  methods:{
    getData(){
      let par = {
        sysOrgCode:this.sysOrgCode
      }
      this.quxainData = {
        label:[],
        "重大活动":[],
        "重大事件":[],
        "其他":[]
      }
      this.huanData = {
        "重大活动":0,
        "重大事件":0,
        "其他":0,
        total:0
      }
      //活动类型分布
      getAction('/fgfws-factor-module/webActivityMonitoring/webActivityMonitoring/activityTypeCount',par).then(res=>{
        console.log(res)
        this.huanData['重大活动'] = res.result.majoractivity
        this.huanData['重大事件'] = res.result.majorEvents
        this.huanData['其他'] = res.result.other
        this.huanData.total = res.result.other + res.result.majorEvents + res.result.majoractivity
      })
      //近15日趋势统计
      getAction('/fgfws-factor-module/webActivityMonitoring/webActivityMonitoring/activityTypeList',par).then(res=>{
        res.result.map(item=>{
          this.quxainData.label.push(item.day)
          this.quxainData['重大活动'].push(item.majoractivity)
          this.quxainData['重大事件'].push(item.majorEvents)
          this.quxainData['其他'].push(item.other)
        })
      })
    }
  }
}
</script>

<style scoped lang='less'>
.actichart{
  width: 100%;
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
  // background: #f0f2f5;
  &-l{
    width: 22%;
    height: 300px;
    background: white;
    &-tit{
      display: flex;
      justify-content: center;
      align-items: center;
      height: 42px;
      width: 100%;
      font-size: 20px;
      line-height: 28px;
      font-weight: bold;
      color: black;
    }
    &-content{
      width: 100%;
      height: calc(100% - 42px);
    }
  }
  &-r{
    width: calc(78% - 10px);
    height: 300px;
    background: white;
    &-tit{
      display: flex;
      padding-left: 21px;
      align-items: center;
      height: 42px;
      width: 100%;
      font-size: 20px;
      line-height: 28px;
      font-weight: bold;
      color: black;
    }
    &-content{
      padding: 0 10px;
      width: 100%;
      height: calc(100% - 42px);
    }
  }
}
</style>