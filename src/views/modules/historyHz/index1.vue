<template>
  <div>
    <div  v-if="modelType === '列表'">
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
<!--              <a-upload name="file" :showUploadList="false" :multiple="false" :headers="tokenHeader" :action="importExcelUrl" @change="handleImportExcel">-->
<!--                <a-button type="primary" icon="import">导入</a-button>-->
<!--              </a-upload>-->
            </div>           
            <div class="bingChart">
                <div class="bingChart-l">
                    <div class="bingChart-l-top">
                        <div>
                            <span>火灾分布统计</span>
                            <span>{{ datearr | datefilter}}</span>
                        </div>
                        <!-- <img src="./img/tip.svg" alt="" /> -->
                    </div>
                    <div class="bingChart-l-content">
                        <regionStatic :huanData="regionData" idnum="regions"></regionStatic>
                    </div>
                </div>
                <div class="bingChart-c">
                    <div class="bingChart-l-top">
                        <div>
                            <span>年份火灾分布统计</span>
                            <span>{{ datearr | datefilter}}</span>
                        </div>

                        <a-popover placement="bottom">
                            <template slot="content">
                                <!-- <img src="./img/tl.svg" alt="" /> -->
                            </template>
                        </a-popover>
                    </div>
                    <div class="bingChart-l-content">
                        <hzfbtj :huanData="huanDataHzfbtj" idnum="hzfbtjs"></hzfbtj>
                    </div>
                </div>
                <div class="bingChart-r">
                    <div class="bingChart-l-top">
                        <div>
                            <span>区域分布统计</span>
                            <span>{{ datearr | datefilter}}</span>
                        </div>
                        <!-- <img src="./img/tip.svg" alt="" /> -->
                    </div>
                    <div class="bingChart-l-content">
                        <qyfbtj :huanData="huanDataQyfbtj" idnum="qyfbtjs"></qyfbtj>
                    </div>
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
                                    <a-col :span="17" style="margin-left: auto; text-align: right">
                                    <a-radio-group 
                                      v-model="modelType" 
                                      button-style="solid"
                                      @change="handleModelTypeChange">
                                      <a-radio-button value="地图">地图</a-radio-button>
                                      <a-radio-button value="列表">列表</a-radio-button>
                                    </a-radio-group>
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
        <div v-if="modelType === '地图'" class="map-container">
          <!-- 将完整的allDataSource传递给地图组件 -->
          <FireHistoryMap 
            :mapData="allDataSource" 
            :queryParams="queryParam" 
            @switchToList="handleSwitchToList"
          />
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
  import regionStatic from './chart/regionStatic'
  import hzfbtj from './chart/hzfbtj.vue'
  import qyfbtj from './chart/qyfbtj.vue'
  import FireHistoryMap from './FireHistoryMap.vue'
  // import Details from './detail.vue'
  var maps = null
  var graphicLayer = null
  export default {
    name: 'WebFireFactorList',
    mixins: [JeecgListMixin],
    components: {
      Map,
      regionStatic,
      hzfbtj,
      qyfbtj,
      MeteorologicalMonitoringModal,
      FireHistoryMap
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
        allDataSource: [],
        modelType:'列表',
        dateRange:null,
        centers: [],
        mapVisible: false,
        regionData: [],
        huanDataHzfbtj: [],
        huanDataQyfbtj: [],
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
            title: '火灾发生时间',
            align: 'center',
            dataIndex: 'fireTime',
            customRender: (text) => {
              return text ? text : '/'
            },
          },
          {
            title: '火灾发生经度',
            align: 'center',
            dataIndex: 'lng',
            customRender: (text) => {
              return text ? text : '/'
            },
          },
          {
            title: '火灾发生纬度',
            align: 'center',
            dataIndex: 'lat',
            customRender: (text) => {
              return text ? text : '/'
            },
          },
          {
            title: '火灾发生小地名',
            align: 'center',
            dataIndex: 'nearPlaceName',
            customRender: (text) => {
              return text ? text : '/'
            },
          },
          {
            title: '受灾面积(亩)',
            align: 'center',
            dataIndex: 'damageArea',
            customRender: (text) => {
              return text ? text : '/'
            },
          },
          // {
          //   title: '操作',
          //   dataIndex: 'action',
          //   align: 'center',
          //   scopedSlots: { customRender: 'action' },
          // },
        ],
        url: {
          list: '/fgfws-factor-module/fireHistory/pageList',
          importExcel: 'fgfws-factor-module/fireHistory/importExcel',
        },
      }
    },
    created() {
      this.getBingData()
      this.loadAllData(); // 新增全量数据加载
    },
    computed: {
      importExcelUrl: function () {
        if (!window._CONFIG || !window._CONFIG.VUE_APP_API_BASE_URL) {
          console.error('配置未正确加载');
          return;
        }

        if (!this.url || !this.url.importExcel) {
          console.error('URL路径未定义');
          return;
        }
        console.log('=====================',`${window._CONFIG['VUE_APP_API_BASE_URL']}/${this.url.importExcel}`)
        return `${window._CONFIG['VUE_APP_API_BASE_URL']}/${this.url.importExcel}`
      },
    },
    methods: {
       // 新增全量数据加载方法
  async loadAllData() {
    try {
      const result = await this.getData();
      this.allDataSource = result.records || result || [];
    } catch (error) {
      console.error('全量数据加载失败:', error);
    }
  },
      datesearchQuery(){
        if(this.datearr.length>=1){
          this.charParams.fireTime_begin = this.datearr[0]
          this.charParams.fireTime_end = this.datearr[1]
          this.queryParam.fireTime_begin = this.datearr[0]
          this.queryParam.fireTime_end = this.datearr[1]
        }else{
          this.charParams.fireTime_begin = null
          this.charParams.fireTime_end = null
          this.queryParam.fireTime_begin = null
          this.queryParam.fireTime_end = null
        }
        this.getBingData()
        this.loadData(1)
      },
      datesearchResets(){
        this.charParams.fireTime_begin = null
        this.charParams.fireTime_end = null
        this.queryParam.fireTime_begin = null
        this.queryParam.fireTime_end = null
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
        getAction('/fgfws-factor-module/fireHistory/multipleStatis', this.charParams).then((res) => {
          let obj = res.result?res.result:{}
          regionStatic
          this.regionData = [
            { name: '中心城区', y: obj.regionStatic.center, color: 'rgb(67, 170, 139)' },
            { name: '渝东新城', y: obj.regionStatic.east, color: 'rgb(144, 190, 109)' },
            { name: '渝西地区', y: obj.regionStatic.west, color: 'rgb(255, 177, 82)' },
            { name: '渝东北', y: obj.regionStatic.northeast, color: 'rgb(243, 114, 44)' },
            { name: '渝东南', y: obj.regionStatic.southeast, color: 'rgb(249, 65, 68)' },
          ]
          this.datearr = res.result.yearm
          this.huanDataHzfbtj = [];
          obj.yearStatic.map(item=>{
            this.huanDataHzfbtj.push({ name: item.key, y: item.value, color: 'rgb(249, 65, 68)' })
          })
          this.huanDataQyfbtj = [];
          obj.areaStatic.map(item=>{
            this.huanDataQyfbtj.push({ name: item.key, y: item.value, color: 'rgb(249, 65, 68)' })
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
