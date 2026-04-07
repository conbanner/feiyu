<template>
  <div class="actichart">
    <div class="actichart-l">
      <div class="actichart-l-tit">
        <div class="actichart-l-tit-title" >液位仪设备总数/在线率</div>
        <div id="subtitles" class="actichart-l-tit-memo">
          <hr>
          <span>{{leftData.total}}</span> /  {{leftData.perOn}}%
        </div>
      </div>
      <div class="actichart-l-content">
        <LeftChart :leftData='leftData' idnum='zdzxzt'></LeftChart>
      </div>
      <div class="qx-station">
        <div><span class="status-dot green"></span><span>设备在线数量</span><br>
          <span class="num">{{leftData.online}}</span></div>
        <div><span class="status-dot red"></span><span>设备离线数量</span><br>
          <span class="num">{{leftData.offline}}</span></div>
      </div>
    </div>
        <div class="actichart-r">
          <div class="actichart-r-tit">
            <span>各地区液位仪在线率统计</span>
            <hr>
          </div>

          <div class="actichart-r-content">
            <waterRightChart  :quxainData='quxainData' idnum='waterRight'></waterRightChart>

          </div>
        </div>
  </div>
</template>

<script>
import { getAction } from '@/api/manage'
import Vue from 'vue'
import { USER_FIRELABEL, ACCESS_TOKEN, USER_INFO, ROLELIST, USER_ID, USER_CODE, LAT_LNG } from '@/store/mutation-types'
import LeftChart from '../chart/leftonlineStat'
import waterRightChart from '../chart/rightonlinestat'
export default {
  components:{
    LeftChart,
    waterRightChart
  },
  data(){
    return {
      sysOrgCode:Vue.ls.get(USER_INFO).orgCode,
      leftData:{
        online:0,
        offline:0,
        total:0,
        perOn:0,
        perOff:0,
      },
      quxainData:{
      }

    }
  },
  created(){
    this.getData()
  },
  computed(){

  },
  methods:{
    getData(){
        console.log('获取数据')
      let par = {
        sysOrgCode:"A01"
      }
      this.quxainData = {
      }
      this.leftData = {
        online:24,
        offline:3,
        total:27,
        perOn:80,
        perOff:20,
      }
      //左边在线率统计
      getAction('/fgfws-factor-module/waterStation/waterStation/getWaterStatusNum').then(res=>{
        console.log('在线率'+JSON.stringify(res.result))
        this.leftData['online']   = res.result.online
        this.leftData['offline']   = res.result.offline
        this.leftData['total']    = res.result.total
        this.leftData['perOn']    = Math.round((res.result.online/res.result.total) * 100)
        this.leftData['perOff']   = Math.round((res.result.offline/res.result.total) * 100)
      })
      //右边
      getAction('/fgfws-factor-module/waterStation/waterStation/getWaterChart',par).then(res=>{
        //console.log('各区域数据'+res.result.toString())
        const originalList =res.result
        //console.log('titlist:'+  JSON.stringify(originalList));
      // 排序函数
        const sortedData = originalList.sort((a, b) => {
          const aOnline = a.child.length > 0 ? a.child[0].online : null;
          const bOnline = b.child.length > 0 ? b.child[0].online : null;
          // 定义排序规则
          if (aOnline === bOnline) return 0; // 相等时保持顺序
          if (aOnline === 0) return -1;     // a 的 online 是 0，排在最前面
          if (bOnline === 0) return 1;      // b 的 online 是 0，a 排在后面
          if (aOnline === 1) return -1;     // a 的 online 是 1，排在中间
          if (bOnline === 1) return 1;      // b 的 online 是 1，a 排在后面
          return 0;                         // 其他情况（如 null）保持不变
        });
        this.quxainData = originalList
        // 输出结果
        //console.log('排序后:'+  JSON.stringify(sortedData));
        // 提取排序后的 title
        // const sortedTitles = sortedData.map(item => item.title);
        // console.log('排序后title:'+  sortedTitles);
      })
    }
  }
}
</script>

<style scoped lang='less'>
/* 基础圆点样式 */
.status-dot {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  margin-right: 6px;
  margin-left: 20px;
}

/* 红色圆点（离线/错误状态） */
.status-dot.red {
  background-color: #ff4d4f;
  box-shadow: 0 0 4px rgba(255, 77, 79, 0.5);
}

/* 绿色圆点（在线/成功状态） */
.status-dot.green {
  background-color: #52c41a;
  box-shadow: 0 0 4px rgba(82, 196, 26, 0.5);
}
.actichart{
  width: 100%;
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
  background: #f0f2f5;
  &-l{
    width: 30%;
    height: 300px;
    background: white;
    &-tit{
      display: flex;
      flex-direction: column;
      justify-content: left;
      height: 20px;
      width: 100%;
      font-size: 16px;
      line-height: 40px;
      font-weight: bold;
      padding-left: 20px;
      padding-right: 20px;
      color: #7A7A7A;
      &-title{
        width:98%;
        height: 20px;
      }
      &-memo{
        width: 100%;
        height: 20px;
        color: #242424;
        >hr{
          height: 1px;
          background-color: #E1E1E1;
          border: none;
        }
        >span{
          width:100%;
          font-size: 40px;
          line-height: 0px;
        }
      }
    }
    &-content{
      width: 100%;
      height: calc(100% - 130px);
    }
    .qx-station{
      display: flex;
      flex-direction: row;
      justify-content: space-around;
      justify-items: center;
      width: 98%;
      padding-left: 20px;
      >div{
        padding-top: 10px;
        border: 1px solid #E8E8E8;
        height: 100%;
        width: 48%;
        border-radius: 5px;
        .num{
          color: #242424;
          font-size: 24px;
          font-weight: 500;
          padding-left:20px;
        }
        >span{
          color: #7A7A7A;
          font-size: 14px;
          //padding-left: 10px;
        }
        >p{
          padding-left: 10px;
        }
      }
    }
  }
  &-r{
    width: calc(70% - 10px);
    height: 300px;
    background: white;
    &-tit{
      display: flex;
      padding-left: 21px;
      align-items: center;
      height: 14px;
      width: 100%;
      line-height: 28px;
      font-weight: bold;
      padding-top: 20px;
      padding-left: 20px;
      font-size: 16px;
      color: #7A7A7A;
      &-title{
        width:98%;
        height: 20px;
      }
      >hr{
        height: 3px;
        background-color: #E1E1E1;
        border: none;
      }
    }
    &-content{
      padding: 0 10px;
      width: 100%;
      height: calc(100% - 42px);
    }
  }
}

</style>