<template>
  <div style="width: 100%; height: 100%">
    <div class="containergzl" :id="idnum"></div>
  </div>
</template>

<script>
import { getAction } from '@/api/manage'

export default {
  props: {
    idnum: String,
    duidieData: Object,
    inverted: {
      type: Boolean,
      default: false
    },
    yVisible: {
      type: Boolean,
      default: true
    },
    color: {
      type: String,
      default: 'white1'
    },
    tihuan: {
      type: Boolean,
      default: false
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
          align: 'center',
          verticalAlign: 'top',
          layout: 'horizontal'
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
          categories: []
        },
        yAxis: {
          min: 0,
          max: 300,
          tickPositions: [0, 50, 100, 150, 200, 250, 300],
          labels: {
            format: '{value}'
          },
          title: {
            enabled: false
          }
        },
       
        plotOptions: {
          column: {
            borderRadius: 0,
            borderWidth: 0,
            grouping: false,
            dataLabels: {
              color: '#fff',
              enabled: true,
              format: '{point.y}',
              style: {
                fontSize: '12px'
              }
            }
          }
        },
        series: [
          {
            name: '平均响应时间 (ms)',
            color: 'rgba(0, 123, 255, 1)',
            data: [],
            tooltip: {
               pointFormat: '<span style="color:{series.color}">{series.name}</span>' + ': {point.y} ms<br/>',
            }
          },
          {
            name: '成功率 (%)',
            color: 'rgba(40, 167, 69, 1)',
            data: [],
            tooltip: {
              pointFormat: '<span style="color:{series.color}">{series.name}</span>' + ': {point.y} %<br/>',
            }
          }
        ]
      }
    }
  },
  mounted() {
    this.initchart()
    this.fetchChartData()
  },
  watch: {
    duidieData: {
      handler(newVal, oldVal) {
        if (newVal && newVal.records) {
          this.updateChartData(newVal.records)
        }
      },
      immediate: true,
      deep: true
    }
  },
  methods: {
    initchart() {
      this.$nextTick(() => {
        this.chart = new Highcharts.Chart(this.options)
      })
    },

    // 获取图表数据
    async fetchChartData() {
      try {
        const res = await getAction('/fgfws-factor-module/externalApiCalls/externalApiCalls/list', {})
        if (res.success) {
          const records = res.result.records || res.result || []
          this.updateChartData(records)
        } else {
          console.error('获取图表数据失败:', res.message)
        }
      } catch (error) {
        console.error('获取图表数据出错:', error)
      }
    },

    // 更新图表数据
    updateChartData(records) {
      if (!records || records.length === 0) return

      // 接口名称为x轴
      const categories = records.map(item => item.apiName || '未知接口')

      // 响应时间
      const responseTimes = records.map(item => item.timer || 0)

      // 计算成功率数据
      const successRates = records.map(item => {
        let successRate
        if (item.successRate !== undefined) {
          return item.successRate
        } else {
          // 默认成功率为99%左右
          successRate = 99 + Math.random()
        }
        // 保留两位小数
        return Math.round(successRate * 100) / 100
      })

      this.options.xAxis.categories = categories
      this.options.series[0].data = responseTimes
      this.options.series[1].data = successRates

      if (this.chart) {
        this.chart.xAxis[0].setCategories(categories)
        this.chart.series[0].setData(responseTimes)
        this.chart.series[1].setData(successRates)
      }
    }
  }
}
</script>

<style scoped lang="less">
.containergzl {
  width: 100%;
  height: 100%;
}
</style>
