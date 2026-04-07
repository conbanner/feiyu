<template>
  <div class="activity-chart">
    <a-row :gutter="16" type="flex" justify="space-between" style="height: 100%">
      <a-col :span="15" style="height: 100%;">
        <a-card class="antcardss" :bordered="false" style="height: 100%;">
          <div class="chartright">
            <div class="chartright-left">
              <span class="active">重大活动事件与其他数量统计</span>
            </div>
            <div v-if="sysOrgCode=='A01'" class="chartright-right">
              <span @click="changeGroup(item)" :class="params.departType == item.groupType ? 'active' : ''"
                v-for="item in groups" :key="item.groupType">{{ item.groupType }}{{ item.total }}</span>
            </div>
          </div>
          <div class="barchar">
            <Barchart idnum="bartuds" :tihuan='true' :datasbar="datasbar"></Barchart>
          </div>
        </a-card>
      </a-col>
      <a-col :span="9" style="height: 100%">
        <a-card :bordered="false" :bodyStyle="{ padding: 0 }" style="height: 100%">
          <div class="activity-tit">
            <span>重大活动事件与其他分布统计</span>
          </div>
          <div class="cahrtss">
            <div class="activity-wrapper">
              <Ringchart idnum="zhongdads" :title="title" :datas="datas" style="height: 100%"></Ringchart>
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

    </a-row>
  </div>
</template>

<script>
import { getAction } from '@/api/manage'
import Barchart from '@/components/highCharts/bar-chart.vue'
import Ringchart from '@/components/highCharts/ringchart.vue'
import Vue from 'vue'
import { USER_FIRELABEL, ACCESS_TOKEN, USER_INFO, USER_ID, USER_CODE, LAT_LNG } from '@/store/mutation-types'
export default {
  components: {
    Barchart,
    Ringchart,
  },
  props: {
    baroption: Object,
    lineoption: Object,
  },
  data() {
    return {
      faparam: {},
      groups: [],
      sysOrgCode: Vue.ls.get(USER_INFO).orgCode,
      datas: [],
      title: 0,
      params: {
        departType: null,
      },
      datasbar: {
        label: [],
        value: []
      },
    }
  },
  created() {
    this.getRingdata()
    this.getBarData()

    this.getGroup()
  },
  methods: {
    filterData(par) {
      this.faparam = par
      this.getRingdata()
      this.getBarData()
    },
    getGroup() {
      getAction('/fgfws-system/sys/sysDepart/groups').then((res) => {
        this.groups = res.result
      })
    },
    changeGroup(item) {
      if (this.params.departType == item.groupType) {
        this.params.departType = null
        this.getBarData()
        return
      }
      this.params.departType = item.groupType
      this.getBarData()
    },
    getBarData() {
      let par = {
        sysOrgCode: this.sysOrgCode,
        departType: this.params.departType,
        ...this.faparam
      }
      getAction('/fgfws-factor-module/tj/tj/amsj', par).then((res) => {
        let arr = []
        let label = []
        let value1 = {
          data: [],
          name: '重大事件',
          color: '#FFCC00'
        }
        let value2 = {
          data: [],
          name: '重大活动',
          color: '#2D5BFF'
        }
        let value3 = {
          data: [],
          name: '其他',
          color: '#C6D2FD'
        }
        let obj = res.result.zdNumStatDTOS
        console.log('组件22222222222222的数据', obj)
        obj.map(item => {
          label.push(item.name)
          value1.data.push(item.sj * 1)
          value2.data.push(item.hd * 1)
          value3.data.push(item.qt * 1)
        })
        arr.push(value1)
        arr.push(value2)
        arr.push(value3)
        this.datasbar.label = label
        this.datasbar.value = arr
        console.log(this.datasbar)
      })
    },
    getRingdata() {
      let par = {
        sysOrgCode: this.sysOrgCode,
        ...this.faparam
      }
      getAction('/fgfws-factor-module/tj/tj/amsj', par).then((res) => {
        let arr = []
        let obj = res.result
        this.title = obj.sjNum + obj.hdNum + obj.qtNum
        arr.push({ name: '重大事件', y: obj.sjNum, color: '#FFCC00' })
        arr.push({ name: '重大活动', y: obj.hdNum, color: '#2D5BFF' })
        arr.push({ name: '其他', y: obj.qtNum, color: '#C6D2FD' })
        this.datas = arr
      })
    },
  },
}
</script>

<style scoped lang='less'>
.barchar {
  width: 100%;
  height: calc(100% - 60px);
}

.antcardss {
  /deep/.ant-card-body {
    padding-top: 0;
    padding-bottom: 0;
    height: 100%;
  }
}

/deep/.ant-card-body {
  height: 100%;
}

.activity {
  &-tit {
    height: 60px;
    display: flex;
    align-items: center;
    padding: 0 31px;
    color: rgb(38, 47, 62);
    font-size: 18px;
    font-weight: 700;
    border-bottom: 1px solid rgb(229, 229, 239);
  }

  &-wrapper {
    width: 50%;
    height: 100%;
  }
}

.chart-wrapper {
  height: 240px;
}

.activity-chart {
  margin-bottom: 15px;
}

/deep/ .ant-tabs-nav .ant-tabs-tab {
  font-size: 18px;
  font-weight: 400;
}

.cahrtss {
  width: 100%;
  height: calc(100% - 60px);
  display: flex;
  justify-content: space-between;
}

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
      color: #0052d9;
    }
  }
}
</style>
