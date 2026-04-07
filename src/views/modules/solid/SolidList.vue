<template>
  <div>
    <div v-if="!dituStatus" class="solid">
      <a-card :bordered="false">
        <my-tab :currentTab="currentTab" @mytabClick="mytabClick"></my-tab>
        <div class="change-content" v-show="currentTab === '历史数据'">
          <div class="list-content">
            <!-- 查询区域 -->
            <div class="table-page-search-wrapper">
              <a-form layout="inline" @keyup.enter.native="searchQuery">
                <a-row :gutter="24">
                  <a-col :xl="6" :lg="7" :md="8" :sm="24">
                    <a-form-item label="日期">
                      <a-range-picker class="rangestyle" v-model="datearr" @change="onChange" />
                    </a-form-item>
                  </a-col>
                  <a-col :xl="6" :lg="7" :md="8" :sm="24">
                    <span style="float: left; overflow: hidden" class="table-page-search-submitButtons">
                      <a-button
                        @click="getTodayList('1')"
                        :class="clickedDay == '1' ? 'btn-primary' : 'btn-gray'"
                        style="margin-right: 8px"
                      >
                        今天
                      </a-button>
                      <a-button
                        :class="clickedDay == '2' ? 'btn-primary' : 'btn-gray'"
                        @click="getTodayList('2')"
                        style="margin-right: 8px"
                      >
                        近两天
                      </a-button>
                      <a-button
                        @click="getTodayList('3')"
                        style="margin-right: 8px"
                        :class="clickedDay == '3' ? 'btn-primary' : 'btn-gray'"
                      >
                        近三天
                      </a-button>
                      <a-button type="primary" @click="mysearchQuery" icon="search">查询</a-button>
                    </span>
                  </a-col>
                  <a-col :xl="6" :lg="7" :md="8" :sm="24" style="float: right">
                    <span style="float: right; overflow: hidden" class="table-page-search-submitButtons">
                      <j-super-querys
                        :stations="stations"
                        ref="superQueryModal"
                        style="margin-right: 8px"
                        @haha="haha"
                        @handleSuperQuery="handleSuperQuery"
                      ></j-super-querys>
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
                rowKey="id"
                :columns="columns"
                :dataSource="dataSource"
                :pagination="ipagination"
                :loading="loading"
                class="j-table-force-nowrap"
                @change="handleTableChange"
              >
                <template slot="soilMoistureContentSlot" slot-scope="text, record">
                  <span>{{ record.soilMoistureContent }} %</span>
                </template>
                <span slot="action" slot-scope="text, record">
                  <a @click="handleEdit(record)" style="color: #1890ff">详情</a>
                  <a-divider type="vertical" />
                  <a-dropdown>
                    <a class="ant-dropdown-link">更多 <a-icon type="down" /></a>
                    <a-menu slot="overlay">
                      <a-menu-item>
                        <a-popconfirm title="确定删除吗?" @confirm="() => handleDelete(record.id)">
                          <a>删除</a>
                        </a-popconfirm>
                      </a-menu-item>
                    </a-menu>
                  </a-dropdown>
                </span>
              </a-table>
            </div>
            <!-- table区域-end -->
          </div>
        </div>
        <current-data v-show="currentTab === '实时数据'"></current-data>
      </a-card>
    </div>
    <solid-modal :dituStatus="dituStatus" ref="modalForm" @ok="modalFormOk"></solid-modal>
    <div v-if="dituStatus">
      <MarsMap @onMapload="onMapload" :style="{ height: height + 'px' }"></MarsMap>
    </div>
    <div class="modes" v-if="false">
      <img @click="changeDtStatus" v-if="dituStatus" src="img/liebiao.svg" alt="" />
      <img @click="changeDtStatus" v-else src="img/ditu.svg" alt="" />
    </div>
  </div>
</template>

<script>
import MarsMap from '@/components/mars-map/index.vue'
import '@assets/less/TableExpand.less'
import MyTab from './compoent/mytab.vue'
import JSuperQuerys from './modules/JSuperQuery'
import CurrentData from './compoent/currentdata'
import SolidModal from './modules/SolidModal'
import { JeecgListMixin } from '@/mixins/JeecgListMixin'
import { getAction, getFileAccessHttpUrl } from '@api/manage'
import { DataFilterSelf } from '@/utils/util'
import { DEPART, USER_CODE, ORGCODE } from '@/store/mutation-types'
import Vue from 'vue'
var maps = null
var graphicLayer = null
export default {
  name: 'WebFireFactorList',
  mixins: [JeecgListMixin],
  components: {
    MyTab,
    MarsMap,
    JSuperQuerys,
    CurrentData,
    SolidModal,
  },
  data() {
    return {
      clickedDay: 0,
      stations: [],
      currentTab: '历史数据',
      // 日期
      datearr: [],
      // 部门的
      departData: [],
      replaceFieldss: {
        title: 'departName',
        value: 'orgCode',
        key: 'id',
      },
      description: '土壤',
      mapVisible: false,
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
          title: '监测站名称',
          align: 'center',
          dataIndex: 'samplePlotNo',
        },
        {
          title: '土壤类型',
          align: 'center',
          dataIndex: 'agrotype',
        },
        {
          title: '树种组成',
          align: 'center',
          dataIndex: 'treeSpeciesComposition',
        },
        {
          title: '土壤质地',
          align: 'center',
          dataIndex: 'soilTexture',
        },
        {
          title: '土壤含水率%',
          align: 'center',
          dataIndex: 'soilMoistureContent',
          scopedSlots: { customRender: 'soilMoistureContentSlot' },
        },
        {
          title: '容积含水率%',
          align: 'center',
          dataIndex: '',
        },
        {
          title: '更新时间',
          align: 'center',
          dataIndex: 'dataTime',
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
        list: '/fgfws-factor-module/webPhenologySoil/webPhenologySoil/getHistory',
        delete: '/fgfws-factor-module/webPhenologySoil/webPhenologySoil/delete',
        deleteBatch: '/fgfws-factor-module/webPhenologySoil/webPhenologySoil/deleteBatch',
      },
    }
  },
  created() {
    this.departData = [Vue.ls.get(DEPART)] //初始化部门选择
    // 站点下拉框
    this.getStation()
  },
  computed: {
    importExcelUrl: function () {
      return `${window._CONFIG['domianURL']}/${this.url.importExcelUrl}`
    },
  },
  methods: {
    getPosition(id) {
      let that = this
      this.$message.success('请在地图上拾取点位')
      maps.once(mars3d.EventType.click, function (event) {
        maps.setCursor(false)
        const cartesian = event.cartesian
        const point = mars3d.LngLatPoint.fromCartesian(cartesian)
        that.$refs.modalForm.model.lng = point.lng
        that.$refs.modalForm.model.lat = point.lat
        var obj = graphicLayer.getGraphicById(id)
        obj.setOptions({ position: new mars3d.LngLatPoint(point.lng, point.lat) })
      })
    },
    onMapload(viewer) {
      let that = this
      maps = viewer
      graphicLayer = new mars3d.layer.GraphicLayer()
      graphicLayer.on(mars3d.EventType.click, function (event) {
        that.handleEdit(event.graphic.attr.data)
      })
      maps.addLayer(graphicLayer)
      this.init()
    },
    async init() {
      graphicLayer.clear()
      let { records } = await this.getData('/fgfws-factor-module/txStation/txStation/list')
      if (records) {
        records.map((item) => {
          item.tag = '/img/qixiang.svg'
          item.id = item.stationId
          item.lng = item.stationX
          item.lat = item.stationY
          this.addBillboard(graphicLayer, item)
        })
      }
    },
    // 获取站点
    getStation() {
      getAction('/fgfws-factor-module/txStation/txStation/list', { pageSize: 1000 }).then((res) => {
        // console.log('站点',res.result.records)
        this.stations = res.result.records
      })
    },
    mytabClick(item) {
      this.currentTab = item
      console.log(item)
    },
    haha(obj) {
      this.superQueryParams = obj
      this.loadData()
    },
    // 今天 昨天 前天 查询
    async getTodayList(num) {
      this.clickedDay = num
      this.datearr = []
      this.tagnum = num
      this.queryParam.tag = num
      this.queryParam.startTime = ''
      this.queryParam.endTime = ''
      const res = await this.searchQuery()
    },
    async mysearchQuery() {
      this.clickedDay = '0'
      this.queryParam.tag = ''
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
    //获得指定数据
    getDetail(a, b) {
      return DataFilterSelf(a, b)
    },
    mapHandleCancel() {
      this.mapVisible = false
    },
    getImgView: function (avatar) {
      return getFileAccessHttpUrl(avatar)
    },
    changeMap() {
      this.mapVisible = false
    },
    showLocation(record) {
      this.centers = [record.lat, record.lng]
      this.mapVisible = true
    },
    //图片预览
    imgshow(t) {
      this.imgShows = true
      this.imgsrc = t
    },
  },
}
</script>
<style scoped lang="less">
@import '~@assets/less/common.less';
.table-page-search-wrapper {
  margin-top: 16px;
}
.chart-wrapper {
  height: 240px;
}

.solid {
  padding: 13px;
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