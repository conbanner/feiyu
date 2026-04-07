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
    gfzSevenData: Array,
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
        legend: {
          enabled: false,
          align: 'center',
          verticalAlign: 'top',
          layout: 'horizontal',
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
          categories: ['04-07', '04-08', '04-10', '04-11', '04-12', '04-13', '04-14'],
        },
        yAxis: {
          title: {
            text: '',
          },
          tickInterval: 1, // Y 轴刻度间隔为 1
          min: 0, // Y 轴最小值
          max: 5, // Y 轴最大值
          labels: {
            formatter: function () {
              if (this.value == 0) {
                return '无'
              }else if (this.value == 1) {
                return '很干'
              } else if (this.value == 2) {
                return '干'
              } else if (this.value == 3) {
                return '一般'
              } else if (this.value == 4) {
                return '湿'
              } else if (this.value == 5) {
                return '很湿'
              }
            },
          },
        },
        tooltip: {
          enabled: false,
          pointFormat: '<span style="color:{series.color}">{series.name}</span>: <b>{point.y}</b>' + '<br/>',
          //:.0f 表示保留 0 位小数，详见教程：https://www.hcharts.cn/docs/basic-labels-string-formatting
        },
        plotOptions: {
          spline: {
            marker: {
              enabled: false,
              radius: 4,
              lineColor: '#666666',
              lineWidth: 1,
            },
            states: {
                hover: {
                    enabled: false // 去掉鼠标悬浮时的选中效果
                }
            }
          },
        },
        series: [
          {
            name: '东京',
            color:'#F94144',
            data: [2, 1, 3, 4, 5, 1, 2],
          },
        ],
      },
    }
  },
  watch: {
    gfzSevenData: {
      handler(newVal, oldVal) {
        let arr = []
        let arr1 = []
        newVal.map(item=>{
          arr.push(item.createDay)
          switch (item.wetDryLevel) {
            case '湿':
              arr1.push(4)
              break;
              case '很湿':
              arr1.push(5)
              break;
              case '一般':
              arr1.push(3)
              break;
              case '干':
              arr1.push(2)
              break;
              case '很干':
              arr1.push(1)
              case '无':
              arr1.push(0)
              break;
          
            default:
              break;
          }
        })
        this.options.xAxis.categories = arr
        this.options.series[0].data = arr1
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