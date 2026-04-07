<template>
  <div>
    <div  class="meteorological">
      <a-card :bordered="false">
        <div class="change-content">
          <div class="list-content">
            <div class="titlell">
              <span>{{dataName}}</span>
            </div>
            <!-- 查询区域 -->
            <div class="table-page-search-wrapper">
              <a-form layout="inline" @keyup.enter.native="searchQuery">
                <a-row :gutter="24">
                  
                  <a-col :span="6">
                    <a-form-item label="采集时间">
                      <a-range-picker class="rangestyle" v-model="datearr" @change="onChange" />
                    </a-form-item>
                  </a-col>
                  <a-col :span="3">
                    <a-form-item label="无雨日">
                      <a-input-number style="width: 100%" :min="0" v-model="queryParam.dataNoraindays"></a-input-number>
                    </a-form-item>
                  </a-col>
                  <a-col :span="3">
                    <a-form-item label="火险等级">
                      <a-select v-model="queryParam.dataFire">
                        <a-select-option value="一">一级</a-select-option>
                        <a-select-option value="二">二级</a-select-option>
                        <a-select-option value="三">三级</a-select-option>
                        <a-select-option value="四">四级</a-select-option>
                        <a-select-option value="五">五级</a-select-option>
                      </a-select>
                    </a-form-item>
                  </a-col>

                  
                  
                  <a-col :xl="6" :lg="7" :md="8" :sm="24">
                    <span style="float: left; overflow: hidden" class="table-page-search-submitButtons">
                      <a-button type="primary" @click="mysearchQuery" icon="search">查询</a-button>
                      <a-button type="primary" @click="searchResets" style="margin-left: 8px;margin-right: 8px"  class="btn-gray">重置</a-button>
                       <a-icon :type="showState ? 'eye-invisible' : 'eye'" @click="toggleColumn('dataState')"/>
                    </span>
                  </a-col>
                </a-row>
              </a-form>
            </div>
            <!-- table区域-begin -->
            <div>
              <a-table
                ref="table"
                size="middle"
                bordered
                :rowKey="
                  (record, index) => {
                    return index
                  }
                "
                :columns="visibleColumns"
                :dataSource="dataSource"
                :pagination="ipagination"
                :loading="loading"
                class="j-table-force-nowrap"
                @change="handleTableChange"
              >
                <template slot="latslot" slot-scope="text, record">
                            <div class="anty-img-wrap">
                                <img shape="square" src="./img/latlng.png" @click="showLocation(record)" />
                            </div>
                        </template>
                <span slot="action" slot-scope="text, record">
                  <a @click="handleEdits(record)" style="color: #1890ff">详情</a>
                </span>
              </a-table>
            </div>
            <!-- table区域-end -->
          </div>
        </div>
        
      </a-card>
      <!-- 表单 -->
    </div>
    
    
  </div>
</template>
  
<script>
import '@assets/less/TableExpand.less'

import { JeecgListMixin } from '@/mixins/JeecgListMixin'
import { getAction, getFileAccessHttpUrl } from '@api/manage'
import { DEPART, USER_CODE,USER_INFO, ORGCODE } from '@/store/mutation-types'
import Vue from 'vue'
import moment from 'moment'

var maps = null
var graphicLayer = null
export default {
  name: 'WebFireFactorList',
  mixins: [JeecgListMixin],
  props:{
    dataStation:String,
    dataName:String
  },
  components: {
  
  },
  watch:{
    dataStation:{
      immediate:true,
      deep:true,
      handler(a,b){
        if(!a){
          return
        }
        console.log(a,'wwwww')
        this.queryParam.dataStation = a
        this.loadData()
      }
    }
  },
  data() {
    return {
      showState:false,
      clickedDay: 0,
      showRightStation: false,
      rightStationData: null,
      rightStationContentData: null,
      stations: [],
      stationId: '',
      currentTab: '实时数据',
      // 日期
      datearr: [],
      // 部门的
      departData: [],
      replaceFieldss: {
        title: 'departName',
        value: 'orgCode',
        key: 'id',
      },
      description: '气象监测',
      // 表头
      columns: [
        {
          title: '序号',
          dataIndex: '',
          key: 'rowIndex',
          width: 60,
          align: 'center',
          customRender: function (t, r, index) {
            return parseInt(index) + 1
          },
        },
         {
          title: '采集时间',
          align: 'center',
          dataIndex: 'dataTime',
        },
        
        {
          title: '温度',
          align: 'center',
          dataIndex: 'dataTemperature',
          customRender: (text) => {
            return `${text}℃`
          }
        },
        {
          title: '湿度',
          align: 'center',
          dataIndex: 'dataHumidity',
          customRender: (text) => {
            return `${text}%`
          }
        },
        {
          title: '风速',
          align: 'center',
          dataIndex: 'dataWindspeed',
          customRender: (text) => {
            return `${text}m/s`
          }
        },
        {
          title: '风向',
          align: 'center',
          dataIndex: 'dataWindirect',
        },
        {
          title: '雨量',
          align: 'center',
          dataIndex: 'dataRain',
          customRender: (text) => {
            return `${text}mm`
          }
        },
        {
          title: '气压',
          align: 'center',
          dataIndex: 'dataPressure',
          customRender: (text) => {
            return `${text}hpa`
          }
        },
        {
          title: '辐射',
          align: 'center',
          dataIndex: 'dataZfs',
          customRender: (text) => {
            return `${text}w/m`
          }
        },
        {
          title: '可燃物含水率',
          align: 'center',
          dataIndex: 'dataFzz',
          customRender: (text) => {
            return text?`${text}%`:'/'
          },
        },
        {
          title: '10小时含水率',
          align: 'center',
          dataIndex: 'dataKrw10',
          customRender: (text) => {
            return text ? `${text}%` : '/'
          },
        },
        {
          title: '土壤含水率',
          align: 'center',
          dataIndex: 'dataHsl',
          customRender: (text,record) => {
            if(record.dataSource==2){
              return '/'
            }
            // if(record.dataHsl==0){
            //   return '/'
            // }
            return  `${text}%`
          },
        },
        {
          title: '无雨日(真实降雨)',
          align: 'center',
          dataIndex: 'dataNoraindays',
          customRender: (text) => {
            return text
          },
        },
        // {
        //   title: '单日累计降雨',
        //   align: 'center',
        //   dataIndex: 'dayRain',
        //   customRender: (text) => {
        //     return text?`${text}`:'/'
        //   },
        // },
        {
          title: '无雨日(有效降雨)',
          align: 'center',
          dataIndex: 'rainlessDays',
          width: 100,
          customRender: (text) => {
            return text =='0' ? `${text}`:'/'
          },
        },
        {
          title: '来源',
          align: 'center',
          dataIndex: 'dataState',
          visible: false,
          customRender: (text) => {
            console.log('dataState', text)
            let intNum = Math.trunc(parseFloat(text));//转换成整数
            return intNum === 0 ? '实况' : '预报'
          },

        },
        {
          title: '火险等级',
          align: 'center',
          dataIndex: 'dataFire',
          customRender: (text) => {
            return `${text?text+'级':'/'}`;
          }
        },
       
        
      ],
      url: {
        list: '/fgfws-factor-module/weather/weather/getRealTimeData',
      },
      params:{

      }
    }
  },
  created() {
    this.departData = [Vue.ls.get(DEPART)] //初始化部门选择
   // 站点下拉框
    // this.chartData(this.params.stationId)
  },
  computed: {
      visibleColumns() {
        return this.columns.filter(col => col.visible !== false)
      },
    importExcelUrl: function () {
      return `${window._CONFIG['domianURL']}/${this.url.importExcelUrl}`
    },
  },

  methods: {
    moment,
    toggleColumn(key) {
      console.log("隐藏显示:"+key)
      this.showState = !this.showState
      this.columns = this.columns.map(col => {
        if (col.dataIndex === key) {
          return {...col, visible: !col.visible}
        }
        return col
      })
    },

    async mysearchQuery() {
      const res = await this.searchQuery()
    },
    searchResets(){
      this.datearr = []
      this.queryParam.dataTime_begin = null
      this.queryParam.dataTime_end = null
      this.queryParam.dataStation = this.dataStation
      this.loadData(1)
    },
    // 日期
    onChange(a, b, c) {
      this.queryParam.dataTime_begin = b[0]
      this.queryParam.dataTime_end = b[1]
    },

    
    
    //部门查询
    onLoadData(treeNode) {
      let that = this
      let par = {
        orgCode: treeNode.dataRef.orgCode,
      }
      return getAction('/sys/sysDepart/queryNextList', par).then((a) => {
        console.log('动态查询pid下面所有部门')
        //a.result = a.result.sort(this.sortBy('numMax'))
        return new Promise((resolve) => {
          setTimeout(() => {
            treeNode.dataRef.children = a.result
            that.departData = [...that.departData]
            resolve()
          }, 300)
        })
      })
    },
  },
}
</script>
<style scoped lang="less">
@import '~@assets/less/common.less';
.bingChart{
  margin-bottom: 10px;
  display: flex;
  justify-content: space-between;
  &-l,&-c,&-r{
    width: calc(33.3% - 6px);
    height: 425px;
    background: white;
    &-top{
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 25px;
      height: 87px;
      border-bottom: 1px solid rgb(240, 240, 240);
      >div{
        display: flex;
        flex-direction: column;
        >span:nth-child(1){
          font-size: 20px;
          font-weight: 700;
          color: rgb(0, 0, 0);
        }
        >span:nth-child(2){
          font-size: 12px;
          font-weight: 400;
          color: rgb(79, 79, 79);
        }
      }
      >img{
        width: 24px;
        height: 27px;
      }
    }
    &-content{
      height: calc(100% - 87px);
      width: 100%;
    }
  }
}
.filterDiv{
  width: 100%;
  padding: 0 24px;
  height: 50px;
  background: white;
  margin-bottom: 7px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  &-le{
    >span{
      cursor: pointer;
      color: rgb(79, 79, 79);
      font-size: 14px;
      font-weight: 500;
      margin-right: 31px;
    }
    >.activespan{
      color: rgb(45, 91, 255);
    }
  }
}
.barcard {
  margin-bottom: 20px;
}

.barsty {
  &-top {
    height: 40px;
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
   &-l{
        display: flex;
        flex-direction: column;
        >span:nth-child(1){
          font-size: 20px;
          font-weight: 700;
          color: rgb(0, 0, 0);
        }
        >span:nth-child(2){
          font-size: 12px;
          font-weight: 400;
          color: rgb(79, 79, 79);
        }
      }
      &-r{
        display: flex;
        .rrp{
          margin-right: 14px;
        }
      }
  }

  &-content {
    width: 100%;
    height: 254px;
  }
}

.table-page-search-wrapper {
  margin-top: 16px;
}

.chart-wrapper {
  height: 240px;
}

.meteorological {
  margin-top: 13px;
  // padding: 13px 13px;
}

.btn-gray {
  background-color: #262f3e;
  border-color: #262f3e;
  color: #fff;
  
}

.btn-primary {
  background-color: #0052d9;
  border-color: #0052d9;
  color: #fff;
}
.titlell{
  font-size: 18px;
}
</style>