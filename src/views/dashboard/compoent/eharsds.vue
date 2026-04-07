<template>
  <div style="width: 100%; height: 100%;background-color: #fff;">
    <div style="height: 5%;display: flex;justify-content: space-between;align-items: center;padding: 20px;0">
      <div class="tetxclass">可燃物燃点测量</div>
      <a-select v-model="queryParam.sex" @change="charts" style="width: 150px">
        <a-select-option value="">全部</a-select-option>
        <a-select-option value="是">是</a-select-option>
        <a-select-option value="否">否</a-select-option>
      </a-select>
    </div>
    <div style="height:95%;">
      <div class="containergzl" id="idnumde"></div>
    </div>

  </div>
</template>

<script>
import { getAction } from '@/api/manage'
import Vue from 'vue'
import { USER_FIRELABEL, ACCESS_TOKEN, USER_INFO, USER_ID, USER_CODE, LAT_LNG } from '@/store/mutation-types'
export default {
  components: {

  },
  data() {
    return {
      url: '/fgfws-factor-module/testBurningPoint/testBurningPoint/burningPointStat',
      queryParam: {
        sex: '',
      },
      formlis: {},
      categoriesds: [],
      instantTemperatureData: [],
      t2Data: [],
      t3Data: []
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
        isBurning: this.queryParam.sex
      }
      getAction('/fgfws-factor-module/testBurningPoint/testBurningPoint/burningPointStat', data).then(res => {
        this.formlis = res.result
        console.log(this.formlis, ' this.formlis  this.formlis  this.formlis ')
        let namelis = []
        let instantTemperaturelis = []
        let t2list = []
        let t3list = []
        this.formlis.map(item => {
          namelis.push(item.sampleName)
          instantTemperaturelis.push(Number(item.instantTemperature))
          t2list.push(Number(item.t2Temperature))
          t3list.push(Number(item.t3Temperature))
        })
        this.categoriesds = namelis
        this.instantTemperatureData = instantTemperaturelis
        this.t2Data = t2list
        this.t3Data = t3list
        console.log(this.t3Data, 't2Data')
        this.echarslidt()
      })
    },
    echarslidt() {
      let options = {
        chart: {
          renderTo: 'idnumde',
          type: 'bar'
        },
        title: {
          text: ''
        },
        subtitle: {
          text: ''
        },
        xAxis: {
          // categories: ['非洲', '美洲', '亚洲', '欧洲', '大洋洲', '非洲', '美洲', '亚洲', '欧洲', '大洋洲'],
          categories: this.categoriesds,
          title: {
            text: null
          }
        },
        yAxis: {
          min: 0,
          title: {
            text: '',
            align: 'high'
          },
          labels: {
            overflow: 'justify'
          }
        },
        tooltip: {
          valueSuffix: ' 百万'
        },
        //关闭自带的右上角下载按钮
        exporting: { enabled: false },
        //关闭自带的右下角广告按钮
        credits: { enabled: false },
        plotOptions: {
          bar: {
            dataLabels: {
              enabled: true,
              allowOverlap: true // 允许数据标签重叠
            }
          }
        },
        legend: {
          reversed: true,
          // layout: 'vertical',
          // align: 'right',
          // verticalAlign: 'top',
          // x: -40,
          // y: 100,
          // floating: true,
          // borderWidth: 1,
          // backgroundColor: ((Highcharts.theme && Highcharts.theme.legendBackgroundColor) || '#FFFFFF'),
          // shadow: true
        },
        series: [{
          name: '瞬时温度',
          color: '#0052D9',
          // data: [107, 31, 635, 203, 2, 107, 31, 635, 203, 500]
          data: this.instantTemperatureData
        }, {
          name: 'T2温度',
          color: '#CCE1FF',
          // data: [133, 156, 947, 408, 6, 107, 31, 635, 203, 2]
          data: this.t2Data
        }, {
          name: 'T3温度',
          color: '#FFCC00',
          // data: [973, 914, 850, 732, 34, 107, 31, 635, 203, 2]
          data: this.t3Data
        },
        ]
      }

      var charts = new Highcharts.Chart(options);
      console.log(charts, 'chartschartschartschartscharts')
      return charts
    }

  },
}
</script>

<style scoped lang='less'>
.containergzl {
  width: 100%;
  height: 100%;
}

.tetxclass {
  color: rgb(38, 47, 62);
  font-family: PingFang SC;
  font-size: 18px;
  font-weight: 700;
  line-height: 28px;
  letter-spacing: 0px;
  text-align: left;
}
</style>
