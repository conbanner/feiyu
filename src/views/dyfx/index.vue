<template>
  <div class="meteorological">
    <div class="filterDiv">
      <div>
        <div class="title">共享接口调用分析统计</div>
      </div>
      <div class="textl">
        <span>实时监控各接口调用情况、性能指标和趋势分析</span>
      </div>
    </div>
    <div class="itemStyle">
      <div class="itemStyle-item">
        <div class="itemStyle-item-top">
          <span>总接口数量</span>
          <div class="icon-wrapper">
            <img src="./img/组合 8564.png" alt="插头图标" />
          </div>
        </div>
        <div class="itemStyle-item-bot" style="color: #000;">
          <span>{{ interfaceStats.totalInterfaces }}</span>
        </div>
      </div>

      <div class="itemStyle-item">
        <div class="itemStyle-item-top">
          <span>今日调用次数</span>
          <div class="icon-wrapper">
            <img src="./img/组合 8565.png" alt="次数图标" />
          </div>
        </div>
        <div class="itemStyle-item-bot" style="color: #000;">
          <span>{{ interfaceStats.todayCalls }}</span>
        </div>
      </div>

      <div class="itemStyle-item">
        <div class="itemStyle-item-top">
          <span>最近响应时间</span>
          <div class="icon-wrapper">
            <img src="./img/组合 8566.png" alt="时间图标" />
          </div>
        </div>
        <div class="itemStyle-item-bot" style="color: #000;">
          <span>{{ interfaceStats.responseTime }}ms</span>
        </div>
      </div>
      <div class="itemStyle-item">
        <div class="itemStyle-item-top">
          <span>失败调用率</span>
          <div class="icon-wrapper">
            <img src="./img/组合 8567.png" alt="失败图标" />
          </div>
        </div>
        <div class="itemStyle-item-bot" style="color: #000;">
          <span>{{interfaceStats.failureRate + '%'}}</span>
        </div>
      </div>
    </div>

    <div class="jiekou">
      <div class="qushichart">
        <div class="qushichart-top">
          <span>接口调用趋势</span>
          <a-radio-group v-model="trendPeriod" @change="handleTrendPeriodChange">
            <a-radio-button value="今日"> 今日 </a-radio-button>
            <a-radio-button value="本周"> 本周 </a-radio-button>
            <a-radio-button value="本月"> 本月 </a-radio-button>
          </a-radio-group>
        </div>
        <div class="chartcontent">
          <!-- 导入组件 -->
          <Qushichart :quxainData="quxainData" idnum="qushi"></Qushichart>
        </div>
      </div>
      <div class="zhanbichart">
        <div class="zhanbitop">
          <span>接口调用占比</span>
        </div>
        <div class="zhanbicontent">
          <!-- 导入组件 -->
          <Zhanbichart :duidieData="duidieData" idnum="hslzhanbi"></Zhanbichart>
        </div>
      </div>
    </div>

    <div class="liebiao">
      <div class="liebiao-top">
        <span>共享接口列表</span>
      </div>
      <div class="liebiao-content">
        <!-- 导入组件 -->
        <Tabjiekou ref="tabjiekou"></Tabjiekou>
      </div>
    </div>

    <div class="fengxi">
      <div class="fengxi-top">
        <span>接口性能分析</span>
      </div>
      <div class="fenxicontent">
        <!-- 导入组件 -->
        <Fenxichart :duidieData="duidieData" idnum="hsldd"></Fenxichart>
      </div>
    </div>
  </div>
</template>

<script>
import Tabjiekou from './component/tab.vue'
import Qushichart from './component/qushichart.vue'
import Fenxichart from './component/fenxichart.vue'
import Zhanbichart from './component/zhanbichart.vue'
import { getAction } from '@/api/manage'

export default {
  name: 'InterfaceMonitor',
  components: {
    Tabjiekou,
    Qushichart,
    Fenxichart,
    Zhanbichart
  },
  data() {
    return {
      trendPeriod: '今日',
      interfaceStats: {
        totalInterfaces: 0,
        todayCalls: 0,
        responseTime: 0,
        failureRate: 0
      }
    }
  },
  mounted() {
    // 页面加载完成后调整高度
    this.$nextTick(() => {
      this.adjustLiebiaoHeight()
       // 添加：获取接口统计数据
      this.fetchInterfaceStats();
    })
  },

  methods: {
    adjustLiebiaoHeight() {
      // 获取tab组件的高度并调整liebiao的高度
      const tabComponent = this.$refs.tabjiekou
      if (tabComponent) {
        // 监听窗口大小变化
        window.addEventListener('resize', this.handleResize)
        // 初始调整
        this.handleResize()
      }
    },
    handleResize() {
      const tabComponent = this.$refs.tabjiekou
      if (tabComponent) {
        // 获取tab内容的实际高度
        const tabContent = tabComponent.$el
        if (tabContent) {
          const contentHeight = tabContent.offsetHeight
          const liebiaoElement = document.querySelector('.liebiao')
          if (liebiaoElement) {
            liebiaoElement.style.minHeight = Math.max(contentHeight + 60, 500) + 'px'
          }
        }
      }
    },

 async fetchInterfaceStats() {
      try {
        // 使用 getAction 调用 API，与 tab.vue 中的方法一致
        const res = await getAction('/fgfws-factor-module/externalApiCalls/externalApiCalls/list', {});
        console.log(res)
        if (res.success) {
          // 根据实际返回数据结构调整以下代码
          const records = res.result.records || res.result || [];
          
          // 计算统计数据
          this.interfaceStats.totalInterfaces = records.length;
          this.interfaceStats.todayCalls = records.reduce((sum, item) => sum + (item.dailyCallCount || 0), 0);
          
          // // 计算平均响应时间
          // const validTimers = records.filter(item => item.timer !== null && item.timer !== undefined);
          // if (validTimers.length > 0) {
          //   const totalTimer = validTimers.reduce((sum, item) => sum + (item.timer || 0), 0);
          //   this.interfaceStats.responseTime = Math.round(totalTimer / validTimers.length);
          // } else {
          //   this.interfaceStats.responseTime = 0;
          // }
   
          //使用今日调用次数最多的接口响应时间
           if (records.length > 0) {
            const mostCalledInterface = records.reduce((prev, current) => {
              return (prev.dailyCallCount > current.dailyCallCount) ? prev : current;
            });
            
            this.interfaceStats.responseTime = mostCalledInterface.timer || 0;
          } else {
            this.interfaceStats.responseTime = 0;
          }
          
          this.interfaceStats.failureRate = 0.4; // 暂时
        } else {
          console.error('获取接口统计数据失败:', res.message);
        }
      } catch (error) {
        console.error('获取接口统计数据出错:', error);
      }
    },

  },
  handleTrendPeriodChange(e) {
    console.log('趋势图时间范围改变:', e.target.value)
  },
  beforeDestroy() {
    // 清理事件监听器
    window.removeEventListener('resize', this.handleResize)
  }
}
</script>

<style scoped lang="less">
.meteorological {
  padding: 13px 13px;
}
.filterDiv {
  width: 100%;
  padding: 0 24px;
  height: 50px;
  background: white;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  gap: 16px;
}
.title {
  font-weight: bold;
  font-size: 20px;
}
.textl {
  color: #7b7b7b;
  white-space: nowrap;
  font-size: 15px;
}

.itemStyle {
  width: 100%;
  height: 110px;
  display: flex;
  justify-content: space-around;
  align-items: center;
  &-item {
    width: calc(25% - 8px);
    height: 100%;
    background: rgba(255, 255, 255, 1);
    box-shadow: 0px 2px 10px 0px rgba(0, 0, 0, 0.1);
    border-left: 5px;
    padding: 11px 13px;
    padding-left: 20px;
    padding-right: 13px;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;

    &-bot {
      display: flex;
      flex-direction: column;
      margin-top: -10px;

      > :first-child {
        font-family: Inter;
        font-size: 13px;
        font-weight: 800;
      }

      > :last-child {
        font-family: Inter;
        font-size: 30px;
        font-weight: 900;
        line-height: 32px;
      }
    }

    &-top {
      display: flex;
      justify-content: space-between;

      > span {
        font-size: 20px;
        color: var(--Black, rgba(0, 0, 0, 1));
      }

      > .icon-wrapper {
        width: 50px;
        height: 50px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-right: 10px;
      }
      img {
        width: 50px;
        height: 50px;
      }
    }
  }
}

.jiekou {
  width: 100%;
  height: 450px;
  padding: 15px 15px 0 15px;
  display: flex;
  justify-content: space-between;
}

.qushichart {
  width: 60.62%;
  height: 100%;
  margin-left: -10px;
  background-color: white;
  box-shadow: 0px 2px 10px 0px rgba(0, 0, 0, 0.1);
}
.qushichart-top {
  width: 100%;
  height: 50px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 15px;
  color: var(--Black, rgba(0, 0, 0, 1));
  font-family: Inter;
  font-size: 20px;
  font-weight: 600;
}

.qushitop {
  width: 100%;
  height: 50px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 15px;
  color: var(--Black, rgba(0, 0, 0, 1));
  font-family: Inter;
  font-size: 20px;
  font-weight: 600;
}
.zhanbichart {
  width: 40.4%;
  margin-right: -15px;
  height: 100%;
  /* height: 425PX; */
  background-color: white;
  box-shadow: 0px 2px 10px 0px rgba(0, 0, 0, 0.1);
}
.chartcontent {
  width: 982px;
  height: 380px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.zhanbitop {
  width: 100%;
  height: 50px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 15px;
  color: var(--Black, rgba(0, 0, 0, 1));
  font-family: Inter;
  font-size: 20px;
  font-weight: 600;
}
.zhanbicontent {
  width: 100%;
  height: calc(100% - 50px);
  display: flex;
  justify-content: center;
  align-items: center;
}
.liebiao {
  width: 99.7%;
  background-color: white;
  padding: 15px;
  padding-top: 5px;
  margin-top: 10px;
  margin-left: 5px;
  position: relative;
  box-shadow: 0px 2px 10px 0px rgba(0, 0, 0, 0.1);
  &-top {
    position: absolute;
    left: 0;
    width: 100%;
    height: 40px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 15px;
    color: var(--Black, rgba(0, 0, 0, 1));
    font-family: Inter;
    font-size: 20px;
    font-weight: 600;
  }
}
.fengxi {
  width: 99.7%;
  height: 450px;
  background-color: white;
  padding: 15px;
  padding-top: 5px;
  margin-top: 10px;
  margin-left: 5px;
  position: relative;
  box-shadow: 0px 2px 10px 0px rgba(0, 0, 0, 0.1);
  &-top {
    position: absolute;
    left: 0;
    width: 100%;
    height: 40px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 15px;
    color: var(--Black, rgba(0, 0, 0, 1));
    font-family: Inter;
    font-size: 20px;
    font-weight: 600;
  }
}

.fenxicontent {
  padding-top: 40px;
  width: 100%;
  height: calc(100% - 50px);
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
