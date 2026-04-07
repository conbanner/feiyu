<template>
  <div style="width: 100%; height: 100%">
    <div class="containergzl" :id="idnum"></div>
    <!-- 灰分统计信息 -->
    <div class="ash-content">
      <div class="ash-item">
        <span>• 纯样本平均燃点: {{ pureAverageAsh }}°C</span>
      </div>
      <div class="ash-item">
        <span>• 混合样本平均燃点: {{ mixedAverageAsh }}°C</span>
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
            format: '{value}°C',
            style: {
              color: '#333',
              fontSize: '12px'
            }
          },
          title: {
            text: '燃烧温度 (°C)',
            style: {
              color: '#333',
              fontSize: '14px'
            }
          },
          min: 240,
          max: 270,
          tickInterval: 5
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
        const response = await this.$http.get('/fgfws-factor-module/ignitionPoint/list', {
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
          const burnTemp = item.hurnTemp

          if (sampleName && burnTemp !== null && burnTemp !== undefined) {
            if (sampleTempMap.has(sampleName)) {
              const currentMaxTemp = sampleTempMap.get(sampleName)
              if (burnTemp > currentMaxTemp) {
                sampleTempMap.set(sampleName, burnTemp)
              }
            } else {
              sampleTempMap.set(sampleName, burnTemp)
            }
          }
        })
      }

      const pureSamples = []
      const mixedSamples = []

      sampleTempMap.forEach((temp, sampleName) => {
        if (sampleName.includes('+')) {
          mixedSamples.push({
            name: sampleName,
            y: temp
          })
        } else {
          pureSamples.push({
            name: sampleName,
            y: temp
          })
        }
      })

      const pureTotal = pureSamples.reduce((sum, sample) => sum + sample.y, 0)
      const mixedTotal = mixedSamples.reduce((sum, sample) => sum + sample.y, 0)
      
      this.pureAverageAsh = pureSamples.length > 0 ? (pureTotal / pureSamples.length).toFixed(1) : 0
      this.mixedAverageAsh = mixedSamples.length > 0 ? (mixedTotal / mixedSamples.length).toFixed(1) : 0


      const allSamples = [...pureSamples, ...mixedSamples]
      const categories = [...new Set(allSamples.map(s => s.name))]
      this.options.xAxis.categories = categories


      this.options.series = [
        {
          name: '纯样本',
          color: 'rgba(45, 170, 170, 1)',
          data: pureSamples.map(s => s.y)
        },
        {
          name: '混合样本',
          color: 'rgba(45, 91, 255, 1)',
          data: mixedSamples.map(s => s.y)
        }
      ]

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



.ash-item {
   font-size: 15px;
  margin-bottom: 4px;
}

.ash-item:last-child {
  margin-bottom: 0;
}
</style>