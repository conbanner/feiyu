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
    duidieData: Object,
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
          // spacing: [10, 30, 30,30],
          backgroundColor: 'transparent',
          type: 'column',
          inverted: false,
        },
        legend: {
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
          categories: ['中心城区', '渝西地区', '渝东新城', '渝东北', '渝东南'],
        },
        yAxis: {
          min: 0,                // 最小值 0%
    max: 100,              // 最大值 100%
    tickPositions: [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100],
    // tickInterval: 10,      // 刻度间隔 10%
    endOnTick: false,  // 防止自动调整
    startOnTick: false , // 防止自动调整
    labels: {
        format: '{value}%' // 显示百分比符号
    },
    title: {
            enabled: false,
          },
        },
        tooltip: {
        pointFormat: '<span style="color:{series.color}">{series.name}</span>' +
            ': ({point.percentage:.0f}%)<br/>',
        shared: true
    },
        plotOptions: {
          column: {
            borderRadius: 0,
            borderWidth: 0,
            stacking: 'percent',
            dataLabels: {
              color: '#fff',
              enabled: true,
              
              format: '{point.percentage:.0f}%',
              style:{
                fontSize: '12px'
              }
            },
          },
        },
        series: [
          {
            name: '0~10%',
            color: 'rgba(219, 0, 0, 1)',
            data: [5, 3, 4, 7, 2],
            tooltip: {
              followPointer: true,
            },
          },
          {
            name: '11~20%',
            color: 'rgba(233, 162, 38, 1)',
            data: [2, 2, 3, 2, 1],
            tooltip: {
              followPointer: true,
            },
          },
          {
            name: '21~30%',
            color: 'rgba(45, 91, 255, 1)',
            data: [3, 4, 4, 2, 5],
            tooltip: {
              followPointer: true,
            },
          },
          {
            name: '31~40%',
            color: 'rgba(96, 166, 166, 1)',
            data: [3, 4, 4, 2, 5],
            tooltip: {
              followPointer: true,
            },
          },
          {
            name: '>40%',
            color: 'rgba(108, 167, 252, 1)',
            data: [3, 4, 4, 2, 5],
            tooltip: {
              followPointer: true,
            },
          },
        ],
      },
    }
  },
  watch: {
    duidieData: {
      handler(newVal, oldVal) {
          this.options.series[0].data = newVal[1]
          this.options.series[1].data = newVal[2]
          this.options.series[2].data = newVal[3]
          this.options.series[3].data = newVal[4]
          this.options.series[4].data = newVal[5]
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