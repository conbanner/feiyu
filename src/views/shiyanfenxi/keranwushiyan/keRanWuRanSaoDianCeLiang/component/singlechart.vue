<template>
  <div style="width: 100%; height: 100%">
    <div class="containergzl" :id="idnum"></div>
     <div class="ash-content">
      <div class="ash-item">
        <span>• 纯样本平均燃点: {{ pureAverageIgnition }}°C</span>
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
      pureAverageIgnition: 0,
    }
  },
  mounted() {
    this.updateChart()
  },
  watch: {
    duidieData: {
      handler(newVal) {
        if (newVal) {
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
    updateChart() {
      // 获取父组件传递的数据
      const dataSource = this.duidieData || []
      
      // 创建一个对象来存储每个样品名称的最高燃烧温度
      const sampleTempMap = new Map()

      // 遍历数据源，找到每个样品名称的最高燃烧温度
      if (Array.isArray(dataSource) && dataSource.length > 0) {
        dataSource.forEach(item => {
          const sampleName = item.sampleName
          const burnTemp = item.hurnTemp
          
          if (sampleName && burnTemp !== null && burnTemp !== undefined) {
            // 如果样品名称已经存在，比较并保留更高的温度
            if (sampleTempMap.has(sampleName)) {
              const currentMaxTemp = sampleTempMap.get(sampleName)
              if (burnTemp > currentMaxTemp) {
                sampleTempMap.set(sampleName, burnTemp)
              }
            } else {
              // 如果样品名称不存在，直接添加
              sampleTempMap.set(sampleName, burnTemp)
            }
          }
        })
      }

      // 只保留纯样本（不包含"+"符号的样本）
      const pureSamples = []

      // 将最高温度的数据按类型分类，只保留纯样本
      sampleTempMap.forEach((temp, sampleName) => {
        // 只添加不包含"+"的样本（纯样本）
        if (!sampleName.includes('+')) {
          pureSamples.push({
            name: sampleName,
            y: temp
          })
        }
      })
       // 计算平均燃点
      const pureTotal = pureSamples.reduce((sum, sample) => sum + sample.y, 0)
      this.pureAverageIgnition = pureSamples.length > 0 ? (pureTotal / pureSamples.length).toFixed(1) : 0


      // x轴（纯样本的样品名称）
      const categories = pureSamples.map(s => s.name)
      this.options.xAxis.categories = categories
    
      // 设置系列数据
      this.options.series = [
        {
          name: '纯样本',
          color: 'rgba(45, 170, 170, 1)', 
          data: pureSamples.map(s => s.y)
        },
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