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
          categories: ['水杉', '丝栗', '落叶松', '马尾松', '桢楠', '香樟', '木荷', '枝树', '蕨类', '竹叶', '杉树', '青杠', '茅草']
          
        },
        yAxis: {
          min: 0,
          max: 25,
          tickPositions: [0, 5, 10, 15, 20, 25],
          labels: {
            format: '{value} %'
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
              enabled: false // 不显示数据标签
            }
          }
        },
        series: [
          {
            name: '灰分含量',
            color: 'rgba(59, 130, 246, 1)', // 蓝色
            data: [12, 5, 11, 3, 13, 10, 13, 4, 4, 24, 5, 8, 5],
            tooltip: {
              pointFormat: '<span style="color:{series.color}">{series.name}</span>' + ': {point.y}%<br/>'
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
      const data = [12, 5, 11, 3, 13, 10, 13, 4, 4, 24, 5, 8, 5]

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