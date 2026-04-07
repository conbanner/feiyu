<template>
  <div style="width: 100%; height: 100%">
    <div class="containergzl" :id="idnum"></div>
    <!-- 灰分统计信息 -->
    <div class="ash-content">
      <div class="ash-item">
        <span>• 纯样本平均灰分: {{ pureAverageAsh }}%</span>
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
          itemStyle: {
            fontSize: '12px'
          }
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
            format: '{value}%',
            style: {
              color: '#333',
              fontSize: '12px'
            }
          },
          title: {
            text: '灰分质量分数 (%)',
            style: {
              color: '#333',
              fontSize: '14px'
            }
          },
          min: 0,
          max: 0.3,
          tickInterval: 0.02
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
      },
      // 灰分统计信息
      pureAverageAsh: 0,
      mixedAverageAsh: 0,
      // 数据源
      dataSource: []
    }
  },
  mounted() {
    this.fetchData()
  },
  watch: {
    duidieData: {
      handler(newVal) {
        if (newVal) {
          this.dataSource = newVal
          this.updateChart()
        }
      },
      deep: true
    },
    selectedPlot() {
      this.updateChart()
    }
  },
  methods: {
    async fetchData() {
      try {
        const response = await this.$http.get('/fgfws-factor-module/ashContent/list', {
          params: {
            pageSize: -1 // 获取所有数据
          }
        })

        if (response.success) {
          this.dataSource = response.result.records || []
          this.updateChart()
        } else {
          console.error('获取数据失败:', response.message)
        }
      } catch (error) {
        console.error('请求失败:', error)
      }
    },

    updateChart() {
      // 使用dataSource中的数据
      const dataSource = this.dataSource || []

      const sampleTempMap = new Map()

      if (Array.isArray(dataSource) && dataSource.length > 0) {
        dataSource.forEach(item => {
          const sampleName = item.sampleName
          const ashContent = item.ashContentScore

          if (sampleName && ashContent !== null && ashContent !== undefined) {
            if (sampleTempMap.has(sampleName)) {
              const currentMaxValue = sampleTempMap.get(sampleName)
              if (ashContent > currentMaxValue) {
                sampleTempMap.set(sampleName, ashContent)
              }
            } else {
              sampleTempMap.set(sampleName, ashContent)
            }
          }
        })
      }

      const pureSamples = []
      const mixedSamples = []

      sampleTempMap.forEach((value, sampleName) => {
        if (sampleName.includes('+')) {
          mixedSamples.push({
            name: sampleName,
            y: value
          })
        } else {
          pureSamples.push({
            name: sampleName,
            y: value
          })
        }
      })

      const pureTotal = pureSamples.reduce((sum, sample) => sum + sample.y, 0)

      this.pureAverageAsh = pureSamples.length > 0 ? (pureTotal / pureSamples.length).toFixed(1) : 0

      const allSamples = [...pureSamples]
      const categories = [...new Set(allSamples.map(s => s.name))]
      this.options.xAxis.categories = categories

      this.options.series = [
        {
          name: '纯样本',
          color: 'rgba(45, 170, 170, 1)',
          data: pureSamples.map(s => s.y)
        }
      ]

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

.ash-item {
  margin-bottom: 4px;
  font-size: 15px;
}

.ash-item:last-child {
  margin-bottom: 0;
}
</style>
