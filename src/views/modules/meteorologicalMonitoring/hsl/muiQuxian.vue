<template>
  <!-- 处理状态统计 -->
  <div style="width: 100%; height: 100%">
    <div class="containergzl" :id="idnum"></div>
  </div>
</template>

<script>
import moment from 'moment'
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
          spacing: [10, 30, 30, 30],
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
          pointFormat: '<span style="color:{series.color}">{series.name}</span>' +
            ': <b>{point.y}</b> <br/>',
          crosshairs: true,
          shared: true,
        },
        plotOptions: {
          spline: {
            marker: {
              radius: 4,
              lineWidth: 2,
            }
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
          labels: {
           
        step:1, // 每隔1个显示一个标签
        
        staggerLines: 1 // 标签分行显示（最多2行）
          },
          title: {
            enabled: false,
          },

          categories: ['04-07', '04-08', '04-10', '04-11', '五月'],
        },
        series: [
          {
            name: '中心城区',
            color: 'rgba(233, 162, 38, 1)',
            data: [5, 3, 4, 7, 2],
            tooltip: {
              followPointer: true,
            },
            marker: {
              symbol: 'circle',
              lineColor: 'rgba(233, 162, 38, 1)',
              fillColor: '#fff',
            },

          },
          {
            name: '渝西地区',
            color: 'rgba(45, 91, 255, 1)',
            data: [2, 2, 3, 2, 1],
            tooltip: {
              followPointer: true,
            },
            marker: {
              symbol: 'circle',
              lineColor: 'rgba(45, 91, 255, 1)',
              fillColor: '#fff',
            },
          },
          {
            name: '渝东新城',
            color: 'rgba(219, 0, 0, 1)',
            data: [3, 4, 4, 2, 5],
            tooltip: {
              followPointer: true,
            },
            marker: {
              symbol: 'circle',
              lineColor: 'rgba(219, 0, 0, 1)',
              fillColor: '#fff',
            },
          },
          {
            name: '渝东北',
            color: 'rgba(96, 166, 166, 1)',
            data: [3, 1, 4, 3, 5],
            tooltip: {
              followPointer: true,
            },
            marker: {
              symbol: 'circle',
              lineColor: 'rgba(96, 166, 166, 1)',
              fillColor: '#fff',
            },
          },
          {
            name: '渝东南',
            color: 'rgba(108, 167, 252, 1)',
            data: [3, 4, 4, 8, 5],
            tooltip: {
              followPointer: true,
            },
            marker: {
              symbol: 'circle',
              lineColor: 'rgba(108, 167, 252, 1)',
              fillColor: '#fff',
            },
          },
        ],
      },
    }
  },
  watch: {
    quxainData: {
      handler(newVal, oldVal) {
        console.log(newVal, 'newVal')
        this.options.xAxis.categories = newVal.date.map(item => moment(item).format('HH:mm'))
        this.options.series[0].data = newVal[this.options.series[0].name]
        this.options.series[1].data = newVal[this.options.series[1].name]
        this.options.series[2].data = newVal[this.options.series[2].name]
        this.options.series[3].data = newVal[this.options.series[3].name]
        this.options.series[4].data = newVal[this.options.series[4].name]
        this.initchart()
      },
      immediate: true,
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