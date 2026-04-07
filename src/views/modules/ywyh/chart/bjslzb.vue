<template>
    <div :id="idnum" class="containergzl"></div>
</template>

<script>
let chart;
export default {
    props: {
        idnum: String,
        data: Array, // 接收父组件的yearData
        radius: Array // 环形图内外半径
    },
    data() {
        return {
            options: {
                chart: {
                    renderTo: this.idnum,
                    type: 'pie',
                    spacing: [10, 0, 10, 0],
                    backgroundColor: 'transparent'
                },
                legend: {
                    enabled: false // 隐藏图例
                },
                accessibility: {
                    point: {
                        valueSuffix: '%'
                    }
                },
                credits: { enabled: false },
                exporting: { enabled: false },
                title: {
                    floating: true,
                    text: '', // 标题为空
                    style: {
                        color: '#262F3E',
                        fontSize: '26px',
                        fontWeight: 700,
                        align: 'center'
                    }
                },
                tooltip: {
                    pointFormat: '{series.name}: <b>{point.percentage:.1f}%</b>'
                },
                plotOptions: {
                    pie: {
                        allowPointSelect: true,
                        cursor: 'pointer',
                        innerSize: this.radius[0] || '60%',
                        outerSize: this.radius[1] || '100%',
                        dataLabels: {
                            enabled: true,
                            format: '<b>{point.name}</b>: {point.percentage:.1f} %',
                            style: {
                                color: (Highcharts.theme && Highcharts.theme.contrastTextColor) || 'black',
                                fontSize: '12px'
                            }
                        },
                        showInLegend: false
                    }
                },
                series: [{
                    type: 'pie',
                    name: '所占比重',
                    data: [] // 动态填充数据
                }]
            }
        };
    },
    watch: {
        // 深度监听数据变化，触发重绘
        data: {
            handler(newVal) {
                if (newVal && newVal.length) {
                    this.updateChart(newVal);
                }
            },
            immediate: true,
            deep: true
        }
    },
    activated() {
        // 强制处理数据并重建图表
        this.updateChart(this.data);
    },
    methods: {
        updateChart(data) {
            // 即使data为空，也重建图表
            if (!data || !data.length) {
                this.clearChart();
                this.initChart();
                return;
            }
            // 原有数据处理逻辑...
            this.options.series[0].data = data;
            this.initChart();
        },
        clearChart() {
            if (chart) {
                chart.series[0].setData([]);
            }
        },
        initChart() {
            this.$nextTick(() => {
                // 销毁旧实例（关键：避免重复绑定 DOM）
                if (this.chart) {
                    this.chart.destroy();
                    this.chart = null;
                }
                const container = document.getElementById(this.idnum);
                if (container) {
                    this.chart = new Highcharts.Chart({
                        ...this.options,
                        chart: {
                            ...this.options.chart,
                            renderTo: container
                        }
                    });
                }
            });
        }
    },
    mounted() {
        // 初始化图表
        this.updateChart(this.data);
    },
    beforeDestroy() {
        // 销毁图表实例，释放内存
        if (chart) {
            chart.destroy();
        }
    }
};
</script>

<style scoped lang='less'>
.containergzl {
    width: 100%;
    height: 100%;
}
</style>