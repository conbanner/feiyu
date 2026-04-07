<template>
  <div style="width: 100%; height: 100%;background-color: #fff;position: relative;">
    <div style="height: 5%;display: flex;justify-content: space-between;align-items: center;padding: 20px 0;position: absolute;top: 10px;left: 15px;width: 100%;
      ">
      <div class="tetxclass">可燃物燃点测量</div>
      <a-select v-model="queryParam.sex" @change="charts" style="width: 150px;z-index: 999;">
        <a-select-option value="">全部</a-select-option>
        <a-select-option value="12">12</a-select-option>
        <a-select-option value="5">5</a-select-option>
        <a-select-option value="8">8</a-select-option>
        <a-select-option value="6">6</a-select-option>
        <a-select-option value="10">10</a-select-option>
      </a-select>
    </div>

    <!-- <div style="position: relative;top: 40px;left: 20px;" class="tetxclass">光照实验</div>
    <div style="position: relative;left: 500px;top: 20px;">
      <a-select v-model="queryParam.sex" style="width: 150px">
        <a-select-option value="">全部</a-select-option>
        <a-select-option value="1">男</a-select-option>
        <a-select-option value="2">女</a-select-option>
      </a-select>
    </div> -->

    <div style="height:100%;width: 100%;padding-top: 20px;">
      <div class="containergzl" id="main1"></div>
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
        sex: 12,
      },
      datads: {}
    }
  },
  created() {

  },
  mounted() {
    this.echarlis()

  },
  methods: {
    charts(e) {
      console.log(e, '选择了')
      this.echarlis()
    },
    echarlis() {
      let data = {
        devNo: this.queryParam.sex,
        selectTime: '2023-03-27',
      }
      getAction('/fgfws-factor-module/testLight/testLight/testLightStat', data).then(res => {
        this.datads = res.result;
        this.echarslidt()
      })
    },



    echarslidt() {
      var chartDom = document.getElementById('main1');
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
          data: ['干重', '辐射计1(W/㎡)', '辐射计2(W/㎡)']
        },
        xAxis: [
          {
            type: 'category',
            // data: ['4_1', ' 5_1', '3_1', '2_1',],
            data: this.datads.hours,
            boundaryGap: false, // 不留白，从原点开始
            axisPointer: {
              type: 'shadow'
            },
          }
        ],
        yAxis: [
          {
            type: 'value',
            // name: 'Precipitation',
            // min: 0,
            // max: 250,
            // interval: 50,
            // axisLabel: {
            //   formatter: '{value}'
            // }
          },
          // {
          //   type: 'value',
          //   name: 'Temperature',
          //   min: 0,
          //   max: 25,
          //   interval: 5,
          //   axisLabel: {
          //     formatter: '{value}'
          //   }
          // }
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
            name: '干重',
            type: 'bar',
            color: '#006AFF',
            tooltip: {
              valueFormatter: function (value) {
                return value;
              }
            },
            // data: [
            //   28.6, 56.9, 92.0, 26.4,
            // ]
            data: this.datads.dryWeight
          },
          {
            name: '辐射计1(W/㎡)',
            type: 'line',
            color: '#52C41A',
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
            data: this.datads.r1
          },
          {
            name: '辐射计2(W/㎡)',
            type: 'line',
            // yAxisIndex: 1,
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
            data: this.datads.r2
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
