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
          // spacing: [30, 10, 30, 10],
          backgroundColor: 'transparent',
          type: 'line',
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
          enabled: false,
          align: 'center',
          verticalAlign: 'bottom',
          layout: 'horizontal',
          itemStyle: {
            color: 'white',
          },
          itemHoverStyle: {
            color: 'white', // 设置图例悬浮时的颜色
          },
        },
        yAxis: {
          // visible: false,
          // gridLineColor: 'transparent',
          min: 0,
          max: 5,
          tickInterval: 1,
          title: {
            enabled: false,
          },
          // title: {

          //   text: '人口总量 (百万)',
          //   align: 'high',
          // },

          labels: {
            formatter: function () {
              let enums = {
                '0': '0级',
                '1': '一级',
                '2': '二级',
                '3': '三级',
                '4': '四级',
                '5': '五级',
              }
              // 将数值转换为"X级"格式
              return enums[this.value];
            },
            style: {
              color: 'white', // 设置x轴字体的颜色
            },
          },
          gridLineColor: 'rgba(255, 255, 255, 0.1)'
        },
        tooltip: {
          formatter: function (a) {
            let enums = {
              '0': '0级',
              '1': '一级',
              '2': '二级',
              '3': '三级',
              '4': '四级',
              '5': '五级',
            }
            return `<span>${this.series.name}</span></br> ${this.x}: <b>${enums[this.y]}</b>`
          },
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

          title: {
            enabled: false,
          },
          categories: ['04-07', '04-08', '04-10', '04-11', '五月'],
          labels: {
            style: {
              color: 'white', // 设置x轴字体的颜色
            },
            formatter: function () {
              let date = moment(this.value).format('MM/DD')
              if (date == moment().format('MM/DD')) {
                return '今日'
              } else if (date == moment().add(1, 'days').format('MM/DD')) {
                return '1日后'
              } else if (date == moment().add(2, 'days').format('MM/DD')) {
                return '2日后'
              } else if (date == moment().add(3, 'days').format('MM/DD')) {
                return '3日后'
              } else if (date == moment().subtract(1, 'days').format('MM/DD')) {
                return '1日前'
              } else if (date == moment().subtract(2, 'days').format('MM/DD')) {
                return '2日前'
              } else if (date == moment().subtract(3, 'days').format('MM/DD')) {
                return '3日前'
              } else {
                return date
              }
            },
          },
          gridLineColor: 'rgba(255, 255, 255, 0.1)'
        },
        series: [
          {
            name: '火险等级',
            color: '#FF7D00',
            data: [5, 3, 4, 7, 2],
            // tooltip: {
            //   followPointer: true,
            // },
          },
        ],
      },
    }
  },
  watch: {
    quxainData: {
      handler(newVal, oldVal) {
        this.options.xAxis.categories = newVal.label
        this.options.series[0].data = newVal.value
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