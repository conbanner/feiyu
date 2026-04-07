<template>
  <!-- 处理状态统计 -->

  <div :id="idnum" class="charts"></div>
</template>

<script>
var chart
export default {
  props: {
    idnum: String,
    datas: Array,
    title:Number
  },
  data() {
    return {
      options: {
        chart: {
          renderTo: this.idnum,
           spacing: [0,0,0,0],
          backgroundColor: 'transparent',
        },
        legend: {
          itemStyle: { color: 'white' },
          itemHoverStyle: { color: 'white' },
        },
        credits: {
          enabled: false,
        },
        exporting: {
          enabled: false,
        },
        title: {
          floating: true,
          text: '123',
          style: { color: '#262F3E',fontSize:'26px',fontWeight: 700 },
          align: 'center',
        },
        tooltip: {
          enabled: true,
          pointFormat: '{series.name}: <b>{point.percentage:.1f}%</b>',
        },

        plotOptions: {
          pie: {
            borderColor: 'transparent',
            allowPointSelect: false,
            cursor: 'pointer',
            colors: ['#F03009', '#FFE700', '#03E669'],
            dataLabels: {
              enabled: true,
              format: '{point.percentage:.1f} %',
              distance: -20,
              color: 'white',
              style: {},
            },

            showInLegend: false,
          },
        },
        series: [
          {
            type: 'pie',
            innerSize: '60%',
            name: '占比',
            data: [],
          },
        ],
      },
    }
  },
  created() {
    this.initchart()
  },

  watch: {
    datas: {
      handler(newVal, oldVal) {
        this.options.series[0].data = newVal
        this.options.title.text = 1
        this.initchart()
      },
      deep: true,
    },
  },
  methods: {
    initchart() {
      this.$nextTick(() => {
        this.options.series[0].data = this.datas
        this.options.title.text = this.title?this.title:this.datas[0]?this.datas[0].name:null
        chart = new Highcharts.Chart(this.options, function (c) {
          // 图表初始化完毕后的会掉函数
          // 环形图圆心
          var centerY = c.series[0].center[1],
            titleHeight = parseInt(c.title.styles.fontSize)
          // 动态设置标题位置
          c.setTitle({
            y: centerY + titleHeight / 2,
          })
        })
      })
    },
  },
}
</script>

<style scoped lang='less'>
@height: 45px;
.zttj_1 {
  width: 100%;
  height: 100%;
  // background: url(../img/czqktj_1_top.svg) no-repeat;
  // background-size: cover;
  .charts {
    width: 86px;
    height: 86px;
  }
}
</style>