<template>
    <div style="width: 100%;height: 100%;">
        <div class="change-content" style="width: 100%;height: 100%;">
            <div class="list-content" style="width: 100%;height: 100%;">
                <!-- 查询区域 -->
                <div class="table-page-search-wrapper">
                    <!--            @keyup.enter.native="searchQuery"-->
                    <a-form layout="inline" >
                        <a-row :gutter="24">
<!--                            <a-col :xl="4" :lg="5" :md="6" :sm="24">-->
<!--                                <a-form-model-item>-->
<!--                                    <div class="select-wrap">-->
<!--                                        <a-select :allowClear='true' placeholder="选择区划" v-model="superQueryParams.stationid">-->
<!--                                            <a-select-option-->
<!--                                                    v-for="(item, index) in stations"-->
<!--                                                    :key="item.stationName1"-->
<!--                                                    :value="item.stationId"-->
<!--                                            >{{ item.stationName1 }}-->
<!--                                            </a-select-option>-->
<!--                                        </a-select>-->
<!--                                    </div>-->
<!--                                </a-form-model-item>-->
<!--                            </a-col>-->
                            <a-col :xl="4" :lg="5" :md="6" :sm="24">
                                <a-form-item >
                                    <j-select-depart
                                            customReturnField="orgCode"
                                            placeholder="请选择区划"
                                            v-model="queryParam.sysOrgCode"
                                    />
                                </a-form-item>
                            </a-col>
                            <a-col :xl="4" :lg="5" :md="6" :sm="24">
                                <a-form-model-item>
                                    <div class="select-wrap">
                                        <a-input :allowClear='true' placeholder="搜索地名" v-model="superQueryParams.smallplace"></a-input>
                                    </div>
                                </a-form-model-item>
                            </a-col>
                            <a-col :xl="4" :lg="5" :md="6" :sm="24">
                <span style="float: left; overflow: hidden" class="table-page-search-submitButtons">
                  <a-button type="primary" @click="mysearchQuery" icon="search">查询</a-button>
                </span>
                            </a-col>
                            <!--              <a-col :xl="6" :lg="7" :md="8" :sm="24" style="float: right">-->
                            <!--                <span style="float: right; overflow: hidden" class="table-page-search-submitButtons">-->
                            <!--                  <a-button type="primary" @click="addmodal" icon="search">新增</a-button>-->
                            <!--                  <j-super-querys-->
                            <!--                    :stations="stations"-->
                            <!--                    ref="superQueryModal"-->
                            <!--                    style="margin: 0 8px"-->
                            <!--                    @haha="haha"-->
                            <!--                    @handleSuperQuery="handleSuperQuery"-->
                            <!--                  ></j-super-querys>-->
                            <!--                </span>-->
                            <!--              </a-col>-->
                        </a-row>
                    </a-form>
                </div>
                <!-- table区域-begin -->
                <div class="table-boxs">
                    <a-table
                            ref="table"
                            size="middle"

                            :rowKey="(record,index)=>{return index}"
                            :columns="columns"
                            :dataSource="dataSource"
                            :pagination="ipagination"
                            :loading="loading"
                            class="j-table-force-nowrap"
                            @change="handleTableChange"
                    >
                        <template slot="latslot" slot-scope="text, record">
                            <div class="anty-img-wrap">
                                <img shape="square" src="../img/latlng.png" @click="showLocation(record)" />
                            </div>
                        </template>
                        <template slot="dataTemperatureSlot" slot-scope="text, record">
                            <span>{{ record.tt2 }} ℃</span>
                        </template>
                        <template slot="dataHumiditySlot" slot-scope="text, record">
                            <span>{{ record.rh }} %</span>
                        </template>
                        <template slot="dataWindspeedSlot" slot-scope="text, record">
                            <span>{{ record.ws }} m/s</span>
                        </template>
                        <template slot="dataRainSlot" slot-scope="text, record">
                            <span>{{ record.rain }} mm/h</span>
                        </template>
                        <template slot="dataPressureSlot" slot-scope="text, record">
                            <span>{{ record.ps }} Pa</span>
                        </template>
                        <span slot="action" slot-scope="text, record">
              <a @click="handleEdit(record)" style="color: #2D5BFF">详情</a>
                            <!--              <a-divider type="vertical" />-->
                            <!--              <a-dropdown>-->
                            <!--                <a class="ant-dropdown-link">更多 <a-icon type="down" /></a>-->
                            <!--                <a-menu slot="overlay">-->
                            <!--                  <a-menu-item>-->
                            <!--                    <a-popconfirm title="确定删除吗?" @confirm="() => handleDelete(record.id)">-->
                            <!--                      <a>删除</a>-->
                            <!--                    </a-popconfirm>-->
                            <!--                  </a-menu-item>-->
                            <!--                </a-menu>-->
                            <!--              </a-dropdown>-->
            </span>
                    </a-table>
                    <meteorologicalObservationModal
                            :dituStatus="dituStatus"
                            ref="modalForm"
                            @ok="modalFormOk"
                    ></meteorologicalObservationModal>
                    <Addmodal ref="addmodal"></Addmodal>
                    <Map v-if="mapVisible" @changeMap='changeMap' :edit='true' :centerLatLng="centers"
                         @mapHandleCancel='mapHandleCancel' :mapVisible='mapVisible' :special="3"></Map>
                </div>
                <!-- table区域-end -->
            </div>
        </div>
    </div>
</template>

<script>
  import '@assets/less/TableExpand.less'
  import JSuperQuerys from '../modules/RealDataJSuperQuery'
 import meteorologicalObservationModal from '../modules/meteorologicalObservationModal'
  import Addmodal from './currentmodal.vue'
  import { JeecgListMixin } from '@/mixins/JeecgListMixin'
  import { getAction, getFileAccessHttpUrl } from '@api/manage'
  import { DataFilterSelf } from '@/utils/util'
  import { DEPART, USER_CODE, ORGCODE } from '@/store/mutation-types'
  import Vue from 'vue'
  import Map from '@comp/mars-map/map.vue'
  export default {
    name: 'meteorologicalObservationPoint',
    mixins: [JeecgListMixin],
    components: {
      JSuperQuerys,
      meteorologicalObservationModal,
      Addmodal,
      Map
    },
    data() {
      return {
        centers: [],
        mapVisible:false,
        stations: [],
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
            title: '监测区域',
            align: 'center',
            dataIndex: 'monitarea',
          },
          {
            title: '小地名',
            align: 'center',
            dataIndex: 'smallplace',
          },
          {
            title: '位置',
            align: 'center',
            dataIndex: 'lng',
            scopedSlots: { customRender: 'latslot' },
          },
          {
            title: '海拔（米）',
            align: 'center',
            dataIndex: 'height',
          },
          {
            title: '温度（℃）',
            align: 'center',
            dataIndex: 'tt2',
            scopedSlots: { customRender: 'dataTemperatureSlot' },
          },
          {
            title: '湿度（%）',
            align: 'center',
            dataIndex: 'rh',
            scopedSlots: { customRender: 'dataHumiditySlot' },
          },
          {
            title: '风速（m/s）',
            align: 'center',
            dataIndex: 'ws',
            scopedSlots: { customRender: 'dataWindspeedSlot' },
          },
          {
            title: '风向（°）',
            align: 'center',
            dataIndex: 'wd',
          },
          {
            title: '雨量（mm）',
            align: 'center',
            dataIndex: 'rain',
            scopedSlots: { customRender: 'dataRainSlot' },
          },
          {
            title: '气压（hpa）',
            align: 'center',
            dataIndex: 'ps',
            scopedSlots: { customRender: 'dataPressureSlot' },
          },
          // {
          //   title: '天气现象',
          //   align: 'center',
          //   dataIndex: 'weather',
          // },
          // {
          //   title: '能见度',
          //   align: 'center',
          //   dataIndex: 'vis',
          // },
          {
            title: '最近更新时间',
            align: 'center',
            dataIndex: 'ybTime',
            sorter: true,
          },
          {
            title: '操作',
            dataIndex: 'action',
            align: 'center',
            scopedSlots: { customRender: 'action' },
          },
        ],
        url: {
          list: '/fgfws-factor-module/txDataHourCq/txDataHourCq/getQxstationDataNowTime',
        },
      }
    },
    created() {
      this.getStation()
      this.departData = [Vue.ls.get(DEPART)] //初始化部门选择
    },
    computed: {
      importExcelUrl: function () {
        return `${window._CONFIG['domianURL']}/${this.url.importExcelUrl}`
      },
    },
    methods: {
      mapHandleCancel() {
        this.mapVisible = false
      },
      changeMap() {
        this.mapVisible = false
      },
      showLocation(record) {
        this.centers = [record.lat, record.lng]
        this.mapVisible = true
      },
      // 获取站点
      getStation() {
        getAction('/fgfws-factor-module/txStation/txStation/list', { pageSize: 1000 }).then((res) => {
          // console.log('站点',res.result.records)
          this.stations = res.result.records
        })
      },
      addmodal(){
        this.$refs.addmodal.visible= true
      },
      mytabClick(item) {
        this.currentTab = item
      },
      haha(obj) {
        this.superQueryParams = obj
        this.loadData()
      },
      // 今天 昨天 前天 查询
      async getTodayList(num) {
        this.datearr = []
        this.tagnum = num
        this.queryParam.tag = num
        this.queryParam.startTime = ''
        this.queryParam.endTime = ''
        const res = await this.searchQuery()
      },
      async mysearchQuery() {
        this.queryParam.tag = ''
        this.$emit('chartData',this.superQueryParams.stationId)
        const res = await this.searchQuery()
      },
      // 日期
      onChange(a, b, c) {
        this.queryParam.startTime = b[0]
        this.queryParam.endTime = b[1]
      },

      // 获取所有区县
      async getAllArea() {
        const res = await getAction('/sys/sysDepart/queryNextList', par)
        console.log(res)
      },
      departChange() {
        console.log('query-orgcode=', this.queryParam.orgCode)
        //this.queryParam.orgCode = item;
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
    /deep/.table-page-search-wrapper {
        margin-top: 11px;

    }
    /deep/.ant-form-item{
        margin-bottom: 11px!important;
    }
    /deep/.table-page-search-submitButtons{
        margin-bottom: 11px!important;
    }
    .table-boxs{
        background: #fff;
        width: 100%;
        height: calc(100% - 50px);
        padding: 33px 34px 14px 25px;
        overflow-y: auto;
    }
    // .chart-wrapper{
    //   height: 240px;
    // }
</style>

