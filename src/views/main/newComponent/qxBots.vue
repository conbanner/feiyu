<template>
  <div class="qxbot">
    <div v-if="moreStatus" class="qxbot-type">
      <template v-if="selmenu!=3">
        <div class="qxbot-type-title">类型:</div>
        <div>
          <span>最高气温</span>
          <span>最低气温</span>
        </div>
      </template>
      <template v-else>
        <div class="qxbot-type-title">风向:</div>
        <div class="closeopen">
          <span @click="changeF(1)" :class="fengStatus==1?'activespan':''">开启</span>
          <span @click="changeF(2)" :class="fengStatus==2?'activespan':''">关闭</span>
        </div>
      </template>
    </div>
    <div v-if="moreStatus" class="qxbot-shici">
      <div class="qxbot-shici-title">时次:</div>
      <div class="qxbot-shici-item">
        <span @click="changeTime(1)" :class="timeType=='1'?'activespan':''">24小时</span>
        <span @click="changeTime(2)" :class="timeType=='2'?'activespan':''">48小时</span>
        <span @click="changeTime(3)" :class="timeType=='3'?'activespan':''">72小时</span>
      </div>
    </div>
    <div class="qxbot-timel">
      <Timeiline ref="timelins" class="times"></Timeiline>
      <div class="qxbot-timel-right">
        <div class="qxbot-timel-right-line"></div>
        <div v-if="moreStatus" @click="moreStatus=!moreStatus" class="qxbot-timel-right-content">
         
            <img src="./img/shou.svg" alt="">
            <span>收起更多</span>
          
        </div>
        <div v-else @click="moreStatus=!moreStatus" class="qxbot-timel-right-content">
          
            <img src="./img/more.svg" alt="">
            <span>展开更多</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Timeiline from '../newComponent/timeLine.vue'
export default {
  props:{
    selmenu:Number
  },
  components:{
    Timeiline
  },
  watch:{
    '$parent.selmenu':{
      immediate:true,
      handler(a,b){
        if(a){
          this.fengStatus = 2
        }
      }
    }
  },
  data(){
    return {
      fengStatus:2,
      timeType:"1",
      moreStatus:false
    }
  },
  methods:{
    changeTime(num){
      this.timeType = num
      this.$refs.timelins.changeTime(num)
    },
    changeF(num){
      this.fengStatus = num
      if(num==1){
        this.$parent.addFengpoint(1)
      }else{
        this.$parent.addFengpoint(2)
      }
    }
  }
}
</script>

<style scoped lang='less'>
.qxbot{
  z-index: 2;
  position: absolute;
  bottom:50px;
  width: 997px;
  left: 50%;
  border-radius: 4px;
  transform: translateX(-50%);
  // background: rgba(24, 24, 24, 0.75);
  background: linear-gradient(to bottom,rgb(255, 255, 255),rgb(222, 239, 255));
 .closeopen{
      display: flex;
      >span{
        height: 24px;
        cursor: pointer;
        width: 48px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      >.activespan{
        background: rgb(45, 91, 255);
        border-radius: 200px;
      }
    }
  &-type{
    height: 40px;
    display: flex;
    align-items: center;
    color: rgb(96, 96, 96);
    font-size: 13px;
    padding-left: 28px;
    &-title{
      margin-right: 17px;
    }
  }
  &-shici{
    height: 40px;
    padding-left: 28px;
    border-top: 1px solid rgba(96, 96, 96,.1);
    border-bottom: 1px solid rgba(96, 96, 96,.1);
    display: flex;
    align-items: center;
    color: rgb(96, 96, 96);
    &-item{
      height: 40px;
      display: flex;
      >span{
        height: 100%;
        cursor: pointer;
        width: 59px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      >.activespan{
        background: rgb(45, 91, 255);
        color: white;
        // border-radius: 200px;
      }
    }
    &-title{
      margin-right: 17px;
    }
  }
  &-timel{
    height: 41px;
    display: flex;
    .times{
      width: 900px;
    }
    &-right{
      display: flex;
      align-items: center;
      
      &-line{
        padding-left: 10px;
        border-right:1px solid rgba(0, 17, 80,.3);
        width: 1px;
        height: 24px;
      }
      &-content{
        cursor: pointer;
        display: flex;
        align-items: center;
        font-size: 12px;
        padding-left: 10px;
        justify-content: space-around;
        color: rgb(96, 96, 96);
        >img{
          // margin-right: 5px;
        }
      }
    }
  }
}
</style>