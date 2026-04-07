<template>
  <!-- 设备在线统计 -->
  <div :id="idnum" class="containergzl"></div>
</template>

<script>
var chart
export default {
  props: {
    idnum: String,
    leftData: Object,
    title: Number,
  },
  data() {
    return {
      options: {
        chart: {
          renderTo: this.idnum,
          spacing: [80, 20, 0, 20],
          backgroundColor: 'transparent',
          type: 'bar',
          inverted: false,
        },
        credits: {
          enabled: false,
        },
        exporting: {
          enabled: false,
        },
        accessibility: {
          enabled: false,
        },
        xAxis: {
          lineWidth: 0, // 隐藏轴线
          gridLineWidth: 0, // 隐藏网格线
          categories: ['设备状态'],
          title: {
            text: '' // 隐藏 X 轴标题
          },
          labels: {
            enabled: false // 隐藏 X 轴标签
          },
        },
        yAxis: {
          //visible: false, // 隐藏 Y 轴
          lineWidth: 0, // 隐藏轴线
          gridLineWidth: 0, // 隐藏网格线
          title: {
            text: '' // 隐藏 Y 轴标题
          },
          labels: {
            enabled: false // 隐藏 Y 轴标签
          },
          stackLabels: {
            enabled: false,
            format: '{total}%' // 显示堆叠条形图的总百分比
          }
        },
        // legend: {
        //   align: 'center',
        //   verticalAlign: 'bottom',
        //   layout: 'horizontal',
        // },
        legend:false,
        title:false,
        plotOptions: {
          bar: {
            stacking: 'percent', // 启用百分比堆叠
            pointWidth: 10, // 设置柱状图宽度
            //borderRadius: 5,
            dataLabels: {
              enabled: true,
              // format:'{point.percentage:.0f}%', // 显示每个部分的百分比（取整）
              formatter: function () {
                // 在提示框中显示设备个数和设备率
                return `${this.series.name}: ${this.point.y}%`;
              }, // 显示设备率和名称
              style: {
                fontSize: '12px',
                textOutline: 'none', // 去掉字体的黑色边框
                //color: '#000000', // 数据标签颜色
                // fontWeight: 'bold'
              }
            }
          }
        },
        tooltip: {
          formatter: function () {
            // 在提示框中显示设备个数和设备率
            return `${this.series.name}<br>数量: ${this.point.count}<br>${this.series.name}: ${this.point.y}%`;
          },
        },
        series: [
          {
            name: '未完成区域',
            data: [{
            count:this.leftData.online,
            y:this.leftData.perOff
          }], // 离线率放在后面
            color: '#FF0000', // 离线率的颜色
            borderRadius: 5,
            dataLabels: {
              style: {
                color: '#FF0000', // 红色字体
              },
              backgroundColor: '#FFCCCC', // 浅红色背景
              borderRadius: 5, // 背景圆角
              y: -25, // 向上偏移
              x: 10, // 向右偏移
              align: 'right', // 右对齐
              padding: 5, // 内边距
              borderWidth: 0, // 去掉背景边框
            },
        }, {
            name: '完成区域',
            data: [{
              count:this.leftData.online,
              y:this.leftData.perOn
            }], // 在线率放在前面
            color: '#389E0D', // 在线率的颜色
            borderRadius: 5,
            dataLabels: {
              style: {
                color: '#389E0D', // 绿色字体
              },
              backgroundColor: '#D9F7BE', // 浅绿色背景
              borderRadius: 5, // 背景圆角
              y: -25, // 向上偏移
              x: -10, // 向左偏移
              align: 'left', // 左对齐
              padding: 5, // 内边距
              borderWidth: 0, // 去掉背景边框
            },
        }],
      },
    }
  },
  created() {
    this.initchart()
  },
  // mounted() {
  //   this.initchart()
  // },
  watch: {
    leftData: {
      handler(newVal, oldVal) {
        console.log('数据变化'+JSON.stringify(newVal))
        // this.options.series[0].data.count = newVal.offline
        // this.options.series[0].data.y = newVal.perOff
        // this.options.series[1].data.count = newVal.online
        // this.options.series[1].data.y = newVal.perOn
        // this.options.title.text = newVal.total
        this.updateChart(newVal)

      },
      immediate: true,
      deep: true,
    },
  },
  methods: {
    initchart() {
      this.$nextTick(() => {
        console.log('初始化图表')
        // this.options.series[0].data = this.datas
        // this.options.title.text = '很干'
        chart = new Highcharts.Chart(this.options, function (c) {
          console.log('series.date 0: '+JSON.stringify(this.options.series[0].data))
          console.log('series.date 1: '+JSON.stringify(this.options.series[1].data))

        })
      })
    },
    updateChart(newVal) {
      if (chart) {
        // 更新离线率数据
        chart.series[0].setData([
          {
            y: newVal.perOff, // 离线率
            count: newVal.offline, // 离线设备个数
            name: '离线率', // 数据标签名称
          },
        ]);
        // 更新在线率数据
        chart.series[1].setData([
          {
            y: newVal.perOn, // 在线率
            count: newVal.online, // 在线设备个数
            name: '在线率', // 数据标签名称
          },
        ]);
        // 更新标题
        //chart.setTitle({ text: newVal.total.toString() });
        console.log('series.date 0: '+JSON.stringify(this.options.series[0].data))
        console.log('series.date 1: '+JSON.stringify(this.options.series[1].data))
        chart.redraw();
      } else {
        console.error('Highcharts 实例未初始化');
        this.initchart()
      }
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