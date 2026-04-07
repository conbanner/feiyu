<template>
  <!-- 处理状态统计 -->
  <div style="width: 100%; height: 100%">
    <div class="containergzl" :id="idnum"></div>
  </div>
</template>

<script>
export default {
  props: {
    idnum: String,
    quxainData: Object,
    inverted: {
      type: Boolean,
      default: false,
    },
    yVisible: {
      type: Boolean,
      default: true,
    },
    color: {
      type: String,
      default: 'white1',
    },
    tihuan: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      options: {
        chart: {
          renderTo: this.idnum,
          // spacing: [30, 10, 30, 10],
          backgroundColor: 'transparent',
          type: 'spline',
          inverted: false,
        },
        credits: {
          enabled: false,
        },
        exporting: {
          enabled: false,
        },
        title: {
          text: undefined,
        },
        subtitle: {
          text: undefined,
        },
        legend: {
          enabled: true,
          align: 'center',
          verticalAlign: 'top',
          layout: 'horizontal',
        },
        yAxis: {
          // visible: false,
          // gridLineColor: 'transparent',
          // min: 0,
          title: {
            enabled: false,
          },
          // title: {

          //   text: '人口总量 (百万)',
          //   align: 'high',
          // },
          labels: {
            overflow: 'justify',
            style: {
              color: this.color,
            },
          },
        },
        tooltip: {
          crosshairs: true,
          shared: true,
        },
        plotOptions: {
          spline: {
            marker: {
              enabled: false,
            },
          },
        },
        xAxis: {
          // lineColor: this.color == 'white' ? 'rgba(255,255,255,.2)' : '#e8e8e8',
          // labels: {
          //   overflow: 'justify',
          //   style: {
          //     color: this.color,
          //   },
          // },
          title: {
            enabled: false,
          },
          categories: ['04-07', '04-08', '04-10', '04-11', '五月'],
        },
        series: [
          {
            name: '很干',
            color: '#DB0000',
            data: [5, 3, 4, 7, 2],
            tooltip: {
              followPointer: true,
            },
          },
          {
            name: '干',
            color: '#E9A226',
            data: [2, 2, 3, 2, 1],
            tooltip: {
              followPointer: true,
            },
          },
          {
            name: '一般',
            color: '#2D5BFF',
            data: [3, 4, 4, 2, 5],
            tooltip: {
              followPointer: true,
            },
          },
          {
            name: '湿',
            color: '#60A6A6',
            data: [3, 1, 4, 3, 5],
            tooltip: {
              followPointer: true,
            },
          },
          {
            name: '很湿',
            color: '#6CA7FC',
            data: [3, 4, 4, 8, 5],
            tooltip: {
              followPointer: true,
            },
          },
        ],
      },
    }
  },
  watch: {
    quxainData: {
      handler(newVal, oldVal) {
        this.options.xAxis.categories = newVal.date
        this.options.series[0].data = newVal[this.options.series[0].name]
        this.options.series[1].data = newVal[this.options.series[1].name]
        this.options.series[2].data = newVal[this.options.series[2].name]
        this.options.series[3].data = newVal[this.options.series[3].name]
        this.options.series[4].data = newVal[this.options.series[4].name]
        this.initchart()
      },
      immediate:true,
      deep: true,
    },
  },
  created() {
    this.initchart()
    console.log(123123111111, this.tihuan)
  },
  methods: {
    initchart() {
      let that = this
      this.$nextTick(() => {
        var charts = new Highcharts.Chart(this.options)
      })
    },
  },
}
</script>

<style scoped lang='less'>
// @height: 45px;
.containergzl {
  width: 100%;
  height: 100%;
}
</style>