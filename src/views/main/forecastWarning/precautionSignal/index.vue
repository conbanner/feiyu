<template>
  <div v-if="showType==='发布'">
    <make-precation :show-type="showType" :point-data="pointData" ref="makefb"/>
  </div>
  <div v-else class="marsfa">
    <div v-if="hisStatus" class="marsfa-hisTimeline">
      <div class="marsfa-hisTimeline-top">
        <div v-for="(item,index) in listTimearr" :key="index" :class="hisParam.activeTime==item*1?'activedivs':''" @click="selTime(item)">
          <span>{{ item }}:00</span>
          <div :class="timeData[item*1]?'activediv':''"></div>
        </div>
        <!-- <div :class="hisParam.activeTime=='12'?'activedivs':''" @click="selTime('12')">
          <span>12:00</span>
          <div :class="timeData[12]?'activediv':''"></div>
        </div>
        <div :class="hisParam.activeTime=='16'?'activedivs':''" @click="selTime('16')">
          <span>16:00</span>
          <div :class="timeData[16]?'activediv':''"></div>
        </div>
        <div :class="hisParam.activeTime=='20'?'activedivs':''" @click="selTime('20')">
          <span>20:00</span>
          <div :class="timeData[20]?'activediv':''"></div>
        </div> -->
      </div>
      <div class="marsfa-hisTimeline-bot">
        {{timeData.date}}
      </div>
    </div>
    <div v-if="selmenu==1" class="marsfa-his">
      <img class="a11" src="./img/lsTile.svg" alt="">
      <img class="a22" src="./img/selTime.svg" alt="">
      <a-date-picker :allowClear="false" v-model="hisParam.date" valueFormat="YYYY-MM-DD" class="hsrange" />
      <div class="marsfa-his-btn">
        <span @click="resetHisparams()">重置</span>
        <span>下载</span>
        <span @click="getTimeLevel()">查询</span>
      </div>
    </div>
    <div v-if="detailStatus" class="yjxhStyle" :style="{top:pos.top+'px',left:pos.left+'px'}">
      <div class="yjxhStyle-top">
        <span>{{ detailData.name }}</span>
        <img v-if="detailData.signalLevel==3" src="./img/cstit.svg" alt="">
        <img v-if="detailData.signalLevel==4" src="./img/hstit.svg" alt="">
      </div>
      <div class="yjxhStyle-fbnr">
        <img src="./img/fbnr.svg" alt="">
<!--        <div v-if="detailData.signalLevel==3">-->
<!--          经综合研判，{{ detailData.areaName }}地区自{{ detailData.startTime }}以来已连续3天出现4级及以上森林火险气象等级，且预计未来2天以上仍将维持4级及以上高火险等级。根据《森林火险预警信号发布规范》，现发布森林火险橙色预警信号。</br>-->
<!--          生效时间： 自{{ detailData.fbtime }}起-->
<!--        </div>-->
<!--        <div v-if="detailData.signalLevel==4">-->
<!--          经综合研判，{{ detailData.areaName }}地区自{{ detailData.startTime }}以来已连续5天出现4级及以上森林火险气象等级，且未来2天以上仍将持续极端高火险气象条件。根据《森林火险预警信号发布规范》，现发布森林火险红色预警信号。</br>-->
<!--          生效时间： 自{{ detailData.fbtime }}起-->
<!--        </div>-->
        <template>
          <div v-html="detailData.warningDes"></div>
        </template>
      </div>
      <div class="yjxhStyle-fyzn">
        <img src="./img/fyzn.svg" alt="">
<!--        <div>-->
<!--          {{ detailData.defenseGuidelines }}-->
<!--&lt;!&ndash;          {{ unescapeHtml(detailData.defenseGuidelines) }}&ndash;&gt;-->
<!--        </div>-->
        <template>
          <div v-html="detailData.defenseGuidelines"></div>
        </template>
        <!--        <div v-if="detailData.signalLevel==3">-->
        <!--          1. 密切关注天气、林区物候等情况，及时开展火险形势会商，适时调整森林草原火险预警信号。</br>-->
        <!--          2. 利用广播、电视、报刊、网络等媒体宣传报道橙色预警信号及其响应措施，在森林草原防火检查站悬挂橙色预警信号标识牌。</br>-->
        <!--          3. 充分运用新媒体、传统媒体和无人机宣传等手段，组织“敲门”“万护”等行动，加大森林草原防火宣传频次和广度。</br>-->
        <!--          4. 增设林区路口临时卡口、增加巡护人员，加大巡山护林、隐患排查、瞭望监测，严格执行扫码入林。加强野外用火管理，停止一切野外用火审批。</br>-->
        <!--          5. 派出检查组，采取“四不两直”等方式对橙色预警地区森林草原防火工作进行督导检查。</br>-->
        <!--          6. 掌握橙色预警地区早期火情处理队伍布防情况，国有林场森林消防专业队伍靠前驻防、“五人一车”带装巡护，乡镇综合应急救援队伍或森林消防专业、半专业队伍进入待命状态，做好早期火情处理有关准备。</br>-->
        <!--          7. 严格落实值班值守和“一日三报”制度，及时掌握本地区森林草原火情动态，做好火情调度处理。-->
        <!--        </div>-->
        <!--        <div v-if="detailData.signalLevel==4">-->
        <!--          1. 密切关注天气、林区物候等情况，及时开展火险形势会商，适时调整森林草原火险预警信号。</br>-->
        <!--          2. 利用广播、电视、报刊、网络等媒体宣传报道红色预警信号及其响应措施，在森林草原防火检查站悬挂红色预警信号标识牌。</br>-->
        <!--          3. 充分运用新媒体、传统媒体和无人机宣传等手段，组织“敲门”“万护”“夜巡”等行动，持续加大森林草原防火宣传频次和广度。</br>-->
        <!--          4. 增设林区路口检查卡点、增加巡护人员，进一步加大防火宣传、巡山护林、隐患排查、瞭望监测力度，严格执行扫码入林。严管野外火源，加大违法违规野外用火打击力度，必要时请示区县政府发布禁火令、封山令。</br>-->
        <!--          5. 派出检查组，对红色预警地区的森林防火工作进行蹲点督导检查。</br>-->
        <!--          6. 检查红色预警地区先期火情处理队伍部署情况，督促红色预警地区国有林场森林消防专业队伍、乡镇综合应急救援队伍或乡镇森林消防专业半专业队伍进入戒备状态，靠前驻防，做好早期火情处理准备。</br>-->
        <!--          7. 严格落实值班值守和“一日三报”制度，及时掌握本地区森林草原火情动态，做好火情调度处理。森林草原防火简易和标准检查站守卡人员24小时值班值守。-->
        <!--        </div>-->
      </div>
    </div>
    <div class="marsfa-menu">
      <div
        @click="changeMenu(item)"
        class="marsfa-menu-item"
        :class="selmenu == item.id ? 'active' : ''"
        v-for="item in menu"
        :key="item.id"
      >
        <img :src="selmenu == item.id ? item.selimg : item.img" :title="item.title"/>
        <span>{{ item.title }}</span>
        <div v-if="item.title != '发布'" class="marsfa-menu-item-line"></div>
      </div>
    </div>
    <div class="marsfa-toolbar fullsceenss">
      <div
        class="marsfa-toolbar-item"
        :class="yjxhmenu == item.id ? 'active' : ''"
        @click="yjxhMenu(item)"
        v-for="item in menuYjxh"
        :key="item.id"
      >
        <img :src="yjxhmenu==item.id?item.selimg:item.img" :title="item.title"/>
        <span>{{ item.title }}</span>
      </div>
    </div>
    <div class="marsfa-toolbar">
      <div
        class="marsfa-toolbar-item"
        v-if="item.title != '全屏' && item.title != '专业' && item.title != '地形'"
        @click="leftMenu(item)"
        v-for="item in toolbar"
        :key="item.id"
      >
        <img :src="item.img" :title="item.title"/>
        <span>{{ item.title }}</span>
        <div v-if="item.title != '全屏' && item.title != '专业'&& item.title != '工具'"
             class="marsfa-toolbar-item-line"></div>
      </div>
    </div>
    <div class="marsfa-toolbar fullsceens">
      <div
        class="marsfa-toolbar-item"
        v-if="item.title == '全屏'"
        @click="leftMenu(item)"
        v-for="item in toolbar"
        :key="item.id"
      >
        <img :src="item.img" :title="item.title"/>
        <span>{{ item.title }}</span>
      </div>
    </div>
    <Mars3d @onMapload="onMapload" :terrain="true" :mode="true" ref="mars3d"></Mars3d>
    <div id="yjxhDetail" class="yjxhDetail">
      <div class="yjxhDetail-top">
        <div :class="'top' + detailData.grade"></div>
        <span>{{ detailData.name }}</span>
      </div>
      <div class="yjxhDetail-content">
        <div class="yjxhDetail-content-top">
          <div>发布时间：{{ detailData.createTime }}</div>
          <div>发布来源：{{ detailData.departName }}</div>
        </div>
        <div class="yjxhDetail-contentsd">
          <div class="yjxhDetail-content-content">
            <div v-html="detailData.warningDes"></div>
          </div>
          <div v-if="detailData.grade == '极度危险' || detailData.grade == '高度危险'">
            <div class="yjxhDetail-content-cs">
              <img src="./img/cs.svg" alt=""/>
            </div>
            <div class="yjxhDetail-content-contents">
              <div v-html="detailData.defenseGuidelines"></div>
            </div>
          </div>
        </div>
        <div class="yjxhDetail-content-bot">
          <div @click="changeRouter()">查看详情</div>
        </div>
      </div>
    </div>
    <template>
      <QxBotVue
        :selmenu="selmenu"
        ref="seTimeLine"
        :querParam="querParam"
        v-if="selmenu&&selmenu!=1"
        :timeType="timeType"
      ></QxBotVue>
    </template>
    <div v-if="(selmenu==1&&hisStatus)||selmenu>1" class="marsfa-tl">
      <div class="marsfa-tl-top">
        <span>{{ colorDiv['预警信号'].name }}</span>
        <div>
          <a-checkbox v-if="!hisStatus" v-model="isShow.value" @change="onChangeVlaue"> 数值</a-checkbox>
          <a-checkbox v-model="isShow.color" @change="onChangeColor"> 填色</a-checkbox>
        </div>
      </div>
      <div class="marsfa-tl-center">
        <div
          v-for="item in colorDiv['预警信号'].colors"
          :style="{ background: item.color, width: itemWidth }"
          :key="item.color"
        >
          <span>{{ item.num }}</span>
        </div>
      </div>
    </div>
    <div v-if="selmenu" class="marsfa-topContent">
      <div>{{ topTitle.label }}</div>
      <div>
        <span>{{ topTitle.startTime | datefilter }}</span> <span v-if="topTitle.endTime">-</span
      ><span>{{ topTitle.endTime | datefilter }}</span>
      </div>
    </div>
  </div>
</template>

<script>
var mapsyjxh
var graphicLayerYjxh
var graphicLayerYjxhs
import Mars3d from '@/components/mars-map/index.vue'
import { getAction, postAction } from '@/api/manage'
import moment from 'moment'
import { DEPART, USER_CODE, ORGCODE, USER_INFO } from '@/store/mutation-types'
import Vue from 'vue'
import QxBotVue from './component/qxBotwh.vue'
import makePrecation from './component/makePrecation.vue'

export default {
  components: { Mars3d, QxBotVue, makePrecation },
  data() {
    return {
      pos:{
        left:0,
        top:0
      },
      yjxhmenu:null,
      yjxhData:[],
      listTimearr:[],
      hisParam:{
        date:null,
        activeTime:''
      },
      timeData:{},
      hisStatus:false,
      showType: '地图', //false显示地图,true显示编辑
      detailStatus: false,
      position: {
        left: 0,
        top: 0
      },
      isShow: {
        value: true,
        color: true,
      },
      topTitle: {
        label: '森林火险预警信号',
        startTime: null,
        endTime: null,
      },
      colorDiv: {
        预警信号: {
          name: '预警信号',
          colors: [
            { color: '#FFFFE2', num: '无' },
            { color: '#FFAD0A', num: '橙色预警' },
            { color: '#FF0000', num: '红色预警' },
          ],
        },
      },
      querParam: {},
      selmenu: null,
      timeType: '1',
      menu: [
        { id: 1, img: require('./img/lsicon.svg'), selimg: require('./img/lsiconsel.svg'), title: '历史' },
        { id: 2, img: require('./img/fx.svg'), selimg: require('./img/fxsel.svg'), title: '推演' },
        { id: 3, img: require('./img/fb.svg'), selimg: require('./img/fbsel.svg'), title: '发布' },
      ],
      menuYjxh:[
      { id: 1, img: require('./img/yjxht.svg'), selimg: require('./img/yjxhtt.svg'), title: '预警信号' },
      ],
      detailData: {},
      currentTime: moment().format('YYYY-MM-DD HH') + ':00:00',
      toolbar: [
        { id: 1, img: require('./img/tc.svg'), selimg: null, title: '图层' },
        { id: 3, img: require('./img/ls.svg'), selimg: null, title: '工具' },
        { id: 4, img: require('./img/qp.svg'), selimg: null, title: '全屏' },
        { id: 5, img: require('./img/zy.svg'), selimg: null, title: '专业' },
      ],
      pointData: [],
      makeState: false
    }
  },
  methods: {
    yjxhMenu(obj){
      if(obj.id==this.yjxhmenu){
        this.yjxhmenu = null
        graphicLayerYjxhs.clear()
      }else{
        this.yjxhmenu = obj.id
        let par = {
        sysOrgCode: Vue.ls.get(USER_INFO).orgCode,
        time:moment().format('YYYY-MM-DD HH')+':00:00'
      }
      getAction('/fgfws-factor-module/warningSignal/warningSignal/pagelist', par).then((res) => {
        // console.log("res.result"+res.result)
        res.result.map((item) => {
          console.log(11111111);
          console.log(item.lngLats);
          
            item.lngLats.split(';').forEach((item2) => {
              let obj = {
                lng: item2.split(',')[0].split(':')[1],
                lat: item2.split(',')[1],
                name: item2.split(':')[0].split(',')[0]+ item.name.slice(-14),
              }
              this.addPointsyjxh({...item, ...obj})
            })
          this.addPointsyjxh(item)
        })
      })
      }
      
    },
    addPointsyjxh(obj) {
      console.log(obj);
      
      let img
      switch (obj.grade) {
        case '中度危险':
          img = require('./img/zdwx.svg')
          break
        case '高度危险':
          img = require('./img/gdwx.svg')
          break
        case '极度危险':
          img = require('./img/jdwx.svg')
          break
        case '较高危险':
          img = require('./img/jgwx.svg')
          break

        default:
          break
      }
      const graphic = new mars3d.graphic.BillboardPrimitive({
        position: new mars3d.LngLatPoint(obj.lng, obj.lat),
        style: {
          image: img,
          horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          clampToGround: true,
          // distanceDisplayCondition:true,
          // distanceDisplayCondition_far:80000,
          // distanceDisplayCondition_near:0,
        },
        attr: { data: obj },
      })
      graphicLayerYjxhs.addGraphic(graphic)
    },
    resetHisparams(){
      var flag = mapsyjxh.getLayerById('qxwd')
      if (flag) {
        flag.destroy()
      }
      this.hisParam.activeTime = null
      this.hisParam.date = null
      this.hisParam.timeTypeClassfyData = 24
      this.hisStatus = false
    },
    dateform(date){
      return moment(date).format('MM/DD')
    },
    selTime(time){
      var flag = mapsyjxh.getLayerById('qxwd')
      if (flag) {
        flag.destroy()
      }
      this.hisParam.activeTime = time*1
      if(!this.timeData[time*1]){
        this.$message.warning('暂未发布！')
        return
      }
      console.log(this.hisParam.date,this.hisParam.activeTime)
      let cql = `level_time = '${this.hisParam.date+ " "+this.hisParam.activeTime}:00:00' and sysOrgCode like '${Vue.ls.get(USER_INFO).orgCode}%' `
      var tileLayer = new mars3d.layer.WmsLayer({
        id: 'qxwd',
        url: 'http://58.144.147.215:90/geoservers/geoserver/fph/wms',
        layers: 'fph:gis_warningsignal_level_change',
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
      mapsyjxh.addLayer(tileLayer)
    },
    getTimeLevel(){
      if(!this.hisParam.date){
        this.$message.warning('请先选择时间！')
        return
      }
      this.hisParam.activeTime = ''
      var flag = mapsyjxh.getLayerById('qxwd')
      if (flag) {
        flag.destroy()
      }

      let par = {
        time:this.hisParam.date,
        timeRange:this.hisParam.timeTypeClassfyData,
        code:Vue.ls.get(USER_INFO).orgCode
      }
      
      getAction('/fgfws-factor-module/warningSignal/warningSignal/getHistoryTimeRange',par).then(res=>{
        console.log(res)
        this.timeData = res.result?res.result[0]:{}
        this.timeData.date = this.dateform(this.hisParam.date)
        this.hisStatus = true
      })
    },
    unescapeHtml(html) {
      const div = document.createElement('div')
      div.innerHTML = html
      return div.textContent || div.innerText || ''
    },

    onChangeVlaue() {
      graphicLayerYjxh.clear()
      if (this.isShow.value) {
        this.addPoint()
      } else {
        graphicLayerYjxh.clear()
      }
    },
    addPoint() {
      this.pointData.map((item) => {
        this.addPointYjxh(item)
      })
    },
    getYjxh() {

      let shadow = layer.load(0, {
        shade: [0.5, '#000'],
        content: '数据加载中,请稍后...'
      })
      var flag = mapsyjxh.getLayerById('qxwd')
      if (flag) {
        flag.show = false
        flag.destroy()
      }
      graphicLayerYjxh.clear()
      let time = this.currentTime
      this.topTitle.startTime = time
      let par = {
        sysOrgCode: Vue.ls.get(USER_INFO).orgCode,
        time: time
      }
      getAction('fgfws-factor-module/inferentialWarn/getListByTime', par).then(res => {
        console.log('res'+JSON.stringify(res))
        if(res.success){
          this.makeState = true;
        }else{
          this.makeState = false;
        }
      }).catch(() => {
        this.makeState = false;
      })
      getAction('fgfws-factor-module/warningSignal/warningSignal/pagelist', par).then(res => {
        this.addWmsLayer()
        this.pointData = res.result
        this.addPoint()
        layer.close(shadow)
      }).catch(() => {
        layer.close(shadow)
      })
    },
    addWmsLayer() {
      let time
      time = moment(this.currentTime).format('YYYY-MM-DD HH') + ':00:00'
      var tileLayer = new mars3d.layer.WmsLayer({
        id: 'qxwd',
        url: 'http://58.144.147.215:90/geoservers/geoserver/fph/wms',
        layers: 'fph:gis_WarningSignal',
        parameters: {
          transparent: true,
          format: 'image/png',
          cql_filter: `sysOrgCode like '${Vue.ls.get(USER_INFO).orgCode}%' and level_time='${time}' and region like '%1%'`,
        },
        getCapabilities: false,
        enablePickFeatures: false,
        popup: false,
        zIndex: 2,
        show: true,
      })
      mapsyjxh.addLayer(tileLayer)
    },
    addPointYjxh(obj) {
      return
      let img
      var label
      switch (obj.grade) {
        case '极度危险':
          img = require('./img/5.svg')
          label = '红色预警'
          obj.signalLevel = 4
          break
        case '高度危险':
          img = require('./img/3.svg')
          label = '橙色预警'
          obj.signalLevel = 3
          break

        default:
          break
      }
      const graphic = new mars3d.graphic.BillboardPrimitive({
        position: new mars3d.LngLatPoint(obj.lng, obj.lat),
        style: {
          image: img,
          horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          label: {
            text: label,
            font_size: 12,
            font_weight: 'bold',
            color: 'black',
            outline: true,
            outlineWidth: 20,
            outlineColor: 'white',
            clampToGround: false,
            pixelOffset: new Cesium.Cartesian2(0, -60), // 偏移量
            distanceDisplayCondition: true,
            distanceDisplayCondition_near: 0,
            distanceDisplayCondition_far: 109348.2,
          },
        },
        attr: { data: obj },
      })
      graphicLayerYjxh.addGraphic(graphic)
    },
    onChangeColor() {
      if (this.isShow.color) {
        var flag = mapsyjxh.getLayerById('qxwd')
        if (flag) {
          flag.show = true
        }
      } else {
        var flag = mapsyjxh.getLayerById('qxwd')
        if (flag) {
          flag.show = false
        }
      }
    },
    changeTimes(time) {
      this.currentTime = time
      this.getYjxh()
    },
    changeMenu(obj) {
      if (obj.id == 3) {
        // if (this.makeState == false) {
        //   this.$message.warning('还没有获得预警信号数据,请先推演后再发布！')
        //   return
        // }
        this.$router.push('/yjxhzz')
        this.showType = '发布'
        // this.$message.warning('排档开发中！')
        return
      }
      if (obj.id == this.selmenu) {
        this.hisStatus = false
        graphicLayerYjxh.clear()
        var flag = mapsyjxh.getLayerById('qxwd')
        if (flag) {
          flag.show = false
          flag.destroy()
        }
        this.selmenu = null
        return
      }
      this.selmenu = obj.id
      if(this.selmenu==1){
        var flag = mapsyjxh.getLayerById('qxwd')
        if (flag) {
          flag.show = false
          flag.destroy()
        }
        return
      }else{
        this.hisStatus = false
      }
      this.getYjxh()
      
      this.$nextTick(() => {
        this.$refs.seTimeLine.getHourlyData(1)
      })
    },
    changeRouter() {
      this.$router.push({ name: 'rgfb', params: { childRoute: true } })
    },
    leftMenu(obj) {
      if (obj.id == 6) {
        let opt = {
          name: '态势分析',
          icon: 'fa fa-object-group',
          uri: 'widgets/denggaoxian/widget.js',
        }
        mars3d.widget.activate(opt)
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
    },
    onMapload(map) {
      let that = this
      mapsyjxh = map
      mapsyjxh.scene.morphTo2D()
      graphicLayerYjxhs = new mars3d.layer.GraphicLayer({})
      graphicLayerYjxhs.on(mars3d.EventType.click, function (event) {
       that.pos.left = event.position.x
       that.pos.top = event.position.y
        let obj = event.graphic.attr.data
        var md = moment(obj.createTime).format('MM月DD日HH时')
        obj.fbtime = md
        if (obj.signalLevel == 3) {
          obj.startTime = moment(obj.createTime).subtract(3, 'days').format('MM月DD日')
        } else if (obj.signalLevel == 4) {
          obj.startTime = moment(obj.createTime).subtract(5, 'days').format('MM月DD日')
        }
        // console.log('warningDes:'+ obj.warningDes.substring(
        //   obj.warningDes.indexOf('经综合研判'),
        //   obj.warningDes.length))
        console.log("aaaaa:"+JSON.stringify(obj))
        obj.warningDes = obj.warningDes.substring(
          obj.warningDes.indexOf('经综合研判'),
          obj.warningDes.length)
        that.detailData = obj

        that.detailData.defenseGuidelines = obj.warningDes.substring(
          obj.warningDes.indexOf('响应措施')+5,obj.warningDes.length)
        that.detailData.warningDes = obj.warningDes.substring(
          0, obj.warningDes.indexOf('响应措施'))

        that.detailStatus = true
      })
      mapsyjxh.addLayer(graphicLayerYjxhs)

      graphicLayerYjxh = new mars3d.layer.GraphicLayer({})
      graphicLayerYjxh.on(mars3d.EventType.click, function (event) {
        let obj = event.graphic.attr.data
        var md = moment(obj.createTime).format('MM月DD日HH时')
        obj.fbtime = md
        if (obj.signalLevel == 3) {
          obj.startTime = moment(obj.createTime).subtract(3, 'days').format('MM月DD日')
        } else if (obj.signalLevel == 4) {
          obj.startTime = moment(obj.createTime).subtract(5, 'days').format('MM月DD日')
        }
        // console.log('warningDes:'+ obj.warningDes.substring(
        //   obj.warningDes.indexOf('经综合研判'),
        //   obj.warningDes.length))
        obj.warningDes = obj.warningDes.substring(
          obj.warningDes.indexOf('经综合研判'),
          obj.warningDes.length)
        that.detailData = obj

        that.detailStatus = true
      })
      mapsyjxh.addLayer(graphicLayerYjxh)
      mapsyjxh.on('click', function (event) {
        if (!event.graphic) {
          that.detailStatus = false
        }

      })
      this.yjxhMenu(this.menuYjxh[0])
      // this.getSign()
    },
    openDetail(obj) {
      this.detailData = obj
      layer.open({
        id: `yjxhDetail123`,
        title: '详情',
        skin: 'layer_styleback',
        type: 1,
        offset: 'c',
        shade: false,
        resize: false,
        content: $(`#yjxhDetail`),
        end: function (a, b) {
        },
      })
    },
    getSign() {
      graphicLayerYjxh.clear()
      let par = {
        sysOrgCode: Vue.ls.get(USER_INFO).orgCode,
      }
      getAction('/fgfws-factor-module/warningSignal/warningSignal/underway', par).then((res) => {
        console.log(res)
        res.result.map((item) => {
          this.addPointskrw(item)
        })
      })
    },
    // addPoint(num) {
    //   graphicLayerYjxh.clear()
    //   this.addPointskrw({lng:106.721647,lat:29.593049})
    // },
    addPointskrw(obj) {
      let img
      switch (obj.grade) {
        case '中度危险':
          img = require('./img/zdwx.svg')
          break
        case '高度危险':
          img = require('./img/gdwx.svg')
          break
        case '极度危险':
          img = require('./img/jdwx.svg')
          break
        case '较高危险':
          img = require('./img/jgwx.svg')
          break

        default:
          break
      }
      const graphic = new mars3d.graphic.BillboardPrimitive({
        position: new mars3d.LngLatPoint(obj.lng, obj.lat),
        style: {
          image: img,
          horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          clampToGround: true,
          // distanceDisplayCondition:true,
          // distanceDisplayCondition_far:80000,
          // distanceDisplayCondition_near:0,
        },
        attr: { data: obj },
      })
      graphicLayerYjxh.addGraphic(graphic)
    },
  },
  filters: {
    datefilter(dates) {
      if (!dates) {
        return null
      }
      return dates.replace(/(\d{4})-(\d{2})-(\d{2})/, '$1年$2月$3日')
    },
  },
  created() {
    for(let i=0;i<24;i++){
      if(i<10){
        this.listTimearr.push('0'+i)
      }else{
        this.listTimearr.push(i)
      }
    }
    
  },
  computed: {
    itemWidth() {
      return 100 / this.colorDiv['预警信号'].colors.length + '%' // 计算每个项的宽度
    },
  },
  destroyed() {
    layer.closeAll()
  },
}
</script>

<style scoped lang='less'>
.yjxhStyle {
  position: absolute;
  z-index: 20;
  
  padding: 10px 10px;
  width: 479px;
  height: 180px;
  overflow: hidden;
  overflow-y: auto;
  background: rgba(24, 24, 24, 0.5);
  backdrop-filter: blur(15px);
  border: 1px solid rgba(255, 255, 255, 0.1);

  &::-webkit-scrollbar {
    display: none; /* 隐藏滚动条 */
  }

  &-fbnr {
    > img {
      margin: 11px 0;
    }

    > div {
      text-align: justify;
      color: white;
    }
  }

  &-fyzn {
    > img {
      margin: 11px 0;
    }

    > div {
      text-align: justify;
      color: white;
    }
  }

  &-top {
    height: 20px;
    width: 100%;
    position: relative;
    font-size: 15px;
    color: white;
    z-index: 1;

    > span {
      position: absolute;
      z-index: 2;
    }

    > img {
      position: absolute;
      bottom: 0;
      left: 0;
    }
  }
}

.yjxhDetail {
  display: none;
  width: 683px;
  // height: 500px;
  // padding: 0 15px;
  // border: 1px solid rgb(35, 114, 176);
  background: rgba(24, 24, 24, 0.6);
  max-height: 750px;
  overflow: auto;

  &-contentsd {
    display: flex;
  }

  &-content {
    &-bot {
      height: 60px;
      display: flex;
      justify-content: center;
      align-items: center;

      > div {
        cursor: pointer;
        width: 74px;
        height: 32px;
        border: 1px solid rgb(35, 114, 176);
        color: white;
        display: flex;
        justify-content: center;
        align-items: center;
      }
    }

    &-top {
      display: flex;
      // justify-content: center;
      align-items: center;
      height: 49px;
      font-size: 13px;
      color: white;
      padding-left: 15px;

      > div:nth-child(1) {
        margin-right: 20px;
      }
    }

    &-content {
      border-radius: 4px;
      margin: 0 15px;
      background: rgba(255, 255, 255, 0.1);
      color: white;
      min-height: 130px;
      padding: 14px 17px;
    }

    &-contents {
      border-radius: 4px;
      margin: 0 15px;
      // background: rgba(255, 255, 255, 0.1);
      color: white;
      min-height: 130px;
      // padding: 14px 17px;
    }

    &-cs {
      padding: 0 15px;

      img {
        width: 100%;
      }
    }
  }

  &-top {
    height: 44px;
    padding: 0 15px;
    border-bottom: 1px solid rgb(35, 114, 176);
    display: flex;
    align-items: center;
    font-size: 15px;
    color: white;

    > span {
      margin-left: 11px;
    }

    .top中度危险 {
      width: 45px;
      height: 23px;
      background: url(./img/titzdwx.svg) no-repeat;
    }

    .top极度危险 {
      width: 45px;
      height: 23px;
      background: url(./img/titjdwx.svg) no-repeat;
    }

    .top高度危险 {
      width: 45px;
      height: 23px;
      background: url(./img/titgdwx.svg) no-repeat;
    }

    .top较高危险 {
      width: 45px;
      height: 23px;
      background: url(./img/titjgwx.svg) no-repeat;
    }
  }
}

.marsfa {
  width: 100%;
  position: relative;
  height: calc(100vh - 64px);
  &-hisTimeline{
    height: 77px;
  padding: 5px 10px;
  width: 91%;
  position: absolute;
  z-index: 2;
  left: 3%;
  // transform: translateX(-50%);
  bottom: 50px;
  background: rgba(24, 24, 24, 0.75);
  display: flex;
  flex-direction: column;
  align-items: center;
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
        > div {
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
          > div {
            width: 33px;
            margin-top: 4px;
            height: 5px;
            border-radius: 100px;
            background: rgba(255, 255, 255, 0.2);
          }
          >.activediv{
            background: rgba(35, 114, 176, 1);
          }
          &:hover {
            background: rgba(255, 255, 255, 0.1);
          }
        }
      }
  }
  &-his{
    z-index: 2;
    position: absolute;
    top: 5%;
    right: 94px;
    border-radius: 4px;
    backdrop-filter: blur(15px);
    background: rgba(24, 24, 24, 0.5);
    width: 186px;
    height: 170px;
    ::v-deep{
      .hsrange{
        margin: 10px 10px;
        .ant-input{
          background: rgba(45, 91, 255, 0.2);
          border: none;
          color: white;
        }
        .anticon-calendar{
          display: none;
        }
        
      }
    }
    .a11{
      margin:10px  ;
      width: 153px;
    }
    .a22{
      margin: 0 10px;
      margin-top: 15px;
      height: 26px;
    }
    &-btn{
      display: flex;
      margin-top: 5px;
      >span{
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 33.3%;
        height: 30px;
        font-size: 14px;
        color: white;
      }
      >span:nth-child(1){
        background: rgba(255, 255, 255, 0.15);
      }
      >span:nth-child(2){
        background: rgba(255, 255, 255, 0.3);
      }
      >span:nth-child(3){
        background: rgba(45, 91, 255, 0.8);
      }
    }
  }
  &-topContent {
    position: absolute;
    z-index: 2;
    top: 10.5%;
    left: 6%;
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

      > div {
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

      > div {
        position: relative;
        height: 12px;

        > span {
          white-space: nowrap;
          position: absolute;
          bottom: -20px;
          left: 50%;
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

      > div {
        display: flex;
        flex-direction: column;

        > img {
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
      >img{
        width: 22px;
        height: 22px;
      }
      > span {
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

    > .active {
      background: rgb(45, 91, 255);
      color: rgb(255, 255, 255);
    }
  }

  &-toolbar {
    position: absolute;
    z-index: 2;
    top: calc(5% + 218px + 75px);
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
      >img{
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

    > .active {
      background: rgb(45, 91, 255);
      color: rgb(255, 255, 255);
    }
  }

  .dx {
    top: calc(5% + 334px);
  }

  .fullsceens {
    top: calc(5% + 144px + 218px + 70px);
  }
  .fullsceenss{
    top: calc(5% + 144px + 70px);
    >div{
      height: 70px;
      >span{
        text-align: center;
        padding: 0 5px;
      }
    }
  }
}
.activedivs{
  background: rgba(255, 255, 255, 0.1);
  >div{
    background: rgba(100, 182, 79, 1) !important;
  }
}
</style>