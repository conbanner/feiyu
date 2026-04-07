<template>
  <div>
    <a-card class="antcardss" :bordered="false" style="height: 274px">
          <div class="chartright">
            <div class="chartright-left">
              <span class="active">春耕秋收完成度统计</span>
            </div>
            <div v-if="sysOrgCode=='A01'" class="chartright-right">
              <span
                @click="changeGroup(item)"
                :class="params.departType == item.groupType ? 'active' : ''"
                v-for="item in groups"
                :key="item.groupType"
                >{{ item.groupType }}{{ item.total }}</span
              >
            </div>
          </div>
          <div class="barchar">
            <Barchart idnum="barturenwi"  :datasbar="bardata"></Barchart>
          </div>
        </a-card>
  </div>
</template>

<script>
import { getAction } from '@/api/manage'
import Barchart from '@/components/highCharts/bar-chart.vue'
import Vue from 'vue'
import { USER_FIRELABEL, ACCESS_TOKEN, USER_INFO, USER_ID, USER_CODE, LAT_LNG } from '@/store/mutation-types'
export default {
  components: {
    Barchart,
  },
  data(){
    return {
      faparam:{},
      tihuan:false,
      groups:[],
      sysOrgCode: Vue.ls.get(USER_INFO).orgCode,
      params: {
        departType: null,
      },
      bardata: {
        label:[],
        value:[],
        colors:[]
      },
    }
  },
  created(){
    this.getGroup()
    this.getBarData()
  },
  methods:{
    filterData(par){
      this.faparam = par
      this.getBarData()
    },
    getGroup(){
      getAction('/fgfws-system/sys/sysDepart/groups').then(res=>{
        this.groups = res.result
      })
    },
    changeGroup(item) {
      if (this.params.departType == item.groupType) {
        this.params.departType = null
        this.getBarData()
        return
      }
      this.params.departType = item.groupType
      this.getBarData()
    },
    getBarData(){
      let par = {
        sysOrgCode: this.sysOrgCode,
        departType:this.params.departType,
        ...this.faparam
      }
      getAction('/fgfws-factor-module/tj/tj/amcq', par).then((res) => {
        let arr = []
        let label = []
        let colors = []
        let obj = res.result
        obj.map(item=>{
          label.push(item.name)
          arr.push(item.rate*1)
          colors.push('#0052D9')
        })
        
        this.bardata.label = label
        this.bardata.value = arr
        this.bardata.colors = colors
        
      })
    },
  }
}
</script>

<style scoped lang='less'>
.barchar{
  width: 100%;
  height: calc(100% - 60px);
}
.antcardss{
  /deep/.ant-card-body{
    padding-top: 0;
    padding-bottom: 0;
    height: 100%;
  }
}
.activity {
  &-tit {
    height: 60px;
    display: flex;
    align-items: center;
    padding: 0 31px;
    color: rgb(38, 47, 62);
    font-size: 18px;
    font-weight: 700;
    border-bottom: 1px solid rgb(229, 229, 239);
  }
  &-wrapper {
    width: 50%;
    height: 100%;
  }
}
.chart-wrapper {
  height: 240px;
}
.activity-chart {
  margin-bottom: 15px;
}
.chartlabel {
  width: 50%;
  height: 100%;
  padding: 0 20px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.chartlabelitem {
  display: flex;
  justify-content: space-between;
  > div {
    display: flex;
    height: 32px;
    align-items: center;
    justify-content: space-between;
    > span:nth-child(1) {
      display: flex;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      margin-right: 5px;
    }
    > span {
      color: rgb(38, 47, 62);
      font-size: 14px;
    }
  }
  > span {
    color: rgb(97, 94, 131);
  }
}
.chartright {
  height: 60px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  &-left {
    color: rgba(38, 47, 62, 0.35);
    font-family: PingFang SC;
    font-size: 18px;
    cursor: pointer;
    > span {
      margin-right: 6px;
    }
    .active {
      color: rgb(38, 47, 62);
    }
  }
  &-right {
    width: 385px;
    height: 34px;
    background: rgb(248, 248, 255);
    border-radius: 21.5px;
    display: flex;
    align-items: center;
    justify-content: space-around;
    font-size: 12px;
    cursor: pointer;
    .active {
      color: #0052d9;
    }
  }
}
</style>