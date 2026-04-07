<template>
  <div style="width: 100%; height: 100%">
    <div class="containergzl" :id="idnum"></div>
  </div>
</template>

<script>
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
        xAxis: [
          {
            categories: [
              '一月',
              '二月',
              '三月',
              '四月',
              '五月',
              '六月',
              '七月',
              '八月',
              '九月',
              '十月',
              '十一月',
              '十二月',
            ],
            crosshair: true,
          },
        ],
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
            // Tertiary yAxis
            gridLineWidth: 0,
            title: {
              text: '湿度',
              style: {
                color: '#FF7600',
              },
            },
            gridLineDashStyle: 'longdash',
            labels: {
              format: '{value} %',
              style: {
                color: '#FF7600',
              },
            },
            opposite: true,
          },
          {
            // Secondary yAxis
            gridLineWidth: 0,
            title: {
              text: '降雨量',
              style: {
                color: '#006AFF',
              },
            },
            gridLineDashStyle: 'longdash',
            labels: {
              format: '{value} mm',
              style: {
                color: '#006AFF',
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
            name: '温度',
            type: 'column',
           
            color:'#CCE1FF',
            data: [],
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
            name: '湿度',
            type: 'spline',
            yAxis: 1,
            color:'#FF7600',
            data: [],
            marker: {
              enabled: false,
            },
            dashStyle: 'shortdot',
            tooltip: {
              valueSuffix: ' %',
            },
          },
          {
            name: '降雨量',
            type: 'spline',
            yAxis: 2,
            color:'#006AFF',
            data: [],
            tooltip: {
              valueSuffix: ' mm',
            },
          },
          
        ],
      },
    }
  },
  watch: {
    datasbar: {
      handler(newVal, oldVal) {
        this.options.xAxis[0].categories = newVal.label
        this.options.series[0].data = newVal.wendu
        this.options.series[1].data = newVal.shidu
        this.options.series[2].data = newVal.yuliang
        this.initchart()
      },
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