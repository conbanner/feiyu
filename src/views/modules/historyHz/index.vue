<template>
  <div>
    <div class="meteorological">
      <div class="filterDiv">
        <a-range-picker
          valueFormat="yyyy-MM-DD"
          format="YYYY-MM-DD"
          class="rangestyle"
          v-model="datearr"
        />
        <a-button type="primary" style="margin-left: 8px" @click="datesearchQuery">查询</a-button>
        <a-button type="primary" @click="datesearchResets" style="margin-left: 8px" class="btn-gray">重置</a-button>
      </div>
      <div class="bingChart">
        <div class="bingChart-l">
          <div class="bingChart-l-top">
            <div>
              <span>森林火灾次数</span>
              <span>{{ datearr | datefilter}}</span>
            </div>
            <!-- <img src="./img/tip.svg" alt="" /> -->
          </div>
          <div class="bingChart-l-content">
            <Wendu :huanData="huanDataWd" idnum="wds"></Wendu>
          </div>
        </div>
        <div class="bingChart-c">
          <div class="bingChart-l-top">
            <div>
              <span>受灾森林面积</span>
              <span>{{ datearr | datefilter}}</span>
            </div>

            <a-popover placement="bottom">
              <template slot="content">
                <!-- <img src="./img/tl.svg" alt="" /> -->
              </template>
            </a-popover>
          </div>
          <div class="bingChart-l-content">
            <Jyl :huanData="huanDataJyl" idnum="Jyls"></Jyl>
          </div>
        </div>
        <div class="bingChart-r">
          <div class="bingChart-l-top">
            <div>
              <span>人员伤亡</span>
              <span>{{ datearr | datefilter}}</span>
            </div>
            <!-- <img src="./img/tip.svg" alt="" /> -->
          </div>
          <div class="bingChart-l-content">
            <Wyr :huanData="huanDataWyr" idnum="Wyrs"></Wyr>
          </div>
        </div>
      </div>

      <a-card :bordered="false">
        <div class="change-content">
          <div class="list-content">
            <!-- 查询区域 -->
            <div class="table-page-search-wrapper">
              <a-form layout="inline" @keyup.enter.native="searchQuery">
                <a-row :gutter="24">
                  <a-col :span="4">
                    <a-form-item label="区划">
                      <j-select-depart
                        class="rrp"
                        customReturnField="orgCode"
                        placeholder="请选择所属区划"
                        v-model="queryParam.sysOrgCode"
                      />
                    </a-form-item>
                  </a-col>
                  <a-col :span="4">
                    <a-form-item label="火灾等级">
                      <a-select v-model="queryParam.fireLevel">
                        <a-select-option value="一般森林火灾">一般森林火灾</a-select-option>
                        <a-select-option value="较大森林火灾">较大森林火灾</a-select-option>
                        <a-select-option value="重大森林火灾">重大森林火灾</a-select-option>
                        <a-select-option value="特别重大森林火灾">特别重大森林火灾</a-select-option>
                      </a-select>
                    </a-form-item>
                  </a-col>
                  <a-col :span="3">
                    <span style="float: left; overflow: hidden" class="table-page-search-submitButtons">
                      <a-button type="primary" @click="mysearchQuery">查询</a-button>
                      <a-button type="primary" @click="searchResets" style="margin-left: 8px" class="btn-gray"
                        >重置</a-button
                      >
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
                :columns="columns"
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
                  <a @click="handleEdit(record)" style="color: #1890ff">详情</a>
                </span>
              </a-table>
            </div>
            <!-- table区域-end -->
          </div>
        </div>
      </a-card>
      <!-- 表单 -->
    </div>

    <Map
      v-if="mapVisible"
      @changeMap="changeMap"
      :edit="true"
      :centerLatLng="centers"
      @mapHandleCancel="mapHandleCancel"
      :mapVisible="mapVisible"
      :special="3"
    ></Map>
    <meteorological-monitoring-modal
      :dituStatus="dituStatus"
      ref="modalForm"
      @ok="modalFormOk"
    ></meteorological-monitoring-modal>

    <!-- <div class="modes" v-if="false">
      <img @click="changeDtStatus" v-if="dituStatus" src="img/liebiao.svg" alt="" />
      <img @click="changeDtStatus" v-else src="img/ditu.svg" alt="" />
    </div> -->
  </div>
</template>
  
<script>
import '@assets/less/TableExpand.less'
import MeteorologicalMonitoringModal from './modules/MeteorologicalMonitoringModal'
import { JeecgListMixin } from '@/mixins/JeecgListMixin'
import { getAction, getFileAccessHttpUrl } from '@api/manage'
import { DataFilterSelf } from '@/utils/util'
import { DEPART, USER_CODE, USER_INFO, ORGCODE, ROLELIST } from '@/store/mutation-types'
import Map from '@comp/mars-map/map.vue'
import Vue from 'vue'
import moment from 'moment'
import Wendu from '../meteorologicalMonitoring/chart/wend.vue'
import Jyl from '../meteorologicalMonitoring/chart/jy.vue'
import Wyr from '../meteorologicalMonitoring/chart/wyr.vue'
// import Details from './detail.vue'
var maps = null
var graphicLayer = null
export default {
  name: 'WebFireFactorList',
  mixins: [JeecgListMixin],
  components: {
    Map,
    Wendu,
    Jyl,
    Wyr,
    MeteorologicalMonitoringModal,
  },
  filters:{
    datefilter(text){
      
      
      if(text[0]){
        let date = moment(text[0]);
        let start = date.format('YYYY年MM月');
        let end = moment(text[1]).format('YYYY年MM月');
        return start+'-'+end
      }else{
        let date =  moment();
        const formattedDate = date.format('YYYY年MM月');
        return '1990年4月-'+formattedDate
      }
      
    }
  },
  data() {
    return {
      dateRange:null,
      centers: [],
      mapVisible: false,
      huanDataWd: [],
      huanDataJyl: [],
      huanDataWyr: [],
      charParams: {
        startTime:null,
        endTime:null,
        sysOrgCode: Vue.ls.get(USER_INFO).orgCode,
      },
      currentTab: '实时数据',
      // 日期
      datearr: [],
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
          title: '区县',
          align: 'center',
          dataIndex: 'county',
          customRender: (text) => {
            return text ? text : '/'
          },
        },
        {
          title: '乡镇',
          align: 'center',
          dataIndex: 'town',
          customRender: (text) => {
            return text ? text : '/'
          },
        },
        {
          title: '村',
          align: 'center',
          dataIndex: 'village',
          customRender: (text) => {
            return text ? text : '/'
          },
        },
        {
          title: '火灾编号',
          align: 'center',
          dataIndex: 'fireCode',
        },
        {
          title: '火灾名称',
          align: 'center',
          dataIndex: 'fireName',
          customRender: (text) => {
            return text ? text : '/'
          },
        },
        {
          title: '火灾等级',
          align: 'center',
          dataIndex: 'fireLevel',
          customRender: (text) => {
            return text ? text : '/'
          },
          
        },
        {
          title: '起火原因',
          align: 'center',
          dataIndex: 'reason',
          customRender: (text) => {
            return text ? text : '/'
          },
          
        },
        {
          title: '小地名',
          align: 'center',
          dataIndex: 'placeName',
          customRender: (text) => {
            return text ? text : '/'
          },
        },
        {
          title: '经度',
          align: 'center',
          dataIndex: 'lng',
          customRender: (text) => {
            return text ? text : '/'
          },
        },
        {
          title: '纬度',
          align: 'center',
          dataIndex: 'lat',
          customRender: (text) => {
            return text ? text : '/'
          },
        },
        {
          title: '起火时间',
          align: 'center',
          dataIndex: 'fireTime',
          customRender: (text) => {
            return text ? text : '/'
          },
        },
        // {
        //   title: '位置',
        //   align: 'center',
        //   dataIndex: 'lng',
        //   scopedSlots: { customRender: 'latslot' },
        // },
        {
          title: '操作',
          dataIndex: 'action',
          align: 'center',
          scopedSlots: { customRender: 'action' },
        },
      ],
      url: {
        list: '/fgfws-factor-module/fire/list',
      },
    }
  },
  created() {
    this.getBingData()
  },
  computed: {
    importExcelUrl: function () {
      return `${window._CONFIG['domianURL']}/${this.url.importExcelUrl}`
    },
  },
  methods: {
    datesearchQuery(){
      if(this.datearr.length>=1){
        this.charParams.startTime = this.datearr[0]
        this.charParams.endTime = this.datearr[1]
        this.queryParam.startTime = this.datearr[0]
        this.queryParam.endTime = this.datearr[1]
      }else{
        this.charParams.startTime = null
        this.charParams.endTime = null
        this.queryParam.startTime = null
        this.queryParam.endTime = null
      }
      this.getBingData()
      this.loadData(1)
    },
    datesearchResets(){
      this.charParams.startTime = null
        this.charParams.endTime = null
        this.queryParam.startTime = null
        this.queryParam.endTime = null
      this.datearr = []
      this.getBingData()
      this.loadData(1)
    },
    moment,
    mapHandleCancel() {
      this.mapVisible = false
    },
    changeMap() {
      this.mapVisible = false
    },
    showLocation(record) {
      this.centers = [record.dataLat, record.dataLng]
      this.mapVisible = true
    },
    getBingData() {
      getAction('/fgfws-factor-module/fireStatistics/multiTypeTotal', this.charParams).then((res) => {
        let obj = res.result?res.result:{}
        this.huanDataWd = [
          { name: '一般', y: obj.generalNum, color: 'rgb(67, 170, 139)' },
          { name: '较大', y: obj.largeNum, color: 'rgb(144, 190, 109)' },
          { name: '重大', y: obj.majorNum, color: 'rgb(248, 150, 30)' },
          { name: '特别重大', y: obj.specialNum, color: 'rgb(249, 65, 68)' },
        ]
        this.huanDataJyl = [
          { name: '商品林(公顷)', y: obj.commercialForestArea, color: '#F94144' },
          { name: '公益林(公顷)', y: obj.publicForestArea, color: '#F3722C' },
          
        ]
        this.huanDataWyr = [
          { name: '轻伤', y: obj.minorWoundNum, color: '#90BE6D' },
          { name: '重伤', y: obj.seriousInjuryNum, color: '#F9C74F' },
          { name: '死亡', y: obj.deathNum, color: '#F94144' },
        ]
      })
    },
    async mysearchQuery() {
      const res = await this.searchQuery()
    },
    searchResets() {
      let par = {
        startTime:this.datearr[0],
        endTime:this.datearr[1],
      }
      this.searchReset(2,par)
    },
    // 日期
    onChange(a, b, c) {
      this.queryParam.dataTime_begin = b[0]
      this.queryParam.dataTime_end = b[1]
    },
  },
}
</script>
<style scoped lang="less">
@import '~@assets/less/common.less';
.bingChart {
  margin-bottom: 10px;
  display: flex;
  justify-content: space-between;
  &-l,
  &-c,
  &-r {
    width: calc(33.3% - 6px);
    height: 425px;
    background: white;
    &-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 25px;
      height: 87px;
      border-bottom: 1px solid rgb(240, 240, 240);
      > div {
        display: flex;
        flex-direction: column;
        > span:nth-child(1) {
          font-size: 20px;
          font-weight: 700;
          color: rgb(0, 0, 0);
        }
        > span:nth-child(2) {
          font-size: 12px;
          font-weight: 400;
          color: rgb(79, 79, 79);
        }
      }
      > img {
        width: 24px;
        height: 27px;
      }
    }
    &-content {
      height: calc(100% - 87px);
      width: 100%;
    }
  }
}
.filterDiv {
  width: 100%;
  padding: 0 24px;
  height: 50px;
  background: white;
  margin-bottom: 7px;
  display: flex;
  align-items: center;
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
    &-l {
      display: flex;
      flex-direction: column;
      > span:nth-child(1) {
        font-size: 20px;
        font-weight: 700;
        color: rgb(0, 0, 0);
      }
      > span:nth-child(2) {
        font-size: 12px;
        font-weight: 400;
        color: rgb(79, 79, 79);
      }
    }
    &-r {
      display: flex;
      .rrp {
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
  padding: 13px 13px;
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
</style>