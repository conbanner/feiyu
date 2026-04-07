<template>
  <div class="completion-container">
    <div class="header">今日上报完成率</div>
    <div class="content">
      <div class="chart-wrapper">
        <v-chart class="chart" :option="chartOption" />
        <div class="chart-center-icon"></div>
      </div>
      <div class="legend-wrapper">
        <div class="legend-item">
          <div class="legend-marker reported"></div>
          <div class="legend-label">已上报</div>
          <div class="legend-value">52.9%</div>
        </div>
        <div class="legend-item">
          <div class="legend-marker not-reported"></div>
          <div class="legend-label">未上报</div>
          <div class="legend-value">47.1%</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { GaugeChart } from 'echarts/charts'
import { TitleComponent, TooltipComponent, LegendComponent } from 'echarts/components'
import VChart, { THEME_KEY } from 'vue-echarts'

use([
  CanvasRenderer,
  GaugeChart,
  TitleComponent,
  TooltipComponent,
  LegendComponent
])

export default {
  name: 'ReportingCompletionRate',
  components: {
    VChart
  },
  provide: {
    [THEME_KEY]: 'dark'
  },
  data() {
    return {
      chartOption: {
        series: [
          {
            type: 'gauge',
            startAngle: 90,
            endAngle: -270,
            pointer: {
              show: false
            },
            progress: {
              show: true,
              overlap: false,
              roundCap: true,
              clip: false,
              itemStyle: {
                borderWidth: 1,
                borderColor: '#464646'
              }
            },
            axisLine: {
              lineStyle: {
                width: 20
              }
            },
            splitLine: {
              show: false
            },
            axisTick: {
              show: false
            },
            axisLabel: {
              show: false
            },
            data: [
              {
                value: 52.9,
                name: '已上报',
                itemStyle: {
                  color: '#00ff00'
                }
              },
              {
                value: 100,
                name: '总计',
                itemStyle: {
                  color: '#007bff'
                }
              }
            ],
            detail: {
              show: false
            }
          }
        ]
      }
    }
  }
}
</script>

<style scoped>
.completion-container {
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
  margin-bottom: 15px;
}

.content {
  flex: 1;
  display: flex;
  align-items: center;
}

.chart-wrapper {
  width: 50%;
  height: 100%;
  position: relative;
}

.chart {
  width: 100%;
  height: 100%;
}

.chart-center-icon {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 40px;
  height: 40px;
  background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="%234ae3ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15c0-4.42-4.03-8-9-8s-9 3.58-9 8"/><path d="M3 15v-2"/><path d="M21 15v-2"/><path d="M3 10v2"/><path d="M21 10v2"/><path d="M3 5v2"/><path d="M21 5v2"/><path d="M12 19c-4.97 0-9-3.58-9-8"/></svg>');
  background-repeat: no-repeat;
  background-position: center;
}

.legend-wrapper {
  width: 50%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 20px;
}

.legend-item {
  display: flex;
  align-items: center;
}

.legend-marker {
  width: 12px;
  height: 12px;
  margin-right: 10px;
}

.reported {
  background-color: #007bff;
}

.not-reported {
  background-color: #00ff00;
}

.legend-label {
  font-size: 16px;
  margin-right: 10px;
}

.legend-value {
  font-size: 18px;
  font-weight: bold;
}
</style>
