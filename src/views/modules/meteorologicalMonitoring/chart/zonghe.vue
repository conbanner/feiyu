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
        xAxis: 
          {
            categories: [
              '一月',
              '二月',
              '三月',
              '四月',
              '五月',
            ],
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
              } else{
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
            title: {
              text: '可燃物含水率',
              style: {
                color: '#8B8BA7',
              },
            },
            gridLineDashStyle: 'longdash',
            labels: {
              format: '{value} %',
              style: {
                color: '#8B8BA7',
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
          backgroundColor:  '#FFFFFF',
        },
        series: [
          {
            name: '最高温度',
            type: 'spline',
            visible:true,
            color:'#F94144',
            data: [1,2,3,4,5],
            tooltip: {
              valueSuffix: ' ℃',
            },
            states:{
              hover:{
                color:'#F94144'
              }
            }
          },
          {
            name: '最低温度',
            type: 'spline',
            visible:true,
            color:'#60A6A6',
            data: [11,4,3,2,1],
            tooltip: {
              valueSuffix: ' ℃',
            },
            states:{
              hover:{
                color:'#CCE1FF'
              }
            }
          },
          {
            name: '温度',
            type: 'spline',
            color:'#F94144',
            data: [1,2,3,4,5],
            visible:false,
            tooltip: {
              valueSuffix: ' ℃',
            },
            states:{
              hover:{
                color:'#F94144'
              }
            }
          },
          {
            name: '降雨量',
            type: 'column',
            visible:true,
            yAxis: 1,
            color:'rgba(108, 167, 252,.5)',
            data: [3,2,4,5,1],
            tooltip: {
              valueSuffix: ' mm',
            },
          },
          {
            name: '可燃物含水率',
            type: 'spline',
            visible:true,
            yAxis: 2,
            color:'#E9A226',
            data: [1,1,1,5,2],
            marker: {
              enabled: false,
            },
            // dashStyle: 'shortdot',
            tooltip: {
              valueSuffix: ' %',
            },
          },
          
          
        ],
      },
    }
  },
  watch: {
    datasbar: {
      handler(newVal, oldVal) {
        // console.log('数据改变:'+JSON.stringify(newVal))
        switch (newVal.type) {
          case '5':{
            // console.log('555:')
            // 使用示例
            this.toggleMultipleSeries(['温度'], false); // 隐藏温度
            this.toggleMultipleSeries(['最高温度', '最低温度'], true);
            break
          }
          case '6':{
            // console.log('666:')
            // 使用示例
            this.toggleMultipleSeries(['温度'], false); // 隐藏温度
            this.toggleMultipleSeries(['最高温度', '最低温度'], true);
            break
          }
          default:{
            console.log('其他')
            this.toggleMultipleSeries(['最高温度', '最低温度'], false);
            this.toggleMultipleSeries(['温度'], true);
          }
        }

        this.options.xAxis.categories = newVal.label
        this.options.series[0].data = newVal.maxwendu
        this.options.series[1].data = newVal.minwendu
        this.options.series[2].data = newVal.curwendu
        this.options.series[3].data = newVal.yuliang
        this.options.series[4].data = newVal.hsl

        this.initchart()
      },
      immediate:true,
      deep: true,
    },
  },
  created() {
    // this.initchart()
  },
  methods: {
    toggleMultipleSeries(seriesNames, visible) {
      seriesNames.forEach(name => {
        const series = this.options.series.find(s => s.name === name);
        console.log(series)

        if (series) {
          series.visible = visible
          // series.setVisible(
          //   typeof visible !== 'undefined' ? visible : !series.visible,
          //   false
          // );
        }
      });
      // myChart.redraw();
    },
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