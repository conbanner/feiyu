<template>
  <div class="newdetailModules" :class="collapsedSlider ? 'newdetailModulesshou' : 'newdetailModulesexpand'">
    <template v-if="zyrg==1">
      <div class="newdetailModules-left">
        <div class="newdetailModules-left-tit">详情基本信息
          <img @click="closeModal" src="./close.svg" alt="" />
        </div>
        <div class="newdetailModules-left-content">
          <!-- <div style="margin-right:40px">
            <img style="width:349px;height:197px" :src="handleRequestUrl(selecrObj.img)" alt="">
          </div> -->
          <div class="newdetailModules-left-content-one">
            <span>区县</span>
            <span>报警设备</span>
            <span>报警来源</span>
            <span>报警位置</span>
          </div>
          <div class="newdetailModules-left-content-two">
            <span>{{ selecrObj.county?selecrObj.county:'/' }}</span>
            <span>{{ selecrObj.deviceName }}</span>
            <span>{{ selecrObj.alarmName }}</span>
            <span>{{ selecrObj.address }}</span>
          </div>
          <div class="newdetailModules-left-content-one">
            <span>坐标</span>
            <span>是否上报为火情</span>
            <span>是否涉林</span>
            <span>处置标签</span>
          </div>
          <div class="newdetailModules-left-content-two">
            <span>{{ selecrObj.lng }}-{{ selecrObj.lat }}</span>
            <span>{{ selecrObj.status==7?'是':'否' }}</span>
            <span>{{ selecrObj.involve==3?'/':selecrObj.involve==1?'涉林':selecrObj.involve==0?'否':'/' }}</span>
            <span><span class="spansty">{{ selecrObj.labelName }}</span></span>
          </div>
          <div class="newdetailModules-left-content-one spestyle">
            <span>报警时间</span>
          </div>
          <div class="newdetailModules-left-content-two spestyle">
            <span>{{ selecrObj.createTime }}</span>
          </div>
        </div>
      </div>
    </template>
    <template v-if="zyrg==2">
      <div class="newdetailModules-left">
        <div class="newdetailModules-left-tit">详情基本信息
          <img @click="closeModal" src="./close.svg" alt="" />
        </div>
        <div class="newdetailModules-left-content">
          
          <div class="newdetailModules-left-content-one">
            <span>区县</span>
            <span>乡镇/国有林场/管护站</span>
            <span>上报人</span>
            <span>上报时间</span>
            
          </div>
          <div class="newdetailModules-left-content-two">
            <span>{{ selecrObj.county }}</span>
            <span>{{ selecrObj.townForest }}</span>
            <span>{{ selecrObj.createName }}</span>
            <span>{{ selecrObj.createTime }}</span>
            
          </div>
          <div class="newdetailModules-left-content-one">
            <span>位置信息</span>
            <span>活动名称</span>
            <span>人为活动类型</span>
            <span>活动起止时间</span>
          </div>
          <div class="newdetailModules-left-content-two">
            <span>{{ selecrObj.lng }},{{ selecrObj.lat }}</span>
            <span>{{ selecrObj.activityName }}</span>
            <span>{{ selecrObj.activeType }}</span>
            <span>{{ selecrObj.startTime }}-{{selecrObj.endTime}}</span>
          </div>
          <div class="newdetailModules-left-content-one spestyle">
           
            <span>备注信息</span>
          </div>
          <div class="newdetailModules-left-content-two spestyle">
            
            <span>{{ selecrObj.activeExplain }}</span>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script>
import { mapActions, mapState } from 'vuex'
import { getAction } from '@/api/manage'
export default {
  components: {  },
  data() {
    return {
      zyrg: 0,
      selecrObj: {},
    }
  },
  created() {},

  methods: {
    setData(obj, num) {
      this.zyrg = num
      this.selecrObj = obj
    },
    closeModal() {
      this.$parent.botStatus = false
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
  bottom:0px;
  height: 289px;
  z-index: 5000;
  box-shadow: 2px 1px 20px rgba(0, 0, 0, 0.2);
  display: flex;
  &-left {
    width: 100%;
    height: 100%;
    background: white;

    border-right: 1px solid #f0f0f0;
    &-tit {
      height: 47px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      color: #181818;
      font-size: 15px;
      font-weight: 700;
      padding:0 21px;
      border-bottom: 1px solid #f0f0f0;
      >img{
        cursor: pointer;
      }
    }
    &-content {
      font-size: 15px;
      width: 100%;
      padding: 0 21px;
      height: calc(100% - 47px);
      display: flex;
      &-one {
        width: 10%;
        color: #a6a6a6;
        display: flex;
        flex-direction: column;
        justify-content: center;
        span {
          height: 50px;
          line-height: 50px;
        }
      }
      &-two {
        width: 15%;
        
        color: #181818cc;
        display: flex;
        flex-direction: column;
        justify-content: center;
        span {
          width: 100%;
          display: inline-block;
          overflow: hidden;
          white-space: nowrap;
          text-overflow: ellipsis;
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
  .spestyle{
    margin-top: 21px;
    justify-content: flex-start;
  }
  .spansty{
        display: flex;
    width: 53%;
    // padding: 5px 5px;
    height: 40px;
    background: rgba(219, 0, 0, 0.8);
    align-items: center;
    color: white;
    justify-content: center;
    margin-top: 5px;
  }
}
</style>