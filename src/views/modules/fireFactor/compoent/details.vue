<template>
  <div class="newdetailModules" :class="collapsedSlider ? 'newdetailModulesshou' : 'newdetailModulesexpand'">
    <div class="newdetailModules-left">
      <div class="newdetailModules-left-tit">
        详情基本信息
      </div>
      <div class="newdetailModules-left-content">
          <div class="newdetailModules-left-content-one">
            <span>区县</span>
            <span>乡镇/国有林场</span>
            <span>上报人</span>
            <span>上报时间</span>
          </div>
          <div class="newdetailModules-left-content-two">
            <span>{{selecrObj.county}}</span>
            <span>{{selecrObj.townForest}}</span>
            <span>{{selecrObj.createBy_dictText}}</span>
            <span>{{selecrObj.createTime}}</span>
          </div>
          <div class="newdetailModules-left-content-one">
            <span>位置信息</span>
            <span>可燃物类型</span>
            <span>可燃物干湿程度</span>
            <span>备注信息</span>
          </div>
          <div class="newdetailModules-left-content-two">
            <span>经度:{{selecrObj.lng}}, 纬度:{{selecrObj.lat}}</span>
            <span>{{selecrObj.combustibleType}}</span>
            <span class="spanss">
              <div class="level1" style="background:rgba(108, 167, 252, 0.8);" v-if="selecrObj.wetDryLevel=='很湿'">很湿</div>
              <div class="level2" style="background:rgba(96, 166, 166, 0.8)" v-if="selecrObj.wetDryLevel=='湿'">湿</div>
              <div class="level3" style="background:rgba(45, 91, 255, 0.8);" v-if="selecrObj.wetDryLevel=='一般'">一般</div>
              <div class="level4" style="background:rgba(233, 162, 38, 0.8);" v-if="selecrObj.wetDryLevel=='干'">干</div>
              <div class="level5" style="background:rgba(219, 0, 0, 0.8);" v-if="selecrObj.wetDryLevel=='很干'">很干</div>
            </span>
            <span>{{selecrObj.remark?selecrObj.remark:'无'}}</span>
          </div>
          <div class="newdetailModules-left-content-last">
            <div>图片</div>
            <div>
              <img :src="selecrObj.img" alt="">
            </div>
          </div>
      </div>
    </div>
    <div class="newdetailModules-right">
      <div class="newdetailModules-right-tit">
        近7日趋势曲线
        <img @click="closeModal" src="./close.svg" alt="">
      </div>
      <div class="newdetailModules-right-content">
        <GfzSeven :gfzSevenData='gfzSevenData' idnum='gfzsevens'></GfzSeven>
      </div>
    </div>
  </div>
</template>

<script>
import { mapActions, mapState } from 'vuex'
import GfzSeven from '@/components/highCharts/gfzSeven.vue'
import { getAction } from '@/api/manage'
export default {
  components:{GfzSeven},
  data() {
    return {
      selecrObj:{},
      gfzSevenData:[]
    }
  },
  created(){
  },
  methods:{
    setData(obj){
      this.selecrObj = obj
      this.getgfzSevenData()
    },
    getgfzSevenData(){
      let par = {
        sysOrgCode: this.selecrObj.sysOrgCode,
      }
      getAction('/fgfws-factor-module/webCombustible/webCombustible/trendStationStatistics', par).then(res=>{
        this.gfzSevenData = res.result
      })
    },
    closeModal(){
      this.$parent.closeeDetailMoudle({})
      // this.$emit('close') // 地图的取消事件
    }
  },
  computed: {
    ...mapState({
      collapsedSlider: (state) => state.user.collapsedSlider,
    }),
  },
}
</script>

<style scoped lang='less'>
.newdetailModulesshou {
  width: calc(100% - 52px - 24px);
}
.newdetailModulesexpand {
  width: calc(100% - 171px - 24px);
}
.newdetailModules {
  position: fixed;
  bottom: 0;
  height: 270px;
  background: white;
  box-shadow: 2px 1px 20px rgba(0, 0, 0, 0.2);
  display: flex;
  &-left{
    width: 60%;
    height: 100%;
    border-right: 1px solid #F0F0F0;
    &-tit{
      height: 47px;
      display: flex;
      align-items: center;
      color: #181818;
      font-size: 15px;
      font-weight: 700;
      padding-left: 21px;
      border-bottom: 1px solid #F0F0F0;
    }
    &-content{
      font-size: 15px;
      width: 100%;
      padding: 0 21px;
      height: calc(100% - 47px);
      display: flex;
      &-one{
        width: 17%;
        color: #A6A6A6;
        display: flex;
        flex-direction: column;
        span{
          height: 50px;
          line-height: 50px;
        }
      }
      &-two{
        width: 25%;
        color: #181818CC;
        display: flex;
        flex-direction: column;
        span{
          height: 50px;
          line-height: 50px;
        }
      }
      &-last{
        width: 16%;
        padding-top: 16px;
        display: flex;
        >div:nth-child(1){
          width: 40px;
        }
        >div:nth-child(2){
           width: calc(100% - 40px);
          img{
            width: 100%;
          }
        }
      }
    }
  }
  &-right{
    height: 100%;
    width: 40%;
    &-tit{
      height: 47px;
      display: flex;
      padding-left: 21px;
      align-items: center;
      justify-content: space-between;
      color: #181818;
      font-size: 15px;
      font-weight: 700;
      padding-right: 21px;
      border-bottom: 1px solid #F0F0F0;
      >img{
        cursor: pointer;
      }
    }
    &-content{
      width: 100%;
      height: calc(100% - 45px);
    }
  }
  .spanss{
    display: flex;
    align-items: center;
  }
  .level1,.level2,.level3,.level4,.level5{
    width: 59px;
    height: 27px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #FFFFFF;
  }
}
</style>