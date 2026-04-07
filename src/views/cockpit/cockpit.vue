<template>
  <div class="mainIndex">
    <div class="mainIndex-top">
      <div>
        <img @click="turnTo" src="./img/exit.svg" alt="">
        <!-- <span @click="turnTo">
          返回首页</span> -->
      </div>
    </div>
    <div class="mainIndex-bot"></div>
    <div class="mainIndex-left"></div>
    <div class="mainIndex-right"></div>
    <div class="mainIndex-rightShandows">
    </div>
    <div class="mainIndex-leftShandows">
    </div>
    <div class="mainIndex-topShandows">
    </div>
    <div class="mainIndex-botShandows">
    </div>
    <Marsmap @onMapload="onMapload"></Marsmap>
    <div v-if="!toggleShow" class="mainIndex-leftcontent">
      <div class="mainIndex-leftcontent-one">
        <div class="mainIndex-leftcontent-one-top"></div>
        <div class="mainIndex-leftcontent-one-content">
          <Duidie :duidieData="duidieData" idnum="indexduidie"></Duidie>
        </div>
      </div>
      <div class="mainIndex-leftcontent-two">
        <div class="mainIndex-leftcontent-two-top"></div>
        <div class="mainIndex-leftcontent-two-content">
          <Quxian :quxainData="quxainData" idnum="indexquxain"></Quxian>
        </div>
      </div>
      <div class="mainIndex-leftcontent-three">
        <div class="mainIndex-leftcontent-three-top"></div>
        <div class="mainIndex-leftcontent-three-content">
          <Zonghe :datasbar="datasbar" idnum="indexzonghe"></Zonghe>
        </div>
      </div>
    </div>
    <div v-if="!toggleShow" class="mainIndex-rightcontent">
      <div class="mainIndex-rightcontent-one">
        <div class="mainIndex-rightcontent-one-top"></div>
        <div class="mainIndex-rightcontent-one-content">
          <Wendu :huanData="huanDataWd" idnum="indexwds"></Wendu>
        </div>
      </div>
      <div class="mainIndex-rightcontent-two">
        <div class="mainIndex-rightcontent-two-top"></div>
        <div class="mainIndex-rightcontent-two-content">
          <Jyl :huanData="huanDataJyl" idnum="indexJyls"></Jyl>
        </div>
      </div>
      <div class="mainIndex-rightcontent-three">
        <div class="mainIndex-rightcontent-three-top"></div>
        <div class="mainIndex-rightcontent-three-content">
          <Wyr :huanData="huanDataWyr" idnum="indexWyrs"></Wyr>
        </div>
      </div>
    </div>
    <div class="mainIndex-centercontent">
      <div class="departs">
        <a-tree-select @select="treeSelect" v-model="valueCode" :replaceFields="replaceFields" style="width: 100%"
          :dropdown-style="{ maxHeight: '400px', overflow: 'auto' }" :tree-data="treeData" placeholder="Please select"
          :load-data="onLoadData">
        </a-tree-select>
      </div>
      <div :class="jczType == -1 ? 'activeStation' : ''" @click="typejcz(-1)" class="allStation">
        <span>全部</span>
      </div>
      <div class="station">
        <span :class="jczType == 0 ? 'activeStation' : ''" @click="typejcz(0)" class="station-item">国家监测站</span>
        <span :class="jczType == 11 ? 'activeStation' : ''" @click="typejcz(11)" class="station-item">林业监测站</span>
        <span :class="jczType == 12 ? 'activeStation' : ''" @click="typejcz(12)" class="station-item">应急监测站</span>
        <span :class="jczType == 2 ? 'activeStation' : ''" @click="typejcz(2)" class="station-item">虚拟监测站</span>
        <span :class="jczType == 3 ? 'activeStation' : ''" @click="typejcz(3)" class="station-item">智能终端</span>
      </div>
    </div>
    <div class="mainIndex-centerbot">
      <div v-for="item in cbdata" @click="selLayer(item)" :key="item.img">
        <img :src="selMenu.id == item.id ? item.selimg : item.img" alt="" />
        <img v-if="selMenu.id == item.id" class="sel" src="./img/sel.svg" alt="" />
      </div>
    </div>



    <div :class="toggleShow ? 'loginbmenus' : ''" class="mapindex-menus">
      <!-- <div class="mapindex-menu spea">
        <div
          @click="changeMenu(item)"
          class="mapindex-menu-item"
          style="padding: 0 3px"
          :class="selMenu.id == item.id ? 'active' : ''"
          v-for="item in menus3"
          :key="item.id"
        >
          <img :src="selMenu.id == item.id ? item.selImg : item.img" :title="item.name" />
          <span>{{ item.name }}</span>
          <div v-if="item.name != '预警信号'" class="mapindex-menu-item-line"></div>
        </div>
      </div> -->
      <div v-if="token" class="mapindex-menu spea">
        <div @click="changeMenu(item)" class="mapindex-menu-item" :class="selMenu.id == item.id ? 'active' : ''"
          v-for="item in menus2" :key="item.id">
          <img :src="selMenu.id == item.id ? item.selImg : item.img" :title="item.name" />
          <span>{{ item.name }}</span>
          <div v-if="item.name != '可燃物(MC)'" class="mapindex-menu-item-line"></div>
        </div>
      </div>
      <div v-if="token" class="mapindex-menu">
        <div @click="changeMenu(item)" class="mapindex-menu-item" :class="selMenu.id == item.id ? 'active' : ''"
          v-for="item in menu" :key="item.id">
          <img :src="selMenu.id == item.id ? item.selImg : item.img" :title="item.name" />
          <span>{{ item.name }}</span>
          <div v-if="item.name != '无雨日'" class="mapindex-menu-item-line"></div>
        </div>
      </div>


    </div>
    <div v-if="selMenu.colors && selMenu.id != 11  && selMenu.id !=20"  class="mapindex-tl"
      :class="[{ pbot: !token && selMenu.name == '等级预报' }]">
      <div class="mapindex-tl-top">
        <span>{{ selMenu.title }}</span>
        <div v-if="selMenu.name != '雷达'">
          <a-checkbox v-if="selMenu.id != 10" v-model="isShow.value" @change="onChangeVlaue"> 数值 </a-checkbox>
          <a-checkbox v-model="isShow.color" @change="onChangeColor"> 填色 </a-checkbox>
        </div>
      </div>
      <div v-if="selMenu.name != '风力'" class="mapindex-tl-center">
        <div v-for="item in selMenu.colors" :style="{ background: item.color, width: itemWidth }" :key="item.color">
          <span>{{ item.num }}</span>
        </div>
      </div>
      <div v-else class="mapindex-tl-centers">
        <div v-for="item in selMenu.colors" :key="item.name">
          <span>{{ item.name }}</span>
          <span>m/s</span>
          <img :src="item.img" alt="" />
        </div>
      </div>
    </div>
    <div v-if="selMenu.timeType" class="mapindex-timeType"
      :class="[{ timeTypes: selMenu.name == '降水' || selMenu.name == '辐射' }, { timetybot: !token }]">
      <div @click="changeTimeType(item)" :class="querParam.timeType == item.value ? 'active' : ''"
        v-for="(item, index) in selMenu.timeType" :key="index">
        {{ item.name }}
      </div>
    </div>
    <!-- <div v-if="selMenu.name" class="mapindex-classfy">
      <span @click="changeArea(1)" :class="querParam.stationDeed == 1 ? 'activespan' : ''">全市</span>
      <span @click="changeArea(2)" :class="querParam.stationDeed == 2 ? 'activespan' : ''">试验区</span>
    </div> -->
    <div v-if="selMenu.name && selMenu.name != '雷达'" class="mapindex-topContent">
      <div>{{ topTitle.label }}</div>
      <div>
        <span>{{ topTitle.startTime }}</span> <span v-if="topTitle.endTime">-</span><span>{{ topTitle.endTime }}</span>
      </div>
    </div>
    <QxBotVue :selMenu="selMenu" ref="seTimeLine" :querParam="querParam"
      v-if="selMenu.name && selMenu.id != '6' && selMenu.id != '10' && selMenu.id != '11' && selMenu.id !=20" :currentTime="currentTime">
    </QxBotVue>
    <div v-if="selMenu.id == '10' && token" class="mapindex-hisTimeline">
      <div class="mapindex-hisTimeline-top">
        <div :class="hisParam.activeTime == '08' ? 'activedivs' : ''" @click="selTime('08')">
          <span>08:00</span>
          <div :class="timeData[8] ? 'activediv' : ''"></div>
        </div>
        <div :class="hisParam.activeTime == '12' ? 'activedivs' : ''" @click="selTime('12')">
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
        </div>
      </div>
      <div class="mapindex-hisTimeline-bot">
        {{ timeData.date }}
      </div>
    </div>
    <!-- <BotDjyb :timeData="timeData" v-if="selMenu.id == '10'" ref="seTimeLine"></BotDjyb> -->
    <LdBotVue ref="ldTimes" v-if="selMenu.name && selMenu.id == '6'"></LdBotVue>
    <Tenweather @changeBotstaus="changeBotstaus" :stationId="besData.stationId" v-if="botStatus"></Tenweather>
    <JczDetail v-if="jczdetailsStatus" ref="JczDetails"></JczDetail>
    <div v-if="qsycStatus" class="qsycStyle">
      <div class="qsycStyle-close">
        <img @click="qsycStatus = false" src="./img/closeqs.svg" alt="">
      </div>
      <div class="qsycStyle-topinfo">
        <div>森林火险趋势预测</div>
        <div>本系统采用先进算法分析气象数据，提供过去一周回顾及未来一周趋势预测，助力森林防火决策</div>
        <div><a-button @click="currentSteps = 1" type="primary">启动趋势分析</a-button></div>
      </div>
      <div class="qsycStyle-steps">
        <a-steps :current="currentSteps">
          <a-step title="历史数据回顾">

          </a-step>
          <a-step title="气象趋势预测" />
          <a-step title="未来火险等级" />
          <a-step title="综合研判分析" />
        </a-steps>
      </div>
      <div v-if="currentSteps >= 1" class="qsycStyle-contents">
        <div class="qsycStyle-contents-info">
          <div v-if="currentSteps == 1" class="qsycStyle-contents-info-item">
            <div class="headstyle">历史数据分析 (过去7天)</div>
            <div class="weatherinfo">
              <div>
                <div>气温情况</div>
                <div>最高<span>{{ qsycData.historyMaxTemp }}°</span>，最低<span>{{ qsycData.historyMinTemp }}°</span></div>
              </div>
              <div>
                <div>湿度情况</div>
                <div>日最小相对湿度<span>{{ qsycData.historyMinHumidity }}%</span></div>
              </div>
              <div>
                <div>降水情况</div>
                <div>{{ qsycData.historyRainDes }}</div>
              </div>
            </div>
            <div class="weatherinfos">
              <div>
                <div>历史火险等级记录</div>
                <div>{{ qsycData.end }}至{{qsycData.start}}：大部分地区火险等级为<span>{{ qsycData.historyMainFire|textLevel }}</span>
                  ，部分高地区为<span>{{ qsycData.historySecondFire|textLevel }}</span> </div>
              </div>
            </div>
          </div>
          <div v-if="currentSteps == 2" class="qsycStyle-contents-info-item">
            <div class="headstyle">气象趋势预测 (未来7天)</div>
            <div class="weatherinfo">
              <div>
                <div>气温情况</div>
                <div>最高<span>{{ qsycData.preditionMaxTemp }}°</span>，最低<span>{{ qsycData.preditionMinTemp }}°</span></div>
              </div>
              <div>
                <div>湿度情况</div>
                <div>日最小相对湿度<span>{{ qsycData.preditionMinHumidity }}%</span></div>
              </div>
              <div>
                <div>降水情况</div>
                <div>{{ qsycData.overallRainPredition }}</div>
              </div>
            </div>
          </div>
          <div v-if="currentSteps == 3" class="qsycStyle-contents-info-item">
            <div class="headstyle">火险等级评估</div>
            <div class="hxdjsty">
              <div>
                <div>{{ qsycData.preditionFireList[0] }}</div>
                <div>大部分地区火险等级为 <span :class="'level-'+qsycData.preditionFireList[1]">{{ qsycData.preditionFireList[1]|textLevel }}</span></div>
              </div>
              <div :class="'bg-'+qsycData.preditionFireList[1]">{{ qsycData.preditionFireList[1] |textLevels}}</div>
            </div>
            <div class="hxdjsty">
              <div>
                <div>{{ qsycData.preditionFireList[2] }}</div>
                <div>大部分地区火险等级为 <span :class="'level-'+qsycData.preditionFireList[3]">{{ qsycData.preditionFireList[3]|textLevel  }}</span></div>
              </div>
              <div :class="'bg-'+qsycData.preditionFireList[3]">{{ qsycData.preditionFireList[3] |textLevels}}</div>
            </div>
            <div class="hxdjsty">
              <div>
                <div>{{ qsycData.preditionFireList[4] }}</div>
                <div>大部分地区火险等级为 <span :class="'level-'+qsycData.preditionFireList[5]">{{ qsycData.preditionFireList[5]|textLevel  }}</span></div>
              </div>
              <div :class="'bg-'+qsycData.preditionFireList[5]">{{ qsycData.preditionFireList[5] |textLevels}}</div>
            </div>

          </div>
          <div v-if="currentSteps == 4" class="qsycStyle-contents-info-item">
            <div class="headstyle">综合研判分析</div>
            <div class=" weatherinfostop">
              {{ qsycData.assessAnalysis }}
            </div>
          </div>
        </div>
        <div class="qsycStyle-contents-bot">
          <div @click="currentSteps = currentSteps - 1" v-if="currentSteps > 1">返回上一步</div>
          <div @click="currentSteps = currentSteps + 1" v-if="currentSteps < 4">分析下一步</div>
        </div>
      </div>
      <div v-else class="qsycStyle-contents emptyqsyc">
        点击启动趋势分析开始分析
      </div>
    </div>
    <div v-if="isLogo == 1" class="copyrightStyle">
      由富沛和科技提供技术支持
    </div>
  </div>
</template>

<script>
var graphicLayerMain
var terrainClip
var indexMap
var graphicLayerBg = null
var graphicLayerbill = null
var arrTileLayers = []
var canvasWindLayer = null
var graphicLayerjcz = null
import Vue from 'vue'
import { DEPARTS, USER_FIRELABEL, ACCESS_TOKEN, USER_INFO, ROLELIST, USER_ID, USER_CODE, LAT_LNG } from '@/store/mutation-types'
import Marsmap from '@/components/mars-map/mainindex.vue'
import Duidie from './chart/duidie.vue'
import Quxian from './chart/muiQuxian.vue'
import Zonghe from './chart/zonghe.vue'
import { getAction, postAction } from '../../api/manage'
import Wendu from './chart/wend.vue'
import Jyl from './chart/jy.vue'
import Wyr from './chart/wyr.vue'
import AXIOS from 'axios'
import QxBotVue from './components/qxBot.vue'
import BotDjyb from './components/qxBotdjyb.vue'
import LdBotVue from './components/ldTime.vue'
import Tenweather from './components/qxBotTen.vue'
import JczDetail from './components/jczDetails.vue'
import { mapActions, mapState } from 'vuex'
import moment from 'moment'
export default {
  components: {
    JczDetail,
    Marsmap,
    Duidie,
    Quxian,
    Zonghe,
    Wendu,
    Jyl,
    Wyr,
    QxBotVue,
    LdBotVue,
    BotDjyb,
    Tenweather,
  },
  data() {
    return {
      qsycData: {
        preditionFireList: []
      },
      currentSteps: 0,
      qsycStatus: false,
      toggleShow: false,
      hisParam: {
        date: null,
        activeTime: '08'
      },
      timeData: {},
      token: Vue.ls.get(ACCESS_TOKEN),
      detailData: {},
      detailStatus: false,
      besData: {
        addressAndOrgCodeVO: {},
      },
      botStatus: false,
      topTitle: {
        label: null,
        startTime: null,
        endTime: null,
      },
      pointData: [],
      // 添加风力数据相关变量
      windData: [], // 存储原始风力数据
      filteredWindData: [], // 存储过滤后的风力数据
      currentMapLevel: 0, // 当前地图层级
      currentTime: moment().format('YYYY-MM-DD HH') + ':00:00',
      querParam: {
        timeType: null,
        stationDeed: 1,
        date: new Date()
      },
      selMenu: {},
      isShow: {
        value: true,
        color: true,
      },
      menu: [
        {
          id: 1,
          name: '降水',
          title: '降水量(mm)',
          img: require('./img/js.svg'),
          selImg: require('./img/seljs.svg'),
          layers: 'fph:gis_rain',
          colors: [
            { color: 'rgb(255, 255, 240)', num: 0.1 },
            { color: 'rgb(183, 239, 154)', num: 2.5 },
            { color: 'rgb(115, 216, 110)', num: 5 },
            { color: 'rgb(61, 185, 61)', num: 10 },
            { color: 'rgb(45, 139, 45)', num: 25 },
            { color: 'rgb(97, 184, 255)', num: 50 },
            { color: 'rgb(0, 2, 253)', num: 100 },
            { color: 'rgb(250, 0, 250)', num: null },
          ],
          timeType: [
            { name: '1h', value: 1 },
            { name: '3h', value: 3 },
            { name: '6h', value: 6 },
            { name: '12h', value: 12 },
            { name: '24h', value: 24 },
            { name: '48h', value: 48 },
            { name: '72h', value: 72 },
          ],
        },
        {
          id: 2,
          name: '气温',
          title: '温度(℃)',
          img: require('./img/qw.svg'),
          selImg: require('./img/selqw.svg'),
          layers: 'fph:gis_temp_level',
          maxLayers: 'fph:gis_maxTemp',
          minLayers: 'fph:gis_minTemp',
          colors: [
            { color: 'rgb(0, 48, 133)', num: -12 },
            { color: 'rgb(26, 92, 170)', num: -8 },
            { color: 'rgb(36, 115, 210)', num: -4 },
            { color: 'rgb(58, 160, 242)', num: 0 },
            { color: 'rgb(127, 210, 255)', num: 4 },
            { color: 'rgb(172, 231, 247)', num: 8 },
            { color: 'rgb(210, 251, 255)', num: 12 },
            { color: 'rgb(242, 255, 238)', num: 16 },
            { color: 'rgb(209, 255, 209)', num: 20 },
            { color: 'rgb(193, 255, 132)', num: 24 },
            { color: 'rgb(253, 254, 150)', num: 28 },
            { color: 'rgb(254, 243, 198)', num: 32 },
            { color: 'rgb(255, 206, 163)', num: 35 },
            { color: 'rgb(250, 149, 137)', num: 37 },
            { color: 'rgb(255, 85, 0)', num: 40 },
            { color: 'rgb(230, 0, 0)', num: null },
          ],
          timeType: [
            { name: '逐时', value: 1 },
            { name: '日最高气温', value: '最高' },
            { name: '日最低气温', value: '最低' },
          ],
        },
        {
          id: 3,
          name: '风力',
          title: '风向对照表',
          img: require('./img/fl.svg'),
          selImg: require('./img/selfl.svg'),
          colors: [
            { name: '0.1-2', img: require('./img/newfIcon/1.svg') },
            { name: '2-3', img: require('./img/newfIcon/2.svg') },
            { name: '3-4', img: require('./img/newfIcon/3.svg') },
            { name: '4-5', img: require('./img/newfIcon/4.svg') },
            { name: '5-6', img: require('./img/newfIcon/5.svg') },
            { name: '6-7', img: require('./img/newfIcon/6.svg') },
            { name: '7-8', img: require('./img/newfIcon/7.svg') },
            { name: '8-9', img: require('./img/newfIcon/8.svg') },
            { name: '9-10', img: require('./img/newfIcon/9.svg') },
            { name: '10-11', img: require('./img/newfIcon/10.svg') },
          ],
        },
        {
          id: 4,
          name: '湿度',
          title: '湿度(%)',
          img: require('./img/sd.svg'),
          selImg: require('./img/selsd.svg'),
          layers: 'fph:gis_humidity',
          maxLayers: 'fph:gis_maxHumi',
          minLayers: 'fph:gis_minHumi',
          colors: [
            { color: 'rgb(174, 110, 56)', num: 30 },
            { color: 'rgb(174, 131, 56)', num: 50 },
            { color: 'rgb(101, 164, 82)', num: 80 },
            { color: 'rgb(55, 170, 157)', num: 90 },
            { color: 'rgb(54, 111, 155)', num: 100 },
            { color: 'rgb(56, 71, 116)', num: null },
          ],
          timeType: [
            { name: '逐时', value: 1 },
            { name: '日最高湿度', value: '最高' },
            { name: '日最低湿度', value: '最低' },
          ],
        },
        // {
        //   id: 5,
        //   name: '气压',
        //   title: '气压(hPa)',
        //   img: require('./img/qy.svg'),
        //   selImg: require('./img/selqy.svg'),
        //   layers: 'fph:gis_pressure',
        //   maxLayers: 'fph:gis_maxPress',
        //   minLayers: 'fph:gis_minPress',
        //   colors: [
        //     { color: 'rgb(0, 103, 148)', num: 800 },
        //     { color: 'rgb(47, 142, 145)', num: 850 },
        //     { color: 'rgb(165, 177, 161)', num: 900 },
        //     { color: 'rgb(158, 122, 78)', num: 950 },
        //     { color: 'rgb(160, 82, 44)', num: null },
        //   ],
        //   timeType: [
        //     { name: '逐时', value: 1 },
        //     { name: '日最高气压', value: '最高' },
        //     { name: '日最低气压', value: '最低' },
        //   ],
        // },
        {
          id: 6,
          name: '雷达',
          title: '反射率(dBZ)',
          img: require('./img/ld.svg'),
          selImg: require('./img/selld.svg'),
          colors: [
            { color: 'rgb(255, 255, 240)', num: 0 },
            { color: 'rgb(0, 2, 245)', num: 5 },
            { color: 'rgb(0, 162, 249)', num: 10 },
            { color: 'rgb(2, 242, 232)', num: 15 },
            { color: 'rgb(0, 253, 0)', num: 20 },
            { color: 'rgb(0, 220, 1)', num: 25 },
            { color: 'rgb(0, 146, 0)', num: 30 },
            { color: 'rgb(248, 250, 7)', num: 35 },
            { color: 'rgb(240, 190, 5)', num: 40 },
            { color: 'rgb(255, 135, 7)', num: 45 },
            { color: 'rgb(255, 1, 3)', num: 50 },
            { color: 'rgb(230, 0, 6)', num: 55 },
            { color: 'rgb(208, 1, 3)', num: 60 },
            { color: 'rgb(248, 2, 245)', num: 65 },
            { color: 'rgb(162, 0, 191)', num: 70 },
            { color: 'rgb(177, 142, 237)', num: null },
          ],
          timeType: [
            { name: '组合反射率', value: 'combin' },
            { name: '基本反射率', value: 'base' },
          ],
        },
        {
          id: 7,
          name: '无雨日',
          title: '无雨日(日)',
          img: require('./img/wyr.svg'),
          selImg: require('./img/selwyr.svg'),
          layers: 'fph:gis_noRainDays',
          colors: [
            { color: 'rgb(255, 255, 240)', num: 0 },
            { color: 'rgb(144, 190, 109)', num: 4 },
            { color: 'rgb(249, 199, 79)', num: 8 },
            { color: 'rgb(243, 114, 44)', num: 15 },
            { color: 'rgb(249, 65, 68)', num: null },
          ],
        },
        // {
        //   id: 8,
        //   name: '辐射',
        //   title: '辐射(W/m2)',
        //   img: require('./img/fs.svg'),
        //   selImg: require('./img/selfs.svg'),
        //   layers: 'fph:gis_zfs',
        //   colors: [
        //     { color: 'rgb(212, 56, 13)', num: 0 },
        //     { color: 'rgb(250, 84, 28)', num: 250 },
        //     { color: 'rgb(255, 122, 69)', num: 500 },
        //     { color: 'rgb(255, 156, 110)', num: 750 },
        //     { color: 'rgb(255, 187, 150)', num: 1000 },
        //     { color: 'rgb(255, 242, 232)', num: null },
        //   ],
        //   timeType: [
        //     { name: '1h', value: 1 },
        //     { name: '3h', value: 3 },
        //     { name: '6h', value: 6 },
        //     { name: '12h', value: 12 },
        //     { name: '24h', value: 24 },
        //     { name: '48h', value: 48 },
        //     { name: '72h', value: 72 },
        //   ],
        // },
      ],
      menus2: [
        {
          id: 9,
          name: '可燃物(MC)',
          title: '可燃物含水率(%)',
          img: require('./img/krw.svg'),
          selImg: require('./img/selkrw.svg'),
          layers: 'fph:gis_fzz',
          colors: [
            { color: 'rgba(219, 0, 0, 1)', num: 10 },
            { color: 'rgba(233, 162, 38, 1)', num: 15 },
            { color: 'rgba(255, 255, 151, 1)', num: 20 },
            { color: 'rgba(103, 219, 255, 1)', num: 25 },
            { color: 'rgba(108, 167, 252, 1)', num: 30 },
            { color: 'rgba(181, 207, 246, 1)', num: null },
          ],
        },
      ],
      menus3: [
        {
          id: 10,
          name: '等级预报',
          title: '危险等级',
          img: require('./img/djybs.svg'),
          selImg: require('./img/seldjyb.svg'),
          // layers: 'fph:gis_fireLevel',
          layers: 'fph:gis_fire_level_change',
          colors: [
            { color: 'rgb(255, 255, 226)', num: '低' },
            { color: 'rgb(114, 223, 255)', num: '较低' },
            { color: 'rgb(255, 255, 0)', num: '较高' },
            { color: 'rgb(255, 173, 10)', num: '高' },
            { color: 'rgb(255, 0, 0)', num: '极高' },
          ],
          timeType: [
            { name: '未来24小时', value: 24 },
            { name: '未来48小时', value: 48 },
            { name: '未来72小时', value: 72 },
          ],
        },
        {
          id: 11,
          name: '预警信号',
          title: '预警信号',
          img: require('./img/yjxhs.svg'),
          selImg: require('./img/selyjxh.svg'),
          layers: null,
          colors: [

          ],
        },
        {id:20,
          name:'阈值预警',
          title: '预制预警',
          img: require('./img/yzyj.svg'),
          selImg: require('./img/yzyjsel.svg'),
          layers:null,
          colors: []
        }
      ],
      dtArr: ['C'],
      replaceFields: { children: 'children', title: 'departName', key: 'key', value: 'orgCode' },
      valueCode: Vue.ls.get(USER_INFO).orgCode,
      treeData: [],
      cbdata: [
        { id: 20, img: require('./img/yzyj.svg'), selimg: require('./img/yzyjsel.svg'), checked: false },
        { id: 10, img: require('./img/djyb.svg'), selimg: require('./img/djybsel.svg'), checked: false },
        { id: 15, img: require('./img/qsyc.svg'), selimg: require('./img/qsycsel.svg'), checked: false },
        { id: 11, img: require('./img/yjxh.svg'), selimg: require('./img/yjxhsel.svg'), checked: false },
      ],
      sysOrgCode: Vue.ls.get(USER_INFO).orgCode,
      duidieData: {},
      quxainData: {},
      datasbar: {
        label: [],
        hsl: [],
      },
      huanDataWd: [],
      huanDataJyl: [],
      huanDataWyr: [],
      jczType: null,
      jczdetailsStatus: false,
    }
  },
  created() {
    this.getLogoStatus()
    this.treeData = [{ ...Vue.ls.get(DEPARTS), children: [] }]
    this.getDuidie()
    this.getSevenData()
    this.getQuYu()
    this.getBingData()
    // setTimeout(()=>{
    //   this.$store.dispatch('changeLogo',true);
    // },5000)
  },
  methods: {
    getQsyc() {
      getAction('/fgfws-factor-module/weather/weather/predictTrend').then(res => {
        console.log(res)
        this.qsycData = res.result
        this.qsycData.start = moment().subtract(1, 'days').format('MM月DD日')
        this.qsycData.end = moment().subtract(7, 'days').format('MM月DD日')
        console.log(moment().subtract(7, 'days').format('MM月DD日'))
      })
    },
    getLogoStatus() {
      getAction('/fgfws-factor-module/LogoInfo/getLogoOpen').then(res => {
        this.$store.dispatch('changeLogo', res.result);
      })
    },
    closeqsyc() {
      this.qsycStatus = false
      this.currentSteps = 0
    },
    treeSelect(a, b, c) {
      console.log(a, b, c)
    },
    async getjczDetail(obj, pos) {
      let par = {
        stationId: obj.stationId
      }
      let res = await getAction('/fgfws-factor-module/weather/weather/lastDetail', par)
      this.jczdetailsStatus = true
      this.$nextTick(() => {
        this.$refs.JczDetails.init(res.result.weatherData, pos)
      })
    },
    addbillboard(obj) {
      let img
      switch (obj.stationType) {
        case 0:
          //国家站
          img = require('./img/gjjcz.svg')
          break;
        case 1:
          if (obj.stationId.indexOf('HXJC') > 0) {//应急监测站
            img = require('./img/yjjcz.svg')
          } else {
            img = require('./img/lyjcz.svg')
            //林业监测站
          }
          //国家站
          break;
        case 2:
          img = require('./img/xnjcz.svg')
          //虚拟站
          break;
        case 3:
          img = require('./img/fbzd.svg')
          //终端
          break;

        default:
          break;
      }
      const graphic = new mars3d.graphic.BillboardPrimitive({
        position: new mars3d.LngLatPoint(obj.stationX, obj.stationY),
        style: {
          image: img,
          horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          // width: 70,
          // height: 35,
          clampToGround: true,
          // label: {
          //   text: label,
          //   font_size: 12,
          //   font_weight: 'bold',
          //   color: 'black',
          //   outline: true,
          //   outlineWidth: 20,
          //   outlineColor: 'white',
          //   clampToGround: false,
          //   pixelOffset: new Cesium.Cartesian2(0, -60), // 偏移量
          //   distanceDisplayCondition: true,
          //   distanceDisplayCondition_near: 0,
          //   distanceDisplayCondition_far: 109348.2,
          // },
        },
        attr: obj,
      })
      graphicLayerjcz.addGraphic(graphic)
    },
    typejcz(num) {
      if (this.jczType == num) {
        this.jczType = null
        graphicLayerjcz.clear()
        return
      }
      graphicLayerjcz.clear()
      this.jczType = num
      let par = {
        sysOrgCode: Vue.ls.get(USER_INFO).orgCode + '*',
        pageSize: 5000,
        dataSource: this.jczType,
        pageNo: 1
      }
      if (num == 11) {
        par.realStationType = 1
        par.dataSource = null
      }
      if (num == 12) {
        par.dataSource = null
        par.realStationType = 2
      }

      getAction('/fgfws-factor-module/txStation/txStation/getStationStatus', par).then(res => {
        console.log(res)
        res.result.map(item => {
          this.addbillboard(item)
        })
      })
    },
    //部门查询
    onLoadData(treeNode) {
      let that = this
      let par = {
        orgCode: treeNode.dataRef.orgCode,
      }
      return getAction('/sys/sysDepart/queryNextList', par).then((a) => {
        return new Promise((resolve) => {
          setTimeout(() => {
            treeNode.dataRef.children = a.result
            that.treeData = [...that.treeData]
            resolve()
          }, 300)
        })
      })
    },
    turnTo() {
      this.$router.push({ name: 'mainaction', params: { childRoute: true } })
    },
    selLayer(obj) {
      let newData = this.cbdata.find((item) => item.id === obj.id)
      console.log(newData);
      
      if (newData) {
        newData.checked = !newData.checked
        if (newData.id == 10) {
          this.changeMenu(this.menus3[0])
          graphicLayerMain.clear()
        }
        if (newData.id == 11) {
          this.changeMenu(this.menus3[1])
          graphicLayerMain.clear()
        }
        if (newData.id == 15) {
          this.getQsyc()
          // this.selMenu = this.cbdata[1]
          this.currentSteps = 0
          this.qsycStatus = true
          graphicLayerMain.clear()
        }
        if (newData.id == 20) {
              this.changeMenu(this.menus3[2])
        }
      }
    },
    addLayers(num) {
      if (num == 1) {
        let time = moment().format('YYYY-MM-DD HH') + ':00:00'
        const tileLayer = new mars3d.layer.WmsLayer({
          id: 'indexDjyb',
          url: 'http://58.144.147.215:90/geoservers/geoserver/fph/wms',
          layers: 'fph:gis_fireLevel',
          parameters: {
            transparent: true,
            format: 'image/png',
            srs: 'EPSG:4490',
            cql_filter: `level_time='${time}' and sysOrgCode like '${Vue.ls.get(USER_INFO).orgCode}%'`,
          },
          zIndex: 1,
          popup: 'all',
          show: true,
          flyTo: false,
        })
        // tileLayer.flyTo()
        indexMap.addLayer(tileLayer)
      }
    },
getThresholdData() {
      graphicLayerbill.clear()
      graphicLayerBg.clear()
      let par = {
        pageSize: 10000,
        pageNo: 1,
        column: 'createTime',
        order: 'desc',
        sysOrgCode: Vue.ls.get(USER_INFO).orgCode,
      }
      getAction('/fgfws-factor-module/ewThresholdWarning/ewThresholdWarning/getLatestStationList', par).then((res) => {
        if (res.success) {
          this.thresholdData = res.result
          for (let i = 0, len = this.thresholdData.length; i < len; i++) {
            const item = this.thresholdData[i]
            const postions = new mars3d.LngLatPoint(item.lng, item.lat) // 取到经纬度坐标
            const pointColor = '#f33349'
            const graphic = new mars3d.graphic.DivLightPoint({
              id: item.id,
              position: postions,
              style: {
                color: pointColor,
                size: 15,
                // distanceDisplayCondition: new Cesium.DistanceDisplayCondition(0, 200000) // 按视距距离显示
                // label: {
                //   text: item["高校名称"], // 内容
                //   color: "#ffffff"
                // }
              },
              attr: { data: item },
            })
            graphicLayerMain.addGraphic(graphic)
          }
        } else {
          this.$message.warning(res.message)
        }
      })
    },
    getBingData() {
      let par = {
        dayNum: '7',
        sysOrgCode: this.sysOrgCode,
      }
      getAction('/fgfws-factor-module/weather/weather/weatherDistributionStat', par).then((res) => {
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
          { name: '无降雨', y: jyl[0], color: 'rgb(249, 65, 68)' },
          { name: '无效降雨', y: jyl[1], color: 'rgb(243, 114, 44)' },
          { name: '小雨', y: jyl[2], color: 'rgb(248, 150, 30)' },
          { name: '中雨', y: jyl[3], color: 'rgb(144, 190, 109)' },
          { name: '大雨', y: jyl[4], color: 'rgb(45, 156, 219)' },
          { name: '暴雨', y: jyl[5], color: 'rgb(67, 170, 139)' },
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
    moment,
    getQuYu() {
      let par = {
        sysOrgCode: this.sysOrgCode,
        dayType: '6',
      }
      getAction('/fgfws-factor-module/weather/weather/regionWeatherList', par).then((res) => {
        let obj = {
          label: [],
          hsl: [],
        }
        res.result.map((item) => {
          if (item.day == moment().format('yyyy-MM-DD')) {

          }
          obj.label.push(item.day)
          obj.hsl.push(item.combustibleMaterials)
        })
        this.datasbar = obj
      })
    },
    getSevenData() {
      let par = {
        sysOrgCode: this.sysOrgCode,
        dayNum: 7,
        id: '1964053352561827844'
      }
      getAction('/fgfws-factor-module/weather/weather/getStationfires', { stationId: 500105014, sysOrgCode: this.sysOrgCode }).then((res) => {
        let arr = res.result ? res.result : []
        let objs = {
          label: [],
          value: []
        }
        let enums = {
          '一': 1,
          '二': 2,
          '三': 3,
          '四': 4,
          '五': 5,
        }
        arr.map(item => {
          objs.label.push(item.date)
          objs.value.push(item.fire)
        })
        this.quxainData = objs
      })
    },
    getDuidie(date) {
      let par = {
        sysOrgCode: this.sysOrgCode,
        startTime: moment().subtract(7, 'days').format('yyyy-MM-DD'),
        endTime: moment().format('yyyy-MM-DD'),
      }
      getAction('/fgfws-factor-module/webCombustible/webCombustible/stackStatistics', par).then((res) => {
        let obj = res.result

        this.duidieData = {
          湿: [],
          干: [],
          一般: [],
          很湿: [],
          很干: [],
        }
        let data = {}
        data.很湿 = [obj[1][0], obj[2][0], obj[3][0], obj[4][0], obj[5][0]]
        data.湿 = [obj[1][1], obj[2][1], obj[3][1], obj[4][1], obj[5][1]]
        data.一般 = [obj[1][2], obj[2][2], obj[3][2], obj[4][2], obj[5][2]]
        data.干 = [obj[1][3], obj[2][3], obj[3][3], obj[4][3], obj[5][3]]
        data.很干 = [obj[1][4], obj[2][4], obj[3][4], obj[4][4], obj[5][4]]
        this.duidieData = data
      })
    },
    onMapload(map) {
      let that = this
      graphicLayerjcz = new mars3d.layer.GraphicLayer()
      map.addLayer(graphicLayerjcz)
      graphicLayerjcz.on(mars3d.EventType.click, function (event) {
        let obj = event.graphic.attr
        let pos = {
          x: event.windowPosition.x,
          y: event.windowPosition.y,
          name: obj.stationName1
        }
        that.getjczDetail(obj, pos)

      })
      // 添加矢量图层
      graphicLayerMain = new mars3d.layer.GraphicLayer()
      map.addLayer(graphicLayerMain)

      terrainClip = new mars3d.thing.TerrainClip({
        image: false,
        splitNum: 80, // 井边界插值数
      })
      map.addThing(terrainClip)

      mars3d.Util.fetchJson({ url: '/cq.json' })
        .then(function (geojson) {
          const arr = mars3d.Util.geoJsonToGraphics(geojson) // 解析geojson
          const options = arr[0]

          terrainClip.addArea(options.positions, { simplify: { tolerance: 0.002 } })
          terrainClip.clipOutSide = true

          const wall = new mars3d.graphic.WallPrimitive({
            positions: options.positions,
            style: {
              setHeight: -50000,
              diffHeight: 50000, // 墙高
              width: 10,
              materialType: mars3d.MaterialType.Image2,
              materialOptions: {
                image: '/fence-top.png',
                color: '#3E63DD',
              },
            },
          })
          graphicLayerMain.addGraphic(wall)
        })
        .catch(function (error) {
          console.log('加载JSON出错', error)
        })
      indexMap = map

      graphicLayerbill = new mars3d.layer.GraphicLayer({})
      indexMap.addLayer(graphicLayerbill)
      graphicLayerBg = new mars3d.layer.GraphicLayer({})
      indexMap.addLayer(graphicLayerBg)

      // 添加地图缩放监听
      indexMap.on(mars3d.EventType.wheel, function (event) {
        that.onMapZoomChange(event.target.level)
      })

      graphicLayerBg.on(mars3d.EventType.click, function (event) {
        let obj = event.graphic.attr.data
        let param = {
          lng: obj.lng,
          lat: obj.lat,
        }
        if (that.selMenu.name == '预警信号') {
          graphicLayerbill.clear()
          // 添加安全检查，避免substring错误
          if (obj.warningDes && typeof obj.warningDes === 'string') {
            const index = obj.warningDes.indexOf('经综合研判')
            if (index !== -1) {
              obj.warningDes = obj.warningDes.substring(index, obj.warningDes.length)
            }
          }
          that.detailData = obj
          that.detailStatus = true
        } else {
          that.clickmap(param)
        }
      })
      indexMap.on('click', function (event) {
        if (!event.graphic) {
          that.jczdetailsStatus = false
          that.botStatus = false
          that.detailStatus = false
          graphicLayerbill.clear()
        }
      })
    },
    topLabel(num) {
      // 创建一个表示特定日期时间的Date对象（2024年9月2日15:00:00）
      const specificDate = moment(this.currentTime, 'YYYY-MM-DD HH:mm:ss')
      // 创建一个表示当前日期时间的Date对象
      const currentDate = moment().format('yyyy-MM-DD HH') + ':00:00'
      // 比较特定日期和当前日期
      let str
      if (specificDate.isAfter(currentDate)) {
        str = '预报'
      } else if (specificDate.isBefore(currentDate)) {
        str = '实况'
      } else {
        str = '实况'
      }
      // if (num == 1) {
      //   switch (this.selMenu.name) {
      //     case '气温':
      //       if (str == '预报') {
      //         this.topTitle = {
      //           label: '逐小时气温' + str,
      //           startTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
      //           endTime: specificDate.add(1, 'hours').format('YYYY-MM-DD HH:mm'),
      //         }
      //       } else {
      //         this.topTitle = {
      //           label: '逐小时气温' + str,
      //           startTime: specificDate.subtract(1, 'hours').format('YYYY-MM-DD HH:mm'),
      //           endTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
      //         }
      //       }
      //       break
      //     case '无雨日':
      //       this.topTitle = {
      //         label: '无雨日'+str,
      //         startTime: moment(this.currentTime).subtract(1, 'days').format('YYYY-MM-DD HH:mm'),
      //       }
      //       break
      //     case '风力':
      //       if (str == '预报') {
      //         this.topTitle = {
      //           label: '逐小时风速' + str,
      //           startTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
      //           endTime: specificDate.add(1, 'hours').format('YYYY-MM-DD HH:mm'),
      //         }
      //       } else {
      //         this.topTitle = {
      //           label: '逐小时风速' + str,
      //           startTime: specificDate.subtract(1, 'hours').format('YYYY-MM-DD HH:mm'),
      //           endTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
      //         }
      //       }

      //       break
      //     case '降水':
      //       if (str == '预报') {
      //         this.topTitle = {
      //           label: '逐小时降水' + str,
      //           startTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
      //           endTime: specificDate.add(1, 'hours').format('YYYY-MM-DD HH:mm'),
      //         }
      //       } else {
      //         this.topTitle = {
      //           label: '逐小时降水' + str,
      //           startTime: specificDate.subtract(1, 'hours').format('YYYY-MM-DD HH:mm'),
      //           endTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
      //         }
      //       }

      //       break
      //     default:
      //       break
      //   }
      // }
      if (num == 2) {
        if (this.selMenu.name == '降水') {
          if (str == '预报') {
            this.topTitle.label = this.querParam.timeType + 'h' + this.selMenu.name + str
            this.topTitle.startTime = moment(this.currentTime).format('yyyy-MM-DD HH') + ':00'
            this.topTitle.endTime = specificDate.add(this.querParam.timeType, 'hours').format('YYYY-MM-DD HH') + ':00'
          } else {
            this.topTitle = {
              label: this.querParam.timeType + 'h' + this.selMenu.name + str,
              startTime: specificDate.subtract(this.querParam.timeType, 'hours').format('YYYY-MM-DD HH') + ':00',
              endTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
            }
          }
        }
        if (this.selMenu.name == '气温') {
          if (this.querParam.timeType == '1') {
            if (str == '预报') {
              this.topTitle.label = this.querParam.timeType + this.selMenu.name + str
              this.topTitle.startTime = moment(this.currentTime).format('yyyy-MM-DD HH') + ':00'
              this.topTitle.endTime = specificDate.add(1, 'hours').format('YYYY-MM-DD HH') + ':00'
            } else {
              this.topTitle = {
                label: '逐小时气温' + str,
                startTime: specificDate.subtract(1, 'hours').format('YYYY-MM-DD HH') + ':00',
                endTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
              }
            }
          } else {
            this.topTitle = {
              label: this.querParam.timeType + '气温' + str,
              startTime: moment(this.currentTime).format('yyyy-MM-DD'),
            }
          }
        }
        if (this.selMenu.name == '风力') {
          if (str == '预报') {
            this.topTitle.label = '逐小时风速' + str
            this.topTitle.startTime = moment(this.currentTime).format('yyyy-MM-DD HH') + ':00'
            this.topTitle.endTime = specificDate.add(1, 'hours').format('YYYY-MM-DD HH') + ':00'
          } else {
            this.topTitle = {
              label: '逐小时风速' + str,
              startTime: specificDate.subtract(1, 'hours').format('YYYY-MM-DD HH') + ':00',
              endTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
            }
          }
        }
        if (this.selMenu.name == '无雨日') {
          if (str == '预报') {
            this.topTitle.label = '无雨日' + str
            this.topTitle.startTime = moment(this.currentTime).format('yyyy-MM-DD HH') + ':00'
            this.topTitle.endTime = specificDate.add(1, 'hours').format('YYYY-MM-DD HH') + ':00'
          } else {
            this.topTitle = {
              label: '无雨日' + str,
              startTime: specificDate.subtract(1, 'hours').format('YYYY-MM-DD HH') + ':00',
              endTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
            }
          }
        }
        if (this.selMenu.name == '湿度') {
          if (this.querParam.timeType == '1') {
            if (str == '预报') {
              ; (this.topTitle.label = '逐小时湿度' + str),
                (this.topTitle.startTime = moment(this.currentTime).format('yyyy-MM-DD HH') + ':00')
              this.topTitle.endTime = specificDate.add(1, 'hours').format('YYYY-MM-DD HH') + ':00'
            } else {
              this.topTitle = {
                label: '逐小时湿度' + str,
                startTime: specificDate.subtract(1, 'hours').format('YYYY-MM-DD HH') + ':00',
                endTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
              }
            }
          } else {
            this.topTitle = {
              label: this.querParam.timeType + '湿度' + str,
              startTime: moment(this.currentTime).format('yyyy-MM-DD'),
            }
          }
        }
        if (this.selMenu.name == '气压') {
          if (this.querParam.timeType == '1') {
            if (str == '预报') {
              ; (this.topTitle.label = '逐小时气压' + str),
                (this.topTitle.startTime = moment(this.currentTime).format('yyyy-MM-DD HH') + ':00')
              this.topTitle.endTime = specificDate.add(1, 'hours').format('YYYY-MM-DD HH') + ':00'
            } else {
              this.topTitle = {
                label: '逐小时气压' + str,
                startTime: specificDate.subtract(1, 'hours').format('YYYY-MM-DD HH') + ':00',
                endTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
              }
            }
          } else {
            this.topTitle = {
              label: this.querParam.timeType + '气压' + str,
              startTime: moment(this.currentTime).format('yyyy-MM-DD'),
            }
          }
        }
        if (this.selMenu.name == '辐射') {
          if (str == '预报') {
            this.topTitle.label = this.querParam.timeType + 'h' + this.selMenu.name + str
            this.topTitle.startTime = moment(this.currentTime).format('yyyy-MM-DD HH') + ':00'
            this.topTitle.endTime = specificDate.add(this.querParam.timeType, 'hours').format('YYYY-MM-DD HH') + ':00'
          } else {
            this.topTitle = {
              label: this.querParam.timeType + 'h' + this.selMenu.name + str,
              startTime: specificDate.subtract(this.querParam.timeType, 'hours').format('YYYY-MM-DD HH') + ':00',
              endTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
            }
          }
        }
        if (this.selMenu.name == '可燃物(MC)') {
          if (str == '预报') {
            ; (this.topTitle.label = '逐小时可燃物含水率' + str),
              (this.topTitle.startTime = moment(this.currentTime).format('yyyy-MM-DD HH') + ':00')
            this.topTitle.endTime = specificDate.add(1, 'hours').format('YYYY-MM-DD HH') + ':00'
          } else {
            this.topTitle = {
              label: '逐小时可燃物含水率' + str,
              startTime: specificDate.subtract(1, 'hours').format('YYYY-MM-DD HH') + ':00',
              endTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
            }
          }
        }
        if (this.selMenu.name == '等级预报') {
          this.topTitle = {
            label: '未来' + this.querParam.timeType + '小时森林火险等级预报',
            startTime: moment().format("YYYY-MM-DD") + ' ' + this.hisParam.activeTime + ':00',
            // endTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
          }
        }
        if (this.selMenu.name == '预警信号') {
          this.topTitle = {
            label: '森林火险预警信号',
            startTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
            // endTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
          }
        }
        if(this.selMenu.name == '阈值预警') {
          this.topTitle = {
            label: '阈值预警信号',
            startTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
            // endTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
          }
        }
      }
      if (this.topTitle.startTime && this.topTitle.endTime) {
        let stdate = moment(this.topTitle.startTime)
        let endate = moment(this.topTitle.endTime)
        const sameDay = stdate.isSame(endate, 'day')
        if (sameDay) {
          this.topTitle.startTime = stdate.format('MM月DD日 HH时')
          this.topTitle.endTime = endate.format('HH时')
        } else {
          this.topTitle.startTime = stdate.format('MM月DD日 HH时')
          this.topTitle.endTime = endate.format('MM月DD日 HH时')
        }
      } else if (this.selMenu.name == '等级预报' || this.selMenu.name == '预警信号') {
        let stdate = moment(this.topTitle.startTime)
        this.topTitle.startTime = stdate.format('MM月DD日 HH时')
      } else {
        let stdate = moment(this.topTitle.startTime)
        this.topTitle.startTime = stdate.format('MM月DD日')
      }
    },

    // 监听地图缩放事件
    onMapZoomChange(level) {
      if (this.selMenu.name === '风力' && indexMap) {
        // 使用传入的地图层级
        const currentLevel = level || indexMap.camera.level || 0

        // 当层级变化时更新显示
        if (this.currentMapLevel !== currentLevel) {
          this.currentMapLevel = currentLevel
          this.filterWindDataByLevel()
          // 重新绘制风力点
          graphicLayerBg.clear()
          this.addPoint(this.filteredWindData)
        }
      }
    },
    // 根据地图层级过滤风力数据
    filterWindDataByLevel() {
      if (!this.windData || this.windData.length === 0) {
        this.filteredWindData = []
        return
      }

      // 根据地图层级决定显示的数据
      if (this.currentMapLevel < 9) {
        // 低层级时，只显示source等于1的数据
        this.filteredWindData = this.windData.filter(item => {
          return item.source === 1
        })
      } else {
        // 高层级时，显示全部数据
        this.filteredWindData = this.windData
      }

      console.log('风力数据过滤结果:', {
        totalData: this.windData,
        filteredData: this.filteredWindData,
        mapLevel: this.currentMapLevel,
        sourceFilter: this.currentMapLevel < 9 ? 'source === 1' : '显示全部数据'
      })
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
      indexMap.addLayer(canvasWindLayer)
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
    changeTools(obj) {
      if (obj.id == 2) {
        let opt = {
          name: '图上量算',
          icon: 'fa fa-calculator',
          uri: 'widgets/measure/widget.js',
        }
        mars3d.widget.activate(opt)
      }
      if (obj.id == 3) {
        let element = document.documentElement // 获取整个文档
        if (document.fullscreenElement) {
          document.exitFullscreen()
        } else {
          element.webkitRequestFullscreen()
        }
      }
    },
    onChangeGroup(a, b) {
      let basemaps = indexMap.getBasemaps()
      if (a.length >= 1) {
        this.dtArr = [a[a.length - 1]]
      } else {
        this.dtArr = []
      }
      if (this.dtArr.length == 0) {
        indexMap.basemap = null
        return
      }
      if (this.dtArr[0] == 'A') {
        let foundItem = basemaps.find((item) => item.name === '黑色底图')
        indexMap.basemap = foundItem
      } else if (this.dtArr[0] == 'B') {
        let foundItem = basemaps.find((item) => item.name === '天地图电子')
        indexMap.basemap = foundItem
      } else if (this.dtArr[0] == 'C') {
        let foundItem = basemaps.find((item) => item.name === 'ArcGIS影像')
        indexMap.basemap = foundItem
      } else {
      }
      var flag = indexMap.getLayerById('qxwd')
      if (flag) {
        flag.show = false
        flag.destroy()
      }
      arrTileLayers.map((item) => {
        indexMap.removeLayer(item, true)
      })
      this.detailStatus = false
      graphicLayerBg.clear()
      graphicLayerbill.clear()
      this.selMenu = {}
    },
    ...mapActions(['Logout']),
    handleLogout() {
      const that = this

      this.$confirm({
        title: '提示',
        content: '真的要注销登录吗 ?',
        onOk() {
          return that
            .Logout({})
            .then(() => {
              // update-begin author:scott date:20211223 for:【JTC-198】退出登录体验不好
              //that.$router.push({ path: '/user/login' });
              window.location.reload()
              // update-end author:scott date:20211223 for:【JTC-198】退出登录体验不好
            })
            .catch((err) => {
              that.$message.error({
                title: '错误',
                description: err.message,
              })
            })
        },
        onCancel() { },
      })
    },
    Togzt() {
      this.$router.push('/fireFactor')
    },
    getAvatar() {
      let src = Vue.ls.get(USER_INFO)
      if (src) {
        return src.avatar
      } else {
        return require('./img/ava.svg')
      }
    },
    getName() {
      let src = Vue.ls.get(USER_INFO)
      if (src) {
        return src.realname
      }
    },
    ToLogin() {
      this.$router.push('/user/login')
    },
    changeBotstaus() {
      this.botStatus = false
    },
    onChangeVlaue(e) {
      graphicLayerBg.clear()
      if (this.isShow.value) {
        this.addPoint()
      } else {
        graphicLayerBg.clear()
      }
    },
    onChangeColor(e) {
      if (this.isShow.color) {
        if (this.selMenu.id == 10) {
          this.selTime('回显')
          return
        }
        var flag = indexMap.getLayerById('qxwd')
        if (flag) {
          flag.show = true
        }
      } else {
        var flag = indexMap.getLayerById('qxwd')
        // mapsqx.off('click', this.clickmap)
        if (flag) {
          flag.show = false
        }
      }
    },
    datefor(datetimeStr) {
      // 提取年份、月份、日期、小时和分钟
      const year = datetimeStr.substring(0, 4) // 2025
      const month = datetimeStr.substring(4, 6) // 04
      const day = datetimeStr.substring(6, 8) // 14
      const hour = datetimeStr.substring(8, 10) // 13
      const minute = datetimeStr.substring(10, 12) // 30

      // 格式化输出
      const dateFormatted = `${month}/${day}` // 04/14
      const timeFormatted = `${hour}:${minute}` // 13:30
      return {
        // date: dateFormatted,
        time: timeFormatted,
      }
    },
    chengLdTU(old, index) {
      if (old == -1) {
      } else {
        const layer1 = arrTileLayers[old]
        if (layer1) {
          layer1.alpha = 0
        }
      }
      const layer2 = arrTileLayers[index]
      if (layer2) {
        layer2.alpha = 1
      }
    },
    getLD(num) {
      arrTileLayers.map((item) => {
        indexMap.removeLayer(item)
      })
      arrTileLayers = []
      let par = {
        dataType: this.querParam.timeType,
        startTime: moment().format('YYYYMMDD') + '0000',
        endTime: moment().format('YYYYMMDD') + '2359',
      }
      getAction('/fgfws-factor-module/weather/weather2/radarsk', par).then((res) => {
        let obj = JSON.parse(res.result)
        // let host = obj.host.replace('http', 'https')
        let host = obj.host.replace('http://bizoss.mojicb.com', 'http://58.144.147.215:90')
        let arr = []
        // 获取对象的键并排序
        const sortedKeys = Object.keys(obj.values).sort((a, b) => {
          return a - b
        })
        // 根据排序后的键构建一个新的对象
        const sortedObj = {}
        sortedKeys.forEach((key) => {
          sortedObj[key] = obj.values[key]
        })
        let times = {
          hours: [],
          date: moment().format('MM/DD'),
        }
        Object.entries(sortedObj).forEach(([key, value]) => {
          times.hours.push({ ...this.datefor(key), img: host + value })
        })
        arr.push(times)
        this.$refs.ldTimes.getHourlyData(arr)

        for (let i = 0, len = times.hours.length; i < len; i++) {
          const tileLayer = new mars3d.layer.ImageLayer({
            url: times.hours[i].img,
            rectangle: { xmin: 63.8148899733, xmax: 143.536486117, ymin: 12.7700338517, ymax: 56.3833398551 },
            crs: mars3d.CRS.EPSG3857,
            alpha: 0,
          })
          indexMap.addLayer(tileLayer)
          arrTileLayers.push(tileLayer)
        }
        // console.log(JSON.parse(res.result))
      })
    },
    changeArea(num) {
      this.querParam.stationDeed = num
      this.getData()
    },
    changeTimes(time) {
      this.currentTime = time
      this.getData()
    },
    changeTimeType(obj) {
      // this.currentTime = moment().format('YYYY-MM-DD HH')+':00:00'
      this.querParam.timeType = obj.value
      if (this.selMenu.name == '雷达') {
        this.$refs.ldTimes.initStatus()
        this.getLD()
        return
      }
      if (this.selMenu.name == '降水' || this.selMenu.name == '辐射') {
      } else {
        if (this.querParam.timeType == 1) {
          this.currentTime = moment().format('YYYY-MM-DD HH') + ':00:00'
        }
        if (this.querParam.timeType == '最高' || this.querParam.timeType == '最低') {
          this.currentTime = moment().format('YYYY-MM-DD')
        }
      }
      if (this.selMenu.id == 10) {
        this.hisParam.activeTime = '08'
      }
      this.getData()

    },
    changeMenu(obj) {
      this.toggleShow = true
      this.querParam.date = new Date()
      graphicLayerbill.clear()
      graphicLayerBg.clear()
      this.detailStatus = false
      this.timeData.dateHasRecord = null //等级预报里面没有数据,查找最近的有发预报的日子
      // 重置风力数据相关变量
      if (obj.name === '风力') {
        this.windData = []
        this.filteredWindData = []
        if (indexMap) {
          this.currentMapLevel = indexMap.camera.level || 0
        } else {
          this.currentMapLevel = 0
        }
      }

      if (
        obj.name == '无雨日' ||
        obj.name == '辐射' ||
        obj.name == '可燃物(MC)' ||
        obj.name == '风力' ||
        obj.name == '湿度' ||
        obj.name == '气压' ||
        obj.name == '雷达'
      ) {
        let token = Vue.ls.get(ACCESS_TOKEN)
        if (!token) {
          this.$message.warning('请登录！')
          return
        }
      }
      arrTileLayers.map((item) => {
        indexMap.removeLayer(item, true)
      })
      if (obj.id === this.selMenu.id) {
        this.toggleShow = false
        var flag = indexMap.getLayerById('qxwd')
        if (flag) {
          flag.show = false
          flag.destroy()
        }
        graphicLayerBg.clear()
        graphicLayerMain.clear()
        this.selMenu = {}
        return
      }
      console.log(obj,'obj====================');
      
      this.selMenu = obj
      if (obj.timeType) {
        this.querParam.timeType = obj.timeType[0].value
      } else {
        this.querParam.timeType = null
      }
      if (obj.id == 6) {
        var flag = indexMap.getLayerById('qxwd')
        if (flag) {
          flag.show = false
          flag.destroy()
        }
        graphicLayerBg.clear()
        this.getLD()
        return
      }
      if(obj.id==20){
        this.getThresholdData()
      }
      if (obj.name == '等级预报') {
        this.currentTime = moment().format('YYYY-MM-DD') + ' 08:00:00'
      } else if (obj.name == '预警信号') {
        this.currentTime = moment().format('YYYY-MM-DD HH') + ':00:00'
      } else if (obj.id == 9) {
        console.log(11111111111111111111111)
        this.currentTime = (moment().subtract(1, 'hours')).format('YYYY-MM-DD HH') + ':00:00'
      } else {
        this.currentTime = moment().format('YYYY-MM-DD HH') + ':00:00'
      }
      this.getData()
    },
    getYjxh() { },
    getData() {
      let shadow = layer.load(0, {
        shade: [0.5, '#000'],
        content: '数据加载中,请稍后...',
      })
      this.topLabel(2)
      var flag = indexMap.getLayerById('qxwd')
      if (flag) {
        flag.show = false
        flag.destroy()
      }
      let par = {
        time: this.currentTime,
        sysOrgCode: Vue.ls.get(USER_INFO) ? Vue.ls.get(USER_INFO).orgCode : 'A01',
        dataSource: '-1',
        factor: this.selMenu.name,
        stationDeed: this.querParam.stationDeed,
      }

      if (this.selMenu.name == '降水') {
        par.timeLevel = this.querParam.timeType
      }
      if (this.querParam.timeType == '最高') {
        par.numState = 1
        par.time = moment(this.currentTime).format('YYYY-MM-DD')
      }
      if (this.querParam.timeType == '最低') {
        par.numState = 2
        par.time = moment(this.currentTime).format('YYYY-MM-DD')
      }
      let url
      if (this.selMenu.name == '预警信号') {
        url = 'fgfws-factor-module/warningSignal/warningSignal/pagelist'
        getAction(url, par)
          .then((res) => {
            layer.close(shadow)
            this.pointData = res.result
            this.addPoint(res.result)
            // this.addWmsLayer()
          })
          .catch(() => {
            layer.close(shadow)
          })
      } else if (this.selMenu.name == '等级预报') {

        let pars = {
          time: par.time.substr(0, 10),
          timeRange: this.querParam.timeType,
          code: Vue.ls.get(USER_INFO) ? Vue.ls.get(USER_INFO).orgCode : 'A01'
        }

        getAction('/fgfws-factor-module/tedFireNotice/tedFireNotice/getHistoryTimeRange', pars).then(res => {
          layer.close(shadow)
          console.log('getHistoryTimeRange:{}', res)
          this.timeData = res.result ? res.result[0] : {}
          // this.timeData.date = moment().format('MM/DD')
          const hours = this.timeData;
          console.log('hours:{}', hours)
          let lastValidHour = null;
          //找到最近一条的数据并显示.
          for (const [hour, isAvailable] of Object.entries(hours)) {
            if (hour !== "date" && isAvailable) {
              const hourNum = parseInt(hour);
              if (lastValidHour === null || hourNum > lastValidHour) {
                lastValidHour = hourNum;
              }
            }
          }

          console.log("Last non-false hour:", lastValidHour);
          this.selTime(lastValidHour)

          // this.addWmsLayer()
        }).catch(() => {
          layer.close(shadow)
        })

        // url = '/fgfws-factor-module/weather/weather/getFireLevels'
        // par.modelType = this.querParam.timeType

        // getAction(url, par)
        //   .then((res) => {
        //     layer.close(shadow)
        //     this.pointData = res.result
        //     this.addPoint(res.result)
        //     this.addWmsLayer()
        //   })
        //   .catch(() => {
        //     // layer.close(shadow)
        //   })
      } else if (this.selMenu.name == '可燃物(MC)') {
        url = '/fgfws-factor-module/weather/weather/getQxCombustible'
        par.modelType = this.querParam.timeType
        par.stationType = 1
        postAction(url, par)
          .then((res) => {
            console.log(res, '4===============可燃物')
            layer.close(shadow)
            this.pointData = res.result
            let iKrwCount = 0
            this.pointData.forEach(item => {
              if (item.dataFzz === null || item.dataFzz === undefined) {
                iKrwCount++;
                console.log(`点位ID ${item.stationId || '未知'}: 可燃物含水率为空值`);
                return;
              }
              if (item.dataFzz === 0) {
                iKrwCount++;
                console.log(`点位ID ${item.stationId || '未知'}: 可燃物含水率为0`);
                return;
              }
            })
            if (iKrwCount > 10) {
              this.$message.info("未获取到数据")
              return
            }
            this.addPoint(res.result)
            this.addWmsLayer()
          })
          .catch(() => {
            // layer.close(shadow)
          })
      } else {
        url = '/fgfws-factor-module/weather/weather/getQxProfessional'
        postAction(url, par)
          .then((res) => {
            layer.close(shadow)
            this.pointData = res.result
            this.addPoint(res.result)
            if (this.selMenu.name == '风力') {
              res.result.forEach(item => {
                console.log(item.source);

              })
              // 存储原始风力数据
              this.windData = res.result
              // 根据当前地图层级过滤数据
              this.filterWindDataByLevel()
              // 使用过滤后的数据
              this.addPoint(this.filteredWindData)
              this.initFeng(res.result)
            } else {
              this.addWmsLayer()
            }
          })
          .catch(() => {
            layer.close(shadow)
          })
      }
    },
    selTime(time) {
      var flag = indexMap.getLayerById('qxwd')
      if (flag) {
        flag.destroy()
      }
      if (time == '回显') {
        if (!this.timeData[this.hisParam.activeTime * 1]) {
          this.$message.warning('暂未发布！')
          return
        }
      } else {
        this.hisParam.activeTime = time
        this.topLabel(2)
        if (!this.timeData[time * 1]) {
          this.$message.warning('暂未发布！')
          return
        }
      }

      let times = moment().format("YYYY-MM-DD") + ' ' + this.hisParam.activeTime + ':00:00'
      console.log('获得地图的时间', this.timeData.dateHasRecord)
      if (this.timeData.dateHasRecord != null || this.timeData.dateHasRecord != undefined) {
        times = this.timeData.dateHasRecord + ' ' + this.hisParam.activeTime + ':00:00'
      }
      var cql = `level_time = '${times}' and sysOrgCode like '${Vue.ls.get(USER_INFO) ? Vue.ls.get(USER_INFO).orgCode : 'A01'}%' and model = ${this.querParam.timeType}`
      var tileLayer = new mars3d.layer.WmsLayer({
        id: 'qxwd',
        url: 'http://58.144.147.215:90/geoservers/geoserver/fph/wms',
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
      indexMap.addLayer(tileLayer)
    },
    addWmsLayer() {
      var layers
      if (this.querParam.timeType == '最高') {
        layers = this.selMenu.maxLayers
      } else if (this.querParam.timeType == '最低') {
        layers = this.selMenu.minLayers
      } else {
        layers = this.selMenu.layers
      }
      var cql = `sysOrgCode like '${Vue.ls.get(USER_INFO) ? Vue.ls.get(USER_INFO).orgCode : 'A01'}%' and type = '${this.selMenu.name == "可燃物(MC)" ? 1 : 2}' and level_time='${this.currentTime}' and region like '${this.querParam.stationDeed}%'`
      if (this.selMenu.name == '降水' || this.selMenu.name == '等级预报') {
        cql = cql + ` and model = '${this.querParam.timeType}'`
      }
      if (this.selMenu.name == '等级预报') {
        let time = moment().format("YYYY-MM-DD") + ' ' + this.hisParam.activeTime + ':00:00'
        cql = `level_time = '${time}' and sysOrgCode like '${Vue.ls.get(USER_INFO) ? Vue.ls.get(USER_INFO).orgCode : 'A01'}%' and model = ${this.querParam.timeType}`
      }
      // if (this.selMenu.name == '等级预报') {
      //   cql = cql + ` and model = ${this.querParam.timeType}`
      // }
      var tileLayer = new mars3d.layer.WmsLayer({
        id: 'qxwd',
        url: 'http://58.144.147.215:90/geoservers/geoserver/fph/wms',
        layers: layers,
        parameters: {
          transparent: true,
          format: 'image/png',
          cql_filter: cql,
        },
        getCapabilities: false,
        enablePickFeatures: false,
        popup: false,
        show: true,
        zIndex: 17,
        flyTo: false,
      })
      indexMap.addLayer(tileLayer)
    },
    addPoint() {
      graphicLayerBg.clear()
      if (this.selMenu.name == '风力') {
        // 使用过滤后的风力数据
        const dataToUse = this.filteredWindData.length > 0 ? this.filteredWindData : this.pointData
        dataToUse.map((item) => {
          this.addPoints(item)
        })
      } else if (this.selMenu.name == '预警信号') {
        this.pointData.map((item) => {
          this.addPointYjxh(item)
        })
      } else if (this.selMenu.name == '等级预报') {
        this.pointData.map((item) => {
          this.addPointDjyb(item)
        })
      } else {
        this.pointData.map((item) => {
          this.addLabel(item)
        })
      }
    },
    addPointDjyb(obj) {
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
          break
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
        attr: { data: obj },
      })
      graphicLayerBg.addGraphic(graphics)
    },
    addLabel(obj) {
      let str
      switch (this.selMenu.name) {
        case '降水':
          str = obj.rain + 'mm'
          break
        case '气温':
          str = obj.temp + '℃'
          break
        case '湿度':
          str = obj.humidity + '%'
          break
        case '气压':
          str = obj.pressure + 'hpa'
          break
        case '辐射':
          str = obj.zfs + 'W/m2'
          break
        case '无雨日':
          str = obj.noraindays + ''
          break
        case '可燃物(MC)':
          str = obj.dataFzz + '%'
          break
        default:
          break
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
        attr: { data: obj },
      })
      graphicLayerBg.addGraphic(graphics)
    },
    addPoints(obj) {
      let img
      let index
      let arr = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
      if (obj.windSpeed >= 0 && obj.windSpeed < 2) {
        index = 1
      } else if (obj.windSpeed >= 2 && obj.windSpeed < 3) {
        index = 2
      } else if (obj.windSpeed >= 3 && obj.windSpeed < 4) {
        index = 3
      } else if (obj.windSpeed >= 4 && obj.windSpeed < 5) {
        index = 4
      } else if (obj.windSpeed >= 5 && obj.windSpeed < 6) {
        index = 5
      } else if (obj.windSpeed >= 6 && obj.windSpeed < 7) {
        index = 6
      } else if (obj.windSpeed >= 7 && obj.windSpeed < 8) {
        index = 7
      } else if (obj.windSpeed >= 8 && obj.windSpeed < 9) {
        index = 8
      } else if (obj.windSpeed >= 9 && obj.windSpeed < 10) {
        index = 9
      } else if (obj.windSpeed >= 10 && obj.windSpeed < 11) {
        index = 10
      } else {
      }

      switch (obj.windDir) {
        case '东风':
          img = require(`./img/风/${obj.windDir}/${index}.svg`)
          break
        case '南风':
          img = require(`./img/风/${obj.windDir}/${index}.svg`)
          break
        case '西风':
          img = require(`./img/风/${obj.windDir}/${index}.svg`)
          break
        case '北风':
          img = require(`./img/风/${obj.windDir}/${index}.svg`)
          break
        case '东南风':
          img = require(`./img/风/${obj.windDir}/${index}.svg`)
          break
        case '东北风':
          img = require(`./img/风/${obj.windDir}/${index}.svg`)
          break
        case '西南风':
          img = require(`./img/风/${obj.windDir}/${index}.svg`)
          break
        case '西北风':
          img = require(`./img/风/${obj.windDir}/${index}.svg`)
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
          // distanceDisplayCondition:true,
          // distanceDisplayCondition_far:80000,
          // distanceDisplayCondition_near:0,
          label: {
            text: obj.windSpeed + 'm/s',
            font_size: 12,
            font_weight: 'bold',
            color: 'black',
            outline: true,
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
      graphicLayerBg.addGraphic(graphic)
    },
    addPointYjxh(obj) {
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
          width: 70,
          height: 35,
          clampToGround: true,
          label: {
            text: label,
            font_size: 12,
            font_weight: 'bold',
            color: 'black',
            outline: true,
            outlineWidth: 20,
            outlineColor: 'white',

            pixelOffset: new Cesium.Cartesian2(0, -60), // 偏移量
            distanceDisplayCondition: true,
            distanceDisplayCondition_near: 0,
            distanceDisplayCondition_far: 109348.2,
          },
        },
        attr: { data: obj },
      })
      graphicLayerBg.addGraphic(graphic)
    },
    async clickmap(point) {
      let that = this
      // const cartesian = event.cartesian
      // const point = mars3d.LngLatPoint.fromCartesian(cartesian)
      let timelevel = null
      let modelType = null
      if (this.selMenu.name == '降水' || this.selMenu.name == '辐射') {
        timelevel = this.querParam.timeType
      }
      if (this.selMenu.name == '等级预报') {
        modelType = this.querParam.timeType
      }
      let par = {
        lng: point.lng,
        lat: point.lat,
        time: moment(this.currentTime).format('YYYY-MM-DD HH') + ':00:00',
        timeLevel: timelevel,
        factor: this.selMenu.name,
        modelType: modelType,
      }
      if (par.factor === "等级预报") {
        par.factor = "火险等级"
        par.timeLevel = modelType
      }
      //获取最近检查站的天气 小地名
      let res = await getAction('/fgfws-factor-module/weather/weather/findQxByCoordinates?dataType=2', par)
      if (res.code == 200) {
        this.besData = res.result ? res.result : { addressAndOrgCodeVO: {} }
      } else {
        this.$message.warning(res.message)
        this.besData = { addressAndOrgCodeVO: {} }
        // return
      }
      await this.addDemoGraphic1(par)
    },
    addDemoGraphic1(par) {
      graphicLayerbill.clear()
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
      graphicLayerbill.addGraphic(graphic) // 还可以另外一种写法: graphic.addTo(graphicLayer)
      let value
      switch (this.selMenu.name) {
        case '气温':
          value = '气温：' + (that.besData.temp ? that.besData.temp : 0) + '℃'
          break
        case '湿度':
          value = '湿度：' + (that.besData.humidity ? that.besData.humidity : 0) + '%'
          break
        case '风力':
          value = '风速：' + (that.besData.windSpeed ? that.besData.windSpeed : 0) + 'm/s'
          break
        case '降水':
          value = '降水：' + (that.besData.rain ? that.besData.rain : 0) + 'mm'
          break
        case '气压':
          value = '气压：' + (that.besData.pressure ? that.besData.pressure : 0) + 'hpa'
          break
        case '辐射':
          value = '辐射：' + (that.besData.zfs ? that.besData.zfs : 0) + 'w/㎡'
          break
        case '可燃物(MC)':
          value = '可燃物：' + (that.besData.dataFzz ? that.besData.dataFzz : 0) + '%'
          break
        case '无雨日':
          value = '无雨日：' + (that.besData.noraindays ? that.besData.noraindays : 0)
          break
        case '等级预报':
          value = '火险等级：' + (that.besData.dataFire ? that.besData.dataFire : '') + '级'
          break
        default:
          break
      }
      if (value) {
      } else {
        value = '0'
      }
      const inthtml = `<div>
        <div style='font-size: 14px;margin-bottom:9px;'>${this.besData.addressAndOrgCodeVO.address ? this.besData.addressAndOrgCodeVO.address : '暂无数据'
        }</div>
          <div style='display:flex;width: 100%;justify-content: space-between;align-items: center;'>
            <span style='font-size: 16px;font-weight:bold;margin-right:5px;' id='typeValue'>${value == 0 ? '0' : value
        }</span>
            <img id="imgselec" style='cursor: pointer;' src=${require('./img/jiantou.svg')} />
          </div>
        </div>`

      graphic.on(mars3d.EventType.popupOpen, function (event) {
        const container = event.container // popup对应的DOM
        const btnDetails = container.querySelector('#imgselec')
        if (btnDetails) {
          btnDetails.addEventListener('click', (e) => {
            that.botStatus = true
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
      return
      graphic.on(mars3d.EventType.postRender, function (event) {
        const containers = event.container // popup对应的DOM
        const tdTime = containers.querySelector('#typeValue')
        if (tdTime) {
          var values
          switch (that.selmenu) {
            case 1:
              values = '气温：' + (that.besData.temp ? that.besData.temp : 0) + '℃'
              break
            case 2:
              values = '湿度：' + (that.besData.humidity ? that.besData.humidity : 0) + '%'
              break
            case 3:
              values = '风速：' + (that.besData.windSpeed ? that.besData.windSpeed : 0) + 'm/s'
              break
            case 4:
              values = '降水：' + (that.besData.rain ? that.besData.rain : 0) + 'mm'
              break
            case 5:
              values = '气压：' + (that.besData.pressure ? that.besData.pressure : 0) + 'hpa'
              break
            case 6:
              values = 0
              break
            case 7:
              values = 0
              break
            case 8:
              values = '无雨日：' + (that.besData.noraindays ? that.besData.noraindays : 0)
              break
            default:
              break
          }
          if (!that.selmenu) {
            switch (that.querParam.sources) {
              case '气温':
                values = '气温：' + (that.besData.temp ? that.besData.temp : 0) + '℃'
                break
              case '湿度':
                values = '湿度：' + (that.besData.humidity ? that.besData.humidity : 0) + '%'
                break
              case '风力':
                values = '风速：' + (that.besData.windSpeed ? that.besData.windSpeed : 0) + 'm/s'
                break
              case '降水':
                values = '降水：' + (that.besData.rain ? that.besData.rain : 0) + 'mm'
                break
              case '气压':
                values = '气压：' + (that.besData.pressure ? that.besData.pressure : 0) + 'hpa'
                break
              case '辐射':
                values = '辐射：' + (that.besData.zfs ? that.besData.zfs : 0) + 'w/㎡'
                break
              case 6:
                values = 0
                break
              case 7:
                values = 0
                break
              case '无雨日':
                values = '无雨日：' + (that.besData.noraindays ? that.besData.noraindays : 0)
                break
              default:
                break
            }
          }
          tdTime.innerHTML = values == 0 ? '0' : values
        }
      })
    },
  },
  computed: {
    ...mapState({
      isLogo: state => state.user.isLogo,
    }),
    itemWidth() {
      return 100 / this.selMenu.colors.length + '%' // 计算每个项的宽度
    },

  },
  filters: {
    textLevel(num) {
      switch (num) {
        case '一':
          return '一级（低度危险）'
          break;
        case '二':
          return '二级（较低危险）'
          break;
        case '三':
          return '三级（较高危险）'
          break;
        case '四':
          return '四级（高危险）'
          break;
        case '五':
          return '五级（极高危险）'
          break;

        default:
          break;
      }
    },
    textLevels(num) {
      switch (num) {
        case '一':
          return '低度危险'
          break;
        case '二':
          return '较低危险'
          break;
        case '三':
          return '较高危险'
          break;
        case '四':
          return '高危险'
          break;
        case '五':
          return '极高危险'
          break;

        default:
          break;
      }
    }
  }
}
</script>

<style scoped lang='less'>
.bg-一{
  background: rgba(255, 255, 255, .5) !important;
  color: white !important;
}
.bg-二{
  background: rgba(92, 210, 244, .5) !important;
  color: rgba(92, 210, 244, 1) !important;
}
.bg-三{
  background: rgba(255, 234, 96, .5) !important;
  color: rgba(255, 234, 96, 1) !important;
}
.bg-四{
  background: rgba(255, 173, 10, .5) !important;
  color: rgba(255, 173, 10, 1) !important;
}
.bg-五{
  background: rgba(255, 53, 74, .5) !important;
  color: rgba(255, 53, 74, 1) !important;
}
.level-一{
  color: white !important;
}
.level-二{
  color: rgba(92, 210, 244, 1) !important;
}
.level-三{
  color: rgba(255, 234, 96, 1) !important;
}
.level-四{
  color: rgba(255, 173, 10, 1) !important;
}
.level-五{
  color: rgba(255, 53, 74, 1) !important;
}
.copyrightStyle {
  position: fixed;
  z-index: 8;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%);
  color: rgba(255, 255, 255, 0.5);
  font-size: 13px;
  font-weight: 400;
  line-height: 16px;
  letter-spacing: 6px;
}

.qsycStyle {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 6;
  width: 1114px;
  height: 787px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  backdrop-filter: blur(15px);
  background: rgba(0, 34, 104, 0.8);
  padding: 20px;

  .emptyqsyc {
    display: flex;
    justify-content: center;
    font-size: 15px;
    align-items: center;
    color: rgba(255, 255, 255, 0.5);
  }

  &-contents {
    margin-top: 30px;
    width: 100%;
    height: calc(100% - 272px);
    padding: 0 74px;

    &-info {
      width: 100%;
      height: calc(100% - 80px);

      &-item {
        border: 1px dashed #5AB0FF;
        max-height: 100%;
        overflow: hidden;
        overflow-y: auto;
        padding: 21px 21px;
        border-radius: 4px;

        .headstyle {
          height: 40px;
          font-size: 18px;
          font-weight: 900;
          color: white;
        }

        .weatherinfo {
          display: flex;
          justify-content: space-between;
          width: 100%;

          >div {
            width: calc(33.3% - 11px);
            height: 82px;
            border-radius: 4px;
            background: rgba(90, 176, 255, 0.1);
            display: flex;
            flex-direction: column;
            justify-content: center;
            padding: 19px 27px;

            >div:nth-child(1) {
              color: rgba(255, 255, 255, 1);
              font-size: 16px;
              font-weight: 900;
              line-height: 19px;
            }

            >div:nth-child(2) {
              margin-top: 10px;
              font-size: 15px;
              font-weight: 500;
              line-height: 18px;
              color: rgba(255, 255, 255, 0.5);

              >span {
                color: white;
              }
            }
          }
        }

        .hxdjsty {
          width: 100%;

          border-radius: 4px;
          background: rgba(90, 176, 255, 0.1);
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 19px 27px;
          margin-bottom: 14px;

          >:first-child {
            >:first-child {
              margin-bottom: 5px;
              color: rgba(255, 255, 255, 1);
              font-size: 16px;
              font-weight: 900;
              line-height: 19px;
            }

            >:last-child {
              color: rgba(255, 255, 255, 0.5);
              font-size: 15px;
              font-weight: 500;
              line-height: 18px;

              >span {
                color: rgba(255, 234, 96, 1);
              }
            }
          }

          >:last-child {
            width: 80px;
            height: 27px;
            border-radius: 100px;
            background: rgba(255, 255, 255, 1);
            font-size: 13px;
            display: flex;
            align-items: center;
            justify-content: center;
          }
        }

        .weatherinfos {
          margin-top: 17px;
          width: 100%;
          height: 82px;
          border-radius: 4px;
          background: rgba(90, 176, 255, 0.1);

          >div {
            width: 100%;
            height: 82px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            padding: 19px 27px;

            >div:nth-child(1) {
              color: rgba(255, 255, 255, 1);
              font-size: 16px;
              font-weight: 900;
              line-height: 19px;
            }

            >div:nth-child(2) {
              margin-top: 10px;
              font-size: 15px;
              font-weight: 500;
              line-height: 18px;
              color: rgba(255, 255, 255, 0.5);

              >span {
                color: white;
              }
            }
          }
        }

        .weatherinfostop {
          border-radius: 4px;
          background: rgba(90, 176, 255, 0.1);
          padding: 19px 27px;
          color: white;
          font-size: 15px;
          font-weight: 500;
          line-height: 18px;
          margin-top: 0;
        }
      }
    }

    &-bot {
      margin-top: 30px;
      width: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 50px;

      >div {
        color: white;
        width: 163px;
        height: 50px;
        border: 1px solid rgba(90, 176, 255, 1);
        border-radius: 4px;
        font-family: Inter;
        font-size: 20px;
        font-weight: 900;
        line-height: 24px;
        display: flex;
        justify-content: center;
        align-items: center;
        cursor: pointer;
        margin: 0 10px;
      }
    }
  }

  &-steps {
    padding: 0 74px;

    ::v-deep {
      .ant-steps-item-container {
        display: flex;
        align-items: center;
      }

      .ant-steps-icon {
        font-weight: 700 !important;
        color: rgba(90, 176, 255, 1) !important;
        font-size: 24px !important;
      }

      .ant-steps-item-icon {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 45px !important;
        height: 45px !important;
        font-weight: 700 !important;
        color: rgba(90, 176, 255, 1) !important;
        font-size: 24px !important;
        border: 1px solid rgba(90, 176, 255, 1) !important;
        background: transparent !important;
      }

      .ant-steps-item-title {
        font-size: 18px;
        color: rgba(255, 255, 255, 0.5) !important;
      }

      .ant-steps-item-title:after {
        background: rgba(255, 255, 255, 0.2) !important;
      }

      .ant-steps-item-finish {
        .ant-steps-item-title {
          font-size: 18px;
          color: rgba(255, 255, 255, 1) !important;
        }
      }
    }
  }

  &-topinfo {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    color: white;
    margin-bottom: 30px;

    >div:nth-child(1) {
      font-size: 22px;
      font-weight: 900;
    }

    >div:nth-child(2) {
      color: rgba(255, 255, 255, 0.5);
      font-size: 16px;
      font-weight: 500;
      line-height: 19px;
      margin-top: 14px;
      margin-bottom: 30px;
    }

    >div:nth-child(3) {
      ::v-deep {
        .ant-btn {
          width: 163px;
          height: 51px;
          font-size: 20px;
          background: rgba(90, 176, 255, 1);
        }
      }
    }
  }

  &-close {
    display: flex;
    justify-content: flex-end;

    >img {
      width: 20px;
      cursor: pointer;
    }
  }
}

.mainIndex {
  width: 100%;
  height: 100vh;
  position: relative;
  overflow: hidden;

  &-topShandows {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    z-index: 1;
    height: 191px;
    transform: rotate(180.00deg);
    background: radial-gradient(68.00% 100.00% at 50% 100%, rgba(0, 29, 82, 0.8), rgba(0, 29, 82, 0) 100%)
  }

  &-botShandows {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    z-index: 1;
    height: 191px;
    transform: rotate(180.00deg);
    background: radial-gradient(68.00% 100.00% at 50% 0%, rgba(0, 29, 82, 0.8), rgba(0, 29, 82, 0) 100%)
  }

  &-leftShandows {
    position: absolute;
    top: 0;
    left: 0;
    width: 435px;
    z-index: 1;
    height: 100vh;
    transform: rotate(-180.00deg);
    background: radial-gradient(68.00% 100.00% at 100% 46%, rgba(0, 29, 82, 0.8), rgba(0, 29, 82, 0) 100%)
  }

  &-rightShandows {
    position: absolute;
    top: 0;
    right: 0;
    width: 435px;
    z-index: 1;
    height: 100vh;
    background: radial-gradient(68.00% 100.00% at 100% 46%, rgba(0, 29, 82, 0.8), rgba(0, 29, 82, 0) 100%)
  }

  &-centerbot {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    z-index: 2;
    bottom: 92px;
    display: flex;

    >div {
      position: relative;

      img {
        cursor: pointer;
      }

      >.sel {
        position: absolute;
        bottom: -20px;
        left: 50%;
        transform: translateX(-50%);
      }
    }

    >div:nth-child(2) {
      margin: 0 20px;
    }
    >div:nth-child(3) {
      margin-right:20px ;
    }
  }

  &-leftcontent {
    position: absolute;
    top: 136px;
    left: 75px;
    z-index: 2;
    width: 22%;
    // background: yellowgreen;
    height: calc(100% - 136px - 61px);

    &-one {
      &-top {
        background: url(./img/l1.svg) no-repeat;
      }
    }

    &-two {
      &-top {
        background: url(./img/l2.svg) no-repeat;
      }
    }

    &-three {
      &-top {
        background: url(./img/l3.svg) no-repeat;
      }
    }

    &-one,
    &-two,
    &-three {
      height: 33.3%;
      width: 100%;

      &-top {
        width: 100%;
        height: 48px;
      }

      &-content {
        width: 100%;
        height: calc(100% - 48px);
      }
    }
  }

  &-rightcontent {
    position: absolute;
    top: 136px;
    right: 75px;
    z-index: 2;
    width: 22%;
    // background: yellowgreen;
    height: calc(100% - 136px - 61px);

    &-one {
      &-top {
        background: url(./img/r1.svg) no-repeat;
      }
    }

    &-two {
      &-top {
        background: url(./img/r2.svg) no-repeat;
      }
    }

    &-three {
      &-top {
        background: url(./img/r3.svg) no-repeat;
      }
    }

    &-one,
    &-two,
    &-three {
      height: 33.3%;
      width: 100%;

      &-top {
        width: 100%;
        height: 48px;
      }

      &-content {
        width: 100%;
        height: calc(100% - 48px);
      }
    }
  }

  &-centercontent {
    position: absolute;
    top: 136px;
    left: 50%;
    transform: translateX(-50%);
    // background: red;
    z-index: 2;
    width: 44%;
    height: 32px;
    display: flex;
    justify-content: center;
    background-size: cover;
    align-items: center;

    .station {
      display: flex;
      // margin-left: 7px;
    }

    .allStation,
    .station-item {
      margin-left: 7px;
      cursor: pointer;
      height: 32px;
      padding: 0 14px;
      display: flex;
      align-items: center;
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 8px;
      background: rgba(25, 63, 140, 0.5);
      color: white;
      font-size: 14px;
    }

    .activeStation {
      border: 1px solid rgba(57, 225, 255, 1);
      background: rgba(57, 225, 255, .5);
    }

    .departs {
      width: 163px;

      ::v-deep {
        .ant-select-selection {
          background: rgba(25, 63, 140, 0.5) !important;
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 8px;
          color: white;
        }

        .ant-select-arrow {
          color: rgba(57, 225, 255, 1);
        }
      }
    }
  }

  &-top {
    width: 100%;
    height: 130px;
    position: absolute;
    top: 0;
    z-index: 3;
    background: url(./img/top.svg) no-repeat;
    background-size: 100% 100%;

    >div {
      width: 100%;
      height: 100%;
      position: relative;

      >img {
        position: absolute;
        z-index: 6;
        width: 93px;
        right: 74px;
        cursor: pointer;
        top: 63px;
      }

      >span {
        position: absolute;
        cursor: pointer;
        left: 75px;
        z-index: 3;
        bottom: 40px;
        font-size: 16px;
        font-weight: bold;
        background: linear-gradient(to top, rgb(255, 255, 255), rgb(169, 227, 255));
        /* 设置线性渐变背景 */
        -webkit-background-clip: text;
        /* 将背景裁剪为文本区域 */
        -webkit-text-fill-color: transparent;
        /* 将文本颜色设置为透明 */
      }
    }
  }

  &-bot {
    width: 100%;
    height: 61px;
    position: absolute;
    bottom: 0;
    z-index: 2;
    background: url(./img/bot.svg) no-repeat;
    background-size: 100% 100%;
  }

  &-left {
    // height: 130px;
    width: 247px;
    height: 100vh;
    position: absolute;
    left: 0;
    z-index: 2;
    background: url(./img/left.svg) no-repeat;
    background-size: 100% 100%;
  }

  &-right {
    width: 247px;
    height: 100vh;
    position: absolute;
    right: 0;
    z-index: 2;
    background: url(./img/right.svg) no-repeat;
    background-size: 100% 100%;
  }
}

.mapssty {
  height: calc(100% - 64px) !important;
}

.tipStyle {
  width: 72px;
  height: 97px;
  color: white;
  display: flex;
  flex-direction: column;
  justify-content: space-around;

  ::v-deep {
    .ant-checkbox-group {
      height: 100%;
    }

    .ant-row {
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: space-around;
    }

    .ant-checkbox-wrapper {
      color: white;
    }
  }
}

.mapindexunLogin {
  position: fixed !important;
  top: 0 !important;
  left: 0 !important;
  height: 100vh !important;
}

.loginbmenus {
  top: 206px;
  right: 73px !important;
}

.mapindex {
  overflow: hidden;
  width: 100%;
  height: calc(100vh - 64px);
  position: relative;

  &-hisTimeline {
    height: 77px;
    padding: 5px 10px;
    width: 376px;
    position: absolute;
    z-index: 2;
    left: 4.5%;
    // transform: translateX(-50%);
    bottom: 172px;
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

  .toptis {
    position: absolute;
    z-index: 2;
    top: 0;
    height: 64px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    padding: 0 20px;

    // background: #181818;
    &-login {
      cursor: pointer;

      >img {
        width: 87px;
      }

      &-logins {
        height: 40px;
        display: flex;

        > :first-child {
          // width: 78px;
          padding: 0 9px;
          display: flex;
          align-items: center;
          justify-content: center;

          >div {
            width: 20px;
            height: 20px;
            margin-right: 5px;
            background: url('./img/gzt.svg') no-repeat;
            background-size: cover;
          }

          &:hover {
            background: rgb(45, 91, 255);

            >div {
              background: url('./img/gzts.svg');
            }
          }
        }

        >div:nth-child(2) {
          margin: 0 9px;
          width: 137px;

          >img {
            width: 26px;
            height: 26px;
            border-radius: 50%;
          }
        }

        > :last-child {
          padding: 0 9px;
        }

        >div {
          color: white;
          height: 40px;
          border-radius: 6px;
          background: rgba(24, 24, 24, 0.75);
          backdrop-filter: blur(15px);
          display: flex;
          align-items: center;
          border: 1px solid rgba(255, 255, 255, 0.1);
          font-size: 16px;
          justify-content: center;

          >img {
            margin-right: 5px;
          }
        }
      }
    }

    &-logo {

      >img {
        width: 354px;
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

  &-classfy {
    position: absolute;
    z-index: 5;
    width: 148px;
    top: 5%;
    left: 92px;
    height: 33px;
    background: rgba(24, 24, 24, 0.75);
    border: 1px solid rgba(255, 255, 255, 0.1);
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
      color: white;
    }

    >.activespan {
      background: #2d5bff;
      color: white;
    }
  }

  &-timeType {
    position: absolute;
    border-radius: 4px;
    z-index: 6;
    left: 4.5%;
    bottom: 348px;
    width: 376px;
    min-height: 46px;
    background: rgba(24, 24, 24, 0.75);
    backdrop-filter: blur(15px);
    padding: 8px 8px;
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

  >.timetybot {
    bottom: 134px;
  }

  >.timeTypes {
    grid-template-columns: repeat(4, 1fr);
  }

  &-tl {
    position: absolute;
    z-index: 2;
    min-height: 82px;
    border-radius: 4px;
    background: rgba(24, 24, 24, 0.75);
    backdrop-filter: blur(15px);
    bottom: 257px;
    left: 4.5%;
    padding: 0 15px;

    &-top {
      color: white;
      display: flex;
      height: 43px;
      justify-content: space-between;
      align-items: center;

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
      width: 346px;
      align-items: center;
      justify-content: space-between;

      >div {
        position: relative;
        height: 12px;

        >span {
          position: absolute;
          bottom: -20px;
          right: 0;
          color: white;
        }
      }
    }

    &-centers {
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: white;
      width: 500px;
      padding-bottom: 10px;

      >div {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;

        >span {
          font-size: 12px;
          line-height: 12px;
        }

        >img {
          margin-top: 4px;
          height: 22px;
        }
      }
    }
  }

  >.pbot {
    bottom: 40px;
  }

  &-menus {
    position: absolute;
    z-index: 2;
    top: 206px;
    right: 27%;
  }

  &-menu {
    margin-bottom: 20px;
    overflow: hidden;
    background: rgba(25, 63, 140, 0.5);
    border: 1px solid rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(15px);
    border-radius: 8px;
    display: flex;
    width: 48px;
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
      color: rgb(255, 255, 255);
      font-size: 14px;
      position: relative;

      // border-bottom: 1px dashed #D6D6D6;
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

      >span {
        text-align: center;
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

  .spea {
    >div {
      height: 90px !important;
    }
  }
}

.yjxhStyle {
  position: absolute;
  z-index: 20;
  top: 200px;
  left: 800px;
  padding: 10px 10px;
  width: 479px;
  height: 180px;
  overflow: hidden;
  overflow-y: auto;
  background: rgba(24, 24, 24, 0.5);
  backdrop-filter: blur(15px);
  border: 1px solid rgba(255, 255, 255, 0.1);

  &::-webkit-scrollbar {
    display: none;
    /* 隐藏滚动条 */
  }

  &-fbnr {
    >img {
      margin: 11px 0;
    }

    >div {
      text-align: justify;
      color: white;
    }
  }

  &-fyzn {
    >img {
      margin: 11px 0;
    }

    >div {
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

    >span {
      position: absolute;
      z-index: 2;
    }

    >img {
      position: absolute;
      bottom: 0;
      left: 0;
    }
  }
}

.activedivs {
  background: rgba(255, 255, 255, 0.1);

  >div {
    background: rgba(100, 182, 79, 1) !important;
  }
}</style>