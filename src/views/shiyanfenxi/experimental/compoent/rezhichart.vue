<template>
  <div style="width: 90%; height: 100%">
    <div class="containergzl" :id="idnum"></div>
  </div>
</template>

<script>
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
          enabled: false // 隐藏图例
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
          categories: ['水杉', '丝栗', '落叶松', '马尾松', '桢楠', '香樟', '木荷', '枝树', '蕨类', '竹叶', '杉树', '青杠', '茅草'],
          labels: {
            step:1
          }
        },
        yAxis: {
          min: 2500,
          max: 5000,
          tickPositions: [2500, 3000, 3500, 4000, 4500, 5000],
          labels: {
            format: '{value} J/g'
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
              enabled: false
            }
          }
        },
        series: [
          {
            name: '热值',
            color: 'rgba(78, 196, 200, 1)', // 浅蓝色
            data: [3930.1, 4549.8, 4256.6, 4294.9, 4260.1, 3447.5, 4320.3, 4472.5, 4536.5, 3000.8, 4257.6, 4281.7, 4392.4],
            tooltip: {
              pointFormat: '<span style="color:{series.color}">{series.name}</span>' + ': {point.y} J/g<br/>'
            }
          }
        ]
      }
    }
  },
  mounted() {
    this.initchart()
    this.updateChartData()
  },
  methods: {
    initchart() {
      this.$nextTick(() => {
        this.chart = new Highcharts.Chart(this.options)
      })
    },

    updateChartData() {
      const categories = ['水杉', '丝栗', '落叶松', '马尾松', '桢楠', '香樟', '木荷', '枝树', '蕨类', '竹叶', '杉树', '青杠', '茅草']
      const data = [3930, 4549.8, 4256.6, 4294.9, 4260.1, 3447.5, 4320.3, 4472.5, 4536.5, 3000.8, 4257.6, 4281.7, 4392.4]

      this.options.xAxis.categories = categories
      this.options.series[0].data = data

      if (this.chart) {
        this.chart.xAxis[0].setCategories(categories)
        this.chart.series[0].setData(data)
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