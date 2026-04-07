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
            // Secondary yAxis
            gridLineWidth: 0,
            title: {
              text: '风速',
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
          }
        ],
        tooltip: {
          shared: true,
        },
        legend: {
          enabled:false,
          layout: 'horizontal',
          align: 'center',
          verticalAlign: 'top',
          backgroundColor:  '#FFFFFF',
        },
        series: [
          {
            name: '风速',
            type: 'spline',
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