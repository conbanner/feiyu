<template>
    <div>
        <div class="meteorological">
            <div class="filterDiv">
                <div class="filterDiv-box" :class="charParams.rangeType == -1 ? 'filterDiv-active' : ''" @click="changeFbtj(-1)">全部({{allData.all}})</div>
                <div class="filterDiv-box" :class="charParams.rangeType == 0 ? 'filterDiv-active' : ''" @click="changeFbtj(0)">试验区({{allData.testArea}})</div>
              <div class="filterDiv-box" :class="charParams.rangeType == 1 ? 'filterDiv-active' : ''" @click="changeFbtj(1)">中心城区({{allData.center}})</div>
              <div class="filterDiv-box" :class="charParams.rangeType == 2 ? 'filterDiv-active' : ''" @click="changeFbtj(2)">渝西地区({{allData.west}})</div>
              <div class="filterDiv-box" :class="charParams.rangeType == 3 ? 'filterDiv-active' : ''" @click="changeFbtj(3)">渝东新城({{allData.east}})</div>
              <div class="filterDiv-box" :class="charParams.rangeType == 4 ? 'filterDiv-active' : ''" @click="changeFbtj(4)">渝东北({{allData.northeast}})</div>
              <div class="filterDiv-box" :class="charParams.rangeType == 5 ? 'filterDiv-active' : ''" @click="changeFbtj(5)">渝东南({{allData.southeast}})</div>
            </div>
            <div class="bingChart">
                <div class="bingChart-l bingChart-box" s>
                    <div class="bingChart-l-top">
                        <div>
                            <span>植被类型分布统计</span>
                        </div>
                    </div>
                    <div class="bingChart-l-content">
                        <zblxfbtj :huanData="zblxfbtjData" idnum="zblxfbtjs"></zblxfbtj>
                    </div>
                </div>
                <div class="bingChart-r bingChart-box">
                    <div class="bingChart-l-top">
                        <div>
                            <span>优势树种分布统计</span>
                        </div>
                    </div>
                    <div class="bingChart-l-content">
                        <ysszfbtj :huanData="ysszfbtjData" idnum="ysszfbtjs"></ysszfbtj>
                    </div>

                </div>
            </div>
            <div class="bingChart">
                <div class="bingChart-l">
                    <div class="bingChart-l-top">
                        <div>
                            <span>地类分布统计</span>
                        </div>
                    </div>
                    <div class="bingChart-l-content">
                        <dlfbtj :huanData="dlfbtjData" idnum="dlfbtjs"></dlfbtj>
                    </div>
                </div>
                <div class="bingChart-c">
                    <div class="bingChart-l-top">
                        <div>
                            <span>地貌分布统计</span>
                        </div>
                    </div>
                    <div class="bingChart-l-content">
                        <dmfbtj :huanData="dmfbtjData" idnum="dmfbtjs"></dmfbtj>
                    </div>
                </div>
                <div class="bingChart-r">
                    <div class="bingChart-l-top">
                        <div>
                            <span>坡度分布统计</span>
                        </div>
                    </div>
                    <div class="bingChart-l-content">
                        <pdfbtj :huanData="pdfbtjData" idnum="pdfbtjs"></pdfbtj>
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
  import zblxfbtj from './chart/zblxfbtj'
  import ysszfbtj from './chart/ysszfbtj.vue'
  import dlfbtj from './chart/dlfbtj.vue'
  import dmfbtj from './chart/dmfbtj'
  import pdfbtj from './chart/pdfbtj'
  // import Details from './detail.vue'
  var maps = null
  var graphicLayer = null
  export default {
    name: 'WebFireFactorList',
    mixins: [JeecgListMixin],
    components: {
      Map,
      zblxfbtj,
      ysszfbtj,
      dlfbtj,
      MeteorologicalMonitoringModal,
      dmfbtj,
      pdfbtj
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
        allData:null,
        dateRange:null,
        centers: [],
        mapVisible: false,
        zblxfbtjData: [],
        ysszfbtjData:[],
        dlfbtjData: [],
        dmfbtjData:[],
        pdfbtjData:[],
        charParams: {
          rangeType:0,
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
            title: '行政区域编码',
            align: 'center',
            dataIndex: 'administrativeCode',
            customRender: (text) => {
              return text ? text : '/'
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
            title: '村（林区）',
            align: 'center',
            dataIndex: 'village',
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
            title: '植被区域',
            align: 'center',
            dataIndex: 'vegetationArea',
            customRender: (text) => {
              return text ? text : '/'
            },
          },
          {
            title: '地类',
            align: 'center',
            dataIndex: 'landType',
            customRender: (text) => {
              return text ? text : '/'
            },
          },
          {
            title: '面积（平方米）',
            align: 'center',
            dataIndex: 'hectareArea',
            customRender: (text) => {
              return text ? text : '/'
            },
          },
          {
            title: '地貌',
            align: 'center',
            dataIndex: 'landforms',
            customRender: (text) => {
              return text ? text : '/'
            },
          },
          {
            title: '海拔',
            align: 'center',
            dataIndex: 'altitude',
            customRender: (text) => {
              return text ? text : '/'
            },
          },
          {
            title: '坡度',
            align: 'center',
            dataIndex: 'slope',
            customRender: (text) => {
              return text ? text : '/'
            },
          },
          {
            title: '坡向',
            align: 'center',
            dataIndex: 'slopeDirection',
            customRender: (text) => {
              return text ? text : '/'
            },
          },
          {
            title: '坡位',
            align: 'center',
            dataIndex: 'slopePosition',
            customRender: (text) => {
              return text ? text : '/'
            },
          },
          {
            title: '植被类型',
            align: 'center',
            dataIndex: 'vegetationType',
            customRender: (text) => {
              return text ? text : '/'
            },
          },
          {
            title: '群落类型',
            align: 'center',
            dataIndex: 'communityType',
            customRender: (text) => {
              return text ? text : '/'
            },
          },
          {
            title: '优势树种',
            align: 'center',
            dataIndex: 'dominantSpecies',
            customRender: (text) => {
              return text ? text : '/'
            },
          },
          {
            title: '郁闭度',
            align: 'center',
            dataIndex: 'canopyDensity',
            customRender: (text) => {
              return text ? text : '/'
            },
          },
          {
            title: '林分密度',
            align: 'center',
            dataIndex: 'standDensity',
            customRender: (text) => {
              return text ? text : '/'
            },
          },
          {
            title: '平均树高',
            align: 'center',
            dataIndex: 'aveTreeHeight',
            customRender: (text) => {
              return text ? text : '/'
            },
          },
          {
            title: '平均胸径',
            align: 'center',
            dataIndex: 'aveDbh',
            customRender: (text) => {
              return text ? text : '/'
            },
          },
          {
            title: '龄组',
            align: 'center',
            dataIndex: 'ageGroup',
            customRender: (text) => {
              return text ? text : '/'
            },
          },
          {
            title: '林龄',
            align: 'center',
            dataIndex: 'forestAge',
            customRender: (text) => {
              return text ? text : '/'
            },
          },
          {
            title: '树种组成',
            align: 'center',
            dataIndex: 'treesComponent',
            customRender: (text) => {
              return text ? text : '/'
            },
          },
          {
            title: '土壤类型',
            align: 'center',
            dataIndex: 'soilType',
            customRender: (text) => {
              return text ? text : '/'
            },
          },
          {
            title: '土壤亚类',
            align: 'center',
            dataIndex: 'soilSubtype',
            customRender: (text) => {
              return text ? text : '/'
            },
          },
          {
            title: '备注',
            align: 'center',
            dataIndex: 'notes',
            customRender: (text) => {
              return text ? text : '/'
            },
          }
        ],
        url: {
          list: '/fgfws-factor-module/combustibleType/pageList',
        },
      }
    },
    created() {
      this.getBingData()
      this.getAll()
    },
    computed: {
      importExcelUrl: function () {
        return `${window._CONFIG['domianURL']}/${this.url.importExcelUrl}`
      },
    },
    methods: {
      //切換
      changeFbtj(i){
        if(this.charParams.rangeType == i){
          return;
        }else{
          this.charParams.rangeType = i;
          this.getBingData();
        }
      },
      //获取总数
      getAll(){
        getAction('/fgfws-factor-module/combustibleType/totalStatis', { sysOrgCode: Vue.ls.get(USER_INFO).orgCode }).then((res) => {
            this.allData = res.result
        })

      },
      datesearchQuery(){
        if(this.datearr.length>=1){

          this.queryParam.fireTime_begin = this.datearr[0]
          this.queryParam.fireTime_end = this.datearr[1]
        }else{

          this.queryParam.fireTime_begin = null
          this.queryParam.fireTime_end = null
        }

        this.loadData(1)
      },
      datesearchResets(){

        this.queryParam.fireTime_begin = null
        this.queryParam.fireTime_end = null
        this.datearr = []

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
        this.$message.loading('加载中...', 2)
        getAction('/fgfws-factor-module/combustibleType/multiTypeStatis', this.charParams).then((res) => {
          let obj = res.result?res.result:{}
          this.zblxfbtjData = [];
          obj.vegetationTypeList.map(item=>{
            // 生成随机颜色
            const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
            this.zblxfbtjData.push( { name: item.key, y: item.value,color: randomColor})
          })
          this.ysszfbtjData = [];
          obj.dominantSpeciesList.map(item=>{
            // 生成随机颜色
            const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
            this.ysszfbtjData.push( { name: item.key, y: item.value,color: randomColor})
          })
          this.dlfbtjData = [];
          obj.landTypeList.map(item=>{
            // 生成随机颜色
            const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
            this.dlfbtjData.push( { name: item.key, y: item.value,color: randomColor})
          })
          this.dmfbtjData = [];
          obj.landformsList.map(item=>{
            // 生成随机颜色
            const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
            this.dmfbtjData.push( { name: item.key, y: item.value,color: randomColor})
          })
          this.pdfbtjData = [];
          obj.slopeList.map(item=>{
            // 生成随机颜色
            const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
            this.pdfbtjData.push( { name: item.key, y: item.value,color: randomColor})
          })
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
            height: 405px;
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
        &-box{
            width: calc(50% - 5px);
            margin-top: 2px;
        }
    }
    .filterDiv {
        width: 100%;
        padding: 0 27px;
        height: 50px;
        background: white;
        margin-bottom: 7px;
        display: flex;
        align-items: center;
        &-box{
            color: rgb(79, 79, 79);
            font-size: 14px;
            font-weight: 400;
            line-height: 16px;
            text-transform: uppercase;
            margin-right: 35px;
            cursor: pointer;
        }
        &-active{
            color: rgb(45, 91, 255);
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
