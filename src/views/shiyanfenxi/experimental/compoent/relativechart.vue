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
          layout: 'horizontal',
          itemStyle: {
            fontSize: '12px',
            color: '#333'
          }
        },
        credits: {
          enabled: false
        },
        exporting: {
          enabled: false
        },
        title: {
          text: '各监测站年度间相对增量',
          style: {
            fontSize: '35px',
            fontWeight: 'bold',
            color: '#333'
          },
          align: 'center',
          verticalAlign: 'top',
          margin: 20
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
          },
          gridLineWidth: 1,
          gridLineDashStyle: 'Solid',
          gridLineColor: '#e0e0e0'
        },
        yAxis: {
          labels: {
            format: '{value}%',
            style: {
              color: '#333',
              fontSize: '12px'
            }
          },
          title: {
            text: '相对增量(%)',
            style: {
              color: '#333',
              fontSize: '14px'
            }
          },
          min: -10,
          max: 15,
          tickInterval: 5,
          gridLineWidth: 1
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
          name: '2022较2021',
          color: 'rgba(45, 91, 255, 1)',
          data: [
            2.03,
            1.96,
            0.76,
            -1.35,
            -1.5,
            -0.72,
            0.5,
            -1.07,
            -0.12,
            -1.23,
            -2.28,
            0.21,
            -1.15,
            3.31,
            -2.52,
            1.81,
            1.09,
            -0.43,
            -1.88,
            1.09,
            0.29,
            -0.65,
            6.34,
            1.5
          ]
        },
        {
          name: '2023较2022',
          color: 'rgba(75, 192, 192, 1)',
          data: [
            -1.31,
            -1.75,
            0.54,
            7.38,
            -0.85,
            -3.63,
            9.19,
            -0.42,
            3.85,
            0.13,
            1.07,
            -2.35,
            1.17,
            -1.48,
            1.01,
            0.03,
            -1.06,
            1.84,
            1.57,
            -1.75,
            1.0,
            0.82,
            -6.7,
            -2.78
          ]
        },
        {
          name: '2024较2023',
          color: 'rgba(128, 0, 128, 1)',
          data: [
            13.95,
            2.41,
            2.88,
            -3.19,
            2.16,
            3.87,
            -9.65,
            0.36,
            -3.76,
            1.73,
            -2.26,
            1.18,
            0.67,
            1.63,
            2.16,
            2.35,
            1.59,
            0.35,
            -0.96,
            1.33,
            2.29,
            -0.03,
            9.99,
            0.41
          ]
        }
      ]

      if (this.selectedPlot === 'all') {
        categories = this.allCategories
        seriesData = originalSeries
      } else {
        const index = parseInt(this.selectedPlot.replace('plot', ''))
        categories = [this.allCategories[index]]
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
