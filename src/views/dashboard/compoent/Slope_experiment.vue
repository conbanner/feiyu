<template>
  <div style="width: 100%; height: 100%;background-color: #fff;position: relative;">
    <div style="height: 5%;display: flex;justify-content: space-between;align-items: center;padding: 20px 0;position: absolute;top: 10px;left: 15px;width: 95%;
      ">
      <div class="tetxclass">坡度实验</div>
      <a-select v-model="queryParam.sex" @change="charts" style="width: 100px;z-index: 999;">
        <a-select-option value="">全部</a-select-option>
        <a-select-option value="44">44</a-select-option>
        <a-select-option value="45">45</a-select-option>
        <a-select-option value="32">32</a-select-option>
        <a-select-option value="26">26</a-select-option>
        <a-select-option value="34">34</a-select-option>
      </a-select>
    </div>
    <!-- <div style="position: relative;top: 40px;left: 20px;" class="tetxclass">坡度实验</div> -->
    <div style="height:100%;width: 100%;padding-top: 20px;">
      <div class="containergzl" id="main2"></div>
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
        sex: 34,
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
        selectTime: '2023-03-27'
      }
      getAction('/fgfws-factor-module/testSlope/testSlope/testSlopeStat', data).then(res => {
        this.datads = res.result;
        this.echarslidt()
      })
    },
    echarslidt() {
      var chartDom = document.getElementById('main2');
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
          data: ['坡度', '带纸盒干重2']
        },
        xAxis: [
          {
            type: 'category',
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
            name: '坡度',
            type: 'line',
            smooth: true,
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
            data: this.datads.slope
          },
          // {
          //   name: '带纸盒干重2',
          //   type: 'line',
          //   // yAxisIndex: 1,
          //   color: '#FF7600',
          //   itemStyle: {
          //     normal: {
          //       lineStyle: {
          //         width: 2,
          //         type: 'dotted' //'dotted'虚线 'solid'实线
          //       }
          //     }

          //   },
          //   tooltip: {
          //     valueFormatter: function (value) {
          //       return value;
          //     }
          //   },
          //   data: [2.0, 2.2, 3.3, 4.5,]
          // }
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
