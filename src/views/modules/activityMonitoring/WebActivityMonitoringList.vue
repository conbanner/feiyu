<template>
  <div>
    <div v-if="!dituStatus" class="activity">
      <div class="activity-padd">
        <firefactor-chart ref="firefactor" />
        <a-card style="width: 100%" :bordered="false">
          <div class="change-content">
            <div class="list-content">
              <!-- 查询区域 -->
              <div class="table-page-search-wrapper">
                <a-form layout="inline" @keyup.enter.native="searchQuery">
                  <a-row :gutter="24">
                    <a-col :span="3">
                      <a-form-item label="部门">
                        <j-select-depart
                          customReturnField="orgCode"
                          placeholder="请选择所属区划"
                          v-model="queryParam.sysOrgCode"
                        />
                      </a-form-item>
                    </a-col>
                    <a-col :span="4">
                      <a-form-item label="活动时间">
                        <a-range-picker style="width: 100%" class="rangestyle" v-model="datearr" @change="onChange" />
                      </a-form-item>
                    </a-col>
                    
                    <!-- 在搜索区域的<a-row>内添加以下两个表单项 -->
                      <a-col :span='4'>
                        <a-form-item label="活动名称">
                          <j-input v-model="queryParam.activityName" placeholder="请输入活动名称"></j-input>
                        </a-form-item>
                      </a-col>
                      <a-col :span='4'>
                        <a-form-item label="活动类型">
                          <a-select v-model="queryParam.activeType" placeholder="请选择活动类型">
                            <a-select-option value="重大活动">重大活动</a-select-option>
                            <a-select-option value="重大事件">重大事件</a-select-option>
                            <a-select-option value="其他">其他</a-select-option>
                          </a-select>
                        </a-form-item>
                      </a-col>

                    <a-col :span="3">
                      <span style="float: left; overflow: hidden" class="table-page-search-submitButtons">
                        <a-button type="primary" @click="searchQuery" icon="search">查询</a-button>
                        <a-button style="margin-left: 8px" type="primary" class="btn-gray" @click="searchResets"
                          >重置</a-button
                        >
                      </span>
                    </a-col>
                    <a-col :span="3" style="float: right">
                      <span style="float: right; overflow: hidden" class="table-page-search-submitButtons">
                        <a-button type="primary" style="margin-right: 8px" @click="handleExportXls('人为活动监测')"
                          >导出</a-button
                        >
                        <a-button @click="handleAdd" type="primary" icon="plus">新增</a-button>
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
                  <!-- 格式化显示 -->
                  <template slot="lanlatslot" slot-scope="text, record">
                    <div class="anty-img-wrap">
                      <!-- <img shape="square" src="../../../assets/main/latlng.png"  @click="openMap(record.lat,record.lng)"/> -->
                      <img shape="square" src="../../../assets/main/latlng.png" @click="showLocation(record)" />
                    </div>
                  </template>
                  <template slot="reportSourceSlot" slot-scope="text, record">
                    <div class="anty-img-wrap">
                      {{ record.reportSource === '1' ? '桌面端' : '移动端' }}
                    </div>
                  </template>
                  <template slot="countys" slot-scope="text, record">
                    <span>{{ text ? text : '/' }}</span>
                  </template>
                  <template slot="townForests" slot-scope="text, record">
                    <span>{{ text ? text : '/' }}</span>
                  </template>
                  <template slot="villageStations" slot-scope="text, record">
                    <span>{{ text ? text : '/' }}</span>
                  </template>
                  <!-- <template slot="imgslot" slot-scope="text, record">
                  <div class="anty-img-wrap">
                    <img shape="square" :src="getImgView(record.img)" @click="imgshow(record.img)" />
                  </div>
                </template> -->
                  <template slot="startEndTime" slot-scope="text, record">
                    <div class="anty-img-wrap">
                      {{ `${record.startTime} 至 ${record.endTime}` }}
                    </div>
                  </template>
                  <template slot="createBySlot" slot-scope="text, record">
                    <div class="anty-img-wrap">
                      {{ record.isForecaster_dictText === '是' ? `${record.createBy_dictText}` : '无' }}
                    </div>
                  </template>
                  <!-- <span slot="action" style="display: flex; justify-content: space-between;" slot-scope="text, record">
                    <a @click="handleDetailMoudle(record)" style="color: #1890ff">详情</a>
                     <a-divider type="vertical" /> -->
                    <!-- <a-dropdown> -->
                      <!-- <a class="ant-dropdown-link">更多 <a-icon type="down" /></a> -->
                      <!-- <a-menu slot="overlay"> -->
                        <!-- <a-menu-item>
                          <a @click="handleEdits(record)" style="color: #1890ff">编辑</a>
                        </a-menu-item>
                        <a-menu-item>
                          <a-popconfirm title="确定删除吗?" style="color: #1890ff" @confirm="() => handleDeletes(record.id)">
                            <a>删除</a>
                          </a-popconfirm>
                        </a-menu-item> -->
                      <!-- </a-menu> -->
                    <!-- </a-dropdown> -->
                  <!-- </span> --> 
                  <span slot="action" style="display: flex; align-items: center;" slot-scope="text, record">
                    <a @click="handleDetailMoudle(record)" style="color: #1890ff">详情</a>
                    <a-divider type="vertical" />
                    <a @click="handleEdits(record)" style="color: #1890ff">编辑</a>
                    <a-divider type="vertical" />
                    <a-popconfirm title="确定删除吗?" @confirm="() => handleDeletes(record.id)">
                      <a style="color: #1890ff">删除</a>
                    </a-popconfirm>
                  </span>
                </a-table>
              </div>
              <!-- table区域-end -->
            </div>
          </div>

          <!-- 地图-->
          <Map
            v-if="mapVisible"
            @changeMap="changeMap"
            :edit="true"
            :centerLatLng="centers"
            @mapHandleCancel="mapHandleCancel"
            :mapVisible="mapVisible"
            :special="3"
          ></Map>
          <!-- <Map v-if="mapVisible" :centerLatLng="centers" @changeMap="changeMap"></Map> -->
          <!-- 图片 -->
          <a-modal v-model="imgShows" :width="700" title="图片" :footer="null" class="modals">
            <div style="width: 100%; height: 100%; overflow: hidden">
              <viewer :images="[imgsrc]">
                <img
                  :src="imgsrc"
                  onerror="onerror=src='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAVgAAADNCAYAAAD9sGgEAAAAAXNSR0IArs4c6QAAGcNJREFUeAHt3XuQnXV9x/Hf85zrXsKyye6GXCUmS8LNAKZFLBJWI4qIbccaKU61IlOcVpxaL7V/6GSmYx3/qG3T0tqpRlqdqWM7CmIQaiBoBYYhSmNMSDY3WNhssoTcNtndc3uefr6/55zN2aANlj2by3n/9Le/5/p7nvPKzpfv+T2XdY6CAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIHBeCVz+7TXZt2z70znn1Yfiw5wTAulz4iw5SQROI/DGTX+U6Uh395RdpSesVGZHQdjjAtcTxnEqCE6kwjjbry7+8zTdsBqBKRUgwE4pJ51Nh8C1G9Zc5jJufqQAGiiQRnE0OxwLOkaiOHBaEYRBrPPYm86X0umg0hPHQXa0UrlnOs6NYyBQL0CArddg+pwQOD6WP+4KwTtcHLRPPuGgmMqUns+1FGem05XXR8V0peBSqcAFT/70t9Ycnbwtcwg0XiBs/CE4AgJTK7D11s8OlI5e+MUTI7mh0eMtbvREy7FKJezPtRXK2Vy5t1JOzyqM51yxkE6VCul49Hjbg1N7BvSGwKsT0Fcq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'"
                  style="width: 100%; height: 400px"
                />
              </viewer>
            </div>
          </a-modal>
        </a-card>
      </div>
      <div class="calen">
        <div>
          <a-calendar
            :key="calendarKey"
            @select="onSelect"
            @panelChange="onPanelChange"
            :value="valueCalender"
            :fullscreen="false"
          >
            <template slot="dateCellRender" slot-scope="value">
              <div class="iscunzai">
                <div v-if="getListData(value)"></div>
              </div>
            </template>
          </a-calendar>
        </div>
        <div class="calen-progress">
          <div class="calen-progress-tit">
            <span>进行中的活动</span>
            <span>{{ valueCalender.format('yyyy-MM-DD') }}</span>
          </div>
          <div class="calen-progress-content">
            <div v-for="item in actiData.currentList" :key="item.id" class="calen-progress-content-item">
              <div>
                <div class="bages"></div>
                {{ item.startTime }} 至 {{ item.endTime }}
              </div>
              <div>{{ item.activityName }}</div>
              <div>{{ item.activeType }}</div>
            </div>
          </div>
        </div>
        <div class="calen-progress">
          <div class="calen-progress-tit">
            <span>即将到来的活动({{ actiData.comingList.length }})</span>
          </div>
          <div class="calen-progress-content">
            <div v-for="item in actiData.comingList" :key="item.id" class="calen-progress-content-item">
              <div style="font-size: 14px">
                <div class="bages bageswei"></div>
                {{ item.activityName }}
              </div>
              <!-- <div>{{item.activityName}}</div> -->
              <!-- <div>{{item.activeType}}</div> -->
            </div>
          </div>
        </div>
      </div>
      <Detail ref="detailk" v-if="detailModules"></Detail>
    </div>

    <!-- 表单区域 -->
    <webActivityMonitoring-modal
      :dituStatus="dituStatus"
      ref="modalForm"
      @ok="modalFormOks"
    ></webActivityMonitoring-modal>
  </div>
</template>

<script>
import MarsMap from '@/components/mars-map/index.vue'
import '@assets/less/TableExpand.less'
import JSuperQuerys from './modules/JSuperQuery'
import FirefactorChart from './compoent/firefactorchart.vue'
import Chungen from './compoent/chungen.vue'
import WebActivityMonitoringModal from './modules/WebActivityMonitoringModal'
import { JeecgListMixin } from '@/mixins/JeecgListMixin'
import Map from '@comp/mars-map/map'
import { DataFilterSelf } from '@/utils/util'
import { getFileAccessHttpUrl, getAction } from '@api/manage'
import moment from 'moment'
import { DEPART, USER_CODE, ORGCODE, USER_INFO } from '@/store/mutation-types'
import Detail from './compoent/details.vue'
import Vue from 'vue'
var maps = null
var graphicLayer = null
const mapping = {
  chungengNum: '春耕',
  qiushouNum: '秋收',
  importantActivitiesNum: '重大活动',
  othersNum: '其他',
  totalNum: '总数',
}
export default {
  name: 'WebActivityMonitoringList',
  mixins: [JeecgListMixin],
  components: {
    Detail,
    Chungen,
    MarsMap,
    Map,
    WebActivityMonitoringModal,
    JSuperQuerys,
    FirefactorChart,
  },
  data() {
    return {
      detailModules: false,
      actiData: {
        comingList: [],
        currentList: [],
      },
      activDate: [],
      calendarKey: 1,
      valueCalender: moment(),
      clickedDay: 0,
      // 饼状图的类型
      totaldata: 0,
      activeType: 1,
      tagType: 1,
      activityName: '春耕',
      mapVisible: false,
      centers: [],
      // 图表列表切换
      currentTab: '列表',
      datearr: [],
      //部门菜单相关
      departData: [],
      // replaceFieldss: {
      //   title: 'departName',
      //   value: 'orgCode',
      //   key: 'id',
      // },
      // sysOrgCode: Vue.ls.get(ORGCODE),
      // 设置默认选中的时分秒
      showTimes: {
        format: 'HH:mm:ss',
        defaultValue: [moment('00:00:00', 'HH:mm:ss'), moment('23:59:59', 'HH:mm:ss')],
      },

      description: '人为活动监测管理页面',
      imgShows: false,
      imgsrc: '',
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
          scopedSlots: { customRender: 'countys' },
        },
        {
          title: '乡镇/国有林场',
          align: 'center',
          dataIndex: 'townForest',
          scopedSlots: { customRender: 'townForests' },
        },
        {
          title: '管护站/村社',
          align: 'center',
          dataIndex: 'villageStation',
          scopedSlots: { customRender: 'villageStations' },
        },
        {
          title: '活动名称',
          align: 'center',
          dataIndex: 'activityName',
        },

        {
          title: '活动类型',
          align: 'center',
          dataIndex: 'activeType',
        },
        {
          title: '起止时间',
          align: 'center',
          dataIndex: 'startTime',
          scopedSlots: { customRender: 'startEndTime' },
        },
        // {
        //   title: '上报图片',
        //   align: 'center',
        //   dataIndex: 'img',
        //   scopedSlots: { customRender: 'imgslot' },
        // },
        // {
        //   title: '上报人',
        //   align: 'center',
        //   dataIndex: 'createBy_dictText',
        // },
        // {
        //   title: '上报位置',
        //   align: 'center',
        //   dataIndex: 'latlng',
        //   scopedSlots: { customRender: 'lanlatslot' },
        // },
        {
          title: '上报时间',
          align: 'center',
          dataIndex: 'createTime',
          sorter: true,
        },
        {
          title: '操作',
          width:120,
          dataIndex: 'action',
          align: 'center',
          scopedSlots: { customRender: 'action' },
        },
      ],
      url: {
        list: '/fgfws-factor-module/webActivityMonitoring/webActivityMonitoring/queryByCondition',
        delete: '/fgfws-factor-module/webActivityMonitoring/webActivityMonitoring/delete',
        exportXlsUrl: '/fgfws-factor-module/webActivityMonitoring/webActivityMonitoring/exportXls',
      },
    }
  },

  created() {
    this.departData = [Vue.ls.get(DEPART)] //初始化部门选择
    this.getDateData()
    this.getActi()
    this.bingtu({ pageNo: 1, pageSize: 10, activeType: '春耕' })
  },
  watch: {
    // queryParam: {
    //   immediate: true,
    //   handler(newVal, oldVal) {
    //     this.handler({ ...newVal, ...this.superQueryParams }, oldVal)
    //   },
    //   deep: true,
    // },
    dataSource: {
      immediate: true,
      handler(newVal, oldVal) {
        this.bingtu({ ...this.queryParam, ...this.superQueryParams, activeType: 1 }, oldVal)
        this.bartu({ ...this.queryParam, ...this.superQueryParams, activeType: '春耕' }, oldVal)
      },
      deep: true,
    },
    activeType: {
      handler(activeType, oldVal) {
        this.bingtu({ ...this.queryParam, ...this.superQueryParams, activeType }, oldVal)
      },
    },
    activityName: {
      immediate: true,
      handler(activityName, oldVal) {
        this.bartu({ ...this.queryParam, ...this.superQueryParams, activeType: activityName }, oldVal)
      },
    },
  },
  methods: {
    handleEdits(obj) {
      this.handleEdit(obj)
      this.getDateData()
      this.getActi()
    },
    handleDeletes(id) {
      this.handleDelete(id)
      this.getDateData()
      this.getActi()
    },
    modalFormOks() {
      this.modalFormOk()
      this.getDateData()
      this.getActi()
    },
    closeeDetailMoudle() {
      this.detailModules = false
    },
    handleDetailMoudle(obj) {
      this.detailModules = true
      if (this.detailModules) {
        this.$nextTick(() => {
          this.$refs.detailk.setData(obj)
        })
      }
    },
    searchResets() {
      this.queryParam.activityStartTime = null
      this.queryParam.activityEndTime = null
      this.queryParam.activityName = ''
      this.queryParam.activeType = ''
      this.datearr = []
      this.searchReset()
    },
    onSelect(value) {
      this.valueCalender = value
      this.getActi()
    },
    async onPanelChange(value) {
      this.valueCalender = value
      await this.getDateData()
      await this.getActi()
    },
    getActi() {
      let par = {
        sysOrgCode: Vue.ls.get(USER_INFO).orgCode,
        day: this.valueCalender.format('yyyy-MM-DD'),
      }
      getAction('/fgfws-factor-module/webActivityMonitoring/webActivityMonitoring/activityDayList', par).then((res) => {
        this.actiData = res.result
      })
    },
    async getDateData() {
      let par = {
        sysOrgCode: Vue.ls.get(USER_INFO).orgCode,
        month: this.valueCalender.format('yyyy-MM'),
      }
      let res = await getAction(
        '/fgfws-factor-module/webActivityMonitoring/webActivityMonitoring/activityCalendar',
        par
      )
      this.activDate = res.result
      this.calendarKey += 1
    },
    getListData(value) {
      let flag = this.activDate.indexOf(value.format('yyyy-MM-DD'))
      return flag != -1 ? true : false
    },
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
      let { records } = await this.getData()
      if (records) {
        records.map((item) => {
          item.tag = '/img/renwei.svg'
          this.addBillboard(graphicLayer, item)
        })
      }
    },
    pieChartChange(keyName) {
      if (keyName === '农事活动') {
        this.activeType = 1
      }
      if (keyName === '重大活动及其他') {
        this.activeType = 2
      }
    },
    barChartChange(barkeyName) {
      this.activityName = barkeyName
    },
    handleSuperQuerys(obj) {
      // this.handler({ ...this.queryParam, ...obj })
      this.handleSuperQuery(obj)
    },
    async bingtu(newVal) {
      return
      const res1 = await getAction('/fgfws-factor-module/webActivityMonitoring/webActivityMonitoring/pieChart', {
        ...newVal,
        typeTag: this.activeType,
      })
      this.totaldata = res1.result ? res1.result.totalNum : 0
      this.baroption.series[0].data = Object.keys(res1.result || {})
        .map((item) => ({ value: res1.result[item], name: mapping[item] }))
        .filter((item) => item.name !== '总数' && item.value)
      this.tagnum = ''
    },
    async bartu(newVal) {
      return
      const res2 = await getAction('/fgfws-factor-module/webActivityMonitoring/webActivityMonitoring/histogram', {
        ...newVal,
        startTime: this.queryParam.createTime_begin,
        endTime: this.queryParam.createTime_end,
        typeTag: this.activeType,
      })
      this.lineoption.xAxis.data = res2.result.map((item) => item.departName)
      this.lineoption.series[0].data = res2.result.map((item) => item.completeRate)
      // this.lineoption.series[0].data = res2.result.map((item) =>  Math.floor(Math.random() * 100))
      this.tagnum = ''
    },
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
    async getTodayList(num) {
      this.clickedDay = num
      this.datearr = []
      this.tagnum = num
      this.queryParam.tag = num
      this.queryParam.activeType = ''
      this.queryParam.activityName= ''//后端似乎没有这个参数，导致搜索不到
      const res = await this.searchQuery()
    },
    async mysearchQuery() {
      this.clickedDay = '0'
      this.queryParam.tag = ''
      let par = {
        startTime: this.queryParam.createStartTime,
        endTime: this.queryParam.createEndTime,
        sysOrgCode: this.queryParam.sysOrgCode.replace(/\*/g, ''),
      }
      this.$refs.firefactor.filterData(par)
      this.$refs.chungen.filterData(par)
      const res = await this.searchQuery()
    },
    onChangeTab(tabName) {
      this.currentTab = tabName
    },
    // 日期
    onChange(a, b, c) {
      this.queryParam.activityStartTime = b[0] ? b[0] : null
      this.queryParam.activityEndTime = b[1] ? b[1] : null
    },
    getActiveType(activeType) {
      if (activeType === '1') {
        return '春耕'
      }
      if (activeType === '2') {
        return '秋收'
      }
      if (activeType === '3') {
        return '重大活动'
      }
      if (activeType === '4') {
        return '其他'
      }
    },
    haha(obj) {
      this.superQueryParams = obj
      this.loadData()
    },
    departChange() {
      console.log('query-orgcode=', this.queryParam.sysOrgCode)
      this.queryParam.sysOrgCode = item
    },
    //部门查询
    onLoadData(treeNode) {
      let that = this
      let par = {
        sysOrgCode: treeNode.dataRef.sysOrgCode,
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
    //时间区间选择
    onDrpChange(a, b) {
      if (b.length > 0) {
        this.queryParam.createStartTime = b[0] ? b[0] : null
        this.queryParam.createStartTime = b[1] ? b[1] : null
      } else {
        this.queryParam.createStartTime = null
        this.queryParam.createStartTime = null
      }
    },
    //审核
    changeCheck(record, state) {
      let par = {
        activityId: record.id,
        tag: state,
      }
      getAction('/webActivityMonitoring/webActivityMonitoring/check', par).then((res) => {
        this.loadData()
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
    openMap(lat, lng) {
      this.center = [lat, lng]
      console.log('table latlng', lat, ',', lng)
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
.iscunzai {
  width: 100%;
  display: flex;
  justify-content: center;
  > div {
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: #252525;
  }
}
@import '~@assets/less/common.less';
.activity {
  display: flex;
  padding: 13px 13px;
  justify-content: space-between;
  &-padd {
    width: 80%;
    // display: flex;
    // justify-content: space-between;
  }
  .calen {
    width: calc(20% - 9px);
    padding: 0 18px;
    background: white;
    height: 100%;
    &-progress {
      &-tit {
        height: 50px;
        border-top: 1px solid rgba(37, 37, 37, 0.2);
        border-bottom: 1px solid rgba(37, 37, 37, 0.2);
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 14px;
        color: #252525;
        > span:nth-child(1) {
          font-weight: bold;
        }
      }
      &-content {
        overflow: hidden;
        overflow-y: scroll;
        height: 300px;
        &-item {
          font-weight: 500;
          padding: 10px 16px;
          > div:nth-child(1) {
            font-size: 12px;
            position: relative;
            .bages {
              position: absolute;
              top: 5px;
              left: -15px;
              width: 8px;
              height: 8px;
              border-radius: 50%;
              background: #e9156e;
            }
            .bageswei {
              background: #f7b52c;
            }
          }
          > div:nth-child(2) {
            font-size: 14px;
          }
          > div:nth-child(3) {
            font-size: 12px;
            color: #e9156e;
          }
        }
      }
    }
  }
  ::v-deep {
    .ant-fullcalendar-content {
      bottom: -3px !important;
    }
    .ant-fullcalendar-header {
      text-align: left !important;
    }
    .ant-radio-group {
      display: none !important;
    }
  }
}
.change-content {
  margin-top: 16px;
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