<template>
  <div>
    <div v-if="(currentView === 'forest' ||currentView === 'detailme') && wdqpermission == 1" class="meteorological">
      <div v-if="currentView === 'forest'" class="filterDiv">
        <div v-has="'hsltlpan'" class="waterContentSwitchingInForestAreas">
          <a-radio-group v-model="currentView" button-style="solid" @change="handleViewChange">
            <a-radio-button value="forest"> 林区监测统计</a-radio-button>
            <a-radio-button value="water"> 含水率统计</a-radio-button>
          </a-radio-group>
        </div>
        <div v-if="currentView === 'forest' && wdqpermission == 1" class="filterDiv-le">
          <div class="hintImg" @mouseenter="hintVisible = true" @mouseleave="hintVisible = false">
            <img src="./img/hint.svg" alt=""/>
            <div class="hintContent" v-if="hintVisible">
              <img src="./img/hintContent.svg" alt="">
            </div>
          </div>
          <span :class="charParams.groupType == 0 ? 'activespan' : ''" @click="changegroupType(0)"
          >全部({{ typeNum.total }})</span
          >
          <span :class="charParams.groupType == 1 ? 'activespan' : ''" @click="changegroupType(1)"
          >中心城区({{ typeNum[1] }})</span
          >
          <span :class="charParams.groupType == 2 ? 'activespan' : ''" @click="changegroupType(2)"
          >渝西地区({{ typeNum[2] }})</span
          >
          <span :class="charParams.groupType == 3 ? 'activespan' : ''" @click="changegroupType(3)"
          >渝东新城({{ typeNum[3] }})</span
          >
          <span :class="charParams.groupType == 4 ? 'activespan' : ''" @click="changegroupType(4)"
          >渝东北({{ typeNum[4] }})</span
          >
          <span :class="charParams.groupType == 5 ? 'activespan' : ''" @click="changegroupType(5)"
          >渝东南({{ typeNum[5] }})</span
          >
        </div>
        <div v-if="currentView === 'forest'" class="filterDiv-r">
          <a-radio-group @change="timeChange" v-model="charParams.dayNum">
            <a-radio-button value="1"> 近24时</a-radio-button>
            <a-radio-button value="2"> 近48时</a-radio-button>
            <a-radio-button value="3"> 近72时</a-radio-button>
            <a-radio-button value="7"> 近7日</a-radio-button>
          </a-radio-group>
        </div>
      </div>
      <div v-if="currentView === 'forest'">
        <div class="bingChart">
          <div class="bingChart-l">
            <div class="bingChart-l-top">
              <div>
                <span>温度分布情况</span>
                <span>{{ dateRange }}</span>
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
                <span>降雨分布情况</span>
                <span>{{ dateRange }}</span>
              </div>

              <a-popover placement="bottom">
                <template slot="content">
                  <img src="./img/tl.svg" alt=""/>
                </template>

                <img src="./img/tip.svg" alt=""/>
              </a-popover>
            </div>
            <div class="bingChart-l-content">
              <Jyl :huanData="huanDataJyl" idnum="Jyls"></Jyl>
            </div>
          </div>
          <div class="bingChart-r">
            <div class="bingChart-l-top">
              <div>
                <span>无雨日分布情况</span>
                <span>{{ dateRange }}</span>
              </div>
              <!-- <img src="./img/tip.svg" alt="" /> -->
            </div>
            <div class="bingChart-l-content">
              <Wyr :huanData="huanDataWyr" idnum="Wyrs"></Wyr>
            </div>
          </div>
        </div>
        <a-card class="barcard">
          <div class="barsty">
            <div class="barsty-top">
              <div class="barsty-top-l">
                <span>气象物候预报</span>
                <span v-if="typeChanged==='5' || typeChanged==='6'"
                >{{ moment(datasbar.label[0]).format('yyyy/MM/DD') }} -
                {{ moment(datasbar.label[datasbar.label.length - 1]).format('yyyy/MM/DD') }}</span
                >
                <span v-else
                >{{ datasbar.label[0] }} -
                {{ datasbar.label[datasbar.label.length - 1] }}</span
                >
              </div>
              <div class="barsty-top-r">
                <j-select-depart
                  class="rrp"
                  @change="codeChange"
                  customReturnField="orgCode"
                  placeholder="请选择所属区划"
                  v-model="params.sysOrgCode"
                />
                <a-radio-group @change="typeChange" v-model="params.dayType">
                  <a-radio-button value="1"> 12小时</a-radio-button>
                  <a-radio-button value="2"> 24小时</a-radio-button>
                  <a-radio-button value="3"> 48小时</a-radio-button>
                  <a-radio-button value="4"> 72小时</a-radio-button>
                  <a-radio-button value="5"> 7日</a-radio-button>
                  <a-radio-button value="6"> 14日</a-radio-button>
                </a-radio-group>
              </div>
            </div>
            <div class="barsty-content">
              <Zonghe :datasbar="datasbar" idnum="zonghe"></Zonghe>
            </div>
          </div>
        </a-card>
        <a-card :bordered="false">
          <div class="change-content">
            <div class="list-content">
              <!-- 查询区域 -->
              <div class="table-page-search-wrapper">
                <a-form layout="inline" @keyup.enter.native="searchQuery">
                  <a-row :gutter="24">
                    <a-col :span="4">
                      <a-form-item label="区域">
                        <j-select-depart
                          class="rrp"
                          customReturnField="orgCode"
                          placeholder="请选择所属区划"
                          v-model="queryParam.sysOrgCode"
                        />
                      </a-form-item>
                    </a-col>
                    <a-col :span="3">
                      <a-form-item label="">
                        <a-input placeholder="站点名称" v-model="queryParam.searchStationName"></a-input>
                      </a-form-item>
                    </a-col>
                    <a-col :span="3">
                      <a-form-item label="">
                        <a-input placeholder="站点编号" v-model="queryParam.dataStation"></a-input>
                      </a-form-item>
                    </a-col>

                    <a-col :span="4">
                      <a-form-item label="采集时间">
                        <a-date-picker
                          class="rangestyle"
                          :showToday="false"
                          style="width: 100%"
                          v-model="queryParam.dataTime"
                          valueFormat="YYYY-MM-DD HH:mm:ss"
                          format="YYYY-MM-DD HH:mm:ss"
                          :show-time="{
                          showHour: true,
                          showMinute: false,
                          showSecond: false,
                          defaultValue: moment('00:00:00', 'HH:mm:ss'),
                        }"
                        ></a-date-picker>
                        <!-- <a-range-picker class="rangestyle" valueFormat="YYYY-MM-DD HH:mm:ss" format="YYYY-MM-DD HH:mm:ss" v-model="datearr" @change="onChange" /> -->
                      </a-form-item>
                    </a-col>
                    <a-col :span="4">
                      <a-form-item label="数据来源">
                        <a-select v-model="tempDataSouce" @change="sourceChange">
                          <a-select-option value="-1">全部</a-select-option>
                          <a-select-option value="0">国家监测站</a-select-option>
                          <a-select-option value="11">林业监测站</a-select-option>
                          <a-select-option value="12">应急监测站</a-select-option>
                          <a-select-option value="2">虚拟监测站</a-select-option>
                          <a-select-option value="3">智能终端</a-select-option>
                        </a-select>
                      </a-form-item>
                    </a-col>
                    <a-col :span="3">
                    <span style="float: left; overflow: hidden" class="table-page-search-submitButtons">
                      <a-button type="primary" @click="mysearchQuery" icon="search">查询</a-button>
                      <a-button type="primary" @click="searchResets" style="margin-left: 8px;margin-right: 8px"
                                class="btn-gray"
                      >重置</a-button>
                        <a-icon :type="showState ? 'eye-invisible' : 'eye'" @click="toggleColumn('dataState')"/>
                       <a @click="handleToggleSearch" style="margin-left: 8px">
                {{ toggleSearchStatus ? '收起' : '展开' }}
                <a-icon :type="toggleSearchStatus ? 'up' : 'down'"/>
              </a>
                    </span>
                    </a-col>
                  </a-row>
                  <a-row>
                    <template v-if="toggleSearchStatus">
                      <a-col :span="2">
                        <a-form-item label="无雨日">
                          <a-select v-model="queryParam.opNorain">
                            <a-select-option value="=">等于</a-select-option>
                            <a-select-option value=">=">大于等于</a-select-option>
                            <a-select-option value="<=">小于等于</a-select-option>
                          </a-select>
                        </a-form-item>
                      </a-col>
                      <a-col :span="2">
                        <a-form-item style="margin-left: 10px;">
                          <a-input-number placeholder="无雨日" style="width: 100%" :min="0"
                                          v-model="queryParam.dataNoraindays"></a-input-number>
                        </a-form-item>
                      </a-col>
                      <a-col :span="3">
                        <a-form-item style="margin-left: 30px;" label="火险等级">
                          <a-select v-model="queryParam.opFire">
                            <a-select-option value="=">等于</a-select-option>
                            <a-select-option value=">=">大于等于</a-select-option>
                            <a-select-option value="<=">小于等于</a-select-option>
                          </a-select>
                        </a-form-item>
                      </a-col>
                      <a-col :span="2">
                        <a-form-item style="margin-left: 10px;" label="">
                          <a-select placeholder="火险等级" v-model="queryParam.fire">
                            <a-select-option value="1">一级</a-select-option>
                            <a-select-option value="2">二级</a-select-option>
                            <a-select-option value="3">三级</a-select-option>
                            <a-select-option value="4">四级</a-select-option>
                            <a-select-option value="5">五级</a-select-option>
                          </a-select>
                        </a-form-item>
                      </a-col>

                      <a-col :span="2">
                        <a-form-item style="margin-left: 10px;" label="温度">
                          <a-select v-model="queryParam.opTemperature">
                            <a-select-option value="=">等于</a-select-option>
                            <a-select-option value=">=">大于等于</a-select-option>
                            <a-select-option value="<=">小于等于</a-select-option>
                          </a-select>
                        </a-form-item>
                      </a-col>
                      <a-col :span="2">
                        <a-form-item style="margin-left: 10px;" label="">
                          <a-input placeholder="温度(℃)" style="width: 100%" :min="0"
                                   v-model="queryParam.temperature"></a-input>
                        </a-form-item>
                      </a-col>

                      <a-col :span="2">
                        <a-form-item style="margin-left: 10px;" label="湿度">
                          <a-select v-model="queryParam.opHumidity">
                            <a-select-option value="=">等于</a-select-option>
                            <a-select-option value=">=">大于等于</a-select-option>
                            <a-select-option value="<=">小于等于</a-select-option>
                          </a-select>
                        </a-form-item>
                      </a-col>
                      <a-col :span="2">
                        <a-form-item style="margin-left: 10px;" label="">
                          <a-input placeholder="湿度(%)" style="width: 100%" :min="0"
                                   v-model="queryParam.humidity"></a-input>
                        </a-form-item>
                      </a-col>

                      <a-col :span="3">
                        <a-form-item style="margin-left: 10px;" label="可燃物含水率">
                          <a-select v-model="queryParam.opFzz">
                            <a-select-option value="=">等于</a-select-option>
                            <a-select-option value=">=">大于等于</a-select-option>
                            <a-select-option value="<=">小于等于</a-select-option>
                          </a-select>
                        </a-form-item>
                      </a-col>
                      <a-col :span="2">
                        <a-form-item style="margin-left: 10px;" label="">
                          <a-input placeholder="可燃物含水率%" style="width: 100%" :min="0"
                                   v-model="queryParam.dataFzz"></a-input>
                        </a-form-item>
                      </a-col>


                    </template>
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
                      <img shape="square" src="./img/latlng.png" @click="showLocation(record)"/>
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
      <div v-if="currentView === 'detailme'">
        <Details ref="detailme" :selectObj="selectObj"></Details>
      </div>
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
    <div v-if="currentView === 'water'">
      <WaterContentStatistics

      />
    </div>
    <!-- <meteorological-monitoring-modal
      :dituStatus="dituStatus"
      ref="modalForm"
      @ok="modalFormOk"
    ></meteorological-monitoring-modal> -->

    <!-- <div class="modes" v-if="false">
      <img @click="changeDtStatus" v-if="dituStatus" src="img/liebiao.svg" alt="" />
      <img @click="changeDtStatus" v-else src="img/ditu.svg" alt="" />
    </div> -->
  </div>
</template>

<script>
import '@assets/less/TableExpand.less'
import MeteorologicalMonitoringModal from './modules/MeteorologicalMonitoringModal'
import JSuperQuerys from './modules/JSuperQuery'
import { JeecgListMixin } from '@/mixins/JeecgListMixin'
import { getAction, getFileAccessHttpUrl } from '@api/manage'
import { DataFilterSelf } from '@/utils/util'
import { DEPART, USER_CODE, USER_INFO, ORGCODE, ROLELIST } from '@/store/mutation-types'
import Map from '@comp/mars-map/map.vue'
import Vue from 'vue'
import moment from 'moment'
import Zonghe from './chart/zonghe.vue'
import Wendu from './chart/wend.vue'
import Jyl from './chart/jy.vue'
import Wyr from './chart/wyr.vue'
import Details from './detail.vue'
import WaterContentStatistics from './waterContentStatistics.vue'
var maps = null
var graphicLayer = null
export default {
  name: 'WebFireFactorList',
  mixins: [JeecgListMixin],
  components: {
    Map,
    Details,
    Zonghe,
    Wendu,
    Jyl,
    Wyr,
    JSuperQuerys,
    MeteorologicalMonitoringModal,
    WaterContentStatistics
  },
  data() {
    return {
      currentView: 'forest',
      tempDataSouce:'',
      showState:false,
      wdqpermission: null,
      dateRange: null,
      centers: [],
      mapVisible: false,
      selectObj: {},
      detailStatus: false,
      huanDataWd: [],
      huanDataJyl: [],
      huanDataWyr: [],
      typeChanged:'6',
      typeNum: {
        1: 0,
        2: 0,
        3: 0,
        4: 0,
        5: 0,
      },
      charParams: {
        groupType: null, //地区
        dayNum: '7', //时间
        sysOrgCode: Vue.ls.get(USER_INFO).orgCode,
      },
      params: {
        dayType: '6',
        sysOrgCode: Vue.ls.get(USER_INFO).orgCode,
        // sysOrgCode: 'A01A13A20',//渝北玉峰山镇
      },
      datasbar: {
        type:0,
        label: [],
        curwendu:[],
        maxwendu: [],
        minwendu: [],
        yuliang: [],
        hsl: [],
      },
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
          title: '区县',
          align: 'center',
          dataIndex: 'county',
          customRender: (text) => {
            return text ? text : '/'
          },
        },
        // {
        //   title: '乡镇/国有林场',
        //   align: 'center',
        //   dataIndex: 'townForest',
        //   customRender: (text) => {
        //     return text ? text : '/'
        //   },
        // },
        {
          title: '编号',
          align: 'center',
          dataIndex: 'dataStation',
        },
        {
          title: '站点名称',
          align: 'center',
          dataIndex: 'villageStation',
          customRender: (text) => {
            if (!text) return '/';  // 处理空值

            // 查找"市"或"县"的位置  //区,会有什么景区的情况
            const indexOfShi = text.indexOf('市');
            const indexOfXian = text.indexOf('县');
            // 确定起始位置
            let startIndex = 0;
            if (indexOfShi !== -1) {
              startIndex = indexOfShi + 1; // 从"市"后面开始
            } else if (indexOfXian !== -1) {
              startIndex = indexOfXian + 1; // 从"县"后面开始
            }
            // 截取剩余文本
            const restText = text.substring(startIndex);
            // 处理截取后的文本
            if (text.length > 10) {
              return (
                <a-tooltip title={text}>
                  <span>{restText.substring(0, 10)}...</span>
                </a-tooltip>
              );
            }
            return restText || text.substring(0, 10); // 确保有内容显示
          },
        },
        {
          title: '温度',
          align: 'center',
          dataIndex: 'dataTemperature',
          customRender: (text) => {
            return text?`${text}℃`:'/'
          },
        },
        {
          title: '湿度',
          align: 'center',
          dataIndex: 'dataHumidity',
          customRender: (text) => {
            return text?`${text}%`:'/'
          },
        },
        {
          title: '风速',
          align: 'center',
          dataIndex: 'dataWindspeed',
          customRender: (text) => {
            return `${text}m/s`
          },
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
          },
        },
        {
          title: '气压',
          align: 'center',
          dataIndex: 'dataPressure',
          customRender: (text) => {
            return `${text}hpa`
          },
        },
        {
          title: '辐射',
          align: 'center',
          dataIndex: 'dataZfs',
          customRender: (text, record) => {
            if(record.dataSource === 0 || record.dataSource === 3){
              return '/'
            }
            return  `${text}w/m2` 
          },
        },
        {
          title: '可燃物含水率(1h)',
          align: 'center',
          dataIndex: 'dataFzz',
          customRender: (text) => {
            return text ? `${text}%` : '/'
          },
        },
        {
          title: '可燃物含水率(10h)',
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
            if(record.dataSource === 0 || record.dataSource === 2 || record.dataSource === 3){//国家站,虚拟站,只能发布终端,没含水率
              return '/'
            }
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
          title: '无雨日',
          align: 'center',
          dataIndex: 'dataNoraindays',
          customRender: (text) => {
            return text 

          },
        },
        {
          title: '位置',
          align: 'center',
          dataIndex: 'lng',
          scopedSlots: { customRender: 'latslot' },
        },
        {
          title: '火险等级',
          align: 'center',
          dataIndex: 'dataFire',
          customRender: (text) => {
            return `${text ? text + '级' : '/'}`
          },
        },
        {
          title: '采集时间',
          align: 'center',
          dataIndex: 'dataTime',
        },
        {
          title: '来源',
          align: 'center',
          dataIndex: 'dataState',
          visible: false,
          customRender: (text) => {
            console.log('dataState',text)
            let intNum = Math.trunc(parseFloat(text));//转换成整数
            return intNum === 0 ? '实况' : '预报'
          },

        },
        {
          title: '操作',
          dataIndex: 'action',
          align: 'center',
          scopedSlots: { customRender: 'action' },
        },
      ],
      url: {
        list: '/fgfws-factor-module/weather/weather/getRealTimeData',
      },
      hintVisible: false,
    }
  },
  created() {
    let wdq = ['市级管理员', '演示角色', '市级预报员', '总管理员']
    let roleList = Vue.ls.get(ROLELIST)
    roleList.forEach(e => {
        console.log('name:', e)
        if (wdq.includes(e)) {
          this.wdqpermission = 1
        }
      }
    )
    // let roleName = Vue.ls.get(ROLELIST) ? Vue.ls.get(ROLELIST)[0] : null
    this.departData = [Vue.ls.get(DEPART)] //初始化部门选择
    this.getTypeNum()
    this.getBingData()
    this.getQuYu(this.typeChanged)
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
    /// 切换“林区/含水”页面
  handleViewChange() {
    // 切换时可根据需要重置数据
    if (this.currentView === 'forest') {
      this.getBingData(); // 重新加载林区数据
    } else {
      // 通知子组件加载数据（如果需要）
      this.$nextTick(() => {
        const waterComp = this.$children.find(child => child.$options.name === 'WaterContentStatistics');
        if (waterComp) waterComp.loadWaterData();
      });
    }
  },
    sourceChange(val){
      this.queryParam.dataSource = val
      this.queryParam.realStationType = null
      if(val === "11"){
        this.queryParam.realStationType = "1" //林业
        this.queryParam.dataSource = '1'
        // console.log("林业")
      }
      if(val === "12"){
        this.queryParam.realStationType = "2" //应急
        this.queryParam.dataSource = '1'
        // console.log("应急")
      }
      // console.log("this.queryParam.dataSource"+this.queryParam.dataSource)
    },
    moment,
    codeChange(a, b, c) {
      this.getQuYu(this.typeChanged)
    },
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
    getQuYu(type) {
      getAction('/fgfws-factor-module/weather/weather/regionWeatherList', this.params).then((res) => {
        console.log(res)
        let obj = {
          type:type,
          label: [],
          curwendu:[],
          maxwendu: [],
          minwendu: [],
          yuliang: [],
          hsl: [],
          dayType: this.params.dayType,
        }
        res.result.map((item) => {
          obj.label.push(item.day)
          obj.curwendu.push(item.dataTemperature)
          obj.maxwendu.push(item.maxDataTemperature)
          obj.minwendu.push(item.minDataTemperature)
          obj.yuliang.push(item.rain)
          obj.hsl.push(item.combustibleMaterials)
        })
        this.datasbar = obj
      })
    },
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
    getTypeNum() {
      let par = {
        orgCode: Vue.ls.get(USER_INFO).orgCode,
      }
      getAction('/fgfws-system/sys/sysDepart/getSecondaryGroupCount', par).then((res) => {
        this.typeNum = res.result
      })
    },
    hideDEtail() {
      this.currentView='forest'
      this.detailStatus = false
    },
    handleEdits(record) {
      // this.$message.warning('你暂无此权限')
      // return
      this.currentView='detailme'
      this.detailStatus = true
      this.$nextTick(() => {
        window.scrollTo({
          top: 0,
          behavior: 'instant', // 使用平滑滚动
        })
        console.log(this.$refs.detailme)
        this.$refs.detailme.setData(record)
      })
    },
    changegroupType(num) {
      if (num == this.charParams.groupType) {
        this.charParams.groupType = null
        this.getBingData()
        return
      }
      this.charParams.groupType = num
      this.getBingData()
    },
    timeChange() {
      this.getBingData()
    },
    getBingData() {
      getAction('/fgfws-factor-module/weather/weather/weatherDistributionStat', this.charParams).then((res) => {
        let wd = res.result.temperatureList
        let jyl = res.result.rainfallList
        let wy = res.result.noRainDaysList
        this.dateRange = res.result.dateCycle
        this.huanDataWd = [
          { name: '<0℃', y: wd[0], color: 'rgb(67, 170, 139)' },
          { name: '0~20℃', y: wd[1], color: 'rgb(144, 190, 109)' },
          { name: '20~30℃', y: wd[2], color: 'rgb(248, 150, 30)' },
          { name: '30~40℃', y: wd[3], color: 'rgb(243, 114, 44)' },
          { name: '>40℃', y: wd[4], color: 'rgb(249, 65, 68)' },
        ]
        this.huanDataJyl = [
          { name: '无降雨', y: jyl[0], color: '#F8F8F8' },
          { name: '无效降雨', y: jyl[1], color: '#DEF7D0' },
          { name: '小雨', y: jyl[2], color: '#74DE6D' },
          { name: '中雨', y: jyl[3], color: '#65B8F9' },
          { name: '大雨', y: jyl[4], color: '#131FF3' },
          { name: '暴雨', y: jyl[5], color: '#F305F8' },
        ]
        this.huanDataWyr = [
        { name: '有雨', y: wy[0], color: '#F8F8F8' },
          { name: '1~3日无雨', y: wy[1], color: 'rgb(144, 190, 109)' },
          { name: '4~7日无雨', y: wy[2], color: 'rgb(249, 199, 79)' },
          { name: '8~15日无雨', y: wy[3], color: 'rgb(243, 114, 44)' },
          { name: '>15日无雨', y: wy[4], color: 'rgb(249, 65, 68)' },
          
        ]
      })
    },

    typeChange(e) {
      // console.log(e.target.value)
      this.typeChanged = e.target.value
      this.getQuYu(this.typeChanged)
      // this.chartData(this.params.stationId)
    },

    async getStationInfo(stationId) {
      const res = await getAction('/fgfws-factor-module/txStation/txStation/stationNewData', {
        stationId: stationId,
      })
      this.rightStationContentData = res.result
      // console.log(this.rightStationContentData);
    },
    onShowRightStation(stationData) {
      this.showRightStation = true
      this.rightStationData = stationData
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
        that.getStationInfo(event.graphic.attr.data.stationId)
        // that.handleEdit(event.graphic.attr.data)
        that.onShowRightStation(event.graphic.attr.data)
      })
      maps.addLayer(graphicLayer)
      this.init()
    },
    async init() {
      graphicLayer.clear()
      let { records } = await this.getData('/fgfws-factor-module/txStation/txStation/list')
      // console.log(records);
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
    haha(obj) {
      this.superQueryParams = obj
      this.loadData()
    },
    async mysearchQuery() {
      // if (this.queryParam.dataSource === '11' || this.queryParam.dataSource === '12') {
      //   this.queryParam.dataSource = '1';
      // }
      console.log(this.getQueryParams());
      console.log(11115554455445)
      const res = await this.searchQuery()
    },
    searchResets() {
      this.datearr = []
      // this.queryParam.dataTime_begin = null
      // this.queryParam.dataTime_end = null
      this.searchReset()
    },
    // 日期
    onChange(a, b, c) {
      this.queryParam.dataTime_begin = b[0]
      this.queryParam.dataTime_end = b[1]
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
  justify-content: space-between;
  align-items: center;
  &-le {
    display: flex;
    align-items: center;
    .hintImg{
      width: 20px;
      height: 20px;
      margin-right: 17px;
      font-size: 12px;
      position: relative;
      .hintContent{
        width: 429px;
        height: 310px;
        position: absolute;
        z-index: 1000;
        top: 15px;
        left: -25px;
      }
      img{
        width: 100%;
        height: 100%;
      }
    }
    > span {
      cursor: pointer;
      color: rgb(79, 79, 79);
      font-size: 14px;
      font-weight: 500;
      margin-right: 31px;
    }
    > .activespan {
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
