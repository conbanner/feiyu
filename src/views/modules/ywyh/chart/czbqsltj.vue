<template>
  <div :id="idnum" class="containergzl"></div>
</template>

<script>
export default {
  props: {
    idnum: String,
    data: Array, // 接收父组件的regionData
    title: String
  },
  data() {
    return {
      chart: null, // 使用组件内变量管理图表实例
      options: {
        chart: {
          type: 'column',
          spacing: [10, 0, 10, 20],
          backgroundColor: 'transparent',
          // 配置滚动区域，用于实现 x 轴滑动条效果
          scrollablePlotArea: {
            minWidth: 570, // 设置最小可视区域宽度，可根据数据量调整
            scrollPositionX: 0 // 初始滚动位置
          },
          // 添加容器大小变化监听
          events: {
            resize: function() {
              this.reflow(); // 重绘图表
            }
          }
        },
        legend: { enabled: false },
        credits: { enabled: false },
        exporting: { enabled: false },
        title: {
          text: this.title || '',
          style: { color: '#262F3E', fontSize: '16px', fontWeight: 600 }
        },
        tooltip: {
          formatter: function () { 
            return `${this.x}: <b>${this.y}</b> 次`;
          }
        },
        xAxis: {
          categories: [], // 动态填充标签名称
          rotation: -45, // 统一倾斜角度：-45°
          gridLineWidth: 0,
          scrollbar: {
            enabled: true // 启用 x 轴滚动条
          },
          labels: {
            rotation: -45, // 与xAxis.rotation保持一致，确保倾斜角度统一
            style: {
              fontSize: '11px', // 统一字体大小：11px
              fontStyle: 'normal', // 禁用斜体
              whiteSpace: 'nowrap' // 防止标签换行导致显示差异
            }
          }
        },
        yAxis: {
          min: 0,
          title: { text: '' },
          gridLineWidth: 1,
          gridLineColor: '#f0f0f0'
        },
        plotOptions: {
          column: {
            dataLabels: { enabled: true, format: '{point.y}' },
            borderRadius: 4,
            pointPadding: 0.05, // 柱体之间的内部间距（默认0.1，值越小间距越小）
            groupPadding: 0.05
          }
        },
        series: [{ name: '标签数量', data: [] }]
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
      // 当id变化时重新初始化图表
      if (this.chart) {
        this.chart.destroy();
      }
      this.initChart();
    }
  },
  methods: {
    updateChart(data) {
      // 更严格的数据检查和处理
      if (!data || !data.length) {
        this.clearChart();
        return;
      }

      // 数据排序和处理
      const sortedData = [...data].sort((a, b) => b.value - a.value);
      
      // 提取图表所需数据，确保value为数字类型
      const categories = sortedData.map(item => item.name || '未知类别');
      const seriesData = sortedData.map(item => ({
        y: Number(item.value) || 0, // 确保数值类型
        color: item.color || this.getDefaultColor() // 提供默认颜色
      }));

      // 动态调整滚动宽度
      if (data.length > 10) this.options.chart.scrollablePlotArea.minWidth = 1280;
      else if (data.length > 15) this.options.chart.scrollablePlotArea.minWidth = 1480;
      else if (data.length > 20) this.options.chart.scrollablePlotArea.minWidth = 1680;
      else this.options.chart.scrollablePlotArea.minWidth = 570;

      // 更新配置
      this.options.xAxis.categories = categories;
      this.options.series[0].data = seriesData;

      // 重建图表
      this.initChart();
    },
    clearChart() {
      if (this.chart) {
        this.chart.xAxis[0].setCategories([]);
        this.chart.series[0].setData([]);
      }
    },
    initChart() {
      this.$nextTick(() => {
        // 销毁旧实例
        if (this.chart) {
          this.chart.destroy();
          this.chart = null;
        }
        
        // 检查容器是否存在
        const container = document.getElementById(this.idnum);
        if (!container) {
          console.error('图表容器不存在，ID:', this.idnum);
          return;
        }
        
        // 强制设置容器最小尺寸
        container.style.minHeight = '300px';
        container.style.minWidth = '500px';
        
        // 创建新图表实例
        this.chart = new Highcharts.Chart({
          ...this.options,
          chart: {
            ...this.options.chart,
            renderTo: container // 明确指定渲染容器
          }
        });
      });
    },
    // 添加默认颜色生成方法
    getDefaultColor() {
      const colors = [
        'rgb(249, 65, 68)', 'rgb(243, 114, 44)', 'rgb(255, 177, 82)',
        'rgb(144, 190, 109)', 'rgb(67, 170, 139)', 'rgb(95, 158, 160)', 'rgb(177, 118, 250)'
      ];
      return colors[Math.floor(Math.random() * colors.length)];
    }
  },
  mounted() {
    // 确保DOM加载完成后初始化图表
    this.$nextTick(() => {
      this.initChart();
    });
  },
  activated() {
    // 组件重新激活时重绘图表
    this.$nextTick(() => {
      if (this.chart) {
        this.chart.reflow();
      }
    });
  },
  beforeDestroy() {
    // 组件销毁时清理图表实例
    if (this.chart) {
      this.chart.destroy();
      this.chart = null;
    }
  }
};
</script>

<style scoped lang='less'>
.containergzl {
  width: 100%;
  height: 100%;
  min-height: 300px; /* 添加最小高度 */
  padding: 30px; /* 添加内边距，避免内容被截断 */
  overflow: hidden;
}
</style>