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
      xylxtjData: [Array, Object],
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
            // spacing: [30, 10, 30, 10],
            backgroundColor: 'transparent',
            type: 'column',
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
            pointFormat: '<span style="color:{series.color}">{series.name}</span>: <b>{point.y}</b>' + '<br/>',
            //:.0f 表示保留 0 位小数，详见教程：https://www.hcharts.cn/docs/basic-labels-string-formatting
            shared: true,
          },
          plotOptions: {
            column: {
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
              color: '#F7A647',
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
      xylxtjData: {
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
