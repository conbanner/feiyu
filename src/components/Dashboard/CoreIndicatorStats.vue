<template>
  <div class="stats-container">
    <div class="header">核心指标统计</div>
    <div class="charts-wrapper">
      <div class="gauges-row">
        <div class="gauge-container">
          <div class="chart-title">雷电情况</div>
          <v-chart class="chart" :option="gaugeOption1" />
        </div>
        <div class="gauge-container">
          <div class="chart-title">设备情况</div>
          <v-chart class="chart" :option="gaugeOption2" />
        </div>
      </div>
      <div class="line-chart-container">
        <div class="chart-title">气象物候候</div>
        <v-chart class="chart" :option="lineOption" />
      </div>
    </div>
  </div>
</template>

<script>
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { GaugeChart, LineChart } from 'echarts/charts'
import { TitleComponent, TooltipComponent, LegendComponent, GridComponent } from 'echarts/components'
import VChart from 'vue-echarts'

use([
  CanvasRenderer,
  GaugeChart,
  LineChart,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent
])

export default {
  name: 'CoreIndicatorStats',
  components: { VChart },
  data() {
    const gaugeData1 = [{ value: 75 }];
    const gaugeData2 = [{ value: 85 }];

    return {
      gaugeOption1: {
        series: [
          {
            type: 'gauge',
            startAngle: 90,
            endAngle: -270,
            pointer: { show: false },
            progress: {
              show: true,
              overlap: false,
              roundCap: true,
              clip: false,
              itemStyle: {
                borderWidth: 1,
                borderColor: '#464646',
                color: '#2a9d8f' // Green part
              }
            },
            axisLine: {
              lineStyle: {
                width: 20,
                color: [[1, '#0d2a72']] // Blue background
              }
            },
            splitLine: { show: false },
            axisTick: { show: false },
            axisLabel: { show: false },
            data: gaugeData1,
            title: { show: false },
            detail: { show: false }
          }
        ]
      },
      gaugeOption2: {
        series: [
          {
            type: 'gauge',
            startAngle: 90,
            endAngle: -270,
            pointer: { show: false },
            progress: {
              show: true,
              overlap: false,
              roundCap: true,
              clip: false,
              itemStyle: {
                borderWidth: 1,
                borderColor: '#464646',
                color: '#2a9d8f' // Green part
              }
            },
            axisLine: {
              lineStyle: {
                width: 20,
                color: [[1, '#0d2a72']] // Blue background
              }
            },
            splitLine: { show: false },
            axisTick: { show: false },
            axisLabel: { show: false },
            data: gaugeData2,
            title: { show: false },
            detail: { show: false }
          }
        ]
      },
      lineOption: {
        tooltip: { trigger: 'axis' },
        legend: {
          data: ['温度', '降雨二'],
          textStyle: { color: '#fff' }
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
          data: ['1月', '2月', '3月', '4月', '5月', '6月'],
          axisLine: { lineStyle: { color: '#fff' } }
        },
        yAxis: {
          type: 'value',
          axisLine: { lineStyle: { color: '#fff' } },
          splitLine: { lineStyle: { color: '#363636' } }
        },
        series: [
          {
            name: '温度',
            type: 'line',
            smooth: true,
            data: [28, 29, 27, 30, 32, 31],
            lineStyle: { color: '#5470c6' }
          },
          {
            name: '降雨二',
            type: 'line',
            smooth: true,
            data: [24, 25, 26, 25, 27, 26],
            lineStyle: { color: '#91cc75' }
          }
        ]
      }
    }
  }
}
</script>

<style scoped>
.stats-container {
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
  /*margin-bottom: 15px;*/
  color: #4ae3ff;
}

.charts-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.gauges-row {
  display: flex;
  justify-content: space-around;
  flex: 1;
}

.gauge-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 45%;
}

.line-chart-container {
  flex: 1;
}

.chart-title {
  margin-bottom: 10px;
  font-size: 16px;
}

.chart {
  width: 100%;
  height: 100%;
}
</style>
