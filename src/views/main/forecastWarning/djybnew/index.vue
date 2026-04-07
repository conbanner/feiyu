<template>
  <div class="marsfa">
    <div v-if="hisStatus" @mousedown.stop="mousedown"
      @mouseleave="mouseleave"
      @mousemove="mousemove"
      @mouseup="mouseup"
      ref="slide"
      id="slidfa" class="marsfa-hisTimeline">
      <div v-for="(item, index) in timeData" :key="index" class="marsfa-hisTimeline-item">
        <div class="marsfa-hisTimeline-top">
          <div v-for="(value, key) in item.hours" :key="key"
            :class="hisParam.dates == item && hisParam.time == key ? 'activedivs' : ''" @click="selTime(key, item)">
            <span>{{ key | datefor }}</span>
            <div :class="value ? 'activediv' : ''"></div>
          </div>
          <!-- <div :class="hisParam.activeTime == '12' ? 'activedivs' : ''" @click="selTime('12')">
            <span>12:00</span>
            <div :class="timeData[12] ? 'activediv' : ''"></div>
          </div>
          <div :class="hisParam.activeTime == '16' ? 'activedivs' : ''" @click="selTime('16')">
            <span>16:00</span>
            <div :class="timeData[16] ? 'activediv' : ''"></div>
          </div>
          <div :class="hisParam.activeTime == '20' ? 'activedivs' : ''" @click="selTime('20')">
            <span>20:00</span>
            <div :class="timeData[20] ? 'activediv' : ''"></div>
          </div> -->
        </div>
        <div class="marsfa-hisTimeline-bot">
          {{ item.date | datess }}
        </div>
      </div>
    </div>
    <!-- <div v-if="selmenu==1" class="marsfa-his">
      <img class="a11" src="./img/lsTile.svg" alt="">
      <img class="a22" src="./img/selTime.svg" alt="">
      <a-date-picker :allowClear="false" v-model="hisParam.date" valueFormat="YYYY-MM-DD" class="hsrange" />
      <div class="marsfa-his-btn">
        <span @click="resetHisparams()">重置</span>
        <span>下载</span>
        <span @click="getTimeLevel()">查询</span>
      </div>
    </div> -->
    <div v-if="tylayer" class="zhuanyeLayerStyle">
      <div class="zhuanyeLayerStyle-top">
        <div class="zhuanyeLayerStyle-top-title">
          <img src="./img/djt.svg" alt="" />
        </div>
        <div class="zhuanyeLayerStyle-top-yz">
          <img src="./img/mx.svg" alt="" />
          <div class="zhuanyeLayerStyle-top-yz-content">
            <span v-for="item in modelList" :key="item.id" :class="mxid == item.id ? 'activeSpan' : ''"
              @click="sourcesChange(item)">{{ item.modelName }}</span>

          </div>
        </div>
        <div class="zhuanyeLayerStyle-top-ly">
          <img src="./img/ly.svg" alt="" />
          <div class="zhuanyeLayerStyle-top-ly-content">
            <span @click="dataSourceChange('-1')" :class="querParam.dataSource == '-1' ? 'activeSpan' : ''">全部</span>
            <span @click="dataSourceChange('0')" :class="querParam.dataSource == '0' ? 'activeSpan' : ''">国家站</span>
            <span @click="dataSourceChange('1')" :class="querParam.dataSource == '1' ? 'activeSpan' : ''">监测站</span>
            <span @click="dataSourceChange('2')" :class="querParam.dataSource == '2' ? 'activeSpan' : ''">虚拟站</span>
          </div>
        </div>
        <div class="zhuanyeLayerStyle-top-sj">
          <img src="./img/sj.svg" alt="" />
          <div class="zhuanyeLayerStyle-top-sj-content">
            <!-- <span @click="typeChange('1h')" :class="querParam.type == '1h' ? 'activeSpan' : ''">逐时</span>
            <span @click="typeChange('3h')" :class="querParam.type == '3h' ? 'activeSpan' : ''">3h</span>
            <span @click="typeChange('6h')" :class="querParam.type == '6h' ? 'activeSpan' : ''">6h</span> -->
            <span @click="typeChange('24h')" :class="querParam.type == '24h' ? 'activeSpan' : ''">24h</span>
            <span @click="typeChange('48h')" :class="querParam.type == '48h' ? 'activeSpan' : ''">48h</span>
            <span @click="typeChange('72h')" :class="querParam.type == '72h' ? 'activeSpan' : ''">72h</span>
          </div>
        </div>
      </div>
      <div class="zhuanyeLayerStyle-bot">
        <div @click="zhuanyeSearchReset()">重置</div>
        <div @click="zhuanyeDownload()">下载</div>
        <div @click="zhuanyeSearch()">推演</div>
      </div>
    </div>
    <!-- <div class="marsfa-classfy">
      <span @click="stationDeed = 1" :class="stationDeed == 1 ? 'activespan' : ''">全市</span>
      <span @click="stationDeed = 2" :class="stationDeed == 2 ? 'activespan' : ''">试验区</span>
    </div> -->
    <div class="marsfa-menu">
      <div @click="changeMenu(item)" class="marsfa-menu-item" :class="selmenu == item.id ? 'active' : ''"
        v-for="item in menu" :key="item.id">
        <img :src="selmenu == item.id ? item.selimg : item.img" :title="item.title" />
        <span>{{ item.title }}</span>
        <div v-if="item.title != '制作'" class="marsfa-menu-item-line"></div>
      </div>
    </div>
    <!-- <div class="marsfa-toolbar dx">
      <div
        class="marsfa-toolbar-item"
        v-if="item.title == '地形'"
        @click="leftMenu(item)"
        v-for="item in toolbar"
        :key="item.id"
      >
        <img :src="item.img" :title="item.title" />
        <span>{{ item.title }}</span>
      </div>
    </div> -->
    <div class="marsfa-toolbar">
      <div class="marsfa-toolbar-item" v-if="item.title != '全屏' && item.title != '专业' && item.title != '地形'"
        @click="leftMenu(item)" v-for="item in toolbar" :key="item.id">
        <img :src="item.img" :title="item.title" />
        <span>{{ item.title }}</span>
        <div v-if="item.title != '全屏' && item.title != '专业' && item.title != '工具'" class="marsfa-toolbar-item-line"></div>
      </div>
    </div>
    <div class="marsfa-toolbar zhuanye">
      <div class="marsfa-toolbar-item" v-if="item.title == '全屏'" @click="leftMenu(item)" v-for="item in toolbar"
        :key="item.id">
        <img :src="item.img" :title="item.title" />
        <span>{{ item.title }}</span>
      </div>
    </div>
    <div v-if="hisStatus" class="marsfa-timeType">
      <div class="marsfa-timeType-type">
        <div @click="timeTypeClassfyChange(item)" :class="hisParam.timeTypeClassfyData == item.value ? 'active' : ''"
          v-for="(item, index) in timeTypeClassfy" :key="index">
          {{ item.name }}
        </div>
      </div>
      <div class="marsfa-timeType-range">
        <a-range-picker @change="datePickers()" :allowClear="false" valueFormat="yyyy-MM-DD" format="yyyy-MM-DD"
          v-model="hisParam.date"></a-range-picker>
      </div>
    </div>
    <div v-if="tuliStatus && selmenu == 2" class="marsfa-tl">
      <div class="marsfa-tl-top">
        <span>{{ colorDiv[selectTuli].name }}</span>
        <div>
          <a-checkbox v-model="isShow.value" @change="onChangeVlaue"> 数值</a-checkbox>
          <a-checkbox v-model="isShow.color" @change="onChangeColor"> 填色</a-checkbox>
        </div>
      </div>
      <div class="marsfa-tl-center">
        <div v-for="item in colorDiv[selectTuli].colors" :style="{ background: item.color, width: itemWidth }"
          :key="item.color">
          <span>{{ item.num }}</span>
        </div>
      </div>
    </div>
    <div v-if="tuliStatus && selmenu == 1 && hisStatus" class="marsfa-tl">
      <div class="marsfa-tl-top">
        <span>{{ colorDiv[selectTuli].name }}</span>
        <div>
          <a-checkbox v-if="!hisStatus" v-model="isShow.value" @change="onChangeVlaue"> 数值</a-checkbox>
          <a-checkbox v-model="isShow.color" @change="onChangeColor"> 填色</a-checkbox>
        </div>
      </div>
      <div class="marsfa-tl-center">
        <div v-for="item in colorDiv[selectTuli].colors" :style="{ background: item.color, width: itemWidth }"
          :key="item.color">
          <span>{{ item.num }}</span>
        </div>
      </div>
    </div>
    <div v-if="mxxz && mxxzparams == '火险模型'" class="marsfa-tl">
      <div class="marsfa-tl-top">
        <span>{{ colorDiv['危险等级'].name }}</span>
        <div>
          <a-checkbox v-model="isShow.value" @change="onChangeVlaue"> 数值</a-checkbox>
          <a-checkbox v-model="isShow.color" @change="onChangeColor"> 填色</a-checkbox>
        </div>
      </div>
      <div class="marsfa-tl-center">
        <div v-for="item in colorDiv['危险等级'].colors" :style="{ background: item.color, width: itemWidth }"
          :key="item.color">
          <span>{{ item.num }}</span>
        </div>
      </div>
    </div>
    <Mars3d @onMapload="onMapload" :terrain="true" :mode="true" ref="mars3d"></Mars3d>
    <QxBotVue :selmenu="selmenu" ref="seTimeLine" :querParam="querParam" v-if="mxxz || tylayer" :timeType="timeType">
    </QxBotVue>
    <div id="zhuanye" class="zhuanyeLayer" style="display: none">
      <div v-if="!publishStatus" class="zhuanyeLayer-info" style="width: 300px">
        <div class="zhuanyeLayer-title">预报时间(未来)</div>
        <div class="zhuanyeLayer-content">
          <a-radio-group v-model="querParam.combustibleType">
            <a-row>
              <a-col :span="8">
                <a-radio value="1"> 1小时</a-radio>
              </a-col>
              <a-col :span="8">
                <a-radio value="3"> 3小时</a-radio>
              </a-col>
              <a-col :span="8">
                <a-radio value="6"> 6小时</a-radio>
              </a-col>
              <a-col :span="8">
                <a-radio value="24"> 24小时</a-radio>
              </a-col>
              <a-col :span="8">
                <a-radio value="48"> 48小时</a-radio>
              </a-col>
              <a-col :span="8">
                <a-radio value="72"> 72小时</a-radio>
              </a-col>
            </a-row>
          </a-radio-group>
        </div>

        <div class="zhuanyeLayer-title">数据来源</div>
        <div class="zhuanyeLayer-content">
          <a-radio-group v-model="querParam.dataSource">
            <a-row>
              <a-col :span="8">
                <a-radio value="国家站"> 国家站</a-radio>
              </a-col>
              <a-col :span="8">
                <a-radio value="监测站"> 监测站</a-radio>
              </a-col>
              <a-col :span="8">
                <a-radio value="虚拟站"> 虚拟站</a-radio>
              </a-col>
            </a-row>
          </a-radio-group>
        </div>
        <div class="zhuanyeLayer-title">调整火险等级</div>
        <div class="zhuanyeLayer-contents">
          <div>
            <span>+站点等级</span>
            <a-input-number id="inputNumber" size="small" v-model="querParam.staLevel" :min="0" :max="10" />
          </div>
          <div>
            <span>整体控制</span>
            <a-input-number id="inputNumber" size="small" v-model="querParam.num" :min="0" :max="10" />
          </div>
        </div>

        <div class="zhuanyeLayer-bottom">
          <div>生成</div>
          <div @click="downloadImg()">下载图片</div>
          <div @click="publics()">发布产品</div>
        </div>
      </div>
      <div class="publicsty" v-else>
        <div class="publicsty-editor">
          <j-editor v-model="model.digest" heights="450px" />
        </div>
        <div class="zhuanyeLayer-title">选择发布等级</div>
        <div class="zhuanyeLayer-contentup">
          <a-radio-group style="width: 100%" v-model="querParam.combustibleType">
            <a-row>
              <a-col :span="4">
                <a-radio value="1"> 一级</a-radio>
              </a-col>
              <a-col :span="4">
                <a-radio value="3"> 二级</a-radio>
              </a-col>
              <a-col :span="4">
                <a-radio value="6"> 三级</a-radio>
              </a-col>
              <a-col :span="4">
                <a-radio value="24"> 四级</a-radio>
              </a-col>
              <a-col :span="4">
                <a-radio value="48"> 五级</a-radio>
              </a-col>
            </a-row>
          </a-radio-group>
        </div>
        <div class="zhuanyeLayer-title">选择响应措施</div>
        <div class="zhuanyeLayer-contentup">
          <a-select v-model="model.cs" style="width: 100%" :dropdownStyle="{ zIndex: 2147483647 }">
            <a-select-option value="测试">测试</a-select-option>
          </a-select>
        </div>
        <div class="zhuanyeLayer-title">选择审核人</div>
        <div class="zhuanyeLayer-contentup">
          <a-select v-model="model.sh" style="width: 100%" :dropdownStyle="{ zIndex: 2147483647 }">
            <a-select-option value="测试">测试</a-select-option>
          </a-select>
        </div>
        <div class="zhuanyeLayer-bottoms">
          <div>发布产品</div>
        </div>
      </div>
    </div>
    <div class="marsfa-topContent">
      <div>{{ topTitle.label }}</div>
      <div>
        <span>{{ topTitle.startTime | datefilter }}</span> <span v-if="topTitle.endTime">-</span><span>{{ topTitle.endTime
          | datefilter }}</span>
      </div>
    </div>
    <DJdetail ref="detailsrgs" :stationId="besData.stationId" @changeBotstaus="changeBotstaus" v-if="botStatus">
    </DJdetail>
  </div>
</template>

<script>
var mapsqx
var graphicLayerQx
var canvasWindLayer
var graphicLayerFeng
// var pbfLayer
// import { kriging_bounds, kriging_colors } from './kriging/krigingConfig'
// import { kriging } from './kriging/kriging'
import Mars3d from '@/components/mars-map/index.vue'
import QxBotVue from './component/qxBotwh.vue'
import { getAction, postAction } from '@/api/manage'
import Jsons from '../../rwimg/cq.json'
// import Tenweather from './newComponent/krwdetail.vue'
import moment from 'moment'
import { DEPART, USER_CODE, ORGCODE, USER_INFO } from '@/store/mutation-types'
import Vue from 'vue'
import DJdetail from './component/krwdetail.vue'
// import { classfyData } from './newComponent/krwClassfy'
// 引入必要库
export default {
  components: { Mars3d, QxBotVue, DJdetail },
  data() {
    return {
      isDown: false,
      startX: 0,
      scrollLeft: 1500,
      hisParam: {
        dates:{},
        timeTypeClassfyData: 24,
        date: null,
        activeTime: ''
      },
      timeData: [],
      hisStatus: false,
      timeTypeClassfyData: 24,
      timeTypeClassfy: [
        { name: '未来24小时', value: 24 },
        { name: '未来48小时', value: 48 },
        { name: '未来72小时', value: 72 },
      ],
      modelList: [],
      tylayerTimeline: false,
      tylayer: false,
      mxxz: false,
      mxxzparams: '',
      mxid: 179,
      stationDeed: 1,
      topTitle: {
        label: null,
        startTime: null,
        endTime: null,
      },
      model: {},
      publishStatus: false,
      zylayer: null,
      pointData: [],
      isShow: {
        value: true,
        color: true,
      },
      selectTuli: null,
      tuliStatus: false,
      colorDiv: {
        危险等级: {
          name: '危险等级',
          colors: [
            { color: 'rgb(255, 255, 226)', num: '低' },
            { color: 'rgb(114, 223, 255)', num: '较低' },
            { color: 'rgb(255, 255, 0)', num: '较高' },
            { color: 'rgb(255, 173, 10)', num: '高' },
            { color: 'rgb(255, 0, 0)', num: '极高' },
          ],
        },
      },
      zhuanyestatus: false,
      querParam: {
        sources: null,
        type: null,
        date: null,
        dataSource: null,
      },
      currentTime: moment().format('YYYY-MM-DD HH:mm:ss'),
      timeType: '1',
      besData: {
        addressAndOrgCodeVO: {},
      },
      openfeng: 1,
      botStatus: false,
      selmenu: 0,
      seltype: 1,
      type: [
        { id: 1, name: '实况' },
        { id: 2, name: '2h' },
        { id: 3, name: '12h' },
        { id: 4, name: '24h' },
        { id: 5, name: '48h' },
      ],
      typefeng: [
        { id: 1, name: '开启效果' },
        { id: 2, name: '关闭效果' },
      ],
      toolbar: [
        { id: 1, img: require('./img/tc.svg'), selimg: null, title: '图层' },
        { id: 3, img: require('./img/ls.svg'), selimg: null, title: '工具' },
        { id: 4, img: require('./img/qp.svg'), selimg: null, title: '全屏' },
        { id: 5, img: require('./img/zy.svg'), selimg: null, title: '专业' },
        // { id: 6, img: require('./krwimg/dx.svg'), selimg: require('./krwimg/dx.svg'), title: '地形' },
      ],
      menu: [
        { id: 1, img: require('./img/lsicon.svg'), selimg: require('./img/lsiconsel.svg'), title: '历史' },
        { id: 2, img: require('./img/fx.svg'), selimg: require('./img/fxsel.svg'), title: '推演' },
        { id: 3, img: require('./img/fb.svg'), selimg: require('./img/fbsel.svg'), title: '制作' },
        // { id: 4, img: require('./img/fb.svg'), selimg: require('./img/fbsel.svg'), title: '站点' },
        // { id: 5, img: require('./img/fb.svg'), selimg: require('./img/fbsel.svg'), title: '地遥' },
      ],
      layerList: {
        中心城区: [],
        渝西地区: [],
        渝东新城: [],
        渝东北: [],
        渝东南: [],
      },


    }
  },
  methods: {
    mousedown(e) {
      let dom = this.$refs.slide
      this.isDown = true
      this.startX = e.pageX - dom.offsetLeft
      this.scrollLeft = dom.scrollLeft
      dom.style.cursor = 'grabbing' // 鼠标样式为抓取中
    },
    mouseleave(e) {
      let dom = this.$refs.slide
      this.isDown = false
      dom.style.cursor = 'grab' // 恢复鼠标样式为抓取手型
    },
    mouseup(e) {
      let dom = this.$refs.slide
      this.isDown = false

      dom.style.cursor = 'grab' // 恢复鼠标样式为抓取手型
    },
    mousemove(e) {
      let dom = this.$refs.slide
      if (!this.isDown) return
      e.preventDefault()
      const x = e.pageX - dom.offsetLeft
      const walk = (x - this.startX) * 2 // 控制拖动速度
      dom.scrollLeft = this.scrollLeft - walk
    },
    resetHisparams() {
      var flag = mapsqx.getLayerById('qxwd')
      if (flag) {
        flag.destroy()
      }
      this.hisParam.activeTime = null
      this.hisParam.date = null
      this.hisParam.timeTypeClassfyData = 24
      this.hisStatus = false
    },
    dateform(date) {
      return moment(date).format('MM/DD')
    },
    selTime(time, item) {
      console.log(time, item)
      var flag = mapsqx.getLayerById('qxwd')
        if (flag) {
          flag.destroy()
        }
      if (time == '回显') {

      } else {
        this.hisParam.dates = item
        this.hisParam.time = time
        this.topTitle = {
          label: '未来' + this.hisParam.timeTypeClassfyData + '小时森林火险等级预报',
          startTime: moment(this.hisParam.dates.date + ' ' + this.hisParam.time + ':00').format('MM月DD日 HH时'),
          // endTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
        }
       
        if (!item.hours[time]) {
          this.$message.warning('暂未发布！')
          return
        }
      }


      let cql = `level_time = '${this.hisParam.dates.date + " " + (this.hisParam.time <= 9 ? ('0' + this.hisParam.time) : this.hisParam.time)}:00:00' and sysOrgCode like '${Vue.ls.get(USER_INFO).orgCode}%' and model = ${this.hisParam.timeTypeClassfyData}`
      var tileLayer = new mars3d.layer.WmsLayer({
        id: 'qxwd',
        url: 'http://58.144.147.215:90/geoservers/geoserver/fph/wms',
        // layers: 'fph:gis_fire_level_origin',
        layers: 'fph:gis_fire_level_change',
        parameters: {
          transparent: true,
          format: 'image/png',
          cql_filter: cql,
        },
        zIndex: 1,
        getCapabilities: false,
        enablePickFeatures: false,
        popup: false,
        show: true,
      })
      mapsqx.addLayer(tileLayer)
    },
    getTimeLevel() {
      // if(!this.hisParam.date){
      //   this.$message.warning('请先选择时间！')
      //   return
      // }
      var flag = mapsqx.getLayerById('qxwd')
      if (flag) {
        flag.destroy()
      }

      let par = {
        startStr: this.hisParam.date[0],
        endStr: this.hisParam.date[1],
        timeRange: this.hisParam.timeTypeClassfyData,
        code: Vue.ls.get(USER_INFO).orgCode
      }
      // this.timeData = arr
      getAction('/fgfws-factor-module/tedFireNotice/tedFireNotice/getHistoryDataRange', par).then(res => {
        console.log(res)
        this.timeData = res.result ? res.result:[]
        // console.log('last data:{}',this.timeData[this.timeData.length-1])
        // 1. 从后往前查找第一个 hours 不全为 false 的记录
        const lastValidRecord = [...this.timeData].reverse().find(item =>
          Object.values(item.hours).some(val => val)
        );
        let lastValidHour=null;
        if (lastValidRecord) {
          // 2. 提取 date 和 hours 中为 true 的小时数
          const { hours } = lastValidRecord;
          const validHours = Object.entries(hours)
            .filter(([hour, isAvailable]) => isAvailable)
            .map(([hour]) => hour);

          // 3. 取最后一个有效的小时数
          lastValidHour = validHours[validHours.length - 1];

          console.log("Latest Record:", lastValidRecord);
          console.log("Last Available Hour:", lastValidHour);
        } else {
          console.log("No valid record found.");
        }
        this.selTime(lastValidHour,lastValidRecord)
        // this.timeData.date = this.dateform(this.hisParam.date)
        this.hisStatus = true
      }).catch(() => {
        this.hisStatus = true
      })
    },
    datePickers() {
      this.topTitle = {
          label: null,
          startTime: null,
        }
      var flag = mapsqx.getLayerById('qxwd')
      if (flag) {
        flag.destroy()
      }
      this.getTimeLevel()
    },
    timeTypeClassfyChange(obj) {
      this.topTitle = {
          label: null,
          startTime: null,
        }
      var flag = mapsqx.getLayerById('qxwd')
      if (flag) {
        flag.destroy()
      }
      this.hisParam.timeTypeClassfyData = obj.value
      this.getTimeLevel()
    },
    getmodellist() {
      const url = '/fgfws-factor-module/modelGodown/pageList'
      getAction(url).then(res => {
        if (res.success) {
          if (res.result.records.length > 0) {
            this.modelList = res.result.records.filter(item => item.status === 1)
            this.mxid = this.modelList[0].id
            //this.model.mxxzparams = this.modelList[0].modelName
            switch (this.mxid) {
              case 205: {
                this.$message.warning('功能开发中')
                this.mxxzparams = '火险模型'
                break
              }
              case 179: {
                this.mxxzparams = '火险模型'
                break
              }
              case 203: {
                this.mxxzparams = '因子权重'
                break
              }
              default:
                this.mxxzparams = '火险模型'
            }
          } else {
            this.modelList = []
          }
        } else {
          that.$message.error(res.message)
        }
      })
    },
    mxchange() {
      graphicLayerFeng.clear()
      graphicLayerQx.clear()
      this.botStatus = false
      var flag = mapsqx.getLayerById('qxwd')
      if (flag) {
        flag.destroy()
      }
      this.mxxz = false
      if (this.mxxzparams == '火险模型') {
        this.selectTuli = '危险等级'
      }
    },
    mxxzSearch() {
      this.mxxz = true
      graphicLayerFeng.clear()
      graphicLayerQx.clear()
      this.botStatus = false
      var flag = mapsqx.getLayerById('qxwd')
      if (flag) {
        flag.destroy()
      }
      if (this.mxxzparams == '火险模型') {
        this.currentTime = moment().format('yyyy-MM-DD HH') + ':00:00'
        this.selectTuli = '危险等级'
        this.isShow.value = true
        this.isShow.color = true
        this.$nextTick(() => {
          if (this.tuliStatus == true) {
            this.$refs.seTimeLine.getHourlyData(1)
          }
        })
        this.getImg('分析', window._CONFIG['土壤(MC)'])
      } else {
        this.currentTime = moment().format('yyyy-MM-DD HH') + ':00:00'
        this.addQxmx()
      }
    },
    addQxmx() {
      graphicLayerFeng.clear()
      graphicLayerQx.clear()
      this.botStatus = false
      var flag = mapsqx.getLayerById('qxwd')
      if (flag) {
        flag.destroy()
      }
      let that = this
      let time
      time = moment(this.currentTime).format('YYYY-MM-DD')
      var tileLayer = new mars3d.layer.WmsLayer({
        id: 'qxwd',
        url: 'http://58.144.147.215:90/geoservers/geoserver/fph/wms',
        layers: 'fph:gis_fireLevel_meteorology',
        parameters: {
          transparent: true,
          format: 'image/png',
          cql_filter: `level_time='${moment(that.currentTime).format('YYYY-MM-DD HH') + ':00:00'
            }' and sysOrgCode like '${Vue.ls.get(USER_INFO).orgCode}%'  and region like '%${that.stationDeed
            }%' and type like '%2%'`,
        },
        getCapabilities: false,
        enablePickFeatures: false,
        popup: false,
        zIndex: 1,
        show: true,
      })
      mapsqx.addLayer(tileLayer)
    },
    topLabel(type, num) {
      // 创建一个表示特定日期时间的Date对象（2024年9月2日15:00:00）
      const specificDate = moment(this.currentTime, 'YYYY-MM-DD HH:mm:ss')
      // 创建一个表示当前日期时间的Date对象
      const currentDate = moment().format('yyyy-MM-DD HH') + ':00:00'
      // 比较特定日期和当前日期
      let str = '预报'
      if (specificDate.isAfter(currentDate) || specificDate.isSameOrAfter(currentDate)) {
        str = '预报'
      } else if (specificDate.isBefore(currentDate)) {
        str = '预报'
      } else {
        str = '实况'
      }
      if (num == 1) {
        switch (type) {
          case 1:
            this.topTitle = {
              label: '未来' + this.getTimetype() + '小时森林火险等级' + str,
              startTime: moment(this.currentTime).format('MM月DD日 HH时')
              // endTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
            }
            break
          case 2:
            this.topTitle = {
              label: '未来' + this.getTimetype() + '小时森林火险等级' + str,
              startTime: moment(this.currentTime).format('MM月DD日 HH时')
              // endTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
            }
            break

          default:
            break
        }
      }
    },
    publics() {
      layer.title('编辑', parent.$('#zhuanyesss123').parent().attr('id').replace('layui-layer', ''))
      this.publishStatus = !this.publishStatus
    },
    addKrwLayer(type, num) {
      let arr = this.layerList[type]
      if (num == 1) {
        arr.map((item) => {
          var flag = mapsqx.getLayerById(item)
          if (flag) {
            mapsqx.removeLayer(flag)
          }
        })
        return
      }

      let weiadd = this.classfyData[type].filter((element) => !arr.includes(element.name))
      weiadd.map((item) => {
        var flag = mapsqx.getLayerById(item.name)
        if (flag) {
          mapsqx.removeLayer(flag)
        } else {
        }
      })

      arr.map((item) => {
        var flag = mapsqx.getLayerById(item)
        if (flag) {
        } else {
          let result = this.classfyData[type].find((items) => items.id === item)
          if (!result.url) {
            return
          }
          var tileLayer = new mars3d.layer.WmsLayer(result)
          mapsqx.addLayer(tileLayer)
        }
      })
    },
    krwadd(a, b) {
      this.addKrwLayer('中心城区')
    },
    krwadd1(a, b) {
      this.addKrwLayer('渝西地区')
    },
    krwadd4(a, b) {
      this.addKrwLayer('渝东新城')
    },
    krwadd2(a, b) {
      this.addKrwLayer('渝东北')
    },
    krwadd3(a, b) {
      this.addKrwLayer('渝东南')
    },
    setTime() {
      this.currentTime = moment().format('YYYY-MM-DD HH:mm:ss')
    },
    sourcesChanges(e) {
      this.querParam.type = null
      this.querParam.date = null
      if (this.querParam.dataSource == 2 && this.querParam.sources == '可燃物(MC)') {
        var flag = mapsqx.getLayerById('qxwd')
        if (flag) {
          flag.show = false
          flag.destroy()
        }
      }
    },
    disabledDate(date) {
      if (!date) {
        return false
      }
      const currentDate = new Date()
      const diff = Math.floor((date - currentDate) / (1000 * 60 * 60 * 24)) // 计算日期差值
      console.log(diff)
      return diff > 3 || diff < -8
    },
    onChangedates() {
    },
    onChangeVlaue(e) {
      graphicLayerFeng.clear()
      if (this.isShow.value) {
        this.addPoint()
      } else {
        graphicLayerFeng.clear()
      }
    },
    onChangeColor(e) {
      console.log(e)
      if (this.isShow.color) {
        if (this.hisStatus) {
          this.selTime('回显')
        } else {
          if (!this.zhuanyestatus) {
            this.getImg('分析')
            // mapsqx.on('click', this.clickmap)
          } else {
            var flag = mapsqx.getLayerById('qxwd')
            if (flag) {
              flag.show = true
            }
          }
        }

      } else {
        var flag = mapsqx.getLayerById('qxwd')
        // mapsqx.off('click', this.clickmap)
        if (flag) {
          flag.show = false
        }
      }
    },
    typeChange(type) {
      this.querParam.type = type
      this.setTime()
    },
    dataSourceChange(type) {
      this.querParam.dataSource = type
    },
    sourcesChange(item) {
      console.log('type=', item)
      // 179,203,205
      console.log('modleid:' + item.id)
      this.mxid = item.id
      // const id = item.id
      switch (item.id) {
        case 205: {
          this.$message.warning('功能开发中')
          this.mxxzparams = '火险模型'
          break
        }
        case 179: {
          this.mxxzparams = '火险模型'
          break
        }
        case 203: {
          this.mxxzparams = '因子权重'
          break
        }
        default:
          this.mxxzparams = '火险模型'
      }
      this.querParam.date = null
      this.querParam.sources = this.mxxzparams
      this.currentTime = moment().format('YYYY-MM-DD HH:mm:ss')
      var flag = mapsqx.getLayerById('qxwd')
      if (flag) {
        flag.show = false
        flag.destroy()
      }
      graphicLayerFeng.clear()
      // this.clearKrwclassfy()
    },
    clearKrwclassfy() {
      // 清除可燃物分类图层
      this.addKrwLayer('中心城区', 1)
      this.addKrwLayer('渝西地区', 1)
      this.addKrwLayer('渝东新城', 1)
      this.addKrwLayer('渝东南', 1)
      this.addKrwLayer('渝东北', 1)
      this.layerList = {
        中心城区: [],
        渝西地区: [],
        渝东新城: [],
        渝东北: [],
        渝东南: [],
      }
    },
    changeTimes(times) {
      this.isShow.value = true
      this.isShow.color = true
      this.currentTime = times

      if (this.mxxz) {
        if (this.mxxzparams == '火险模型') {
          this.getImg('分析', window._CONFIG['sd'])
        } else {
          this.addQxmx()
        }

        return
      }
      this.topLabel(this.selmenu, 1)
      if (this.zhuanyestatus) { //专业模式
        this.getZydata()
        return
      }
      if (this.tylayer) {  //专业模式
        this.getZydata()
        return
      }

      switch (this.selmenu) {
        case 1:
          //历史
          this.querParam.type = '24h'
          //设置currentTime,让时间子页面显示当前时间
          this.currentTime = moment(this.currentTime).format('YYYY-MM-DD HH') + ':00:00'
          this.getImg('历史', window._CONFIG['wd'])
          break
        case 2:
          //分析
          this.getImg('分析', window._CONFIG['sd'])
          break
        case 3:
          //制作
          this.getImg('制作', window._CONFIG['土壤(MC)'])
          break
        case 4:
          //测试
          this.getRealStationLayer('站点')
          break
        case 5:
          //测试
          this.getDiyaoMapLayer('地遥')
          break
        default:
          break
      }
    },
    getZydata() {
      let that = this
      this.isShow.color = true
      var flag = mapsqx.getLayerById('qxwd')
      if (flag) {
        flag.show = false
        flag.destroy()
      }
      let par = {
        time: moment(this.currentTime).format('YYYY-MM-DD HH') + ':00:00',
        sysOrgCode: Vue.ls.get(USER_INFO).orgCode,
        dataSource: this.querParam.dataSource,
        stationDeed: this.stationDeed,
        modelType: this.getTimetype(),
      }
      let shadow = layer.load(0, {
        shade: [0.5, '#000'],
        content: '数据加载中,请稍后...',
      })
      let url

      url = 'fgfws-factor-module/weather/weather/getFireLevels'

      getAction(url, par)
        .then((res) => {
          layer.close(shadow)
          if (res.code == 500) {
            this.$message.error(res.message)
            return
          }
          this.pointData = res.result
          if (this.querParam.sources == '可燃物(MC)' && this.querParam.dataSource == '2') {
            this.addPoint(1)
            return
          }
          this.addPoint()
          if (this.querParam.sources == '可燃物载量') {
            this.initFeng(res.result)
          } else {
            this.addWmsLayer()
          }
        })
        .catch((err) => {
          layer.close(shadow)
          this.$message.error(err.message)
        })
    },
    getRealStationLayer() {
      let that = this
      let shadow = layer.load(0, {
        shade: [0.5, '#000'],
        content: '数据加载中,请稍后...',
      })
      graphicLayerFeng.clear()
      // if (pbfLayer) {
      //   mapsqx.removeLayer(pbfLayer)
      // }

      var flag = mapsqx.getLayerById('qxwd')
      if (flag) {
        flag.show = false
        flag.destroy()
      }
      let url_station = 'fgfws-factor-module/txStation/txStation/getStationStatus'
      let par_station = {
        sysOrgCode: 'A01*',
        pageNo: 1,
        pageSize: 200,
      }
      getAction(url_station, par_station).then((res) => {
        console.log('res{}', res)
        layer.close(shadow)
        if (res.code == 500) {
          this.$message.error(res.message)
          return
        }
        this.pointData = res.result
        this.addPoint()
      })
    },
    async getDiyaoMapLayer() {
      let shadow = layer.load(0, {
        shade: [0.5, '#000'],
        content: '数据加载中,请稍后...',
      })
      graphicLayerFeng.clear()
      var flag = mapsqx.getLayerById('qxwd')
      if (flag) {
        flag.show = false
        flag.destroy()
      }
      //加载地遥数据
      let urlQuery = 'https://slfh.zwzhlz.cn/zhlz/api/zhlzProdJZEngine/JZEngine/v2/services/fhyjcz_59235294/vtserver/tile/param'
      //   let url = 'https://t1.digitalcq.com/seplatform/servicemgr/proxy/cqsk/CDZO1ME/QzNFU0NfLVhtZElSRHZ3YlRhRGtYTDRncE5zcVZVQVZFTUpEZUMtTnZ1Zw==/resources/style/only'
      let url = 'https://slfh.zwzhlz.cn/zhlz/api/zhlzProdJZEngine/JZEngine/v2/services/fhyjcz_59235294/vtserver/resources/style/only'
      let parQuery = {
        'sourceLayerRequests': [
          {
            'search': [
              {
                'data_time.eq': moment(this.currentTime).format('YYYY-MM-DD HH') + ':00:00',
              }
            ],
            'sourceLayerName': '457839494830231735'
          }
        ]
      }

      const res = await postAction(urlQuery, parQuery)
      console.log('parRes{}', res)
      if (res.success == true) {
        const par = { param: res.data }
        console.log('进行下一步', par)
        getAction(url, par).then((res) => {
          console.log('res{}', res)
          if (res.code == 500) {
            this.$message.error(res.message)
            return
          }
          // 在 lib\mars3d\thirdParty\pbf-mapbox\PbfLayer.js 中定义的
          // pbfLayer = new PbfLayer({
          //   style: res,
          //   popup: 'all'
          // })
          // pbfLayer.zIndex = 11
          // mapsqx.addLayer(pbfLayer)
          // // 单击事件
          // pbfLayer.on(mars3d.EventType.click, function (event) {
          //   console.log('单击了矢量数据，共' + event.features.length + '条', event)
          // })
        })

      }
      let urlfire = '/fgfws-factor-module/weather/weather/getFireLevels'

      let graphic = graphicLayerQx.getGraphicById('billqx')
      if (graphic) {
        let params = {
          lng: graphic.point.lng,
          lat: graphic.point.lat,
          time: par.time,
          factor: '火险等级',
          timeLevel: this.getTimetype(),
        }

        let ress = await getAction('/fgfws-factor-module/weather/weather/findQxByCoordinates?dataType=2', params)
        if (ress.code == 200) {
          this.besData = ress.result ? ress.result : { addressAndOrgCodeVO: {} }
        } else {
          this.$message.warning(ress.message)
          this.besData = { addressAndOrgCodeVO: {} }
        }
      }

      let parfire = {
        sysOrgCode: Vue.ls.get(USER_INFO).orgCode,
        time: '2025-06-18 08:00:00',
        stationDeed: this.stationDeed,
        modelType: 1,
        dataSource: -1
      }
      getAction(urlfire, parfire).then((res) => {
        console.log(res, '1===============可燃物')
        if (res.result.length == 0) {
          this.$message.warning('暂无数据')
          layer.close(shadow)
          return
        }
        this.pointData = res.result //点位数据
        this.addPoint()
        layer.close(shadow)
      })
      layer.close(shadow)
    },
    addWmsLayer() {
      let that = this
      let layers
      console.log(this.querParam, 'wwww')
      switch (this.querParam.sources) {
        case '火险模型':
          layers = 'fph:gis_fireLevel'
          break
        case '因子权重':
          layers = 'fph:gis_factorFire'
          break
        default:
          break
      }
      let str
      if (this.querParam.sources == '火险模型') {
        switch (this.querParam.type) {
          case '1h':
            str = 0
            break
          case '3h':
            str = 3
            break
          case '6h':
            str = 6
            break
          case '24h':
            str = 24
            break
          case '48h':
            str = 48
            break
          case '72h':
            str = 72
            break

          default:
            break
        }
      }
      if (!layers) {
        return
      }

      let time = moment(this.currentTime).format('YYYY-MM-DD HH') + ':00:00'
      // if (this.selmenu === 1) {
      //   time = moment(this.currentTime).add(-1, 'day').format('YYYY-MM-DD HH') + ':00:00'
      // }
      console.log("map time:", time)
      let cql
      if (this.querParam.sources == '火险模型') {
        cql = `type = '${this.querParam.dataSource == -1 ? 2 : this.querParam.dataSource}' and model = '${str}' and level_time='${moment(time).format('YYYY-MM-DD HH') + ':00:00'
          }' and sysOrgCode like '${Vue.ls.get(USER_INFO).orgCode}%'  and region like '${that.stationDeed
          }%' `
      } else {
        cql = `type = '${this.querParam.dataSource == -1 ? 2 : this.querParam.dataSource}'  and level_time='${moment(time).format('YYYY-MM-DD HH') + ':00:00'
          }' and sysOrgCode like '${Vue.ls.get(USER_INFO).orgCode}%'  and region like '${that.stationDeed
          }%' `
      }

      var tileLayer = new mars3d.layer.WmsLayer({
        id: 'qxwd',
        url: 'http://58.144.147.215:90/geoservers/geoserver/fph/wms',
        layers: layers,
        parameters: {
          transparent: true,
          format: 'image/png',
          cql_filter: cql,
        },
        zIndex: 1,
        getCapabilities: false,
        enablePickFeatures: false,
        popup: false,
        show: true,
      })
      mapsqx.addLayer(tileLayer)
    },
    leftMenu(obj) {
      let that = this
      if (obj.id == 6) {
        let opt = {
          name: '态势分析',
          icon: 'fa fa-object-group',
          uri: 'widgets/denggaoxian/widget.js',
        }
        mars3d.widget.activate(opt)
      }
      if (obj.id == 5) {
        this.currentTime = moment().format('yyyy-MM-DD HH') + ':00:00'
        graphicLayerFeng.clear()
        graphicLayerQx.clear()
        this.botStatus = false
        this.topTitle = {
          label: null,
          startTime: null,
          endTime: null,
        }
        var flag = mapsqx.getLayerById('qxwd')
        if (flag) {
          flag.destroy()
        }
        // mapsqx.off('click', this.clickmap)

        this.tuliStatus = false
        this.selmenu = null
        this.mxxzparams = '气象模型'
        this.zylayer = layer.open({
          id: `ybyjs`,
          title: '预报预警',
          skin: 'layer_styleback',
          type: 1,
          offset: 'r',
          shade: false,
          resize: false,
          content: $(`#mxxz`),
          end: function (a, b) {
            layer.close(that.zylayer)
            that.mxxz = false
            that.zylayer = null
            var flags = mapsqx.getLayerById('qxwd')
            if (flags) {
              flags.destroy()
            }
          },
          success: function (layero, index) {
          },
        })
      }
      if (obj.id == 4) {
        let element = document.documentElement // 获取整个文档
        if (document.fullscreenElement) {
          document.exitFullscreen()
        } else {
          element.webkitRequestFullscreen()
        }
      }
      if (obj.id == 1) {
        let opt = {
          name: '图层',
          icon: 'fa fa-tasks',
          uri: 'widgets/manageLayers/widget.js',
        }
        mars3d.widget.activate(opt)
      }
      if (obj.id == 3) {
        let opt = {
          name: '图上量算',
          icon: 'fa fa-calculator',
          uri: 'widgets/measure/widget.js',
        }
        mars3d.widget.activate(opt)
      }
      console.log(obj)
    },
    changeBotstaus() {
      this.botStatus = false
    },
    async getImg(type, colors) {
      let that = this
      let shadow = layer.load(0, {
        shade: [0.5, '#000'],
        content: '数据加载中,请稍后...',
      })
      graphicLayerFeng.clear()
      // mapsqx.removeLayer(pbfLayer)
      var flag = mapsqx.getLayerById('qxwd')
      if (flag) {
        flag.show = false
        flag.destroy()
      }
      let par = {
        sysOrgCode: Vue.ls.get(USER_INFO).orgCode,
        time: moment(this.currentTime).format('YYYY-MM-DD HH') + ':00:00',
        stationDeed: this.stationDeed,
        modelType: 24,
        dataSource: -1
      }
      //选择了历史,默认请求前一天
      if (type === '历史') {
        par.time = moment(this.currentTime).add(-1, 'day').format('YYYY-MM-DD HH') + ':00:00'
      }

      let url = '/fgfws-factor-module/weather/weather/getFireLevels'

      let graphic = graphicLayerQx.getGraphicById('billqx')
      if (graphic) {
        let params = {
          lng: graphic.point.lng,
          lat: graphic.point.lat,
          time: par.time,
          factor: '火险等级',
          timeLevel: this.getTimetype(),
        }

        let ress = await getAction('/fgfws-factor-module/weather/weather/findQxByCoordinates?dataType=2', params)
        if (ress.code == 200) {
          this.besData = ress.result ? ress.result : { addressAndOrgCodeVO: {} }
        } else {
          this.$message.warning(ress.message)
          this.besData = { addressAndOrgCodeVO: {} }
        }
      }

      getAction(url, par).then((res) => {
        console.log(res, '2===============可燃物')
        if (res.result.length == 0) {
          this.$message.warning('暂无数据')
          layer.close(shadow)
          return
        }
        this.pointData = res.result //点位数据
        this.addPoint()
        this.addWmsLayer()

        // let layers
        // switch (type) {
        //   case '历史':
        //     layers = 'gis_fireLevel'
        //     break
        //   case '分析':
        //     layers = 'gis_fireLevel'
        //     break
        //   case '制作':
        //     layers = ''
        //     break
        //
        //   default:
        //     break
        // }
        // if (!layers) {
        //   layer.close(shadow)
        //   return
        // }
        // var tileLayers = new mars3d.layer.WmsLayer({
        //   id: 'qxwd',
        //   url: 'http://58.144.147.215:90/geoservers/geoserver/fph/wms',
        //   layers: layers,
        //   parameters: {
        //     transparent: true,
        //     format: 'image/png',
        //     cql_filter: `type = '2' and model = '0' and level_time='${
        //       moment(this.currentTime).format('YYYY-MM-DD HH') + ':00:00'
        //     }' and sysOrgCode like '${Vue.ls.get(USER_INFO).orgCode}%' and region like '%${
        //       that.stationDeed
        //     }%'`,
        //   },
        //   getCapabilities: false,
        //   enablePickFeatures: false,
        //   popup: false,
        //   zIndex: 17,
        //   show: true,
        // })
        // mapsqx.addLayer(tileLayers)
        //
        layer.close(shadow)
      })
    },
    zhuanyeDownload() {
      let layer
      let that = this
      if (this.querParam.sources == '火险模型') {
        layer = 'fph:gis_fireLevel'
      } else {
        layer = 'fph:gis_factorFire'
      }

      let url =
        'http://58.144.147.215:90/geoservers/geoserver/fph/wms?service=WMS&version=1.1.0&request=GetMap&layers=' +
        layer +
        '&bbox=105.28806298518072%2C28.16350353113062%2C110.1956422753128%2C32.204168050232944&width=768&height=632&srs=EPSG%3A4490&styles=&format=image%2Fpng'
      let urls = url + `&cql_filter=level_time='${moment(this.currentTime).format('YYYY-MM-DD HH') + ':00:00'}' `
      // and region like '%${this.stationDeed}%' and type like '%2%'
      window.open(urls)
      return
      // 创建一个a标签
      const link = document.createElement('a')
      link.href = urls
      link.download = '火险等级.png' // 设置要下载的文件名

      // 模拟点击a标签来触发下载
      document.body.appendChild(link) // 将a标签添加到页面中
      link.click() // 模拟点击

      // 下载完成后移除a标签
      document.body.removeChild(link)
    },
    downloadImg() {
      // mapsqx.expImage()
      let layer
      if (this.mxxz) {
        if (this.mxxzparams == '火险模型') {
          layer = 'fph:gis_fireLevel'
        } else {
          layer = 'fph:gis_fireLevel_meteorology'
        }
      } else {
        layer = 'fph:gis_fireLevel'
      }
      let url =
        'http://58.144.147.215:90/geoservers/geoserver/fph/wms?service=WMS&version=1.1.0&request=GetMap&layers=' +
        layer +
        '&bbox=105.28806298518072%2C28.16350353113062%2C110.1956422753128%2C32.204168050232944&width=768&height=632&srs=EPSG%3A4490&styles=&format=image%2Fpng'
      let urls = url + '&cql_filter=' + `level_time='${moment(this.currentTime).format('YYYY-MM-DD HH') + ':00:00'}' `
      // and region like '%${this.stationDeed}%' and type like '%2%'
      window.open(urls)
      return
      // 创建一个a标签
      const link = document.createElement('a')
      link.href = urls
      link.download = '火险等级.png' // 设置要下载的文件名

      // 模拟点击a标签来触发下载
      document.body.appendChild(link) // 将a标签添加到页面中
      link.click() // 模拟点击

      // 下载完成后移除a标签
      document.body.removeChild(link)
    },
    isPointInsideMultiPolygon(multiPolygons, point) {
      for (const polygons of multiPolygons) {
        for (const polygon of polygons) {
          let inside = false
          for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
            const xi = polygon[i][0]
            const yi = polygon[i][1]
            const xj = polygon[j][0]
            const yj = polygon[j][1]

            const intersect =
              yi > point[1] !== yj > point[1] && point[0] < ((xj - xi) * (point[1] - yi)) / (yj - yi) + xi
            if (intersect) inside = !inside
          }
          if (inside) return true
        }
      }
      return false
    },
    getTimetype() {
      // if (!this.tylayer) {
      //   return null
      // }
      let str
      if (this.querParam.sources == '火险模型') {
        switch (this.querParam.type) {
          case '1h':
            str = 0
            break
          case '3h':
            str = 3
            break
          case '6h':
            str = 6
            break
          case '24h':
            str = 24
            break
          case '48h':
            str = 48
            break
          case '72h':
            str = 72
            break

          default:
            break
        }
      }
      return str
    },
    async clickmap(point) {
      let that = this
      let par = {
        lng: point.lng,
        lat: point.lat,
        modelType: this.getTimetype(),
        factor: '火险等级',
        timeLevel: this.getTimetype(),
        time: moment(this.currentTime).format('YYYY-MM-DD HH') + ':00:00',
      }
      let polygon = Jsons.features[0].geometry.coordinates
      let points = [point.lng, point.lat]
      let flag = await this.isPointInsideMultiPolygon(polygon, points)
      if (!flag) {
        this.botStatus = false
        graphicLayerQx.clear()
        // this.$message.warning('请拾取白线边界以内的坐标！')
      } else {
        //获取最近检查站的天气 小地名
        let res = await getAction('/fgfws-factor-module/weather/weather/findQxByCoordinates?dataType=2', par)
        if (res.code == 200) {
          this.besData = res.result ? res.result : { addressAndOrgCodeVO: {} }
        } else {
          this.$message.warning(res.message)
          this.besData = { addressAndOrgCodeVO: {} }
          // return
        }
        console.log('besData{}', this.besData)
        await this.addDemoGraphic1(par)
      }
    },
    changeTypefeng(item) {
      this.openfeng = item.id
      if (item.id == 1) {
        var flag = mapsqx.getLayerById('qxwd')
        if (flag) {
          flag.show = true
        }
      }
      if (item.id == 2) {
        var flag = mapsqx.getLayerById('qxwd')
        if (flag) {
          flag.show = false
        }
      }
    },
    changeType(item) {
      if (item.id == this.seltype) {
        return
      }
      this.seltype = item.id
      this.changeMenu({ id: this.selmenu }, 1)
    },
    zhuanyeSearchReset() {
      this.currentTime = moment().format('YYYY-MM-DD') + ' 08:00:00'
      this.tylayerTimeline = false
      this.tuliStatus = false
      this.topTitle = {
        label: null,
        startTime: null,
        endTime: null,
      }
      var flag = mapsqx.getLayerById('qxwd')
      if (flag) {
        flag.show = false
        flag.destroy()
      }
      graphicLayerFeng.clear()
      graphicLayerQx.clear()
    },
    zhuanyeSearch() {
      console.log(this.querParam)
      this.currentTime = moment().format('YYYY-MM-DD') + ' 08:00:00'
      // return
      this.topLabel(1, 1)
      this.tylayerTimeline = true
      this.zhuanyestatus = true
      this.tuliStatus = true
      this.selectTuli = '危险等级'
      var flag = mapsqx.getLayerById('qxwd')
      if (flag) {
        flag.show = false
        flag.destroy()
      }
      this.pointData = []
      if (this.querParam.type == '最高' || this.querParam.type == '最低') {
      } else {
        this.getZydata()
      }
    },
    changeMenu(item, num) {
      console.log('item:', item, ',num:', num)
      this.topTitle = {
        label: null,
        startTime: null,
        endTime: null,
      }
      this.tylayerTimeline = false
      this.tylayer = false
      graphicLayerFeng.clear()
      graphicLayerQx.clear()
      // mapsqx.removeLayer(pbfLayer)
      this.botStatus = false
      var flag = mapsqx.getLayerById('qxwd')
      if (flag) {
        flag.destroy()
      }
      let that = this
      if (this.zylayer) {
        this.$message.warning('请关闭专业模式窗口')
        return
      }
      this.currentTime = moment().format('YYYY-MM-DD') + ' 08:00:00'
      // mapsqx.on('click', this.clickmap)
      // mapsqx.off('click',this.clickmap)
      if (num == 1) {
      } else {
        this.tuliStatus = true
        if (item.id == '1') {
          this.selectTuli = '危险等级'
        } else if (item.id == '2') { //推演
          console.log("点了推演")
          this.hisStatus = false
          this.selectTuli = '危险等级'
          this.tuliStatus = false
          this.querParam.dataSource = -1
          this.querParam.sources = this.mxxzparams
          this.querParam.type = '24h'
          this.tylayer = true
          this.isShow.value = true
          this.isShow.color = true
          if (item.id == this.selmenu) {
            this.tylayerTimeline = false
            this.tylayer = false
            this.topTitle = {
              label: null,
              startTime: null,
              endTime: null,
            }
            this.tuliStatus = false
            // mapsqx.off('click', this.clickmap)
            this.seltype = 1
            this.selmenu = 0
            graphicLayerFeng.clear()
            graphicLayerQx.clear()
            this.botStatus = false
            var flag = mapsqx.getLayerById('qxwd')
            if (flag) {
              flag.destroy()
            }
            return
          }
          this.selmenu = item.id
          this.topLabel(this.selmenu, 1)
          return
        } else if (item.id == '3') {
          //制作等级发布流程
          this.$router.push('/zdfb')
          return
        } else if (item.id == 4 || item.id == 5) {
          this.hisStatus = false
        }
        this.isShow.value = true
        this.isShow.color = true
        this.$nextTick(() => {
          if (this.tuliStatus == true) {
            this.$refs.seTimeLine.getHourlyData(1)
          }
        })
        this.seltype = 1

        if (item.id == this.selmenu) {
          this.hisStatus = false
          this.tylayer = false
          this.topTitle = {
            label: null,
            startTime: null,
            endTime: null,
          }
          this.tuliStatus = false
          // mapsqx.off('click', this.clickmap)
          this.seltype = 1
          this.selmenu = 0
          graphicLayerFeng.clear()
          graphicLayerQx.clear()
          this.botStatus = false
          var flag = mapsqx.getLayerById('qxwd')
          if (flag) {
            flag.destroy()
          }
          return
        }
      }
      this.botStatus = false
      this.selmenu = item.id
      if (this.selmenu == 1) {
        let end = moment().format('YYYY-MM-DD')
        let start = moment().add(-2, 'days').format('YYYY-MM-DD');
        this.hisParam.date = [start, end]
        this.getTimeLevel()
        // this.hisStatus = true
        return
      }
      switch (item.id) {
        case 1:
          //历史
          this.querParam.type = '24h'
          this.setTime()
          this.querParam.sources = '火险模型'
          this.querParam.dataSource = -1
          this.getImg('历史', window._CONFIG['wd'])
          break
        case 20:
          //分析
          this.getImg('分析', window._CONFIG['土壤(MC)'])
          break
        case 3:
          //制作
          this.getImg('制作', window._CONFIG['jyl'])
          break
        case 4:
          //测试
          this.getRealStationLayer('站点')
          break
        case 5:
          //测试
          this.getDiyaoMapLayer('地遥')
          break
        default:
          break
      }
      this.topLabel(this.selmenu, 1)
    },
    getKrwRG(obj) {
      //获取可燃物人工上报数据详情
      let par = {
        id: obj.id,
      }
      getAction('/fgfws-factor-module/webCombustible/webCombustible/stationDetail', par).then((res) => {
        this.$refs.detailsrgs.setData(res.result, 1)
      })
    },
    onMapload(map) {
      let that = this
      mapsqx = map
      mapsqx.scene.morphTo2D()
      graphicLayerQx = new mars3d.layer.GraphicLayer({})
      mapsqx.addLayer(graphicLayerQx)
      graphicLayerFeng = new mars3d.layer.GraphicLayer({})
      graphicLayerFeng.on(mars3d.EventType.click, function (event) {
        console.log('监听layer，单击了矢量对象123', event)
        let obj = event.graphic.attr.data
        let par = {
          lng: obj.lng,
          lat: obj.lat
        }
        console.log('obj{}', obj)
        if (obj.dataFire) {
          that.clickmap(obj)
        } else {
          that.addRealStationGraphic(obj) //test,显示实体站信息
        }
      })
      mapsqx.addLayer(graphicLayerFeng)
      graphicLayerQx.on(mars3d.EventType.click, function (event) {
        console.log('监听layer，单击了矢量对象', event)
      })
      this.changeMenu(this.menu[0])//点开直接切换到历史
      // pbfLayer = new PbfLayer({})
      // mapsqx.addLayer(pbfLayer)
      // mapsqx.on('click', function (event) {
      //   console.log('监听PbfLayer，单击了矢量对象', event)
      //   if (!event.graphic) {
      //     graphicLayerQx.clear()
      //     that.botStatus = false
      //   }
      // })
    },
    addRealStationGraphic(par) {
      graphicLayerQx.clear()
      let that = this
      const graphic = new mars3d.graphic.BillboardEntity({
        id: 'billqx',
        position: [par.lng, par.lat],
        style: {
          image: require('./img/bill.png'),
          horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
        },
      })
      graphicLayerQx.addGraphic(graphic) // 还可以另外一种写法: graphic.addTo(graphicLayer)
      let value = '经纬度：' + par.lng + ',' + par.lat
      let stationId = par.stationId

      if (value) {
      } else {
        value = 0
      }
      const inthtml = `<div>
<div id="copystationid" style='font-size: 14px;margin-bottom:6px;cursor: pointer;'>${stationId}</div>
        <div style='font-size: 14px;margin-bottom: 4px;'>${par.stationName1 ? par.stationName1 : '暂无数据'
        }</div>

          <div style='display:flex;width: 100%;justify-content: space-between;align-items: center;'>
            <span style='font-size: 14px;' id='typeValue'>${value}</span>
          </div>
        </div>`

      graphic.on(mars3d.EventType.popupOpen, function (event) {
        const container = event.container // popup对应的DOM
        const btnDetails = container.querySelector('#imgselec')
        const btnCopy = container.querySelector('#copystationid')
        if (btnDetails) {
          btnDetails.addEventListener('click', (e) => {
            that.botStatus = true
            that.$nextTick(() => {
              that.$refs.detailsrgs.setData(stationId)
            })
          })
        }
        if (btnCopy) {//复制编号到剪贴板
          btnCopy.addEventListener('click', () => {
            const textToCopy = btnCopy.textContent
            const textarea = document.createElement('textarea')
            textarea.value = textToCopy
            document.body.appendChild(textarea)
            textarea.select()
            try {
              document.execCommand('copy')
              console.log('内容已复制:', textToCopy)
              that.$message.info('已复制: ' + textToCopy)
            } catch (err) {
              console.error('复制失败:', err)
            }
            document.body.removeChild(textarea)
          })
        }
      })

      graphic
        .bindPopup(inthtml, {
          // offsetY: -5,
          closeOnClick: false,
          closeButton: false,
          horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          clampToGround: true,
          minWidth: 80,
        })
        .openPopup()

      // 刷新局部DOM,不影响popup面板的其他控件操作
      graphic.on(mars3d.EventType.postRender, function (event) {
        const containers = event.container // popup对应的DOM
        const tdTime = containers.querySelector('#typeValue')
        if (tdTime) {
          var values = '经纬度：' + par.lng + ',' + par.lat

          tdTime.innerHTML = values
        }
      })
    },
    //添加火险等级提示框
    addDemoGraphic1(par) {
      graphicLayerQx.clear()
      let that = this
      const graphic = new mars3d.graphic.BillboardEntity({
        id: 'billqx',
        position: [par.lng, par.lat],
        style: {
          image: require('./img/bill.png'),
          horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
        },
      })
      graphicLayerQx.addGraphic(graphic) // 还可以另外一种写法: graphic.addTo(graphicLayer)

      let value = '火险等级：' + this.besData.dataFire + '级'
      let stationId = this.besData.stationId

      if (value) {
      } else {
        value = 0
      }
      const inthtml = `<div>
<div id="copystationid" style='font-size: 14px;margin-bottom:6px;cursor: pointer;'>${stationId}</div>
        <div style='font-size: 14px;margin-bottom: 4px;'>${this.besData.addressAndOrgCodeVO.address ? this.besData.addressAndOrgCodeVO.address : '暂无数据'
        }</div>

          <div style='display:flex;width: 100%;justify-content: space-between;align-items: center;'>
            <span style='font-size: 14px;' id='typeValue'>${value}</span>
            <img id="imgselec" style='cursor: pointer;' src=${require('./img/jiantou.svg')} />
          </div>
        </div>`

      graphic.on(mars3d.EventType.popupOpen, function (event) {
        const container = event.container // popup对应的DOM
        const btnDetails = container.querySelector('#imgselec')
        const btnCopy = container.querySelector('#copystationid')
        if (btnDetails) {
          btnDetails.addEventListener('click', (e) => {
            that.botStatus = true
            that.$nextTick(() => {
              that.$refs.detailsrgs.setData(that.besData.stationId)
            })
          })
        }
        if (btnCopy) {//复制编号到剪贴板
          btnCopy.addEventListener('click', () => {
            const textToCopy = btnCopy.textContent
            const textarea = document.createElement('textarea')
            textarea.value = textToCopy
            document.body.appendChild(textarea)
            textarea.select()
            try {
              document.execCommand('copy')
              console.log('内容已复制:', textToCopy)
              that.$message.info('已复制: ' + textToCopy)
            } catch (err) {
              console.error('复制失败:', err)
            }
            document.body.removeChild(textarea)
          })
        }
      })

      graphic
        .bindPopup(inthtml, {
          // offsetY: -5,
          closeOnClick: false,
          closeButton: false,
          horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          clampToGround: true,
          minWidth: 80,
        })
        .openPopup()

      // 刷新局部DOM,不影响popup面板的其他控件操作
      graphic.on(mars3d.EventType.postRender, function (event) {
        const containers = event.container // popup对应的DOM
        const tdTime = containers.querySelector('#typeValue')
        if (tdTime) {
          var values = '火险等级：' + that.besData.dataFire + '级'

          tdTime.innerHTML = values
        }
      })
    },
    performIDW(coordinates, colors) {
      const canvas = mars3d.DomUtil.create('canvas')
      canvas.width = 100
      canvas.height = 100
      // 获取Canvas的2D上下文
      const ctx = canvas.getContext('2d')
      // 使用IDW插值计算每个像素点的值
      for (let x = 0; x < canvas.width; x++) {
        for (let y = 0; y < canvas.height; y++) {
          const lat = (y / canvas.height) * 180 - 90
          const lon = (x / canvas.width) * 360 - 180
          const value = this.idwInterpolation(coordinates, { lat, lon })
          console.log(value)
          const index = Math.floor((value / 100) * colors.length)

          const color = colors[index] // 根据值选择颜色的函数
          ctx.fillStyle = color
          ctx.fillRect(x, y, 1, 1)
        }
      }
      const image = canvas.toDataURL('image/png')
      return image
    },
    // 使用IDW插值计算指定坐标点的值
    idwInterpolation(coordinates, targetCoordinate) {
      const power = 4 // IDW的幂次方
      const epsilon = 1e-6 // 避免除零错误的小值
      let weightedSum = 0
      let weightSum = 0
      for (let i = 0; i < coordinates.length; i++) {
        const distance = Math.sqrt(
          (coordinates[i].lat - targetCoordinate.lat) ** 2 + (coordinates[i].lng - targetCoordinate.lon) ** 2
        )
        const weight = 1 / Math.pow(distance + epsilon, power)
        console.log(distance, weight)
        weightedSum += weight * coordinates[i].temp
        weightSum += weight
      }

      return weightedSum / weightSum
    },
    // 根据 克里金法 插值绘制图片
    loadkriging(tempture, bounds, colors, type) {
      // let img = this.performIDW(tempture, colors)
      // return img
      const canvas = mars3d.DomUtil.create('canvas')
      canvas.width = 1000
      canvas.height = 1000
      const t = []
      const x = []
      const y = []
      let lens = tempture.length
      if (lens >= 150) {
        lens = 150
      }

      for (let i = 0, len = lens; i < len; i++) {
        switch (type) {
          case '土壤(MC)':
            t.push(tempture[i].dataHsl) // 权重值

            break
          case '可燃物载量':
            t.push(tempture[i].humidity) // 权重值
            break

          case '可燃物(MC)':
            t.push(tempture[i].dataFzz) // 权重值
            break
          case '可燃物分类':
            t.push(tempture[i].pressure) // 权重值
            break
          default:
            break
        }
        x.push(tempture[i].lng) // x
        y.push(tempture[i].lat) // y
      }
      // 1.用克里金训练一个variogram对象,exponential,spherical
      const variogram = kriging.train(t, x, y, 'spherical', 0, 100)
      const grid = kriging.grid(bounds, variogram, (32.20344237 - 28.16365812) / 500)
      kriging.plot(canvas, grid, [105.28641073, 110.19485425000001], [28.16365812, 32.20344237], colors)
      const image = canvas.toDataURL('image/png')

      return image
    },
    getNewArray(array, subGroupLength) {
      let index = 0
      let newArray = []
      while (index < array.length) {
        newArray.push(array.slice(index, (index += subGroupLength)))
      }
      return newArray
    },
    chaifen(tempture, bounds, type) {
      const t = []
      const x = []
      const y = []
      for (let i = 0, len = tempture.length; i < len; i++) {
        switch (type) {
          case '土壤(MC)':
            t.push(tempture[i].dataHsl) // 权重值

            break
          case '可燃物载量':
            t.push(tempture[i].humidity) // 权重值
            break

          case '可燃物(MC)':
            t.push(tempture[i].dataFzz) // 权重值
            break
          case '可燃物分类':
            t.push(tempture[i].pressure) // 权重值
            break
          default:
            break
        }
        x.push(tempture[i].lng) // x
        y.push(tempture[i].lat) // y
      }
      const variogram = kriging.train(t, x, y, 'spherical', 0, 100)
      const grid = kriging.grid(bounds, variogram, 0.01)
      return { grid, t, x, y }
    },
    initFeng(arr) {
      // 风场
      let that = this
      canvasWindLayer = new mars3d.layer.CanvasWindLayer({
        id: 'qxwd',
        worker: '/lib/mars3d/plugins/wind/windWorker.js', // 启用多线程模式，注释后是单线程模式(非必须)
        frameRate: 5, // 每秒刷新次数
        speedRate: 65, // 风前进速率
        particlesNumber: 10000,
        reverseY: true,
        maxAge: 120,
        lineWidth: 2,
        // 单颜色
        color: '#ffffff',
        // 多颜色
        // colors: ["rgb(0, 228, 0)", "rgb(256, 256, 0)", "rgb(256, 126, 0)", "rgb(256, 0, 0)", "rgb(153, 0, 76)", "rgb(126, 0, 35)"],
        // steps: [1.0, 2.0, 5.4, 7.9, 10.7, 13.8]
      })
      mapsqx.addLayer(canvasWindLayer)
      var dongnanWindData = that.convertWindData(arr)
      canvasWindLayer.data = dongnanWindData
    },
    convertWindData(arr) {
      const arrU = []
      const arrV = []

      let xmin = arr[0].lng
      let xmax = arr[0].lng
      let ymin = arr[0].lat
      let ymax = arr[0].lat

      // 风向是以y轴正方向为零度顺时针转，0度表示北风。90度表示东风。
      // u表示经度方向上的风，u为正，表示西风，从西边吹来的风。
      // v表示纬度方向上的风，v为正，表示南风，从南边吹来的风。
      for (let i = 0, len = arr.length; i < len; i++) {
        const item = arr[i]

        if (xmin > item.lng) {
          xmin = item.lng
        }
        if (xmax < item.lng) {
          xmax = item.lng
        }
        if (ymin > item.lat) {
          ymin = item.lat
        }
        if (ymax < item.lat) {
          ymax = item.lat
        }

        // let d = (mars3d.WindUtil.getDirection(item.windUu, item.windVv)).toFixed(1)
        // const u = mars3d.WindUtil.getU(item.windSpeed, d)
        arrU.push(item.dataWindUu)

        // const v = mars3d.WindUtil.getV(item.windSpeed, d)
        arrV.push(item.dataWindVv)
      }

      const rows = this.getKeyNumCount(arr, 'lat') // 计算 行数
      const cols = this.getKeyNumCount(arr, 'lng') // 计算 列数

      return {
        xmin: xmin,
        xmax: xmax,
        ymax: ymax,
        ymin: ymin,
        rows: 20,
        cols: 79,
        udata: arrU, // 横向风速
        vdata: arrV, // 纵向风速
      }
    },
    getKeyNumCount(arr, key) {
      const obj = {}
      arr.forEach((item) => {
        obj[item[key]] = true
      })

      let count = 0
      for (const col in obj) {
        count++
      }
      return count
    },
    addPoint(num) {
      graphicLayerFeng.clear()
      // console.log(this.selectTuli)

      this.pointData.map((item) => {
        if (item.dataFire) {
          this.addLabel(item)  //火险等级
        } else {
          this.addLabel1(item)  //站点列表
        }

      })
    },
    //添加实体站站点图标
    addLabel1(obj) {
      obj.lng = obj.stationX
      obj.lat = obj.stationY
      // console.log('obj{}',obj)
      let resouseImg = require('./img/lnglat.svg')
      if (obj.stationId.indexOf('HXJC') > 0) {
        resouseImg = require('./img/lnglatgreen.svg')
      }


      const graphics = new mars3d.graphic.BillboardPrimitive({
        position: new mars3d.LngLatPoint(obj.lng, obj.lat),
        style: {
          image: resouseImg,
          horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          // distanceDisplayCondition:true,
          // distanceDisplayCondition_far:80000,
          // distanceDisplayCondition_near:0,
          label: {
            text: obj.stationName1,
            font_size: 12,
            // font_weight: 'bold',
            background: true,
            color: 'white',
            outline: false,
            outlineWidth: 20,
            outlineColor: 'white',
            clampToGround: false,
            pixelOffset: new Cesium.Cartesian2(0, -30), // 偏移量
            distanceDisplayCondition: true,
            distanceDisplayCondition_near: 0,
            distanceDisplayCondition_far: 109348.2,
          },
        },
        attr: { data: obj },
      })

      // const graphics = new mars3d.graphic.LabelPrimitive({
      //   name: '贴地文字',
      //   position: new mars3d.LngLatPoint(obj.lng, obj.lat),
      //   style: {
      //     text: str,
      //     font_size: 12,
      //     font_weight: 'bold',
      //     color: 'white',
      //     outline: true,
      //     outlineColor: 'white',
      //     clampToGround: false,
      //     distanceDisplayCondition: true,
      //     distanceDisplayCondition_near: 0,
      //     distanceDisplayCondition_far: 109348.2,
      //   },
      //   attr: { data: obj }
      // })
      graphicLayerFeng.addGraphic(graphics)
    },
    addLabel(obj) {
      let str
      switch (obj.dataFire) {
        case '一':
          str = '低'
          break
        case '二':
          str = '较低'
          break
        case '三':
          str = '较高'
          break
        case '四':
          str = '高'
          break
        case '五':
          str = '极高'
          break
        default:
          str = ''
          break
      }
      // console.log('str{}',str)
      if (str === '') {
        str = obj.stationName1
        obj.lng = obj.stationX
        obj.lat = obj.stationY
      }

      const graphics = new mars3d.graphic.LabelPrimitive({
        name: '贴地文字',
        position: new mars3d.LngLatPoint(obj.lng, obj.lat),
        style: {
          text: str,
          font_size: 12,
          font_weight: 'bold',
          color: 'black',
          outline: true,
          outlineColor: 'white',
          clampToGround: false,
          distanceDisplayCondition: true,
          distanceDisplayCondition_near: 0,
          distanceDisplayCondition_far: 109348.2,
        },
        attr: { data: obj }
      })
      graphicLayerFeng.addGraphic(graphics)
    },
    addPointskrw(obj) {
      let img

      const graphic = new mars3d.graphic.BillboardPrimitive({
        position: new mars3d.LngLatPoint(obj.lng, obj.lat),
        style: {
          image: img,
          horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          // distanceDisplayCondition:true,
          // distanceDisplayCondition_far:80000,
          // distanceDisplayCondition_near:0,
        },
        attr: { data: obj },
      })
      graphicLayerFeng.addGraphic(graphic)
    },
    addPoints(obj) {
      let img

      const graphic = new mars3d.graphic.BillboardPrimitive({
        id: obj.id + Math.random(0, 10000),
        position: new mars3d.LngLatPoint(obj.lng, obj.lat),
        style: {
          image: img,
          horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          // distanceDisplayCondition:true,
          // distanceDisplayCondition_far:80000,
          // distanceDisplayCondition_near:0,
          label: {
            text: obj.windSpeed + 'm/s',
            font_size: 14,
            font_weight: 'bold',
            color: 'white',
            outline: true,
            outlineColor: 'black',
            clampToGround: false,
            pixelOffset: new Cesium.Cartesian2(0, -30), // 偏移量
            distanceDisplayCondition: true,
            distanceDisplayCondition_near: 0,
            distanceDisplayCondition_far: 20000,
          },
        },
        attr: { data: obj },
      })
      graphicLayerFeng.addGraphic(graphic)
    },
  },
  beforeDestroy() {
    layer.closeAll()
  },
  created() {
    this.getmodellist()
  },
  filters: {
    datess(str) {
      return moment(str).format('MM/DD')
    },
    datefor(str) {
      if (str <= 9) {
        return `0${str}:00`
      } else {
        return `${str}:00`
      }
    },
    datefilter(dates) {
      return dates
      if (!dates) {
        return null
      }
      return dates.replace(/(\d{4})-(\d{2})-(\d{2})/, '$1年$2月$3日')
    },
  },
  computed: {
    itemWidth() {
      return 100 / this.colorDiv[this.selectTuli].colors.length + '%' // 计算每个项的宽度
    },
  },
}
</script>

<style scoped lang='less'>
.zhuanyeLayerStyle {
  position: absolute;
  z-index: 2;
  top: 5%;
  right: 100px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(24, 24, 24, 0.5);
  backdrop-filter: blur(15px);
  border-radius: 4px;
  width: 240px;
  height: 566px;

  &-top {
    padding: 0 8px;

    &-title {
      margin-top: 10px;
    }

    &-yz,
    &-ly,
    &-sj,
    &-sjfw {
      >img {
        margin-top: 16px;
        margin-bottom: 8px;
      }
    }

    &-yz,
    &-ly,
    &-sj {
      &-content {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        grid-gap: 6px;

        >span {
          height: 28px;
          display: flex;
          justify-content: center;
          align-items: center;
          cursor: pointer;
          background: rgba(45, 91, 255, 0.2);
          border: 2px;
          font-size: 14px;
          color: white;
        }

        >.activeSpan {
          background: rgb(45, 91, 255);
        }
      }
    }

    &-yz {
      &-content {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        grid-gap: 6px;
      }
    }

    &-sjfw {
      &-content {
        ::v-deep {
          .ant-input {
            box-shadow: none !important;
            color: white !important;
            background: rgba(45, 91, 255, 0.2) !important;
            border: none;
          }

          .ant-calendar-range-picker-separator {
            color: white !important;
          }
        }
      }
    }
  }

  &-bot {
    position: absolute;
    bottom: 0;
    width: 100%;
    display: flex;

    >div {
      width: 33.3%;
      cursor: pointer;
      height: 30px;
      font-size: 15px;
      color: white;
      display: flex;
      justify-content: center;
      align-items: center;
      background: rgba(255, 255, 255, 0.3);
    }

    > :first-child {
      background: rgba(255, 255, 255, 0.15);
    }

    > :last-child {
      background: rgba(45, 91, 255, 0.8);
    }
  }
}

#mxxz {}

::v-deep {
  .tox-silver-sink {
    z-index: 2147483647 !important;
  }
}

.publicsty {
  width: 550px;

  // height: 600px;
  &-editor {
    padding: 10px 0;
  }
}

.zhuanyeLayer {
  // width: 300px;

  padding: 0 17px;

  &-info {
    max-height: 700px;
    overflow: hidden;
    overflow: auto;
  }

  &-date {
    margin-top: 10px;
    width: 100%;

    ::v-deep {
      .ant-input {
        box-shadow: none !important;
        color: white !important;
        background: rgba(255, 255, 255, 0.1) !important;
        border: none;
      }

      .ant-calendar-range-picker-separator {
        color: white !important;
      }
    }
  }

  &-title {
    color: rgb(255, 255, 255);
    font-size: 14px;
    font-weight: 500;
    margin: 14px 0;
  }

  &-contentup {
    padding: 10px 10px;
    border-radius: 4px;
    background: rgba(255, 255, 255, 0.1);
    display: flex;
    color: white;

    ::v-deep {
      .ant-radio-wrapper {
        color: white;
      }
    }
  }

  &-contents {
    padding: 17px 10px;
    border-radius: 4px;
    background: rgba(255, 255, 255, 0.1);
    display: flex;

    >div {
      display: flex;
      align-items: center;
      color: white;
      font-size: 13px;

      >span {
        margin-right: 4px;
      }

      ::v-deep {
        .ant-input-number {
          color: white;
          border-radius: 5px;
          border: 1px solid rgba(255, 255, 255, 0.5) !important;
          background: transparent;
          width: 42%;
        }
      }
    }
  }

  &-content {
    padding: 17px 17px;
    border-radius: 4px;
    background: rgba(255, 255, 255, 0.1);
    display: flex;
    flex-direction: column;

    ::v-deep {
      .ant-col {
        height: 31px;
        display: flex;
        align-items: center;
      }

      .ant-radio-wrapper {
        color: white;
      }

      .ant-checkbox-wrapper {
        color: white;
      }

      .ant-checkbox+span {
        padding-left: 0px;
      }

      .dates {
        .ant-input {
          box-shadow: none !important;
          color: white !important;
          background: rgba(255, 255, 255, 0.1) !important;
          border: none;
        }

        .ant-calendar-range-picker-separator {
          color: white !important;
        }

        .ant-calendar-picker-icon {
          color: white;
        }
      }
    }
  }

  .pddlr {
    padding: 17px 17px;
  }

  &-bottoms {
    margin: 30px 0 20px 0;
    display: flex;
    justify-content: center;

    >div {
      width: 74px;
      height: 32px;
      color: white;
      font-size: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }

    >div:nth-child(1) {
      background: rgb(35, 114, 176);
      margin-right: 10px;
    }
  }

  &-bottom {
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 20% 0 10% 0;

    >div {
      width: 74px;
      height: 32px;
      color: white;
      font-size: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }

    >div:nth-child(1) {
      border: 1px solid rgb(35, 114, 176);
      margin-right: 10px;
    }

    >div:nth-child(2) {
      background: rgb(35, 114, 176);
      margin-right: 10px;
    }

    >div:nth-child(3) {
      background: rgb(35, 114, 176);
    }
  }
}

.marsfa {
  width: 100%;
  position: relative;
  height: calc(100vh - 64px);

  &-hisTimeline {
    height: 77px;
    padding: 5px 10px;
    min-width: 376px;
    max-width: 94%;
    position: absolute;
    overflow: hidden;
    z-index: 2;
    left: 3%;
    // transform: translateX(-50%);
    bottom: 50px;
    background: rgba(24, 24, 24, 0.75);
    display: flex;
    // flex-direction: column;
    align-items: center;
    white-space: nowrap; /* 防止文本换行 */
    overflow-x: auto; /* 横向滚动 */
    cursor: grab; /* 鼠标样式为抓取手型 */
    user-select: none;
    &::-webkit-scrollbar {
      display: none;
    }
    >:last-child {
      border-right: none;
    }

    &-item {
      border-right: 1px solid rgba(255, 255, 255, 0.15);
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    &-bot {
      height: 30px;
      display: flex;
      justify-content: center;
      align-items: center;
      color: white;
    }

    &-top {
      width: 100%;
      display: flex;
      height: 37px;
      align-items: center;

      >div {
        height: 100%;
        width: 25%;
        padding: 0 16px;
        display: flex;
        border-radius: 5px;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        color: white;
        font-size: 14px;
        line-height: 14px;
        cursor: pointer;

        >div {
          width: 33px;
          margin-top: 4px;
          height: 5px;
          border-radius: 100px;
          background: rgba(255, 255, 255, 0.2);
        }

        >.activediv {
          background: rgba(35, 114, 176, 1);
        }

        &:hover {
          background: rgba(255, 255, 255, 0.1);
        }
      }
    }
  }

  &-his {
    z-index: 2;
    position: absolute;
    top: 5%;
    right: 94px;
    border-radius: 4px;
    backdrop-filter: blur(15px);
    background: rgba(24, 24, 24, 0.5);
    width: 186px;
    height: 170px;

    ::v-deep {
      .hsrange {
        margin: 10px 10px;

        .ant-input {
          background: rgba(45, 91, 255, 0.2);
          border: none;
          color: white;
        }

        .anticon-calendar {
          display: none;
        }

      }
    }

    .a11 {
      margin: 10px;
      width: 153px;
    }

    .a22 {
      margin: 0 10px;
      margin-top: 15px;
      height: 26px;
    }

    &-btn {
      display: flex;
      margin-top: 5px;

      >span {
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 33.3%;
        height: 30px;
        font-size: 14px;
        color: white;
      }

      >span:nth-child(1) {
        background: rgba(255, 255, 255, 0.15);
      }

      >span:nth-child(2) {
        background: rgba(255, 255, 255, 0.3);
      }

      >span:nth-child(3) {
        background: rgba(45, 91, 255, 0.8);
      }
    }
  }

  &-timeType {
    position: absolute;
    border-radius: 4px;
    z-index: 2;
    left: 3%;
    bottom: 245px;
    width: 376px;
    min-height: 46px;
    background: rgba(24, 24, 24, 0.75);
    backdrop-filter: blur(15px);
    padding: 8px 8px;

    &-range {
      margin-top: 8px;

      ::v-deep {
        .ant-input {
          background: rgba(255, 255, 255, 0.1) !important;
          border: none !important;
          color: rgba(255, 255, 255, 0.5) !important;
        }

        .ant-calendar-range-picker-separator {
          color: white;
        }
      }
    }

    &-type {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      grid-gap: 8px;

      >div {
        border-radius: 2px;
        cursor: pointer;
        background: rgba(255, 255, 255, 0.1);
        color: white;
        font-size: 16px;
        height: 30px;
        display: flex;
        justify-content: center;
        align-items: center;
      }

      >.active {
        background: #2d5bff;
      }
    }

  }

  &-classfy {
    position: absolute;
    z-index: 5;
    width: 148px;
    top: 17px;
    left: 50%;
    margin-left: -74px;
    height: 33px;
    background: white;
    border: 2px solid white;
    border-radius: 8px;
    display: flex;

    > :first-child {
      border-radius: 8px 0 0 8px;
    }

    > :last-child {
      border-radius: 0 8px 8px 0px;
    }

    >span {
      display: flex;
      cursor: pointer;
      width: 50%;
      justify-content: center;
      align-items: center;
      font-size: 14px;
      color: #606060;
    }

    >.activespan {
      background: #2d5bff;
      color: white;
    }
  }

  &-topContent {
    position: absolute;
    z-index: 2;
    top: 10.5%;
    left: 6%;
    // transform: translateX(-50%);
    text-shadow: 2px 2px rgba(0, 0, 0, 1);

    > :nth-child(1) {
      text-align: center;
      color: white;
      font-size: 28px;
      letter-spacing: 2px;
      font-weight: bold;
    }

    > :nth-child(2) {
      text-align: center;
      color: white;
      font-size: 18px;
      font-weight: bold;
    }
  }

  &-tl {
    position: absolute;
    z-index: 2;
    width: 376px;
    min-height: 82px;
    border-radius: 4px;
    background: rgba(24, 24, 24, 0.75);
    bottom: 150px;
    left: 3%;
    padding: 0 15px;

    &-top {
      color: white;
      display: flex;
      height: 43px;
      justify-content: space-between;
      align-items: center;

      >span {
        font-size: 14px;
      }

      >div {
        ::v-deep {
          .ant-checkbox-wrapper {
            color: white;
          }
        }
      }
    }

    &-center {
      display: flex;

      align-items: center;
      justify-content: space-between;

      >div {
        position: relative;
        height: 12px;

        >span {
          position: absolute;
          bottom: -20px;
          left: 50%;
          font-size: 14px;
          transform: translateX(-50%);
          color: white;
        }
      }
    }

    &-centers {
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: white;
      padding-bottom: 10px;

      >div {
        display: flex;
        flex-direction: column;

        >img {
          height: 22px;
        }
      }
    }
  }

  &-menu {
    position: absolute;
    z-index: 2;
    top: 5%;
    right: 26px;
    overflow: hidden;
    background: rgba(24, 24, 24, 0.75);
    border: 1px solid rgba(255, 255, 255, 0.2);
    backdrop-filter: blur(15px);
    border-radius: 8px;
    display: flex;
    width: 48px;
    flex-direction: column;

    &-item {
      // border-radius: 100px;
      width: 100%;
      height: 68px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: white;
      position: relative;
      // border-bottom: 1px dashed #D6D6D6;
      font-size: 14px;

      >img {
        width: 22px;
        height: 22px;
      }

      >span {
        text-align: center;
      }

      &-line {
        position: absolute;
        bottom: 0;
        width: 24px;
        height: 1px;
        border-bottom: 1px dashed rgba(255, 255, 255, 0.35);
      }

      &:hover {
        opacity: 0.5;
      }
    }

    >.active {
      background: rgb(45, 91, 255);
      color: rgb(255, 255, 255);
    }
  }

  &-toolbar {
    position: absolute;
    z-index: 2;
    //top: calc(5% + 450px);
    top: calc(5% + 208px + 10px);
    right: 26px;
    background: rgba(24, 24, 24, 0.75);
    border: 1px solid rgba(255, 255, 255, 0.2);
    backdrop-filter: blur(15px);
    border-radius: 8px;
    overflow: hidden;
    display: flex;
    width: 48px;
    // height: 39px;
    flex-direction: column;

    &-item {
      // border-radius: 100px;
      width: 100%;
      height: 65px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: white;
      position: relative;
      // border-bottom: 1px dashed #D6D6D6;
      font-size: 14px;

      >img {
        width: 22px;
        height: 22px;
      }

      &-line {
        position: absolute;
        bottom: 0;
        width: 24px;
        height: 1px;
        border-bottom: 1px dashed rgba(255, 255, 255, 0.35);
      }

      &:hover {
        opacity: 0.5;
      }
    }

    >.active {
      background: rgb(45, 91, 255);
      color: rgb(255, 255, 255);
    }
  }

  .fullsceen {
    top: calc(5% + 208px + 10px + 144px);
  }

  .dx {
    top: calc(5% + 334px);
  }

  .fullsceens {
    top: calc(5% + 208px + 10px + 144px);
  }

  .zhuanye {
    top: calc(5% + 208px + 10px + 144px);
  }
}

.activedivs {
  background: rgba(255, 255, 255, 0.1);

  >div {
    background: rgba(100, 182, 79, 1) !important;
  }
}
</style>