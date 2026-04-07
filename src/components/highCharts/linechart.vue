<template>
  <!-- 处理状态统计 -->
  <div style="width: 100%; height: 100%">
    <div class="containergzl" :id="idnum"></div>
  </div>
</template>

<script>
var chart = null
export default {
  props: {
    idnum: String,
    datas: Object,
    color: {
      type: String,
      default: 'white',
    },
  },
  data() {
    return {
      options: {
        chart: {
          renderTo: this.idnum,
          spacing: [30, 10, 30, 10],
          backgroundColor: 'transparent',
          type: 'line',
        },
        credits: {
          enabled: false,
        },
        legend: {
          enabled: false,
          itemStyle: { color: this.color },
          itemHoverStyle: { color: this.color },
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
          labels: {
            overflow: 'justify',
            style: {
              color: this.color,
            },
          },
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
        },
        yAxis: {
          gridLineColor: this.color == 'white' ? 'rgba(255,255,255,.2)' : '#e8e8e8',
          title: {
            text: undefined,
          },
          labels: {
            overflow: 'justify',
            style: {
              color: this.color,
            },
          },
        },
        plotOptions: {
          line: {
            dataLabels: {
              // 开启数据标签
              enabled: false,
            },
            // 关闭鼠标跟踪，对应的提示框、点击事件会失效
            enableMouseTracking: true,
          },
        },
        series: [
          {
            name: '数量',
            color: '#2CD9C5',
            data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          },
          // {
          //   name: '伦敦',
          //   color:'#EF8AFF',
          //   data: [3.9, 4.2, 5.7, 8.5, 11.9, 15.2, 17.0, 16.6, 14.2, 10.3, 6.6, 4.8],
          // },
        ],
      },
    }
  },
  watch: {
    datas: {
      handler(newVal, oldVal) {
        if (newVal.colors) {
          this.options.series[0].colors = newVal.colors
        }
        this.options.xAxis.categories = newVal.label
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
        chart = new Highcharts.Chart(this.options)
      })
    },
  },
}
</script>

<style scoped lang='less'>
@height: 45px;
.containergzl {
  width: 100%;
  height: 100%;
  // height: calc(~'100% - @{height}');
}
</style>