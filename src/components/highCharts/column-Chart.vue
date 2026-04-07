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
    datas: Array,
  },
  data() {
    return {
      options: {
        chart: {
          renderTo: this.idnum,
          spacing: [30, 10, 30, 10],
          backgroundColor: 'transparent',
          type: 'variablepie',
        },
        credits: {
          enabled: false,
        },
        legend: {
          itemStyle: { color: 'white' },
          itemHoverStyle: { color: 'white' },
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
        tooltip: {
          headerFormat: '',
          pointFormat:
            '<span style="color:{point.color}">\u25CF</span> <b> {point.name}</b><br/>' + '数量: <b>{point.y}</b><br/>',
        },
        plotOptions: {
          variablepie: {
            borderColor: 'transparent',
            allowPointSelect: false,
            cursor: 'pointer',
            colors: ['#826AF9', '#FF7600', '#03E669'],
            dataLabels: {
              enabled: true,
              format: '<b>{point.name}</b>: {point.percentage:.1f} %',
              color: 'white',
              style: {},
            },
            point: {
              events: {
                //       mouseOver: function(e) {  // 鼠标滑过时动态更新标题
                // 	// 标题更新函数，API 地址：https://api.hcharts.cn/highcharts#Chart.setTitle
                // 	chart.setTitle({
                // 		text: e.target.name+ '\t'+ e.target.y
                // 	});
                // }
              },
            },
            showInLegend: false,
          },
        },
        series: [
          {
            minPointSize: 10,
            innerSize: '20%',
            zMin: 0,
            name: 'countries',
            data: [],
          },
        ],
      },
    }
  },
  watch: {
    datas: {
      handler(newVal, oldVal) {
        this.options.series[0].data = newVal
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
  height: calc(~'100% - @{height}');
}
</style>