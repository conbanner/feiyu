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
          type: 'line',
          renderTo: this.idnum,
          backgroundColor: 'transparent',
          events: {
            load: function () {
              const chart = this;
              let arr = chart.series[0].points
              console.log(arr)
              if(arr[0].category.indexOf(' ')!=-1){
                let target = moment().format('MM/DD HH')+':00'
                const index = arr.findIndex(item => item.category === target);
                
                chart.tooltip.refresh(chart.series[0].points[index]);
              }else{
                let target = moment().format('YYYY-MM-DD')
                const index = arr.findIndex(item => item.category === target);
                
                chart.tooltip.refresh(chart.series[0].points[index]);
              }
              
            }
          }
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
          lineColor:'rgba(255,255,255,.2)',
          style: {
              color: 'white',
            },
          //   labels: {
          //   overflow: 'justify',
          //   style: {
          //     color:'white',
          //   },
          // },
          labels: {
            formatter: function () {
              let date = moment(this.value).format('MM/DD')
              if (this.value.indexOf('-')==-1) {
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
            style: {
              color: 'white',
            },
            overflow: 'justify',
          },
        },

        yAxis:{
          allowDecimals: false,
            // Primary yAxis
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
                color: 'white',
              },
            },
            tickInterval: 1, // Y 轴刻度间隔为 1
          min: 1, // Y 轴最小值
          max: 5, // Y 轴最大值
            gridLineColor:'rgba(255,255,255,.2)',
            // endOnTick: false,
           title: {
            text: undefined,
          },
          },

          
        
        tooltip: {
    formatter: function() {
      let str
      switch (this.y) {
        case 1:
          str='一'
          break;
        case 2:
          str='二'
          break;
          case 3:
          str='三'
          break;
          case 4:
          str='四'
          break;
          case 5:
          str='五'
          break;
        default:
          break;
      }
      return '<b>' + this.x + '</b><br/>' +
        this.series.name + ': ' + str; // 在这里添加单位，比如 '单位'
    }
  },
        legend: {
          enabled: false,
        },
        series: [
          {
            name:'火险等级',
              color: 'rgb(255, 135, 7)',
              data: [1, 2, 3, 5, 4],
              marker: {
                enabled: false,
              },
              // dashStyle: 'shortdot',
              tooltip: {
                // valueSuffix: ' %',
              },
            },
        ],
      },
    }
  },
  watch: {
    datasbar: {
      handler(newVal, oldVal) {
        
        this.options.xAxis.categories = newVal.label
        console.log(newVal.label)
          this.options.series[0].data = newVal.value
          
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