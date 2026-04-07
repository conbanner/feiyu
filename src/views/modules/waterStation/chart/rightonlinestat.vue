<template>
  <div style="width: 100%; height: 100%">
    <div class="containergzl" :id="idnum" ref="chartContainer"></div>
  </div>
</template>

<script>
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
      chart: null,
      lastCategoryCount: 0, // 跟踪上一次的 category 数量
      scrollEnabled: false, // 跟踪滚动条状态
    };
  },
  watch: {
    quxainData: {
      handler(newVal) {
        if (this.chart) {
          this.updateChart(newVal);
        } else {
          this.initchart();
        }
      },
      immediate: true,
      deep: true,
    },
  },
  mounted() {
    this.initchart();
    // 添加窗口大小变化监听器
    window.addEventListener("resize", this.handleResize);
  },
  beforeDestroy() {
    // 清理工作
    if (this.chart) {
      this.chart.destroy();
    }
    window.removeEventListener("resize", this.handleResize);
  },
  methods: {
    initchart() {
      // 确保 DOM 已更新
      this.$nextTick(() => {
        if (this.chart) {
          this.chart.destroy();
        }
        const scrollEnabled =  (this.quxainData && this.quxainData.length > 10);
        this.scrollEnabled = scrollEnabled;

        // 动态计算柱子宽度
        const barWidth = scrollEnabled
          ? 25
          : Math.max(30, 80 / Math.max(1, (this.quxainData && this.quxainData.length) || 1));

        // 动态计算滚动区域
        const minPlotWidth = scrollEnabled && this.quxainData ? this.quxainData.length * barWidth + 200 : 0;

        this.chart = Highcharts.chart(this.idnum, {
          chart: {
            type: "column",
            backgroundColor: "transparent",
            inverted: false,
            scrollablePlotArea: scrollEnabled ? {
              minWidth: minPlotWidth,
              scrollPositionX: 1 // 默认滚动到最右侧
            } : undefined,
          },
          credits: { enabled: false },
          exporting: { enabled: false },
          title: { text: undefined },
          subtitle: { text: undefined },
          legend: { enabled: false },
          xAxis: {
            categories: [],
            scrollbar: {
              enabled: scrollEnabled,
              showFull: false
            },
            labels: {
              autoRotation: [-45], // 自动旋转角度
              style: {
                fontSize: "10px",
                textOverflow: "none"
              }
            }
          },
          yAxis: {
            min: 0,
            max: 100,
            tickPositions: [0, 20, 50, 100],
            labels: { format: "{value}%" },
            title: { enabled: false },
          },
          tooltip: {
            useHTML: true,
            style: {
              //width:barWidth,
              maxHeight: "200px",
              overflowY: "auto",
              padding: "10px",
            },
            formatter: function() {
              const point = this.point;
              const perStr = point.y === 5 ? '0%' : `${point.y}%`;

              let html = `
    <div style="font-weight:bold; margin-bottom:5px;">${point.name}: ${perStr},
    <span style="color:#4dd004">在线:${point.online}</span>,<span style="color:#9c1014">离线:${point.offline} </span></div>
    <div style="display: grid;grid-template-columns:  repeat(4, 1fr); gap: 4px;">
    `;
              point.child.forEach((item,index) => {
                const displayName = item.stationName.length > 4 ? item.stationName.substring(0,4)+'.' : item.stationName;
                const status = item.online === 1
                  ? '<span style="color:#4dd004">在线</span>'
                  : '<span style="color:#9c1014">离线</span>';
                html += `
         <span>${displayName}:</span>
          <span>${status}</span>
     `;
                // if(index % 2 === 1 ){
                //   console.log(item.stationName,'奇数')
                //   html += `<br> `
                // }else{
                //   html += `、`
                // }
              });
              html +=  `
                      </div>
                      `
              return html;
            },
            positioner: function (width, height, point) {
              var chart = this.chart
              var plotTop = chart.plotTop
              var plotHeight = chart.plotHeight
              var plotLeft = chart.plotLeft
// 当前点在绘图区内的坐标（相对于绘图区）
              var pointX = point.plotX
              var pointY = point.plotY
// 计算上方空间和下方空间（在绘图区内）
              var spaceAbove = pointY  // 从点到绘图区顶部
              var spaceBelow = plotHeight - pointY // 从点到绘图区底部
// 设置边距
              var margin = 10
// 计算提示框需要的高度（包括边距）
              var requiredHeight = height + margin
// 默认位置：水平居中
              var x = plotLeft + pointX - width / 2
              var y
// 判断：优先选择空间更大的方向，同时要确保能放下提示框（加上边距）
              if (spaceAbove > spaceBelow) {
// 上方空间更大
                if (spaceAbove >= requiredHeight) {
                  y = plotTop + pointY - height - margin // 上方：点的上方
                } else if (spaceBelow >= requiredHeight) {
                  y = plotTop + pointY + margin // 下方
                } else {
// 上下都不够，则放在上方（因为上方空间更大），但调整位置使其不超出图表顶部
                  y = plotTop + pointY - height - margin // 先放在上方
                }
              } else {
// 下方空间更大或相等
                if (spaceBelow >= requiredHeight) {
                  y = plotTop + pointY + margin // 下方
                } else if (spaceAbove >= requiredHeight) {
                  y = plotTop + pointY - height - margin // 上方
                } else {
// 上下都不够，则放在下方，并调整位置使其不超出图表底部
                  y = plotTop + pointY + margin // 先放在下方
                }
              }
// 边界保护：确保提示框在图表区域内
              var minY = plotTop + margin
              var maxY = plotTop + plotHeight - height - margin
              y = Math.max(minY, Math.min(y, maxY))
              return { x: x, y: y }
            }
          },
          plotOptions: {
            series: {
              pointWidth: barWidth,
              dataLabels: {
                enabled: false,
              },
              point: {
                events: {
                  click: (event) => {
                    this.$emit("point-click", event.point.child);
                  },
                },
              },
            },
          },
          series: [
            {
              name: "在线率",
              data: [],
            },
          ],
        });

        // 初始数据更新
        if (this.quxainData) {
          this.updateChart(this.quxainData);
        }
      });
    },

    updateChart(newVal) {
      if (!this.chart) {
        console.warn("图表未初始化");
        this.initchart();
        return;
      }

      // 处理数据
      const newCategories = [];
      const newData = [];
      let index = 0;

      newVal.forEach((item) => {
        if (item.child.length > 0) {
          const ionline = item.countOn;
          const iall = item.countAll;
          let per = Math.round((ionline / iall) * 100);
          if (Number.isNaN(per)) per = 0;
          per = per < 5 ? 5 : per;

          newCategories.push(item.title);
          let col1 =  { linearGradient: { x1: 0, x2: 0, y1: 0, y2: 1 }, stops: [[0, 'rgba(167,236,125,0.8)'], [1, '#389E0D'] ] };
          let col2 =  { linearGradient: { x1: 0, x2: 0, y1: 0, y2: 1 }, stops: [[0, '#f1ddd5'], [1, '#ff004d'] ]};
          // 简化颜色处理
          const color = per > 50 ? col1 : col2;

          newData.push({
            name: item.title,
            online: item.countOn,
            offline: item.countOff,
            y: per,
            child: item.child,
            color: color,
            borderRadius: 10,
          });
          index++;
        }
      });

      // 检查是否需要更新滚动设置
      const currentCategoryCount = newCategories.length;
      const scrollEnabled = currentCategoryCount > 10;

      // 如果分类数量变化大，重新初始化图表
      if (Math.abs(currentCategoryCount - this.lastCategoryCount) > 5 ||
        scrollEnabled !== this.scrollEnabled) {
        this.lastCategoryCount = currentCategoryCount;
        this.scrollEnabled = scrollEnabled;
        this.initchart();
        return;
      }

      // 更新图表
      try {
        // 更新 X 轴分类
        this.chart.xAxis[0].update({
          categories: newCategories,
          scrollbar: {
            enabled: scrollEnabled
          }
        }, false); // 不重绘

        // 更新数据
        this.chart.series[0].setData(newData, true, true, { duration: 500 });

        // 重绘图表
        this.chart.redraw();

        // 如果有滚动条且数据量增加，滚动到最右侧
        if (scrollEnabled && currentCategoryCount > this.lastCategoryCount) {
          this.$nextTick(() => {
            const scrollbar = this.chart.xAxis[0].scrollbar;
            if (scrollbar) {
              scrollbar.scrollToPosition(1); // 滚动到最右侧 (1 = 100%)
            }
          });
        }

        this.lastCategoryCount = currentCategoryCount;

      } catch (error) {
        console.error("图表更新失败:", error);
        // 回退方案：重新初始化
        this.initchart();
      }
    },

    handleResize() {
      if (this.chart) {
        // 延迟执行以适应动画
        setTimeout(() => {
          this.chart.reflow();

          // 当分类数量变化时重新计算布局
          if (this.quxainData) {
            const currentCategoryCount = this.quxainData.filter(item => item.child.length > 0).length;
            if (Math.abs(currentCategoryCount - this.lastCategoryCount) > 2) {
              this.updateChart(this.quxainData);
            }
          }
        }, 300);
      }
    },
  },
};
</script>

<style scoped lang="less">
.containergzl {
  width: 100%;
  height: 100%;

  /* 确保 Highcharts 容器正确填充 */

  & > div {
    width: 100% !important;
    height: 100% !important;
  }
}
</style>