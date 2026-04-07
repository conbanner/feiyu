<template>
  <div style="width: 100%; height: 100%">
    <div class="containergzl" :id="idnum"></div>
  </div>
</template>

<script>
import moment from 'moment'
export default {
  props: {
    idnum: String,
    datasbar: Object,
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
          zoomType: 'xy',
          renderTo: this.idnum,
          backgroundColor: 'transparent',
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
        xAxis: {
          categories: ['一月', '二月', '三月', '四月', '五月'],
          crosshair: true,
          labels: {
            formatter: function () {
              let date = moment(this.value).format('MM/DD')
              if (date == 'Invalid date') {
                return this.value
              }
              if (date == moment().format('MM/DD')) {
                return '今天'
              } else if (date == moment().add(1, 'days').format('MM/DD')) {
                return '明天'
              } else if (date == moment().add(2, 'days').format('MM/DD')) {
                return '后天'
              } else {
                return date
              }
            },
          },
        },

        yAxis: [
          {
            // Primary yAxis
            labels: {
              format: '{value}°C',
              style: {
                color: '#8B8BA7',
              },
            },
            gridLineDashStyle: 'longdash',
            // endOnTick: false,
            title: {
              text: '温度',
              style: {
                color: '#8B8BA7',
              },
            },
          },

          {
            // Secondary yAxis
            gridLineWidth: 0,
            endOnTick: false,
            // tickInterval: 1,
            min: 0,

            title: {
              text: '降雨量',
              style: {
                color: '#8B8BA7',
              },
            },
            gridLineDashStyle: 'longdash',
            labels: {
              format: '{value} mm',
              style: {
                color: '#8B8BA7',
              },
            },
            opposite: true,
          },
          {
            // Tertiary yAxis
            gridLineWidth: 0,
            tickInterval: 1,
            min: 0,
            max: 5,
            endOnTick: false,
            title: {
              text: '火险等级',
              style: {
                color: '#F7B52C',
              },
            },
            gridLineDashStyle: 'longdash',
            labels: {
              formatter: function () {
                if (this.value == 0) {
                  return '0'
                } else if (this.value == 1) {
                  return '一级'
                } else if (this.value == 2) {
                  return '二级'
                } else if (this.value == 3) {
                  return '三级'
                } else if (this.value == 4) {
                  return '四级'
                } else if (this.value == 5) {
                  return '五级'
                } else {
                  return
                }
              },
              style: {
                color: '#F7B52C',
              },
            },
            opposite: true,
          },
        ],
        tooltip: {
          shared: true,
        },
        legend: {
          layout: 'horizontal',
          align: 'center',

          verticalAlign: 'top',

          // floating: true,
          backgroundColor: '#FFFFFF',
        },
        series: [],
      },
    }
  },
  watch: {
    datasbar: {
      handler(newVal, oldVal) {
        if (newVal.day == '7') {
          this.options.series = [
            {
              name: '最高温度',
              type: 'spline',

              color: '#F94144',
              data: [1, 2, 3, 4, 5],
              tooltip: {
                valueSuffix: ' ℃',
              },
              states: {
                hover: {
                  color: '#F94144',
                },
              },
            },
            {
              name: '最低温度',
              type: 'spline',

              color: '#60A6A6',
              data: [11, 4, 3, 2, 1],
              tooltip: {
                valueSuffix: ' ℃',
              },
              states: {
                hover: {
                  color: '#CCE1FF',
                },
              },
            },
            {
              name: '降雨量',
              type: 'column',
              yAxis: 1,
              color: 'rgba(108, 167, 252,.5)',
              data: [3, 2, 4, 5, 1],
              tooltip: {
                valueSuffix: ' mm',
              },
            },
            {
              name: '火险等级',
              type: 'spline',
              yAxis: 2,
              color: '#E9A226',
              data: [1, 1, 1, 5, 2],
              marker: {
                enabled: false,
              },
              // dashStyle: 'shortdot',
              tooltip: {
                // valueSuffix: ' %',
              },
            },
          ]
          this.options.xAxis.categories = newVal.label
          this.options.series[0].data = newVal.maxwendu
          this.options.series[1].data = newVal.minwendu
          this.options.series[2].data = newVal.yuliang
          this.options.series[3].data = newVal.level
        } else {
          this.options.series = [
            {
              name: '温度',
              type: 'spline',

              color: '#F94144',
              data: [1, 2, 3, 4, 5],
              tooltip: {
                valueSuffix: ' ℃',
              },
              states: {
                hover: {
                  color: '#F94144',
                },
              },
            },
            {
              name: '降雨量',
              type: 'column',
              yAxis: 1,
              color: 'rgba(108, 167, 252,.5)',
              data: [3, 2, 4, 5, 1],
              tooltip: {
                valueSuffix: ' mm',
              },
            },
            {
              name: '火险等级',
              type: 'spline',
              yAxis: 2,
              color: '#E9A226',
              data: [1, 1, 1, 5, 2],
              marker: {
                enabled: false,
              },
              // dashStyle: 'shortdot',
              tooltip: {
                // valueSuffix: ' %',
              },
            },
          ]
          this.options.xAxis.categories = newVal.label
          this.options.series[0].data = newVal.temp
          this.options.series[1].data = newVal.yuliang
          this.options.series[2].data = newVal.level
        }

        this.initchart()
      },
      immediate: true,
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