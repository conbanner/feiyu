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
          // spacing: [30, 10, 30, 10],
          backgroundColor: 'transparent',
          type: 'bar',
        },
        legend: {
          enabled:false,
          align: 'center',
          verticalAlign: 'bottom',
          layout: 'horizontal',
          itemStyle: {
            color: 'white',
          },
          itemHoverStyle: {
            color: 'white', // 设置图例悬浮时的颜色
          },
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
          labels: {
            style: {
              color: 'white', // 设置x轴字体的颜色
            },
          },
           gridLineColor: 'rgba(255, 255, 255, 0.1)'
        },
        yAxis: {
          min: 0,
          title: {
            enabled: false,
          },
          labels: {
            style: {
              color: 'white', // 设置x轴字体的颜色
            },
          },
           gridLineColor: 'rgba(255, 255, 255, 0.1)'
        },
        // tooltip: {
        //   pointFormat: '<span style="color:{series.color}">{series.name}</span>: <b>{point.y}</b>' + '<br/>',
        //   //:.0f 表示保留 0 位小数，详见教程：https://www.hcharts.cn/docs/basic-labels-string-formatting
        //   shared: true,
        // },
        plotOptions: {
          series: {
            stacking: 'normal',
            borderRadius: 0,
            borderWidth: 0,
            dataLabels: {
              color: '#fff',
              enabled: true,
              style:{
                fontSize: '12px'
              }
            },
          },
        },
        series: [
          {
            name: '很干',
            color: '#DB0000',
            data: [5, 3, 4, 7, 2],
            tooltip: {
              followPointer: true,
            },
          },
          {
            name: '干',
            color: '#E9A226',
            data: [2, 2, 3, 2, 1],
            tooltip: {
              followPointer: true,
            },
          },
          {
            name: '一般',
            color: '#2D5BFF',
            data: [3, 4, 4, 2, 5],
            tooltip: {
              followPointer: true,
            },
          },
          {
            name: '湿',
            color: '#60A6A6',
            data: [3, 4, 4, 2, 5],
            tooltip: {
              followPointer: true,
            },
          },
          {
            name: '很湿',
            color: '#6CA7FC',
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
        this.options.series[0].data = newVal.很干
        this.options.series[1].data = newVal.干
        this.options.series[2].data = newVal.一般
        this.options.series[3].data = newVal.湿
        this.options.series[4].data = newVal.很湿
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