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
        '黑马监测站-YD-1',
        '龙泉监测站-YD-1',
        '奇峰寺监测站-YD-1',
        '龙凤监测站-YD-1',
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
          text: '各监测站年度间绝对增量',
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
            format: '{value}',
            style: {
              color: '#333',
              fontSize: '12px'
            }
          },
          title: {
            text: '绝对增量 (t/hm²)',
            style: {
              color: '#333',
              fontSize: '14px'
            }
          },
          min: 0,
          max: 9,
          tickInterval: 1,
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
            4.90,
            4.23,
            3.46,
            5.79,
            2.85,
            3.30,
            7.20,
            4.97,
            5.15,
            6.07,
            4.50,
            4.92,
            2.80,
            2.93,
            2.78,
            4.28,
            4.13,
            3.59,
            4.81,
            3.28,
            5.44,
            6.37,
            6.26,
            4.25
          ]
        },
        {
          name: '2023较2022',
          color: 'rgba(75, 192, 192, 1)', 
          data: [
            4.48,
            3.97,
            4.40,
            8.63,
            4.02,
            2.55,
            8.84,
            6.47,
            7.51,
            5.78,
            5.18,
            4.53,
            2.49,
            2.24,
            3.85,
            4.39,
            3.46,
            4.38,
            6.57,
            4.79,
            4.44,
            4.44,
            6.69,
            3.70
          ]
        },
        {
          name: '2024较2023',
          color: 'rgba(128, 0, 128, 1)', 
          data: [
            7.07,
            5.20,
            5.18,
            4.02,
            3.39,
            5.49,
            5.58,
            3.83,
            7.00,
            5.57,
            2.15,
            6.71,
            3.54,
            3.74,
            5.43,
            5.92,
            5.40,
            3.89,
            6.02,
            3.52,
            3.95,
            4.28,
            7.69,
            3.63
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
