<template>
  <div class="newdetailModules" :class="collapsedSlider ? 'newdetailModulesshou' : 'newdetailModulesexpand'">
    <template v-if="zyrg">
      <div class="newdetailModules-left">
        <div class="newdetailModules-left-tit">详情基本信息</div>
        <div class="newdetailModules-left-content">
          <div class="newdetailModules-left-content-one">
            <span>区县</span>
            <span>乡镇/国有林场</span>
            <span>上报人</span>
            <span>上报时间</span>
          </div>
          <div class="newdetailModules-left-content-two">
            <span>{{ selecrObj.county }}</span>
            <span>{{ selecrObj.townForest }}</span>
            <span>{{ selecrObj.createBy_dictText }}</span>
            <span>{{ selecrObj.createTime }}</span>
          </div>
          <div class="newdetailModules-left-content-one">
            <span>位置信息</span>
            <span>可燃物类型</span>
            <span>可燃物干湿程度</span>
            <span>备注信息</span>
          </div>
          <div class="newdetailModules-left-content-two">
            <span>经度:{{ selecrObj.lng }}, 纬度:{{ selecrObj.lat }}</span>
            <span>{{ selecrObj.combustibleType }}</span>
            <span class="spanss">
              <div class="level1" style="background: rgba(108, 167, 252, 0.8)" v-if="selecrObj.wetDryLevel == '很湿'">
                很湿
              </div>
              <div class="level2" style="background: rgba(96, 166, 166, 0.8)" v-if="selecrObj.wetDryLevel == '湿'">
                湿
              </div>
              <div class="level3" style="background: rgba(45, 91, 255, 0.8)" v-if="selecrObj.wetDryLevel == '一般'">
                一般
              </div>
              <div class="level4" style="background: rgba(233, 162, 38, 0.8)" v-if="selecrObj.wetDryLevel == '干'">
                干
              </div>
              <div class="level5" style="background: rgba(219, 0, 0, 0.8)" v-if="selecrObj.wetDryLevel == '很干'">
                很干
              </div>
            </span>
            <span>{{ selecrObj.remark ? selecrObj.remark : '无' }}</span>
          </div>
          <div class="newdetailModules-left-content-last">
            <div>图片</div>
            <div>
              <img :src="selecrObj.img" alt="" />
            </div>
          </div>
        </div>
      </div>
      <div class="newdetailModules-right">
        <div class="newdetailModules-right-tit">
          近7日趋势曲线
          <img @click="closeModal" src="./close.svg" alt="" />
        </div>
        <div class="newdetailModules-right-content">
          <GfzSeven :gfzSevenData="gfzSevenData" idnum="gfzsevens"></GfzSeven>
        </div>
      </div>
    </template>
    <template v-else>
      <div class="ptkrw">
        <div class="ptkrw-title">
          可燃物含水率%(MC)
          <img @click="closeModal()" class="closebot" src="./img/close.svg" alt="" />
        </div>
        <div class="ptkrw-filt">
          <span @click="changeType(1)" :class="querParam.dayType==1?'activespan':''">12h</span>
          <span @click="changeType(2)" :class="querParam.dayType==2?'activespan':''">24h</span>
          <span @click="changeType(3)" :class="querParam.dayType==3?'activespan':''">48h</span>
          <span @click="changeType(4)"  :class="querParam.dayType==4?'activespan':''">72h</span>
          <span @click="changeType(5)" :class="querParam.dayType==5?'activespan':''">7D</span>
          <span @click="changeType(6)"  :class="querParam.dayType==6?'activespan':''">14D</span>
        </div>
        <div class="ptkrw-content">
          <QxArea idnum='krwjczs' :datas="zhudata"></QxArea>
        </div>
      </div>
    </template>
  </div>
</template>

<script>
import { mapActions, mapState } from 'vuex'
import GfzSeven from '@/components/highCharts/gfzSeven.vue'
import { getAction } from '@/api/manage'
import QxArea from './quxainarea.vue'
export default {
  components: { GfzSeven,QxArea },
  data() {
    return {
      zyrg: true,
      selecrObj: {},
      gfzSevenData: [],
      querParam:{
        stationId:null,
        dayType:1
      },
      zhudata:{
        label:[],
          value:[]
      }
    }
  },
  created() {},

  methods: {
    changeType(num){
      this.querParam.dayType = num
      this.getKrwjcz()
    },
    setData(obj, num) {
      
      if (num == 1) {
        this.zyrg = true
        this.selecrObj = obj.webCombustible
        this.gfzSevenData = obj.trendStationList
      } else {
        this.zyrg = false
        this.zhudata = {
          label:[],
          value:[]
        }
        this.querParam.dayType = 1
        this.querParam.stationId = obj
        this.getKrwjcz()
      }
    },
    getKrwjcz() {
      if (!this.querParam.stationId) {
        this.$message.warning('附近暂无监测点数据')
        return
      }
      getAction('/fgfws-factor-module/weather/weather/qxCombustibleForecast',this.querParam).then(res=>{
        this.zhudata = res.result
        let label = []
        let value = []
        res.result.map(item=>{
          label.push(item.time)
          value.push(item.dataFzz?item.dataFzz:0)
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
    > .closebot {
      cursor: pointer;
      position: absolute;
      top: -20px;
      right: 30px;
    }
  }
  &-filt{
    height: 58px;
    padding: 13px 0;
    display: flex;
    align-items: center;
    padding-left: 36px;
    >span{
      cursor: pointer;
      border-radius: 20px;
      display: flex;
      justify-content: center;
      align-items: center;
      width: 60px;
      height: 32px;
      color: rgba(255, 255, 255,.5);
      margin-right: 10px;
    }
    >.activespan{
      background: rgb(45, 91, 255);
      color: rgba(255, 255, 255,1);
    }
  }
  &-content{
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