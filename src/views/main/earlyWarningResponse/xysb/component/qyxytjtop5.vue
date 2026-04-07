<template>
    <div style="width: 100%; height: 100%">
        <div class="containergzl" :id="idnum"></div>
    </div>
</template>

<script>
  export default {
    name: 'qyxytjtop5',
    props: {
      idnum: String,
      qyxyTop5Data: [Array, Object],
      inverted: {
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
            type: 'bar',
            inverted: false,
          },
          legend: {
            align: 'center',
            verticalAlign: 'top',
            layout: 'horizontal',
            enabled: false,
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
            categories: [],
          },
          yAxis: {
            min: 0,
            title: {
              enabled: false,
            },
          },
          tooltip: {
            pointFormat: '<span >条数</span>: <b style="color:{series.color}">{point.y}</b>' + '<br/>',
            //:.0f 表示保留 0 位小数，详见教程：https://www.hcharts.cn/docs/basic-labels-string-formatting
            shared: true,
          },
          plotOptions: {
            bar: {
              borderRadius: 0,
              borderWidth: 0,
              // stacking: 'percent',
              dataLabels: {
                color: '#000',
                enabled: true,
                style:{
                  fontSize: '14px'
                }
              },
            },
          },
          series: [
            {
              name: '条',
              color: '#2D5BFF',
              data: [],
              tooltip: {
                followPointer: true,
              },
            },
          ],
        },
      }
    },
    watch: {
      qyxyTop5Data: {
        handler(newVal, oldVal) {
          this.options.xAxis.categories = newVal.label
          this.options.series[0].data = newVal.value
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
    .containergzl {
        width: 100%;
        height: 100%;
    }
</style>
