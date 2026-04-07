<template>
  <div :id="idnum" class="container-vertical-bar"></div>
</template>

<script>
export default {
  props: {
    idnum: String,
    data: Array, 
    title: String
  },
  data() {
    return {
      chart: null,
      options: {
        chart: {
          renderTo: this.idnum,
          type: 'column',
          spacing: [10, 0, 10, 20], 
          backgroundColor: 'transparent',
          scrollablePlotArea: {
            // minWidth: 70, 
            scrollPositionX: 0
          },
          events: {
            resize: function() {
              this.reflow();
            }
          }
        },
        legend: { enabled: false },
        credits: { enabled: false },
        exporting: { enabled: false },
        title: {
          text: '',
          style: { 
            fontSize: '16px', 
            color: '#333',
            fontWeight: 600 
          }
        },
        tooltip: {
          formatter: function() {
            return `<b>${this.x}</b><br/>报警数量: ${this.y} 次`;
          },
          backgroundColor: 'rgba(255,255,255,0.9)',
          borderColor: '#ddd',
          style: { color: '#333' }
        },
        xAxis: {
          categories: [],
          rotation: -45, // 统一倾斜角度：-45°（与第一个图表一致）
          title: { text: '' },
          labels: {
            rotation: -45, // 与xAxis.rotation保持一致，确保倾斜角度统一
            style: { 
              fontSize: '11px', // 统一字体大小：11px 
              fontStyle: 'normal', // 禁用斜体
              whiteSpace: 'nowrap' // 防止标签换行导致显示差异
            }
          },
          scrollbar: { 
            enabled: true,
            height: 10
          },
          // 允许X轴自动调整刻度间隔
          tickInterval: null,
        //   tickPixelInterval: 80 // 控制标签间隔像素
        },
        yAxis: {
          min: 0,
          title: { text: '' },
          gridLineWidth: 1,
          gridLineColor: '#f0f0f0'
        },
        plotOptions: {
          column: {
            dataLabels: { 
              enabled: true,
              format: '{point.y}',
              style: { fontSize: '11px' }
            },
            borderRadius: 4,
            pointPadding: 0.05, // 柱体之间的内部间距
            groupPadding: 0.05, // 组之间的间距
            borderWidth: 0 // 去除边框
          }
        },
        series: [{
          name: '报警数量',
          data: []
        }]
      }
    };
  },
  watch: {
    data: {
      handler(newVal) {
        this.updateChart(newVal);
      },
      immediate: true,
      deep: true
    },
    idnum(newVal) {
      if (this.chart) this.chart.destroy();
      this.initChart();
    }
  },
  methods: {
    updateChart(data) {
      if (!data || !data.length) {
        this.clearChart();
        return;
      }
      const sortedData = [...data].sort((a, b) => b.value - a.value);
      const categories = sortedData.map(item => item.name || '未知区县');
      const seriesData = sortedData.map(item => ({
        y: Number(item.value) || 0,
        color: item.color || this.getDefaultColor()
      }));
      // 动态调整X轴滚动宽度
      if (data.length > 10) this.options.chart.scrollablePlotArea.minWidth = 1280;
      else if (data.length > 15) this.options.chart.scrollablePlotArea.minWidth = 1480;
      else if (data.length > 20) this.options.chart.scrollablePlotArea.minWidth = 1680;
      else this.options.chart.scrollablePlotArea.minWidth = 570;

      this.options.xAxis.categories = categories;
      this.options.series[0].data = seriesData;
      this.initChart();
    },
    initChart() {
      this.$nextTick(() => {
        if (this.chart) this.chart.destroy();
        const container = document.getElementById(this.idnum);
        if (!container) {
          console.error('图表容器不存在，id:', this.idnum);
          return;
        }
        container.style.minHeight = '300px';
        container.style.minWidth = '500px';
        this.chart = new Highcharts.Chart({
          ...this.options,
          chart: { ...this.options.chart, renderTo: container }
        });
      });
    },
    clearChart() {
      if (this.chart) {
        this.chart.xAxis[0].setCategories([]);
        this.chart.series[0].setData([]);
      }
    },
    getDefaultColor() {
      const colors = [
        'rgb(249, 65, 68)', 'rgb(243, 114, 44)', 'rgb(255, 177, 82)',
        'rgb(144, 190, 109)', 'rgb(67, 170, 139)', 'rgb(95, 158, 160)', 'rgb(177, 118, 250)'
      ];
      return colors[Math.floor(Math.random() * colors.length)];
    }
  },
  mounted() {
    this.$nextTick(() => this.initChart());
  },
  activated() {
    this.$nextTick(() => this.chart && this.chart.reflow());
  },
  beforeDestroy() {
    if (this.chart) this.chart.destroy();
  }
};
</script>

<style scoped lang='less'>
.container-vertical-bar {
  width: 100%;
  height: 100%;
  min-height: 300px;
  padding: 30px;
  overflow: hidden;
}
</style>