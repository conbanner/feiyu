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
          verticalAlign: 'bottom',
          layout: 'horizontal',
        },
        yAxis: {
          // visible: false,
          // gridLineColor: 'transparent',
          // min: 0,
          // tickInterval: 2, // 设置 Y 轴刻度间隔为 10
          allowDecimals: false, // 设置 Y 轴不允许小数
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
          lineColor: 'rgba(255,255,255,.2)' ,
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
            name: '重大活动',
            color: '#147AD6',
            data: [5, 3, 4, 7, 2],
            tooltip: {
              followPointer: true,
            },
          },
          {
            name: '重大事件',
            color: '#79D2DE',
            data: [2, 2, 3, 2, 1],
            tooltip: {
              followPointer: true,
            },
          },
          {
            name: '其他',
            color: '#EC6666',
            data: [3, 4, 4, 2, 5],
            tooltip: {
              followPointer: true,
            },
          }
        ],
      },
    }
  },
  watch: {
    quxainData: {
      handler(newVal, oldVal) {
        this.options.xAxis.categories = newVal.label
        this.options.series[0].data = newVal[this.options.series[0].name]
        this.options.series[1].data = newVal[this.options.series[1].name]
        this.options.series[2].data = newVal[this.options.series[2].name]
        this.initchart()
      },
      immediate:true,
      deep: true,
    },
  },
  created() {
    this.initchart()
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