<template>
  <!-- 处理数据 -->
  <div style="width: 100%; height: 100%">
    <div class="containergzl" :id="idnum"></div>
  </div>
</template>

<script>
import moment from 'moment'
export default {
  props: {
    idnum: String,
    quxainData: Object,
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
    tihuan: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      options: {
        chart: {
          renderTo: this.idnum,
          spacing: [10, 30, 30, 30],
          backgroundColor: 'transparent',
          type: 'spline',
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
        legend: {
          enabled: true,
          align: 'center',
          verticalAlign: 'top',
          layout: 'horizontal',
        },
        yAxis: {
          labels: {
            overflow: 'justify',
            style: {
              color: this.color,
            },
          },
           title: {
            enabled: false,
          },
        },
        tooltip: {
          pointFormat: '<span style="color:{series.color}">{series.name}</span>' +
            ': <b>{point.y}</b> <br/>',
          crosshairs: true,
          shared: true,
        },
        plotOptions: {
          spline: {
            lineWidth: 3, // 加粗线条
            marker: {
              radius: 4,
              lineWidth: 0,
               states: {
                hover: {
                  enabled: true,
                  radius: 6,
                  lineWidth: 0, // 悬停时也保持实心
                }
              }
            }
          },
        },
        xAxis: {
          labels: {
            step: 1,
            staggerLines: 1
          },
          title: {
            enabled: false,
          },
          categories: ['0:00','1:00','2:00', '3:00', '4:00','5:00','6:00','7:00','8:00', '9:00','10:00','11:00', '12:00','13:00','14:00', '15:00','16:00','17:00', '18:00','19:00','20:00', '21:00','22:00','23:00',],
           // 间隔为3，数据点为每小时一个
          tickInterval: 3,
          // 确保显示所有数据点
          minTickInterval: 1
        },
        series: [
          {
            name: 'toEmergency',
            color: 'rgba(45, 91, 255, 1)',
            data: this.generateRandomData(24,40, 350),
            tooltip: {
              followPointer: true,
            },
            marker: {
              symbol: 'circle',
              lineColor: 'rgba(45, 91, 255, 1)',
              fillColor: 'rgba(45, 91, 255, 1)',
            },
          },
          {
            name: 'monitorAdd',
            color: 'rgba(96, 166, 166, 1)',
            data: this.generateRandomData(24, 40, 350),
            tooltip: {
              followPointer: true,
            },
            marker: {
              symbol: 'circle',
              lineColor: 'rgba(96, 166, 166, 1)',
              fillColor: 'rgba(96, 166, 166, 1)',
            },
          },
          {
            name: 'addByYugen',
            color: 'rgba(108, 167, 252, 1)',
            data: this.generateRandomData(24, 40, 350),
            tooltip: {
              followPointer: true,
            },
            marker: {
              symbol: 'circle',
              lineColor: 'rgba(108, 167, 252, 1)',
              fillColor: 'rgba(108, 167, 252, 1)',
            },
          },
          {
            name: 'addWater',
            color: 'rgba(233, 162, 38, 1)',
            data:this.generateRandomData(24, 40, 350),
            tooltip: {
              followPointer: true,
            },
            marker: {
              symbol: 'circle',
              lineColor: 'rgba(233, 162, 38, 1)',
              fillColor: 'rgba(233, 162, 38, 1',
            },
          },
        ],
      },
    }
  },
  watch: {
    quxainData: {
      handler(newVal, oldVal) {
      },
      immediate: true,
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
      // 生成指定数量和范围的随机数据
    generateRandomData(count, min, max) {
      const data = [];
      for (let i = 0; i < count; i++) {
        // 生成 min 到 max 之间的随机整数
        const randomValue = Math.floor(Math.random() * (max - min + 1)) + min;
        data.push(randomValue);
      }
      return data;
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