<template>
  <div class="fire-chart">
    <a-row :gutter="16" type="flex" justify="space-between" class="charts" style="height: 100%">
      <a-col :span="9" style="height: 100%">
        <a-card :bordered="false" class="antcardss" style="height: 100%">
          <a-tabs v-model="activeIndex" @change="changeItem">
            <a-tab-pane key="针叶" tab="针叶"> </a-tab-pane>
            <a-tab-pane key="阔叶" tab="阔叶"> </a-tab-pane>
            <a-tab-pane key="竹叶" tab="竹叶"> </a-tab-pane>
            <a-tab-pane key="草本" tab="草本"> </a-tab-pane>
            <a-tab-pane key="其他" tab="其他"> </a-tab-pane>
          </a-tabs>
          <div class="chartss">
            <div class="chart-wrapper">
              <Ringchart idnum='针叶' style="height:100%" :datas='datas'></Ringchart>
            </div>
            <div class="chartlabel">
              <div class="chartlabelitem" v-for="(item, index) in datas" :key="index">
                <div>
                  <span :style="{ background: item.color }"></span>
                  <span>{{ item.name }}</span>
                </div>
                <span>{{ item.y }}</span>
              </div>
            </div>
          </div>
        </a-card>
      </a-col>
      <a-col :span="15" style="height: 100%">
        <a-card class="antcardss" :bordered="false" style="height: 100%">
          <div class="chartright">
            <div class="chartright-left">
              <span :class="params.activeIndex == 1 ? 'active' : ''" @click="getKrw(1)" class="">可燃物干湿度完成统计</span>
              <span :class="params.activeIndex == 2 ? 'active' : ''" @click="getKrw(2)">可燃物干湿度数量统计</span>
            </div>
            <div v-if="sysOrgCode=='A01'" class="chartright-right">
              <span @click="changeGroup(item)" :class="params.departType == item.groupType ? 'active' : ''"
                v-for="item in groups" :key="item.groupType">{{ item.groupType }}{{ item.total }}</span>
            </div>
          </div>
          <div class="barchar">
            <Barchart idnum='bartu' :datasbar='datasbar'></Barchart>
          </div>
        </a-card>
      </a-col>
    </a-row>
  </div>
</template>

<script>
import Ringchart from '@/components/highCharts/ringchart.vue'
import Barchart from '@/components/highCharts/bar-chart.vue'
import { getAction } from '@/api/manage'
import Vue from 'vue'
import { USER_FIRELABEL, ACCESS_TOKEN, USER_INFO, USER_ID, USER_CODE, LAT_LNG } from '@/store/mutation-types'
export default {
  components: {
    Barchart,
    Ringchart,
  },
  data() {
    return {
      addquery: {},
      groups: [],
      params: {
        activeIndex: 1,
        departType: null,
      },
      datasbar: {
        label: [],
        value: [],
        colors: []
      },
      datas: [],
      sysOrgCode: Vue.ls.get(USER_INFO).orgCode,
      activeIndex: '针叶'
    }
  },
  created() {
    this.getGroup()
    this.getData()
    this.getKrw(this.params.activeIndex)
  },
  methods: {
    filterData(obj) {
      this.addquery = obj
      this.getData()
      this.getKrw(this.params.activeIndex)
    },
    getGroup() {
      getAction('/fgfws-system/sys/sysDepart/groups').then(res => {
        this.groups = res.result
      })
    },
    getBar() {
      let par = {
        type: 1,
        ...this.addquery
      }
      getAction('/fgfws-factor-module/tj/tj/progressStat', par).then(res => {

      })
    },
    changeGroup(item) {
      if (this.params.departType == item.groupType) {
        this.params.departType = null
        this.getKrw(this.params.activeIndex)
        return
      }
      this.params.departType = item.groupType
      this.getKrw(this.params.activeIndex)
    },
    getKrw(num) {
      this.params.activeIndex = num
      let par = {
        sysOrgCode: this.sysOrgCode,
        departType: this.params.departType,
        type: '可燃物干湿度',
        ...this.addquery
      }
      if (num == 1) {
        getAction('/fgfws-factor-module/tj/tj/progressStat', par).then(res => {
          let arrs = res.result.percentStatDTOS
          let label = []
          let value = []
          let colors = []
          arrs.map(item => {
            label.push(item.name)
            value.push(item.rate * 1)
            if (item.rate == 100) {
              colors.push('#0052D9')

            } else {
              colors.push('#E5E5EF')

            }
          })
          console.log('组件二的数据', arrs)
          this.datasbar.label = label
          this.datasbar.value = value
          this.datasbar.colors = colors
        })
      }
      if (num == 2) {
        getAction('/fgfws-factor-module/tj/tj/numberStat', par).then(res => {
          console.log(res)
          let arrs = res.result
          let label = []
          let value = []
          let colors = []
          arrs.map(item => {
            label.push(item.name)
            value.push(item.value * 1)
            if (item.value == 100) {
              colors.push('#0052D9')
            } else {
              colors.push('#0052D9')

            }
          })
          this.datasbar.label = label
          this.datasbar.value = value
          this.datasbar.colors = colors
        })
      }
    },
    getData() {
      let par = {
        sysOrgCode: this.sysOrgCode,
        type: this.activeIndex,
        ...this.addquery
      }
      getAction('/fgfws-factor-module/tj/tj/combustibleStat', par).then(res => {
        var arr = []
        res.result.map(item => {
          var color
          if (item.name == '很湿') {
            color = '#4A3AFF'
          } else if (item.name == '湿') {
            color = '#E5EAFC'
          } else if (item.name == '一般') {
            color = '#C6D2FD'
          } else if (item.name == '很干') {
            color = '#2D5BFF'
          } else if (item.name == '干') {
            color = '#93AAFD'
          }

          arr.push({ name: item.name, y: item.value, color: color })
        })
        this.datas = arr
      })
    },
    changeItem(a) {
      this.getData()
    }
  },
}
</script>

<style scoped lang='less'>
.barchar {
  width: 100%;
  height: calc(100% - 60px);
}

.chartright {
  height: 60px;
  display: flex;
  justify-content: space-between;
  align-items: center;

  &-left {
    color: rgba(38, 47, 62, 0.35);
    font-family: PingFang SC;
    font-size: 18px;
    cursor: pointer;

    >span {
      margin-right: 6px;
    }

    .active {
      color: rgb(38, 47, 62);
    }
  }

  &-right {
    width: 385px;
    height: 34px;
    background: rgb(248, 248, 255);
    border-radius: 21.5px;
    display: flex;
    align-items: center;
    justify-content: space-around;
    font-size: 12px;
    cursor: pointer;

    .active {
      color: #0052D9;
    }
  }
}

.antcardss {
  /deep/.ant-card-body {
    padding-top: 0;
    padding-bottom: 0;
    height: 100%;
  }
}

.chartss {
  display: flex;
  width: 100%;
  height: calc(100% - 64px);

  .chartlabel {
    width: 50%;
    height: 100%;
    padding: 0 20px;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  .chartlabelitem {
    display: flex;
    justify-content: space-between;

    >div {
      display: flex;
      height: 32px;
      align-items: center;
      justify-content: space-between;

      >span:nth-child(1) {
        display: flex;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        margin-right: 5px;
      }

      >span {
        color: rgb(38, 47, 62);
        font-size: 14px;
      }
    }

    >span {
      color: rgb(97, 94, 131);
    }
  }
}

.chart-wrapper {
  // height: 240px;
  height: 100%;
  width: 50%;

}

.fire-chart {
  margin-bottom: 15px;
}
</style>
