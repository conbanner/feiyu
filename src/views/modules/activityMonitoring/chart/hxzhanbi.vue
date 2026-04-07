<template>
  <!-- 处理状态统计 -->

  <div :id="idnum" class="containergzl"></div>
</template>

<script>
var chart
export default {
  props: {
    idnum: String,
    huanData: Object,
    title: Number,
  },
  data() {
    return {
      options: {
        chart: {
          renderTo: this.idnum,
          spacing: [10, 0, 10, 0],
          backgroundColor: 'transparent',
        },
        legend: {
          align: 'center',
          verticalAlign: 'bottom',
          layout: 'horizontal',
        },
        credits: {
          enabled: false,
        },
        exporting: {
          enabled: false,
        },
        title: {
          floating: true,
          text: '',
          style: { color: '#262F3E', fontSize: '26px', fontWeight: 700 },
          align: 'center',
        },
        tooltip: {
          pointFormat: '{series.name}: <b>{point.percentage:.1f}%</b>',
        },
        plotOptions: {
          pie: {
            allowPointSelect: true,
            cursor: 'pointer',
            dataLabels: {
              enabled: false,
              format: '<b>{point.name}</b>: {point.percentage:.1f} %',
              style: {
                color: (Highcharts.theme && Highcharts.theme.contrastTextColor) || 'black',
              },
            },
            showInLegend: true,
          },
        },
        series: [
          {
            type: 'pie',
            innerSize: '60%',
            name: '所占比重',
            data: [
              { name: '重大活动', color: '#147AD6', y: 45.0 },
              { name: '重大事件', color: '#79D2DE', y: 45.0 },
              { name: '其他', color: '#EC6666', y: 45.0},
            ],
          },
        ],
      },
    }
  },
  created() {
    this.initchart()
  },

  watch: {
    huanData: {
      handler(newVal, oldVal) {
        this.options.series[0].data[0].y = newVal.重大活动
        this.options.series[0].data[1].y = newVal.重大事件
        this.options.series[0].data[2].y = newVal.其他
        this.options.title.text = newVal.total
        this.initchart()
      },
      immediate: true,
      deep: true,
    },
  },
  methods: {
    initchart() {
      this.$nextTick(() => {
        // this.options.series[0].data = this.datas
        // this.options.title.text = '很干'
        chart = new Highcharts.Chart(this.options, function (c) {
          // 图表初始化完毕后的会掉函数
          // 环形图圆心
          var centerY = c.series[0].center[1],
            titleHeight = parseInt(c.title.styles.fontSize)
          // 动态设置标题位置
          c.setTitle({
            y: centerY + titleHeight / 2 ,
          })
        })
      })
    },
  },
}
</script>

<style scoped lang='less'>
.containergzl {
  width: 100%;
  height: 100%;
}
</style>