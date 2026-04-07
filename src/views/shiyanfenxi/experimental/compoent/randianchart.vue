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
          min: 200,
          max: 340,
          tickPositions: [200, 220, 240, 260, 280, 300, 320, 340],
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
              enabled: false//不显示数据
            }
          }
        },
        series: [
          {
            name: '燃点',
            color: 'rgba(59, 130, 246, 1)', // 蓝色
            data: [338, 330, 315, 285, 280, 275, 270, 270, 265, 265, 260, 245, 242],
            tooltip: {
              pointFormat: '<span style="color:{series.color}">{series.name}</span>' + ': {point.y}℃<br/>'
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
      const data = [338, 332, 315, 285, 280, 275, 255, 270, 265, 265, 260, 245, 242]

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