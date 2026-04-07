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
          backgroundColor: 'transparent',
          type: 'column',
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
            height:'10px',
            overflow: 'justify',
            style: {
              color: 'black',
              fontSize:'10px'
            },
          },
          crosshair: true,
          categories: [
            '03/08',
            '03/09',
            '03/10',
            '03/11',
            '03/12',
            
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
              color: 'black',
            },
          },
        },
        tooltip: {
        // head + 每个 point + footer 拼接成完整的 table
            headerFormat: '<span style="font-size:10px">{point.key}</span><table>',
            pointFormat: '<tr><td style="color:{series.color};padding:0">{series.name}: </td>' +
            '<td style="padding:0"><b>{point.y:.1f}</b></td></tr>',
            footerFormat: '</table>',
            shared: true,
            useHTML: true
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
            name: '很湿',
            color: '#2D5BFF',
            data: [4, 10, 1, 6, 2, ],
          },
          {
            name: '湿',
            color:'#DB0000',
            data: [3.9, 4.2, 5.7, 8.5, 11.9],
          },
          {
            name: '一般',
            color:'#6CA7FC',
            data: [1, 4.2, 2, 8.5, 3],
          },
          {
            name: '干',
            color:'#60A6A6',
            data: [1, 4.2, 2, 8.5, 3],
          },
          {
            name: '很干',
            color:'#E9A226',
            data: [1, 4.2, 2, 8.5, 3],
          },
        ],
      },
    }
  },
  // watch: {
  //   datas: {
  //     handler(newVal, oldVal) {
  //       if (newVal.colors) {
  //         this.options.series[0].colors = newVal.colors
  //       }
  //       this.options.xAxis.categories = newVal.label
  //       this.options.series[0].data = newVal.value
  //       this.initchart()
  //     },
  //     deep: true,
  //   },
  // },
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