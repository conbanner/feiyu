<template>
  <div style="width: 100%; height: 100%">
    <div class="containergzl" :id="idnum"></div>
    <!-- 热值统计信息 -->
    <div class="ash-content">
      <div class="ash-item">
        <span>• 纯样本平均热值: {{ pureAverageCalorific }} J</span>
      </div>
      <div class="ash-item">
        <span>• 混合样本平均热值: {{ mixedAverageCalorific }} J</span>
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
            format: '{value} J',
            style: {
              color: '#333',
              fontSize: '12px'
            }
          },
          title: {
            text: '弹筒热值 (J)',
            style: {
              color: '#333',
              fontSize: '14px'
            }
          },
          min: 3300,
          max: 6000,
          tickInterval: 500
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
      // 热值统计信息
      pureAverageCalorific: 0,
      mixedAverageCalorific: 0,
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
        const response = await this.$http.get('/fgfws-factor-module/calorificValue/list', {
          params: {
            pageSize: -1 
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
          const calorificValue = item.bulletBucketCalorific

          if (sampleName && calorificValue !== null && calorificValue !== undefined) {
            if (sampleTempMap.has(sampleName)) {
              const currentMaxValue = sampleTempMap.get(sampleName)
              if (calorificValue > currentMaxValue) {
                sampleTempMap.set(sampleName, calorificValue)
              }
            } else {
              sampleTempMap.set(sampleName, calorificValue)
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

      // 计算平均热值
      const pureTotal = pureSamples.reduce((sum, sample) => sum + sample.y, 0)
      const mixedTotal = mixedSamples.reduce((sum, sample) => sum + sample.y, 0)
      
      this.pureAverageCalorific = pureSamples.length > 0 ? (pureTotal / pureSamples.length).toFixed(1) : 0
      this.mixedAverageCalorific = mixedSamples.length > 0 ? (mixedTotal / mixedSamples.length).toFixed(1) : 0

      // 创建去重后的x轴分类
      const allSamples = [...pureSamples, ...mixedSamples]
      const categories = [...new Set(allSamples.map(s => s.name))]
      this.options.xAxis.categories = categories

      // 设置系列数据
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