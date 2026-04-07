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
    dbData: Object,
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
          type: 'column',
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

        yAxis: {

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
            step: 1, // 每隔1个显示一个标签

            staggerLines: 1, // 标签分行显示（最多2行）
            overflow: 'justify',
            style: {
              color: this.color,
            },
            formatter: function () {
              switch (this.value) {
                case 0:
                  return '无'
                  break;
                case 1:
                  return '很干'
                  break;
                case 2:
                  return '干'
                  break;
                case 3:
                  return '一般'
                  break;
                case 4:
                  return '湿'
                  break;
                case 5:
                  return '很湿'
                  break;
                default:
                  break;
              }

            },
          },
        },
        tooltip: {
          enabled: true,
          // pointFormat:  `<span style="color:{series.color}">{series.name}</span>: {point.y}<br/>`    
          formatter: function () {
            var yValue = ''
            switch (this.y) {
              case 0:
                yValue = '无'
                break;
              case 1:
                yValue = '很干'
                break;
              case 2:
                yValue = '干'
                break;
              case 3:
                yValue = '一般'
                break;
              case 4:
                yValue = '湿'
                break;
              case 5:
                yValue = '很湿'
                break;
              default:
                break;
            }
            return  `<span>${this.x}</span><br/><span style="color:${this.series.color}">${this.series.name}</span>: ${yValue}<br/>`    
          }

        },
        xAxis: {
          lineColor: this.color == 'white' ? 'rgba(255,255,255,.2)' : '#e8e8e8',
          labels: {
            overflow: 'justify',
            style: {
              color: this.color,
            },

          },
          title: {
            enabled: false,
          },
          categories: ['中心城区', '渝西地区', '渝东新城', '渝东北', '渝东南'],
        },
        plotOptions: {
          column: {
            pointPadding: 0.2,
            borderWidth: 1
          }
        },
        series: [
          {
            name: '人工上报',
            color:'rgba(0, 82, 217, 1)',
            data: []
          },
          {
            name: '实体监测站',
            color:'rgba(24, 144, 255, 1)',
            data: []
          }
        ]
      },
    }
  },
  watch: {
    dbData: {
      handler(newVal, oldVal) {
        console.log(newVal)
        this.options.series[0].data = newVal.arr1
        this.options.series[1].data = newVal.arr2
        this.initchart()
      },
      deep: true,
      immediate: true
    },
  },
  created() {
    // this.initchart()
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