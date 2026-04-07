<template>
  <!-- 处理状态统计 -->
  <div style="width: 100%; height: 100%">
    <div class="containergzl" :id="idnum"></div>
  </div>
</template>

<script>
var chart = null
import moment from 'moment'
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
          spacing: [10, 10, 10, 10],
          backgroundColor: 'transparent',
          type: 'areaspline',
          events: {
            load: function () {
              const chart = this;
              let arr = chart.series[0].points
              if(arr[0].category.indexOf(' ')!=-1){
                let target = moment().format('MM/DD HH')+':00'
                const index = arr.findIndex(item => item.category === target);
                
                chart.tooltip.refresh(chart.series[0].points[index]);
              }else{
                let target = moment().format('MM-DD')
                const index = arr.findIndex(item => item.category === target);
                
                chart.tooltip.refresh(chart.series[0].points[index]);
              }
              
            }
          }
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
          lineColor:'rgba(255,255,255,.2)',
          categories: [
            
          ],
        },
        yAxis: {
          allowDecimals: false,
          
          gridLineColor:'rgba(255,255,255,.2)',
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
          areaspline: {
            fillOpacity: 0.5
          }
        },
         tooltip: {
    formatter: function() {
      return '<b>' + this.x + '</b><br/>' +
        this.series.name + ': ' + this.y + ' %'; // 在这里添加单位，比如 '单位'
    }
  },
        series: [
          {
            name: '可燃物含水率',
            color: 'rgb(114, 223, 255)',
            data: [0, 0, 10, 0, 1, 2, 3, 8, 4, 0, 20, 5, 6, 2, 0, 0, 0],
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
      immediate:true,
      deep:true,
      handler(newVal, oldVal) {
        console.log(newVal)
        if (newVal.colors) {
          this.options.series[0].color = newVal.colors
        }
        if (newVal.name) {
          this.options.series[0].name = newVal.name
        }
        this.options.xAxis.categories = newVal.label
        this.options.series[0].data = newVal.value
        this.initchart()
      },
    },
  },
  created() {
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