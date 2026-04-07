<template>
  <!-- 处理状态统计 -->

  <div :id="idnum" ref="chart" class="containergzl"></div>
</template>

<script>
var chart
export default {
  props: {
    idnum: String,
    leiData: Array,
    title: Number,
  },
  data() {
    return {
      options: {
        chart: {
          polar: true,
          type: 'line',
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
        pane: {
          size: '80%',
        },
        xAxis: {
          categories: ['北风', '东北风', '东风', '东南风', '南风', '西南风','西风','西北风'],
          tickmarkPlacement: 'on',
          lineWidth: 0,
        },
        yAxis: {
          // gridLineInterpolation: 'polygon',
          // lineWidth: 0,
          // min: 0,
        },
        tooltip: {
          shared: true,
          pointFormat: '<span style="color:{series.color}">{series.name}: <b>{point.y}</b><br/>',
        },
        legend: {
          enabled:false,
        },
        series: [
          {
            name: '数量',
            type: 'area',
            color:'#41C542',
            fillColor:'rgba(65, 197, 66,.5)',
            data: [43000, 19000, 60000, 35000, 17000, 10000,12000,20000],
            pointPlacement: 'on',
          },
        ],
      },
    }
  },
  created() {
    this.initchart()
  },

  watch: {
    leiData: {
      handler(newVal, oldVal) {
        this.options.series[0].data = newVal

        // this.options.title.text =  (newVal.sort((a, b) => b.y - a.y))[0].name;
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
        chart = new Highcharts.Chart(this.$refs.chart,this.options)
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