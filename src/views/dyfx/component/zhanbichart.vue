<template>
  <div :id="idnum" class="containergzl"></div>
</template>

<script>
import { getAction } from '@/api/manage'
var chart

export default {
  props: {
    idnum: String,
    duidieData: Array, // 添加这个属性用于接收数据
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
          pointFormat: '{series.name}: <b>{point.y} 次 ({point.percentage:.1f}%)</b>',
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
            showInLegend: true
          },
        },
        series: [
          {
            type: 'pie',
            innerSize: '60%',
            name: '所占比重',
            data: [] // 初始化为空数组
          },
        ],
      },
      chartData: [] // 存储从接口获取的数据
    }
  },
  created() {
    this.initchart()
  },
  mounted() {
    // 组件挂载后获取数据
    this.fetchChartData()
  },
  watch: {
    chartData: {
      handler(newVal) {
        // 当数据更新时，重新渲染图表
        if (chart && newVal.length > 0) {
          chart.series[0].setData(newVal)
        }
      },
      immediate: true,
      deep: true,
    },
    duidieData: {
      handler(newVal) {
        // 如果父组件传递了数据，也使用它
        if (newVal && newVal.length > 0) {
          this.processChartData(newVal)
        }
      },
      immediate: true,
      deep: true,
    },
  },
  methods: {
    initchart() {
      this.$nextTick(() => {
        chart = new Highcharts.Chart(this.options, function (c) {
          // 环形图圆心
          var centerY = c.series[0].center[1],
            titleHeight = parseInt(c.title.styles.fontSize)
          // 动态设置标题位置
          c.setTitle({
            y: centerY + titleHeight / 2 + 30,
          })
        })
      })
    },
    
    // 获取图表数据
    async fetchChartData() {
      try {
        const res = await getAction('/fgfws-factor-module/externalApiCalls/externalApiCalls/list', {})
        if (res.success) {
          const records = res.result.records || res.result || []
          this.processChartData(records)
        } else {
          console.error('获取图表数据失败:', res.message)
        }
      } catch (error) {
        console.error('获取图表数据出错:', error)
      }
    },
    
    // 处理图表数据
    processChartData(records) {
      if (!records || records.length === 0) return
      
      // 按照接口名称和调用次数构建图表数据
      const chartData = records.map((item, index) => {
        // 定义颜色数组，循环使用
        const colors = [
          'rgba(45, 91, 255, 1)',
          'rgba(96, 166, 166, 1)',
          'rgba(108, 167, 252, 1)',
          'rgba(233, 162, 38, 1)',
          'rgba(156, 39, 176, 1)',
          'rgba(33, 150, 243, 1)',
          'rgba(0, 188, 212, 1)',
          'rgba(139, 195, 74, 1)'
        ]
        
        return {
          name: item.apiName || `接口${index + 1}`,
          y: item.dailyCallCount || 0,
          color: colors[index % colors.length]
        }
      })
      
      this.chartData = chartData
    }
  },
}
</script>

<style scoped lang='less'>
.containergzl {
  width: 100%;
  height: 100%;
}
</style>