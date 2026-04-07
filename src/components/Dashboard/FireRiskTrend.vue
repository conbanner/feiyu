<template>
  <div class="trend-container">
    <div class="header">火险等级趋势</div>
    <div class="stats-section">
      <div class="stat-item">
        <div class="pie-icon"></div>
        <div class="stat-text">
          <div class="stat-label">月统计</div>
          <div class="stat-value">1520 <span class="unit">个</span></div>
        </div>
      </div>
      <div class="stat-item">
        <div class="stat-text">
          <div class="stat-label">周统计</div>
          <div class="stat-value">128 <span class="unit">个</span></div>
        </div>
      </div>
    </div>
    <div class="chart-container">
      <v-chart class="chart" :option="chartOption" />
    </div>
  </div>
</template>

<script>
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { LineChart } from 'echarts/charts'
import { TitleComponent, TooltipComponent, LegendComponent, GridComponent } from 'echarts/components'
import VChart, { THEME_KEY } from 'vue-echarts'

use([
  CanvasRenderer,
  LineChart,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent
])

export default {
  name: 'FireRiskTrend',
  components: {
    VChart
  },
  provide: {
    [THEME_KEY]: 'dark'
  },
  data() {
    return {
      chartOption: {
        backgroundColor: 'transparent',
        tooltip: {
          trigger: 'axis'
        },
        legend: {
          data: ['指标一', '指标二'],
          right: '10%',
          textStyle: {
            color: '#ccc'
          }
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true
        },
        xAxis: {
          type: 'category',
          boundaryGap: false,
          data: ['9.1', '9.2', '9.3', '9.4', '9.5', '9.6'],
          axisLine: {
            lineStyle: {
              color: '#4a657a'
            }
          }
        },
        yAxis: {
          type: 'value',
          min: 1,
          max: 5,
          interval: 1,
          axisLabel: {
            formatter: function (value) {
              const levels = ['一级', '二级', '三级', '四级', '五级'];
              return levels[value - 1];
            }
          },
          axisLine: {
            lineStyle: {
              color: '#4a657a'
            }
          }
        },
        series: [
          {
            name: '指标一',
            type: 'line',
            smooth: true,
            data: [2, 3, 2, 4, 3, 4],
            itemStyle: {
              color: '#36A2EB'
            }
          },
          {
            name: '指标二',
            type: 'line',
            smooth: true,
            data: [3, 2, 4, 2, 3, 3],
            itemStyle: {
              color: '#4BC0C0'
            }
          }
        ]
      }
    }
  }
}
</script>

<style scoped>
.trend-container {
  background: linear-gradient(to top left, rgba(9, 56, 174, 1), rgba(20, 45, 88, 0.7) 50%);
  border: 1px solid #0a1749;
  color: white;
  padding: 15px;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.header {
  font-size: 20px;
  font-weight: bold;
  color: #4ae3ff;
  margin-bottom: 10px; /* Reduced margin */
}

.stats-section {
  display: flex;
  margin-bottom: 10px; /* Reduced margin */
}

.stat-item {
  display: flex;
  align-items: center;
  margin-right: 40px;
}

.pie-icon {
  width: 40px;
  height: 40px;
  background-color: #36A2EB;
  border-radius: 50%;
  margin-right: 10px;
  clip-path: polygon(50% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 50%, 50% 50%);
}

.stat-text {
  display: flex;
  flex-direction: column;
}

.stat-label {
  font-size: 14px;
  color: #ccc;
}

.stat-value {
  font-size: 24px;
  font-weight: bold;
  color: white;
}

.unit {
  font-size: 14px;
  margin-left: 4px;
}

.chart-container {
  flex: 1;
  width: 100%;
  min-height: 0;
}

.chart {
  height: 100%;
  width: 100%;
}
</style>
