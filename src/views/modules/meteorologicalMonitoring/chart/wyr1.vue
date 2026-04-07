<template>
    <!-- 处理状态统计 -->

    <div :id="idnum" class="containergzl"></div>
</template>

<script>
  var chart
  export default {
    props: {
      idnum: String,
      huanData: Array,
      title: Number,
    },
    data() {
      return {
        options: {
          chart: {
            renderTo: this.idnum,
            type: 'column',
            spacing: [10, 0, 10, 20],
            backgroundColor: 'transparent',
            scrollablePlotArea: {
              minWidth: 570, // 设置最小可视区域宽度，根据数据量和显示需求调整
              scrollPositionX: 0 // 初始滚动位置
            }
          },
          legend: {
            align: 'center',
            verticalAlign: 'top',
            layout: 'horizontal',
            enabled: true, // 根据需要启用或禁用图例
            symbolWidth: 0, // 将图例标记宽度设置为0
            symbolHeight: 0, // 将图例标记高度设置为0
          },
          credits: {
            enabled: false,
          },
          exporting: {
            enabled: false,
          },
          title: {
            text: '',
            style: { color: '#262F3E', fontSize: '26px', fontWeight: 700 },
            align: 'center',
          },
          tooltip: {
            pointFormat: '{series.name}: <b>{point.y}</b>',
          },
          xAxis: {
            type: 'category',
            categories: ['A', 'B', 'C', 'D'], // 示例类别
            rotation: -45, // 旋转标签以避免重叠
            title: {
              text: '',
            },
            scrollbar: {
              enabled: true // 启用x轴滚动条
            }
          },
          yAxis: {
            min: 0,
            title: {
              text: '',
            },
          },
          plotOptions: {
            column: {
              dataLabels: {
                enabled: true, // 启用数据标签
                inside: true,  // 将标签放置在柱体内部
                verticalAlign: 'middle', // 垂直居中
                format: '{point.y}', // 显示y值
                style: {
                  fontSize: '12px', // 可以根据需要调整字体大小
                  color: 'black', // 标签颜色
                  textOutline: false, // 禁用文本轮廓（可选）
                },
              },
              borderRadius: 5, // 可选：为柱体添加圆角
            },
          },
          series: [
            {
              name: '',
              data: [], // 示例数据
            },
          ],
        }
      }
    },
    created() {
      this.initchart()
    },

    watch: {
      huanData: {
        handler(newVal, oldVal) {
          console.log(',,,,,,,,,,',newVal)
          newVal.map(item=>{
            this.options.series[0].data.push(item.y)
            this.options.xAxis.categories.push(item.name)
          })
          this.options.series[0].data = newVal
          // this.options.title.text =  (newVal.sort((a, b) => b.y - a.y))[0].name;
          this.initchart()
        },
        immediate:true,
        deep: true,
      },
    },
    methods: {
      initchart() {
        this.$nextTick(() => {
          // this.options.series[0].data = this.datas
          // this.options.title.text = '很干'
          chart = new Highcharts.Chart(this.options, function (c) {
            // // 图表初始化完毕后的会掉函数
            // // 环形图圆心
            // var centerY = c.series[0].center[1],
            //   titleHeight = parseInt(c.title.styles.fontSize)
            // // 动态设置标题位置
            // c.setTitle({
            //   y: centerY + titleHeight / 2 + 30,
            // })
          })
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
