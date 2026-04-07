<template>
  <div style="width: 100%; height: 100%;background-color: #fff;">
    <!-- <div style="height: 5%;display: flex;justify-content: space-between;align-items: center;padding: 20px;0">
      <div>可燃物燃点测量</div>
      <a-select v-model="queryParam.sex" style="width: 150px">
        <a-select-option value="">全部</a-select-option>
        <a-select-option value="1">男</a-select-option>
        <a-select-option value="2">女</a-select-option>
      </a-select>
    </div> -->
    <div style="position: relative;top: 15px;left: 20px;" class="tetxclass">含水率人工观测</div>
    <div style="height:100%;width: 100%;padding-top: 20px;">
      <div class="containergzl" id="main"></div>
    </div>

  </div>
</template>

<script>
import * as echarts from 'echarts';
import { getAction } from '@/api/manage'
import Vue from 'vue'
import { USER_FIRELABEL, ACCESS_TOKEN, USER_INFO, USER_ID, USER_CODE, LAT_LNG } from '@/store/mutation-types'
export default {
  components: {

  },
  data() {
    return {
      queryParam: {
        sex: '',
      },
      datads: [],
    }
  },
  created() {

  },
  mounted() {
    this.echarlis()

  },
  methods: {
    echarlis() {
      getAction('/fgfws-factor-module/testMoisture/testMoisture/testMoistureStat').then(res => {
        this.datads = res.result
        console.log()
        this.echarslidt()
      })
    },


    echarslidt() {
      var chartDom = document.getElementById('main');
      var myChart = echarts.init(chartDom);
      var option;

      option = {
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'cross',
            crossStyle: {
              color: '#999'
            }
          }
        },
        //关闭自带的右上角功能按钮
        toolbox: {
          show: false
          // feature: {
          //   dataView: { show: true, readOnly: false },
          //   magicType: { show: true, type: ['line', 'bar'] },
          //   restore: { show: true },
          //   saveAsImage: { show: true }
          // }
        },
        legend: {
          data: ['封口袋湿重', '带纸盒干重', '纸盒干重', '11:00W']
        },
        xAxis: [
          {
            type: 'category',
            // data: ['4_1', ' 5_1', '3_1', '2_1',],
            data: this.datads.devs,
            axisPointer: {
              type: 'shadow'
            },
          }
        ],
        yAxis: [
          {
            type: 'value',
            name: '11:00W',
            // min: 0,
            // max: 250,
            // interval: 50,
            axisLabel: {
              formatter: '{value}'
            }
          },
          {
            type: 'value',
            name: '15:00P',
            // min: 0,
            // max: 25,
            // interval: 5,
            axisLabel: {
              formatter: '{value}'
            }
          }
        ],
        exporting: { enabled: false },
        // 设置上下左右边距
        grid: {
          top: '15%',
          left: '2%',
          right: '2%',
          bottom: '16%',
          containLabel: true
        },
        series: [
          {
            name: '封口袋湿重',
            type: 'bar',
            tooltip: {
              valueFormatter: function (value) {
                return value;
              }
            },
            color: '#CCE1FF',
            // data: [
            //   20.0, 40.9, 70.0, 23.2,
            // ]
            data: this.datads.dzhgz
          },
          {
            name: '带纸盒干重',
            type: 'bar',
            color: '#006AFF',
            tooltip: {
              valueFormatter: function (value) {
                return value;
              }
            },
            // data: [
            //   180.6, 150.9, 300.0, 260.4,
            // ]
            data: this.datads.piValue
          },
          {
            name: '纸盒干重',
            type: 'bar',
            color: '#FFA400',
            tooltip: {
              valueFormatter: function (value) {
                return value;
              }
            },
            // data: [
            //   28.6, 56.9, 92.0, 26.4,
            // ]
            data: this.datads.wetWeight
          },
          {
            name: '11:00W',
            type: 'line',
            yAxisIndex: 1,
            color: '#FF7600',
            itemStyle: {
              normal: {
                lineStyle: {
                  width: 2,
                  type: 'dotted' //'dotted'虚线 'solid'实线
                }
              }

            },
            tooltip: {
              valueFormatter: function (value) {
                return value;
              }
            },
            // data: [2.0, 2.2, 3.3, 4.5,]
            data: this.datads.zhgz
          }
        ]
      };

      option && myChart.setOption(option);
    }

  },
}
</script>

<style scoped lang='less'>
.tetxclass {
  color: rgb(38, 47, 62);
  font-family: PingFang SC;
  font-size: 18px;
  font-weight: 700;
  line-height: 28px;
  letter-spacing: 0px;
  text-align: left;
}

.containergzl {
  width: 100%;
  height: 100%;
}
</style>
