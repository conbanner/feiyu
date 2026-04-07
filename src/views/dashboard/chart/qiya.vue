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
        xAxis:[ 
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
          },],
        
        yAxis:
          [{
            // Primary yAxis
            labels: {
              format: '{value}pa',
              style: {
                color: '#8B8BA7',
              },
            },
            gridLineDashStyle: 'longdash',
            title: {
              text: '气压',
              style: {
                color: '#8B8BA7',
              },
            },
            
          },],
          
        
        tooltip: {
          shared: true,
        },
        legend: {
          layout: 'horizontal',
          align: 'center',
         enabled:false,
          verticalAlign: 'top',
         
          // floating: true,
          backgroundColor:  '#FFFFFF',
        },
        series: [
          
          {
            name: '气压',
            type: 'areaspline',
            color:'#FFC797',
            data: [],
            tooltip: {
              valueSuffix: ' hpa',
            },
            marker: {
              enabled: false,
            },
          }
        ],
      },
    }
  },
  watch: {
    datasbar: {
      handler(newVal, oldVal) {
        this.options.xAxis[0].categories = newVal.label
        this.options.series[0].data = newVal.value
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