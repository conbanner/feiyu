<template>
  <div class="fire">
    <div class="fire-l">
      <template v-if="rolePerrmission==3">
        <div class="fire-l-one">
        <div class="fire-l-one-l">
          <div>今日完成率</div>
          <div>
            已填报 <span class="yi">{{ completePar.completionNum }}</span
            >未填报 <span class="wei">{{ completePar.notCompletionNum }}</span>
          </div>
        </div>
        <div class="fire-l-one-r">
          <a-progress
            type="circle"
            :percent="completePar.completionRate"
            :width="77"
            :strokeWidth="10"
            strokeColor="#119DF9"
          >
            <template #format="percent">
              <span style="color: black; fontsize: 22px; fontweight: 700">{{ percent }}%</span>
            </template>
          </a-progress>
        </div>
      </div>
      <div class="fire-l-two">
        <div class="fire-l-two-l">
          <div v-if="completePar.todaySelfState == 0">未上报</div>
          <div v-else style="color: #6ca7fc">已上报</div>
          <div>今日上报状态</div>
        </div>
        <div class="fire-l-two-r">
          <img v-if="completePar.todaySelfState == 0" src="./img/weishangbao.svg" alt="" />
          <img v-else src="./img/yishangbao.svg" alt="" />
        </div>
      </div>
      <div class="fire-l-three">
        <div class="fire-l-three-l">
          <div>上报时间</div>
          <div>{{ completePar.cycleTime }}</div>
        </div>
        <div class="fire-l-three-r">
          <img v-if="this.wdqpermission <= 1 " v-has="'shangbao'" @click="timeVisible = true" src="./img/sbtime.svg" alt="" />
          <!-- <img src="./img/time.svg" alt="" /> -->
        </div>
      </div>
      </template>
      <template v-if="rolePerrmission==1 || rolePerrmission==2">
        <div class="fire-l-shiji">
          <div class="fire-l-shiji-top">
            <div class="fire-l-shiji-top-title1">今日完成率</div>
            <div class="fire-l-shiji-top-title2"> 
              已填报 <span class="yi">{{ completePar.completionNum }}</span
              >未填报 <span class="wei">{{ completePar.notCompletionNum }}</span>
              <span @click="showDetails" class="details">查看详情</span>
            </div>
            <div class="fire-l-shiji-top-cir">
              <a-progress
                type="circle"
                :percent="completePar.completionRate"
                
                :strokeWidth="10"
                strokeColor="#147AD6"
              >
                <template #format="percent">
                  <span style="color: black; fontsize: 22px; fontweight: 700">{{ percent }}%</span>
                </template>
              </a-progress>
            </div>
          </div>
          <div class="fire-l-shiji-bot">
            <div>上报时间</div>
            <div>{{ completePar.cycleTime }}</div>
            <img  v-if="this.rolePerrmission <= 1 " v-has="'shangbao'" @click="timeVisible = true" src="./img/sbtime.svg" alt="" />
          </div>
        </div>
      </template>
    </div>
    <div class="fire-r">
      <div class="fire-r-l">
        <div class="timesty">
          <span class="timesty-tit">堆叠统计</span>
          <div class="img-container">
            <img class="default-img" src="./img/tb.png" alt=""/>
            <img class="hover-img" style="width: 380px;height: 310px;margin-top: 40px;margin-left: -25px;" src="./img/wddq.svg" alt=""/>
          </div>
            <div class="time-select-container">
                <a-button 
                  v-for="(tab, index) in dateTabs" 
                  :key="index" 
                  :type="dateTab === tab.value ? 'primary' : 'default'"
                  @click="handleDateTabChange(tab.value)"
                >
                  {{ tab.label }}
                </a-button>
                <a-range-picker 
                  v-model="dateRange"  
                  valueFormat="yyyy-MM-DD" 
                  format="MM-DD" 
                  class="range-picker"
                  @change="onChange" 
                />
            </div>
        </div>
        <div class="fire-r-l-dui" v-if="rolePerrmission == 1">
          <Duidie :duidieData="duidieData" idnum="duidie"></Duidie>
        </div>
        <div class="fire-r-l-dui" v-if="rolePerrmission == 2 || rolePerrmission == 3">
          <Huan :huanData="huanData" idnum="huans"></Huan>
        </div>
      </div>
      <div class="fire-r-r">
        <div class="timesty">
          <span class="timesty-tit">近7日趋势统计</span>
          <div v-if="wdqpermission == 1">
            <span :class="groupType == 1 ? 'activespan' : ''" @click="changegroupType(1)"
              >中心城区({{ typeNum[1] }})</span
            ><span :class="groupType == 2 ? 'activespan' : ''" @click="changegroupType(2)"
              >渝西地区({{ typeNum[2] }})</span
            ><span :class="groupType == 3 ? 'activespan' : ''" @click="changegroupType(3)"
              >渝东新城({{ typeNum[3] }})</span
            ><span :class="groupType == 4 ? 'activespan' : ''" @click="changegroupType(4)"
              >渝东北({{ typeNum[4] }})</span
            ><span :class="groupType == 5 ? 'activespan' : ''" @click="changegroupType(5)"
              >渝东南({{ typeNum[5] }})</span
            >
          </div>
        </div>
        <Quxian
          :quxainData="quxainData"
          v-if="rolePerrmission == 1 || rolePerrmission == 2"
          class="fire-r-r-tu"
          idnum="quxain"
        ></Quxian>
        <GfzSeven
          :gfzSevenData="gfzSevenData"
          v-if="rolePerrmission == 3"
          class="fire-r-r-tu"
          idnum="gfzseven"
        ></GfzSeven>
      </div>
    </div>
    <a-modal v-model="timeVisible" title="设置上报时间" @ok="handleOktime">
      <div>
        <a-time-picker
          style="width: 49%"
          v-model="times.startTime"
          format="HH:mm"
          valueFormat="HH:mm"
          placeholder="请选择开始时间"
        />
        <a-time-picker
          style="width: 49%"
          v-model="times.endTime"
          format="HH:mm"
          valueFormat="HH:mm"
          placeholder="请选择结束时间"
        />
      </div>
    </a-modal>
    <a-modal width='70%' v-model="detailVisible" title="完成统计" :footer="null" >
      <Completes ref="compdetail"></Completes>
    </a-modal>
  </div>
</template>

<script>
import Barchart from '@/components/highCharts/columnMore.vue'
import { getAction } from '@/api/manage'
import Vue from 'vue'
import { USER_FIRELABEL, ACCESS_TOKEN, USER_INFO, ROLELIST, USER_ID, USER_CODE, LAT_LNG } from '@/store/mutation-types'
import Duidie from '@/components/highCharts/duidie.vue'
import Quxian from '@/components/highCharts/muiQuxian.vue'
import Huan from '@/components/highCharts/hxzhanbi.vue'
import GfzSeven from '@/components/highCharts/gfzSeven.vue'
import Completes from './completes.vue'
export default {
  components: {
    Completes,
    GfzSeven,
    Barchart,
    Huan,
    Quxian,
    Duidie,
  },
  data() {
    return {
      //前天昨天今天切换
      dateTab:'today',
      dateTabs:[
        {label:'前天',value:'dayBeforeYesterday'},
        {label:'昨天',value:'yesterday'},
        {label:'今天',value:'today'}
      ],
       // 新增：用于时间选择器的默认日期数组，初始化为包含今天日期的数组
      dateRange: [], 
      
      detailVisible:false,
      groupType: null,
      timeVisible: false,
      times: {
        startTime: null,
        endTime: null,
      },
      typeNum: {},
      gfzSevenData: [],
      quxainData: {},
      huanData: [],
      duidieData: {},
      completePar: {},
      rolePerrmission: 1, //1市级视角-堆叠图2区县/乡镇/国有林场视角3管护站视角
      wdqpermission:null,
      sysOrgCode: Vue.ls.get(USER_INFO).orgCode,
    }
  },
  created() {
    // let roleName = Vue.ls.get(ROLELIST) ? Vue.ls.get(ROLELIST)[0] : null
    // console.log('roleName:'+roleName)
    let wdq = ['市级管理员','演示角色','市级预报员','总管理员']
    let roleList = Vue.ls.get(ROLELIST)
    roleList.forEach(roleName => {
        // console.log('name:', roleName)
        if (wdq.includes(roleName)) {
          this.wdqpermission = 1
        }
      }
    )
    //1市级视角-堆叠图2区县/乡镇/国有林场视角3管护站视角
    let shiji = ['总管理员', '市级预报员', '市级管理员', '开发/运维/测试人员', '三方平台对接', '无权限角色']
    let qx = ['区县预报员', '乡镇/街道/国有林场预报员', '区县管理员','区县管理员-审核']
    let ghz = ['村社/管护站预报员']
    roleList.forEach(roleName => {
        console.log('name:', roleName)
        if (shiji.includes(roleName)) {
          this.rolePerrmission = 1
        } else if (qx.includes(roleName)) {
          this.rolePerrmission = 2
        } else if (ghz.includes(roleName)) {
          this.rolePerrmission = 3
        } else {
          this.rolePerrmission = 1
        }
      }
    )

    // if (shiji.includes(roleName)) {
    //   this.rolePerrmission = 1
    // } else if (qx.includes(roleName)) {
    //   this.rolePerrmission = 2
    // } else if (ghz.includes(roleName)) {
    //   this.rolePerrmission = 3
    // }else{
    //   this.rolePerrmission = 1
    // }
    this.getComplete()
    this.getDuidie()
    this.getSevenData()
    this.getgfzSevenData()
    this.getTypeNum()

    this.handleDateTabChange('today'); 
    // 新增：设置时间选择器默认显示今天的日期
    const today = new Date();
    // 格式化日期为 'YYYY-MM-DD' 格式，这里可复用之前的 formatDate 方法
    const todayFormatted = this.formatDate(today); 
    this.dateRange = [todayFormatted, todayFormatted]; 
  },
  methods: {
    handleDateTabChange(tabValue) {
    this.dateTab = tabValue;
    let [startTime, endTime] = [];
    const today = new Date();
    if (tabValue === 'dayBeforeYesterday') {
      const dayBeforeYesterday = new Date(today);
      dayBeforeYesterday.setDate(today.getDate() - 2);
      startTime = this.formatDate(dayBeforeYesterday);
      endTime = this.formatDate(dayBeforeYesterday);
    } else if (tabValue === 'yesterday') {
      const yesterday = new Date(today);
      yesterday.setDate(today.getDate() - 1);
      startTime = this.formatDate(yesterday);
      endTime = this.formatDate(yesterday);
    } else {
      startTime = this.formatDate(today);
      endTime = this.formatDate(today);
    }
    // 调用获取区域含水率统计数据的方法，传入计算好的日期
    this.getDuidie([startTime, endTime]); 
  },
  // 辅助方法：格式化日期为 yyyy-MM-dd 格式
  formatDate(date) {
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    return `${year}-${month}-${day}`;
  },
    showDetails(){
      this.detailVisible = true
      this.$nextTick(()=>{
        this.$refs.compdetail.loadData(1)
      })
    },
    handleOktime() {
      let par = {
        cycle: this.times.startTime + '-' + this.times.endTime,
      }
      getAction('/fgfws-factor-module/webCombustible/webCombustible/setreporteCycle', par).then((res) => {
        this.$message.success(res.code == 200 ? '设置成功' : '设置失败')
        this.timeVisible = false
        this.times = {
          startTime: null,
          endTime: null,
        }
        this.getComplete()
      })
      console.log(this.times)
    },
    getTypeNum() {
      let par = {
        orgCode: this.sysOrgCode,
      }
      getAction('/fgfws-system/sys/sysDepart/getSecondaryGroupCount', par).then((res) => {
        this.typeNum = res.result
      })
    },
    changegroupType(num) {
      if (this.groupType == num) {
        this.groupType = null
      } else {
        this.groupType = num
      }
      this.getSevenData()
    },
    getSevenData() {
      let par = {
        sysOrgCode: this.sysOrgCode,
        groupType: this.groupType,
      }
      getAction('/fgfws-factor-module/webCombustible/webCombustible/trendStatistics', par).then((res) => {
        let data = {
          date: [],
          湿: [],
          干: [],
          一般: [],
          很湿: [],
          很干: [],
        }
        if (!res.result) {
          this.quxainData = {
            date: [],
            湿: [],
            干: [],
            一般: [],
            很湿: [],
            很干: [],
          }
          return
        }
        res.result.map((item) => {
          data.date.push(item.date)
          data.湿.push(item.湿 ? item.湿 : 0)
          data.干.push(item.干 ? item.干 : 0)
          data.一般.push(item.一般 ? item.一般 : 0)
          data.很湿.push(item.很湿 ? item.很湿 : 0)
          data.很干.push(item.很干 ? item.很干 : 0)
        })
        this.quxainData = data
      })
    },
    getgfzSevenData() {
      let par = {
        sysOrgCode: this.sysOrgCode,
      }
      getAction('/fgfws-factor-module/webCombustible/webCombustible/trendStationStatistics', par).then((res) => {
        this.gfzSevenData = res.result ? res.result : []
      })
    },
    onChange(date, b) {
      if (date.length >= 1) {
        this.getDuidie(date)
      } else {
        this.getDuidie()
      }
    },
    getComplete() {
      let par = {
        sysOrgCode: this.sysOrgCode,
      }
      getAction('/fgfws-factor-module/webCombustible/webCombustible/completionRate', par).then((res) => {
        this.completePar = res.result ? res.result : {}
      })
    },
    getDuidie(date) {
      let par = {
        sysOrgCode: this.sysOrgCode,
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
}
</script>

<style scoped lang='less'>
.fire {
  height: 300px;
  margin-bottom: 9px;
  display: flex;
  &-r {
    margin-left: 8px;
    height: 100%;
    width: calc(82% - 8px);
    display: flex;
    justify-content: space-between;
    &-l,
    &-r {
      background: white;
      width: calc(50% - 4px);
      height: 100%;
    }
    &-r {
      padding: 0 10px;
      .timesty {
        width: 100%;
        height: 45px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        top: 0;
        &-tit {
          font-size: 20px;
          color: #000;
          font-weight: bold;
        }
        > div {
          span {
            cursor: pointer;
            font-weight: 500;
            font-size: 13px;
            color: #4f4f4f;
            margin: 0 5px;
          }
          > .activespan {
            color: #2d5bff;
          }
        }
      }
      &-tu {
        height: calc(100% - 45px) !important;
      }
    }
    &-l {
      position: relative;
      padding: 0 10px;
      .timesty {
        width: 100%;
        height: 45px;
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
      &-dui {
        width: 100%;
        height: calc(100% - 45px);
      }
    }
  }
  &-l {
    width: 18%;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    &-shiji{
      background: white;
      height: 100%;
      padding: 0 18px;
      &-top{
        height: calc(100% - 50px);
        &-title1{
          height: 43px;
          display: flex;
          align-items: center;
          color: rgb(0, 0, 0);
          justify-content: center;
          font-weight: bold;
          font-size: 20px;
        }
        &-title2{
          height: 21px;
          display: flex;
          align-items: center;
          color: rgb(124, 130, 138);
          justify-content: center;
          font-size: 15px;
          >.yi{
            margin-left: 5px;
            margin-right: 10px;
            color: rgb(17, 157, 249);
          }
          >.wei{
             margin-left: 5px;
              margin-right: 10px;
              color: rgb(233, 21, 110);
          }
          >.details{
            cursor: pointer;
          }
        }
        &-cir{
          display: flex;
          justify-content: center;
          align-items: center;
          
          height: calc(100% - 43px - 21px);
          ::v-deep{
            // .ant-progress{
            //   transform: scale(1.3);
            // }
            .ant-progress-inner{
              width: 150px !important;
              height: 150px !important;
            }
          }
        }
      }
      &-bot{
        border-top: 1px solid rgb(242, 242, 242);
        height: 50px;
        width: 100%;
        display: flex;
        font-size: 15px;
        justify-content: center;
        color: rgb(124, 130, 138);
        align-items: center;
        >img{
          cursor: pointer;
          margin-left: 10px;
        }
      }
    }
    &-one,
    &-two,
    &-three {
      height: calc(33% - 6px);
      background: white;
      border-radius: 12px;
    }
    &-one {
      display: flex;
      padding-left: 20px;
      padding-right: 11px;
      justify-content: space-between;
      align-items: center;
      &-l {
        > div:nth-child(1) {
          color: #000;
          font-weight: 700;
          font-size: 20px;
          margin-bottom: 5px;
        }
        > div:nth-child(2) {
          font-size: 15px;
          color: #7c828a;
          > .yi {
            color: #119df9;
            margin-right: 12px;
          }
          > .wei {
            color: #e9156e;
          }
        }
      }
    }
    &-two {
      display: flex;
      padding-left: 20px;
      padding-right: 34px;
      justify-content: space-between;
      align-items: center;
      &-l {
        > div:nth-child(1) {
          color: #e9156e;
          font-weight: 700;
          font-size: 20px;
          margin-bottom: 5px;
        }
        > div:nth-child(2) {
          font-size: 15px;
          color: #7c828a;
        }
      }
    }
    &-three {
      display: flex;
      padding-left: 20px;
      padding-right: 34px;
      justify-content: space-between;
      align-items: center;
      &-l {
        > div:nth-child(1) {
          color: #000;
          font-weight: 700;
          font-size: 20px;
          margin-bottom: 5px;
        }
        > div:nth-child(2) {
          font-size: 15px;
          color: #7c828a;
        }
      }
    }
  }
}

// 新增时间选择容器样式
.time-select-container {
  display: flex;
  align-items: center;
  gap: 8px; // 按钮与选择器之间的间距
  width: 60%; // 占据剩余宽度，实现等距分布
}
.img-container {
  position: relative;
  display: inline-block;
  // width: 17px;
  // height: 17px;
  margin-right: 150px;
  // margin-top: -10px;
  .default-img{
    cursor: pointer;  
  }
  .hover-img {
    display: none;
    position: absolute; 
    z-index: 9999; 
    width: 600px;
    height: 500px;
    object-fit: contain; 
    top:-40px;
    left:10px;
  }
  
  &:hover {
    .hover-img {
      display: block;
    }
  }
}
</style>