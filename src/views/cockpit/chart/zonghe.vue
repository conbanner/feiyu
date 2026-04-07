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
            style: {
              color: 'white', // 设置x轴字体的颜色
            },
          },
          },
        
        yAxis: 
          
          {
            // Tertiary yAxis
            gridLineWidth: 0,
            title: {
              text: '',
              style: {
                color: '#8B8BA7',
              },
            },
            gridLineDashStyle: 'longdash',
            labels: {
              format: '{value} %',
              style: {
                color: 'white',
              },
            },
            gridLineColor: 'rgba(255, 255, 255, 0.1)'
          },
          
        tooltip: {
          shared: true,
        },
        legend: {
          enabled:false,
          layout: 'horizontal',
          align: 'center',
         
          verticalAlign: 'bottom',
         itemStyle: {
            color: 'white',
          },
          itemHoverStyle: {
            color: 'white', // 设置图例悬浮时的颜色
          },
        },
        series: [
          
          
          {
            name: '可燃物含水率',
            type: 'spline',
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
        this.options.xAxis.categories = newVal.label
        // this.options.series[0].data = newVal.maxwendu
        // this.options.series[1].data = newVal.minwendu
        // this.options.series[2].data = newVal.yuliang
        this.options.series[0].data = newVal.hsl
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