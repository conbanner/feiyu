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
    datasbar: Object,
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
    tihuan:{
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

        yAxis: {
          visible: false,
          gridLineColor: 'transparent',
          min: 0,
          title: {
            enabled: false,
          },
          // title: {

          //   text: '人口总量 (百万)',
          //   align: 'high',
          // },
          labels: {
            overflow: 'justify',
            style: {
              color: this.color,
            },
          },
        },
        tooltip: {
          enabled: true,
        },
        xAxis: {
          lineColor: this.color == 'white' ? 'rgba(255,255,255,.2)' : '#e8e8e8',
          labels: {
            overflow: 'justify',
            style: {
              color: this.color,
            },
          },
          title: {
            enabled: false,
          },
          categories: ['a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'a7', 'a8'],
        },
        series: [
          {
            name: '占比',
            type: 'column',
            colorByPoint: true,
            borderColor: 'transparent',
            colors: ['#2CD9C5', '#EF8AFF', '#38A65F', '#826AF9', '#FF6C40', '#2D99FF', '#BF268A', '#FFE700'],
            data: [],
            showInLegend: false,
            dataLabels: {
              enabled: true,
              color: 'white',
              style: {},
            },
          },
        ],
      },
    }
  },
  watch: {
    datasbar: {
      handler(newVal, oldVal) {
        if (newVal.colors) {
          this.options.series[0].colors = newVal.colors
        }
        this.options.xAxis.categories = newVal.label
        if(!this.tihuan){
          console.log(1231231,this.tihuan)
          this.options.series[0].data = newVal.value
        }else{
          this.options.series = newVal.value
          
        }
        this.initchart()
      },
      deep: true,
    },
  },
  created() {
    this.initchart()
    console.log(123123111111,this.tihuan)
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