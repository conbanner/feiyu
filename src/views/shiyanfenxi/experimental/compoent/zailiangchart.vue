<template>
  <div style="width: 100%; height: 100%">
    <div class="containergzl" :id="idnum"></div>
    <div class="data-trend">
      <div class="trend-box">
        <strong>数据趋势</strong>
        <p>
          调查数据显示，不同点位的可燃物载量存在显著差异。某些点位（如天府监测站-YD-1）的可燃物载量明显高于其他区域，且在2024年达到峰值。大部分区域的可燃物载量在四年间保持相对稳定。
        </p>
      </div>
      <div class="management-box">
        <strong>管理建议</strong>
        <p>
          针对可燃物载量较高的区域，建议加强监测和清理工作，特别是在火灾高发季节前。对于载量波动较大的点位，应分析其变化原因，制定针对性的管理措施。
        </p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    idnum: String,
    duidieData: Object,
    selectedPlot: {
      type: String,
      default: 'all'
    },
    chartCategories: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      chart: null,
      allCategories: [
        '天府监测站-YD-1',
        '玉峰山监测站-YD-1',
        '歇马监监测站-YD-1',
        '复盛监测站-YD-1',
        '奇峰寺监测站-YD-1',
        '金凤监测站-YD-1',
        '箕山监测站-YD-1',
        '箕山监测站-YD-2',
        '箕山监测站-YD-3',
        '箕山监测站-YD-4',
        '阴山分场监测站-YD-1',
        '虎头山实验监测站-YD-3',
        '十字坡监测站-YD-1',
        '大兴监测站-YD-1',
        '大路监测站-YD-1',
        '南山监测站-YD-1',
        '桥口坝监测站-YD-1',
        '金刀峡监测站-YD-1',
        '放牛坪监测站-YD-1',
        '井口监测站-YD-1',
        '楠木苗圃监测站-YD-1',
        '红旗分场监测站-YD-1',
        '歌乐山监测站-YD-1',
        '水天池监测站-YD-1'
      ],
      options: {
        chart: {
          renderTo: this.idnum,
          backgroundColor: 'transparent',
          type: 'column',
          inverted: false
        },
        legend: {
          enabled: true,
          align: 'center',
          verticalAlign: 'top',
        },
        credits: {
          enabled: false
        },
        exporting: {
          enabled: false
        },
        title: {
          text: undefined
        },
        subtitle: {
          text: undefined
        },
        xAxis: {
          categories: [],
          labels: {
            rotation: -90,
            style: {
              fontSize: '12px',
              color: '#333'
            },
            align: 'right',
            step: 1,
            reserveSpace: true,
            overflow: 'justify'
          },
          tickInterval: 1,
          title: {
            text: null
          }
        },
        yAxis: {
          labels: {
            format: '{value}',
            style: {
              color: '#333',
              fontSize: '12px'
            }
          },
          title: {
            text: '可燃物载量 (t/hm²)',
            style: {
              color: '#333',
              fontSize: '14px'
            }
          },
          min: 0,
          max: 20,
          tickInterval: 2
        },
        plotOptions: {
          column: {
            borderRadius: 0,
            borderWidth: 0,
            grouping: true,
            dataLabels: {
              enabled: false
            }
          }
        },
        series: []
      }
    }
  },
  mounted() {
    this.updateChart()
  },
  watch: {
    selectedPlot() {
      this.updateChart()
    }
  },
  methods: {
    updateChart() {
      let categories = []
      let seriesData = []
      
      const originalSeries = [
        {
          name: '2021年',
          color: 'rgba(45, 91, 255, 1)',
          data: [
            5.02, 3.79, 4.51, 8.43, 7.58, 6.9, 6.33, 7.11, 6.34, 7.76, 7.7,
            8.44, 3.35, 1.59, 5.56, 3.72, 5.79, 3.63, 7.68, 5.34, 6.09, 4.8,
            4.79, 7.34
          ]
        },
        {
          name: '2022年',
          color: 'rgba(255, 153, 0, 1)',
          data: [
            7.04, 5.75, 5.27, 7.08, 6.08, 6.18, 6.83, 6.04, 6.22, 6.53, 5.42,
            8.65, 2.2, 4.9, 3.04, 5.33, 6.88, 3.2, 5.8, 6.43, 6.39, 4.15,
            11.13, 8.84
          ]
        },
        {
          name: '2023年',
          color: 'rgba(255, 198, 0, 1)',
          data: [
            5.73, 4.0, 5.8, 14.47, 5.23, 2.55, 16.02, 5.62, 10.07, 6.67, 6.48,
            6.3, 3.37, 3.42, 4.04, 5.56, 5.62, 5.04, 7.37, 4.68, 7.39, 4.98,
            4.43, 6.07
          ]
        },
        {
          name: '2024年',
          color: 'rgba(0, 170, 170, 1)',
          data: [
            19.69, 6.41, 8.68, 11.28, 7.39, 6.42, 6.37, 5.98, 6.32, 8.39, 4.22,
            7.48, 4.04, 5.06, 6.21, 7.91, 7.4, 5.39, 6.41, 6.01, 9.68, 4.95,
            14.42, 6.48
          ]
        }
      ]
      
      if (this.selectedPlot === 'all') {
        // 显示所有样地
        categories = this.allCategories
        seriesData = originalSeries
      } else {
        // 显示特定样地
        const index = parseInt(this.selectedPlot.replace('plot', ''))
        categories = [this.allCategories[index]]
        
        // 根据索引过滤数据
        seriesData = originalSeries.map(series => ({
          name: series.name,
          color: series.color,
          data: [series.data[index]]
        }))
      }
      
      // 更新图表配置
      this.options.xAxis.categories = categories
      this.options.series = seriesData
      
      // 等待 DOM 更新后再创建新图表
      this.$nextTick(() => {
        try {
          if (this.chart) {
            this.chart.destroy()
          }
          this.chart = new Highcharts.Chart(this.options)
        } catch (error) {
          console.error('Highcharts 创建失败:', error)
        }
      })
    }
  }
}
</script>

<style scoped lang="less">
.containergzl {
  width: 100%;
  height: 100%;
}

.data-trend {
  display: flex;
  gap: 20px;
  margin-top: 20px;
  padding: 10px;
  border-radius: 8px;
}

.trend-box,
.management-box {
  flex: 1;
  padding: 12px;
  background-color: #d2e3ff;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.trend-box strong,
.management-box strong {
  font-size: 14px;
  color: #333;
  font-size: bold;
  margin-bottom: 8px;
  display: block;
}

.trend-box p,
.management-box p {
  font-size: 14px;
  color: #333;
  line-height: 1.5;
}
</style>