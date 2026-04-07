<template>
  <div class="marsfa">
    <!-- <div class="marsfa-classfy">
      <span @click="stationDeed = 1" :class="stationDeed == 1 ? 'activespan' : ''">全市</span>
      <span @click="stationDeed = 2" :class="stationDeed == 2 ? 'activespan' : ''">试验区</span>
    </div> -->
    <div class="marsfa-menu">
      <div
        @click="changeMenu(item)"
        class="marsfa-menu-item"
        :class="selmenu == item.id ? 'active' : ''"
        v-for="item in menu"
        :key="item.id"
      >
        <img :src="selmenu == item.id ? item.selimg : item.img" :title="item.title" />
        <span>{{ item.title }}</span>
        <div v-if="item.title != '雷达'" class="marsfa-menu-item-line"></div>
      </div>
    </div>
    <div class="marsfa-toolbar">
      <div
        class="marsfa-toolbar-item"
        v-if="item.title != '全屏' && item.title != '专业'"
        @click="leftMenu(item)"
        v-for="item in toolbar"
        :key="item.id"
      >
        <img :src="item.img" :title="item.title" />
        <span>{{ item.title }}</span>
        <div
          v-if="item.title != '全屏' && item.title != '专业' && item.title != '工具'"
          class="marsfa-toolbar-item-line"
        ></div>
      </div>
    </div>
    <div class="marsfa-toolbar fullsceen">
      <div
        class="marsfa-toolbar-item"
        v-if="item.title == '专业'"
        @click="leftMenu(item)"
        :class="zylayer ? 'active' : ''"
        v-for="item in toolbar"
        :key="item.id"
      >
        <img :src="zylayer ? item.selimg : item.img" :title="item.title" />
        <span>{{ item.title }}</span>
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
        <img :src="item.img" :title="item.title" />
        <span>{{ item.title }}</span>
      </div>
    </div>
    <div v-if="selmenu == '6'" class="marsfa-ldselect">
      <span :class="ldparams.dataType == 'combin' ? 'selecsty' : ''" @click="changeLdTYpe('combin')">组合反射率</span>
      <span :class="ldparams.dataType == 'base' ? 'selecsty' : ''" @click="changeLdTYpe('base')">基本反射率</span>
    </div>
    <div v-if="tuliStatus" class="marsfa-tl">
      <div class="marsfa-tl-top">
        <span>{{ colorDiv[selectTuli].name }}</span>
        <div v-if="selectTuli != '雷达'">
          <a-checkbox v-model="isShow.value" @change="onChangeVlaue"> 数值 </a-checkbox>
          <a-checkbox v-model="isShow.color" @change="onChangeColor"> 填色 </a-checkbox>
        </div>
      </div>
      <div v-if="selectTuli != '风力'" class="marsfa-tl-center">
        <div
          v-for="item in colorDiv[selectTuli].colors"
          :style="{ background: item.color, width: itemWidth }"
          :key="item.color"
        >
          <span>{{ item.num }}</span>
        </div>
      </div>
      <div v-else class="marsfa-tl-centers">
        <div v-for="item in colorDiv['风力'].colors" :key="item.name">
          <span>{{ item.name }}</span>
          <span>m/s</span>
          <img :src="item.img" alt="" />
        </div>
      </div>
      <!-- <img v-if="selmenu == 1" src="./qximg/wdli.svg" alt="" />
      <img v-if="selmenu == 2" src="./qximg/sdli.svg" alt="" />
      <img v-if="selmenu == 5" src="./qximg/qyli.svg" alt="" />
      <img v-if="selmenu == 4" src="./qximg/ylli.svg" alt="" />
      <img v-if="selmenu == 3" src="./qximg/ftuli.svg" alt="" /> -->
    </div>
    <Mars3d @onMapload="onMapload" :mode="true" ref="mars3d"></Mars3d>
    <QxBotVue
      :selmenu="selmenu"
      ref="seTimeLine"
      :querParam="querParam"
      v-if="(selmenu || zhuanyestatus) && querParam.sources != '无雨日' && selmenu != '6'"
      :timeType="timeType"
      :currentTime="currentTime"
    ></QxBotVue>
    <LdBotVue ref="ldTimes" v-if="selmenu == '6'"></LdBotVue>
    <!-- 单个监测站详情及10天天气 -->
    <Tenweather
      :stationId="besData.stationId"
      @changeBotstaus="changeBotstaus"
      v-if="botStatus"
      :menu="menu"
      :selmenu="selmenu"
      style="width: 100%"
    ></Tenweather>
    <div v-if="zylayer" class="zhuanyeLayerStyle">
      <div class="zhuanyeLayerStyle-top">
        <div class="zhuanyeLayerStyle-top-title">
          <img src="./qximg/fxypt.svg" alt="" />
        </div>
        <div class="zhuanyeLayerStyle-top-yz">
          <img src="./qximg/yz.svg" alt="" />
          <div class="zhuanyeLayerStyle-top-yz-content">
            <span :class="querParam.sources == '降水' ? 'activeSpan' : ''" @click="sourcesChange('降水')">降水</span>
            <span :class="querParam.sources == '气温' ? 'activeSpan' : ''" @click="sourcesChange('气温')">气温</span>
            <span :class="querParam.sources == '风力' ? 'activeSpan' : ''" @click="sourcesChange('风力')">风力</span>
            <span :class="querParam.sources == '无雨日' ? 'activeSpan' : ''" @click="sourcesChange('无雨日')"
              >无雨日</span
            >
            <span :class="querParam.sources == '湿度' ? 'activeSpan' : ''" @click="sourcesChange('湿度')">湿度</span>
            <span :class="querParam.sources == '气压' ? 'activeSpan' : ''" @click="sourcesChange('气压')">气压</span>
            <span :class="querParam.sources == '辐射' ? 'activeSpan' : ''" @click="sourcesChange('辐射')">辐射</span>
          </div>
        </div>
        <div class="zhuanyeLayerStyle-top-ly">
          <img src="./qximg/ly.svg" alt="" />
          <div class="zhuanyeLayerStyle-top-ly-content">
            <span @click="dataSourceChange('-1')" :class="querParam.dataSource == '-1' ? 'activeSpan' : ''">全部</span>
            <span @click="dataSourceChange('0')" :class="querParam.dataSource == '0' ? 'activeSpan' : ''">国家站</span>
            <span @click="dataSourceChange('1')" :class="querParam.dataSource == '1' ? 'activeSpan' : ''">监测站</span>
            <span @click="dataSourceChange('2')" :class="querParam.dataSource == '2' ? 'activeSpan' : ''">虚拟站</span>
          </div>
        </div>
        <div class="zhuanyeLayerStyle-top-sj">
          <img src="./qximg/sj.svg" alt="" />
          <div
            v-if="querParam.sources == '降水' || querParam.sources == '辐射'"
            class="zhuanyeLayerStyle-top-sj-content"
          >
            <span @click="typeChange('1h')" :class="querParam.type == '1h' ? 'activeSpan' : ''">1h</span>
            <span @click="typeChange('3h')" :class="querParam.type == '3h' ? 'activeSpan' : ''">3h</span>
            <span @click="typeChange('6h')" :class="querParam.type == '6h' ? 'activeSpan' : ''">6h</span>
            <span @click="typeChange('12h')" :class="querParam.type == '12h' ? 'activeSpan' : ''">12h</span>
            <span @click="typeChange('24h')" :class="querParam.type == '24h' ? 'activeSpan' : ''">24h</span>
            <span @click="typeChange('48h')" :class="querParam.type == '48h' ? 'activeSpan' : ''">48h</span>
            <span @click="typeChange('72h')" :class="querParam.type == '72h' ? 'activeSpan' : ''">72h</span>
          </div>
          <div
            v-if="querParam.sources == '气温' || querParam.sources == '气压' || querParam.sources == '湿度'"
            class="zhuanyeLayerStyle-top-sj-content"
          >
            <span @click="typeChange('逐时')" :class="querParam.type == '逐时' ? 'activeSpan' : ''">逐时</span>
            <span @click="typeChange('日最高')" :class="querParam.type == '日最高' ? 'activeSpan' : ''">日最高</span>
            <span @click="typeChange('日最低')" :class="querParam.type == '日最低' ? 'activeSpan' : ''">日最低</span>
            <span @click="typeChange('最高')" :class="querParam.type == '最高' ? 'activeSpan' : ''">最高</span>
            <span @click="typeChange('最低')" :class="querParam.type == '最低' ? 'activeSpan' : ''">最低</span>
          </div>
          <div v-if="querParam.sources == '风力'" class="zhuanyeLayerStyle-top-sj-content">
            <span @click="typeChange('逐时')" :class="querParam.type == '逐时' ? 'activeSpan' : ''">逐时</span>
            <span @click="typeChange('日最大风速')" :class="querParam.type == '日最大风速' ? 'activeSpan' : ''"
              >日最大风速</span
            >
            <span @click="typeChange('最大风速')" :class="querParam.type == '最大风速' ? 'activeSpan' : ''"
              >最大风速</span
            >
          </div>
          <div v-if="querParam.sources == '无雨日'" class="zhuanyeLayerStyle-top-sj-content">
            <span @click="typeChange('range1')" :class="querParam.type == 'range1' ? 'activeSpan' : ''">1-3日</span>
            <span @click="typeChange('range2')" :class="querParam.type == 'range2' ? 'activeSpan' : ''">4-7日</span>
            <span @click="typeChange('range3')" :class="querParam.type == 'range3' ? 'activeSpan' : ''">8-15日</span>
            <span @click="typeChange('range4')" :class="querParam.type == 'range4' ? 'activeSpan' : ''">>15日</span>
          </div>
        </div>
        <div
          v-if="querParam.type == '最高' || querParam.type == '最低' || querParam.type == '最大风速'"
          class="zhuanyeLayerStyle-top-sjfw"
        >
          <img src="./qximg/sjfw.svg" alt="" />
          <div class="zhuanyeLayerStyle-top-sjfw-content">
            <a-range-picker
              formt="YYYY-MM-DD"
              valueFormat="yyyy-MM-DD"
              v-model="querParam.date"
              :popupStyle="{ zIndex: 55555550, 'border-radius': '4px' }"
            />
          </div>
        </div>
      </div>
      <div class="zhuanyeLayerStyle-bot">
        <div @click="zhuanyeSearchReset()">重置</div>
<!--        <div @click="zhuanyeSearch()">推演</div>-->
        <div @click="zhuanyeSearch()">查询</div>
      </div>
    </div>
    <div id="zhuanye" class="zhuanyeLayer" style="display: none">
      <div class="zhuanyeLayer-title">气象因子</div>
      <div class="zhuanyeLayer-content">
        <a-radio-group @change="sourcesChange" v-model="querParam.sources">
          <a-row>
            <a-col :span="8">
              <a-radio value="降水"> 降水 </a-radio>
            </a-col>
            <a-col :span="8">
              <a-radio value="气温"> 气温 </a-radio>
            </a-col>
            <a-col :span="8">
              <a-radio value="风力"> 风力 </a-radio>
            </a-col>
            <a-col :span="8">
              <a-radio value="无雨日"> 无雨日 </a-radio>
            </a-col>
            <a-col :span="8">
              <a-radio value="湿度"> 湿度 </a-radio>
            </a-col>
            <a-col :span="8">
              <a-radio value="气压"> 气压 </a-radio>
            </a-col>
            <a-col :span="8">
              <a-radio value="辐射"> 辐射 </a-radio>
            </a-col>
          </a-row>
        </a-radio-group>
      </div>
      <div class="zhuanyeLayer-title">数据来源</div>
      <div class="zhuanyeLayer-content">
        <a-radio-group v-model="querParam.dataSource">
          <a-row>
            <a-col :span="6">
              <a-radio value="-1"> 全部 </a-radio>
            </a-col>
            <a-col :span="6">
              <a-radio value="0"> 国家站 </a-radio>
            </a-col>
            <a-col :span="6">
              <a-radio value="1"> 监测站 </a-radio>
            </a-col>
            <a-col :span="6">
              <a-radio value="2"> 虚拟站 </a-radio>
            </a-col>
          </a-row>
        </a-radio-group>
      </div>
      <div class="zhuanyeLayer-title">类型</div>
      <div class="zhuanyeLayer-content">
        <a-radio-group
          @change="setTime()"
          v-model="querParam.type"
          v-if="querParam.sources == '降水' || querParam.sources == '辐射'"
        >
          <a-row>
            <a-col :span="4">
              <a-radio value="1h"> 1h </a-radio>
            </a-col>
            <a-col :span="4">
              <a-radio value="3h"> 3h </a-radio>
            </a-col>
            <a-col :span="4">
              <a-radio value="6h"> 6h </a-radio>
            </a-col>
            <a-col :span="4">
              <a-radio value="12h"> 12h </a-radio>
            </a-col>
            <a-col :span="4">
              <a-radio value="24h"> 24h </a-radio>
            </a-col>
            <a-col :span="4">
              <a-radio value="48h"> 48h </a-radio>
            </a-col>
            <a-col :span="4">
              <a-radio value="72h"> 72h </a-radio>
            </a-col>
          </a-row>
        </a-radio-group>
        <a-radio-group
          v-model="querParam.type"
          @change="setTime()"
          v-if="querParam.sources == '气温' || querParam.sources == '气压' || querParam.sources == '湿度'"
        >
          <a-row>
            <a-col :span="4">
              <a-radio value="逐时"> 逐时 </a-radio>
            </a-col>
            <a-col :span="5">
              <a-radio value="日最高"> 日最高 </a-radio>
            </a-col>
            <a-col :span="5">
              <a-radio value="日最低"> 日最低 </a-radio>
            </a-col>
            <a-col :span="4">
              <a-radio value="最高"> 最高 </a-radio>
            </a-col>
            <a-col :span="4">
              <a-radio value="最低"> 最低 </a-radio>
            </a-col>
          </a-row>
        </a-radio-group>
        <a-radio-group @change="setTime()" v-model="querParam.type" v-if="querParam.sources == '风力'">
          <a-row>
            <a-col :span="8">
              <a-radio value="逐时"> 逐时 </a-radio>
            </a-col>
            <a-col :span="8">
              <a-radio value="日最大风速"> 日最大风速 </a-radio>
            </a-col>
            <a-col :span="8">
              <a-radio value="最大风速"> 最大风速 </a-radio>
            </a-col>
          </a-row>
        </a-radio-group>
        <a-radio-group @change="setTime()" v-model="querParam.type" v-if="querParam.sources == '无雨日'">
          <a-row>
            <a-col :span="6">
              <a-radio value="range1"> 1-3日 </a-radio>
            </a-col>
            <a-col :span="6">
              <a-radio value="range2"> 4-7日 </a-radio>
            </a-col>
            <a-col :span="6">
              <a-radio value="range3"> 8-15日 </a-radio>
            </a-col>
            <a-col :span="6">
              <a-radio value="range4"> >15日 </a-radio>
            </a-col>
            <!-- <a-col :span="8">
              <a-radio value="其他"> 其他 </a-radio>
            </a-col> -->
          </a-row>
        </a-radio-group>
      </div>
      <div class="zhuanyeLayer-date" v-if="querParam.type == '其他'">
        <a-input v-model="querParam.noRainRange"></a-input>
      </div>
      <div
        class="zhuanyeLayer-date"
        v-if="querParam.type == '最高' || querParam.type == '最低' || querParam.type == '最大风速'"
      >
        <a-range-picker
          formt="YYYY-MM-DD"
          valueFormat="yyyy-MM-DD"
          v-model="querParam.date"
          :popupStyle="{ zIndex: 55555550, 'border-radius': '4px' }"
        />
      </div>
      <div class="zhuanyeLayer-bottom">
        <div>重置</div>
        <div @click="zhuanyeSearch()">查询</div>
      </div>
    </div>
    <div class="marsfa-topContent">
      <div>{{ topTitle.label }}</div>
      <div>
        <span>{{ topTitle.startTime | datefilter }}</span> <span v-if="topTitle.endTime">-</span
        ><span>{{ topTitle.endTime | datefilter }}</span>
      </div>
    </div>
  </div>
</template>

<script>
var mapsqx
var graphicLayerQx
var canvasWindLayer
var graphicLayerFeng
var arrTileLayer = []
import { kriging_bounds, kriging_colors } from './kriging/krigingConfig'
import { kriging } from './kriging/kriging'
import Mars3d from '@/components/mars-map/index.vue'
import QxBotVue from './newComponent/qxBot.vue'
import LdBotVue from './newComponent/ldTime.vue'
import { getAction, postAction } from '../../api/manage'
import Jsons from './rwimg/cq.json'
import Tenweather from './newComponent/qxBotTen.vue'
import moment from 'moment'
import { DEPART, USER_CODE, ORGCODE, USER_INFO } from '@/store/mutation-types'
import Vue from 'vue'

export default {
  components: { Mars3d, QxBotVue, Tenweather, LdBotVue },
  data() {
    return {
      ldparams: {
        dataType: 'combin',
      },
      stationDeed: 1,
      topTitle: {
        label: null,
        startTime: null,
        endTime: null,
      },
      zylayer: null,
      pointData: [],
      // 添加风力数据相关变量
      windData: [], // 存储原始风力数据
      filteredWindData: [], // 存储过滤后的风力数据
      currentMapLevel: 0, // 当前地图层级
      isShow: {
        value: true,
        color: true,
      },
      selectTuli: null,
      tuliStatus: false,
      colorDiv: {
        降水: {
          name: '累计降水(mm)',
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
        },
        气温: {
          name: '温度(℃)',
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
        },
        气压: {
          name: '气压(hPa)',
          colors: [
            { color: 'rgb(0, 103, 148)', num: 800 },
            { color: 'rgb(47, 142, 145)', num: 850 },
            { color: 'rgb(165, 177, 161)', num: 900 },
            { color: 'rgb(158, 122, 78)', num: 950 },
            { color: 'rgb(160, 82, 44)', num: null },
          ],
        },
        辐射: {
          name: '辐射(W/m2)',
          colors: [
            { color: 'rgb(212, 56, 13)', num: 0 },
            { color: 'rgb(250, 84, 28)', num: 250 },
            { color: 'rgb(255, 122, 69)', num: 500 },
            { color: 'rgb(255, 156, 110)', num: 750 },
            { color: 'rgb(255, 187, 150)', num: 1000 },
            { color: 'rgb(255, 242, 232)', num: null },
          ],
        },
        湿度: {
          name: '湿度(%)',
          colors: [
            { color: 'rgb(174, 110, 56)', num: 30 },
            { color: 'rgb(174, 131, 56)', num: 50 },
            { color: 'rgb(101, 164, 82)', num: 80 },
            { color: 'rgb(55, 170, 157)', num: 90 },
            { color: 'rgb(54, 111, 155)', num: 100 },
            { color: 'rgb(56, 71, 116)', num: null },
          ],
        },
        无雨日: {
          name: '无雨日(日)',
          colors: [
            { color: 'rgb(255, 255, 240)', num: 0 },
            { color: 'rgb(144, 190, 109)', num: 4 },
            { color: 'rgb(249, 199, 79)', num: 8 },
            { color: 'rgb(243, 114, 44)', num: 15 },
            { color: 'rgb(249, 65, 68)', num: null },
          ],
        },
        风力: {
          name: '风向对照表',
          colors: [
            { name: '0.1-2', img: require('./qximg/newfIcon/1.svg') },
            { name: '2-3', img: require('./qximg/newfIcon/2.svg') },
            { name: '3-4', img: require('./qximg/newfIcon/3.svg') },
            { name: '4-5', img: require('./qximg/newfIcon/4.svg') },
            { name: '5-6', img: require('./qximg/newfIcon/5.svg') },
            { name: '6-7', img: require('./qximg/newfIcon/6.svg') },
            { name: '7-8', img: require('./qximg/newfIcon/7.svg') },
            { name: '8-9', img: require('./qximg/newfIcon/8.svg') },
            { name: '9-10', img: require('./qximg/newfIcon/9.svg') },
            { name: '10-11', img: require('./qximg/newfIcon/10.svg') },
          ],
        },
        雷达: {
          name: '反射率(dBZ)',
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
        },
      },
      zhuanyestatus: false,
      querParam: {
        sources: '降水',
        type: '1h',
        dataSource: '-1',
      },
      currentTime: new Date(moment().format('YYYY-MM-DD HH:mm:ss')),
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
        { id: 1, img: require('./qximg/tc.svg'), selimg: require('./qximg/wdsel.svg'), title: '图层' },
        { id: 3, img: require('./qximg/ls.svg'), selimg: require('./qximg/fssel.svg'), title: '工具' },
        { id: 4, img: require('./qximg/qp.svg'), selimg: require('./qximg/ylsel.svg'), title: '全屏' },
        { id: 5, img: require('./qximg/zy.svg'), selimg: require('./qximg/selzy.svg'), title: '专业' },
      ],
      menu: [
        { id: 4, img: require('./qximg/yl.svg'), selimg: require('./qximg/ylsel.svg'), title: '降水' },
        { id: 1, img: require('./qximg/wd.svg'), selimg: require('./qximg/wdsel.svg'), title: '气温' },
        // { id: 2, img: require('./qximg/sd.svg'), selimg: require('./qximg/sdsel.svg'), title: '湿度' },
        { id: 3, img: require('./qximg/fs.svg'), selimg: require('./qximg/fssel.svg'), title: '风力' },
        { id: 8, img: require('./qximg/fshe.svg'), selimg: require('./qximg/fshesel.svg'), title: '无雨日' },
        // { id: 5, img: require('./qximg/qy.svg'), selimg: require('./qximg/qysel.svg'), title: '气压' },
        { id: 6, img: require('./qximg/qx.svg'), selimg: require('./qximg/qxsel.svg'), title: '雷达' },
        // { id: 7, img: require('./qximg/fshe.svg'), selimg: require('./qximg/fshesel.svg'), title: '辐射' },
      ],
    }
  },
  methods: {
    changeLdTYpe(type) {
      this.ldparams.dataType = type
      this.$refs.ldTimes.initStatus()
      this.getLD(1)
    },
    chengLdTU(old, index) {
      console.log(old, index)
      if (old == -1) {
      } else {
        const layer1 = arrTileLayer[old]
        if (layer1) {
          layer1.alpha = 0
        }
      }
      const layer2 = arrTileLayer[index]
      if (layer2) {
        layer2.alpha = 1
      }
    },
    getLD(num) {
      if (num == 1) {
      } else {
        this.ldparams.dataType = 'combin'
      }
      arrTileLayer.map((item) => {
        mapsqx.removeLayer(item)
      })
      arrTileLayer = []
      let par = {
        dataType: this.ldparams.dataType,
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
          mapsqx.addLayer(tileLayer)
          arrTileLayer.push(tileLayer)
        }
        // console.log(JSON.parse(res.result))
      })
    },
    topLabel(type, num) {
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
      if (num == 1) {
        switch (type) {
          case 1:
            if (str == '预报') {
              this.topTitle = {
                label: '逐小时气温' + str,
                startTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
                endTime: specificDate.add(1, 'hours').format('YYYY-MM-DD HH:mm'),
              }
            } else {
              this.topTitle = {
                label: '逐小时气温' + str,
                startTime: specificDate.subtract(1, 'hours').format('YYYY-MM-DD HH:mm'),
                endTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
              }
            }
            break
          case 8:
            this.topTitle = {
              label: '无雨日'+str,
              startTime: moment(this.currentTime).subtract(1, 'days').format('YYYY-MM-DD HH:mm'),
            }
            break
          case 3:
            if (str == '预报') {
              this.topTitle = {
                label: '逐小时风速' + str,
                startTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
                endTime: specificDate.add(1, 'hours').format('YYYY-MM-DD HH:mm'),
              }
            } else {
              this.topTitle = {
                label: '逐小时风速' + str,
                startTime: specificDate.subtract(1, 'hours').format('YYYY-MM-DD HH:mm'),
                endTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
              }
            }

            break
          case 4:
            if (str == '预报') {
              this.topTitle = {
                label: '逐小时降水' + str,
                startTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
                endTime: specificDate.add(1, 'hours').format('YYYY-MM-DD HH:mm'),
              }
            } else {
              this.topTitle = {
                label: '逐小时降水' + str,
                startTime: specificDate.subtract(1, 'hours').format('YYYY-MM-DD HH:mm'),
                endTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
              }
            }

            break
          default:
            break
        }
      }
      if (num == 2) {
        if (type.sources == '降水') {
          if (str == '预报') {
            this.topTitle.label = type.type + type.sources + str
            this.topTitle.startTime = moment(this.currentTime).format('yyyy-MM-DD HH') + ':00'
            this.topTitle.endTime = specificDate.add(type.type.slice(0, -1), 'hours').format('YYYY-MM-DD HH') + ':00'
          } else {
            this.topTitle = {
              label: type.type + type.sources + str,
              startTime: specificDate.subtract(type.type.slice(0, -1), 'hours').format('YYYY-MM-DD HH') + ':00',
              endTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
            }
          }
        }
        if (type.sources == '气温') {
          if (type.type == '逐时') {
            if (str == '预报') {
              this.topTitle.label = type.type + type.sources + str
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
              label: type.type + '气温' + str,
              startTime: moment(this.currentTime).format('yyyy-MM-DD'),
            }
          }
        }
        if (type.sources == '风力') {
          if (type.type == '逐时') {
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
          } else {
            this.topTitle = {
              label: type.type + '风速' + str,
              startTime: moment(this.currentTime).format('yyyy-MM-DD'),
            }
          }
        }
        if (type.sources == '无雨日') {
          let par = {
            range1: '1-3日',
            range2: '4-7日',
            range3: '8-15日',
            range4: '>15日',
          }
          this.topTitle = {
            label: '无雨日情况',
            startTime: par[type.type] + '无雨日点位详情',
          }
        }
        if (type.sources == '湿度') {
          if (type.type == '逐时') {
            if (str == '预报') {
              ;(this.topTitle.label = '逐小时湿度' + str),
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
              label: type.type + '湿度' + str,
              startTime: moment(this.currentTime).format('yyyy-MM-DD'),
            }
          }
        }
        if (type.sources == '气压') {
          if (type.type == '逐时') {
            if (str == '预报') {
              ;(this.topTitle.label = '逐小时气压' + str),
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
              label: type.type + '气压' + str,
              startTime: moment(this.currentTime).format('yyyy-MM-DD'),
            }
          }
        }
        if (type.sources == '辐射') {
          if (str == '预报') {
            this.topTitle.label = type.type + type.sources + str
            this.topTitle.startTime = moment(this.currentTime).format('yyyy-MM-DD HH') + ':00'
            this.topTitle.endTime = specificDate.add(type.type.slice(0, -1), 'hours').format('YYYY-MM-DD HH') + ':00'
          } else {
            this.topTitle = {
              label: type.type + type.sources + str,
              startTime: specificDate.subtract(type.type.slice(0, -1), 'hours').format('YYYY-MM-DD HH') + ':00',
              endTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
            }
          }
        }
      }
      if(this.topTitle.startTime&&this.topTitle.endTime){
        let stdate = moment(this.topTitle.startTime)
        let endate = moment(this.topTitle.endTime)
        const sameDay = stdate.isSame(endate, 'day');
        console.log(sameDay)
        if(sameDay){
          this.topTitle.startTime = stdate.format('MM月DD日 HH时') 
          this.topTitle.endTime = endate.format('HH时')
        }else{
          this.topTitle.startTime = stdate.format('MM月DD日 HH时') 
          this.topTitle.endTime = endate.format('MM月DD日 HH时') 
        }
      }
      
    },
    setTime() {
      this.currentTime = moment().format('YYYY-MM-DD HH') + ':00:00'
    },
    disabledDate(date) {
      const startDate = moment(date[0])
      const endDate = moment(date[1])
      const diff = endDate.diff(startDate, 'days')
      return diff !== 14 // 只允许选择 15 天的范围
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
        if (!this.zhuanyestatus) {
          this.getImg(this.selectTuli)
          // mapsqx.on('click', this.clickmap)
        } else {
          var flag = mapsqx.getLayerById('qxwd')
          if (flag) {
            flag.show = true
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
    sourcesChange(type) {
      this.querParam.sources = type
      this.currentTime = moment().format('YYYY-MM-DD HH') + ':00:00'
      if (type == '降水' || type == '辐射') {
        this.querParam.type = '1h'
      }
      if (type == '气温' || type == '气压' || type == '湿度' || type == '风力') {
        this.querParam.type = '逐时'
      }
      if (type == '无雨日') {
        this.querParam.type = 'range1'
      }
      this.querParam.dataSource = '-1'
    },
    dataSourceChange(type) {
      this.querParam.dataSource = type
    },
    typeChange(type) {
      this.querParam.type = type
      this.setTime()
    },
    changeTimes(times) {
      this.isShow.value = true
      this.isShow.color = true
      this.currentTime = times
      if (this.zhuanyestatus) {
        this.topLabel(this.querParam, 2)
        this.getZydata()
        return
      }
      this.topLabel(this.selmenu, 1)
      switch (this.selmenu) {
        case 1:
          //气温
          this.getImg('气温', window._CONFIG['wd'])
          break
        case 2:
          //湿度
          this.getImg('湿度', window._CONFIG['sd'])
          break
        case 3:
          //风速/风向
          this.getImg('风速/风向', window._CONFIG['气温'])
          break
        case 4:
          //降水
          this.getImg('降水', window._CONFIG['jyl'])
          break
        case 5:
          //气压
          this.getImg('气压', window._CONFIG['qy'])
          break
        case 6:
          //气象雷达
          this.getImg('雷达', window._CONFIG['气温'])
          break
        case 7:
          //辐射
          this.getImg('辐射', window._CONFIG['气温'])
          break
        case 8:
          //辐射
          this.getImg('无雨日', window._CONFIG['气温'])
          break
        default:
          break
      }
    },
    getZydata() {
      let shadow = layer.load(0, {
        shade: [0.5, '#000'],
        content: '数据加载中,请稍后...',
      })
      this.isShow.color = true
      var flag = mapsqx.getLayerById('qxwd')
      if (flag) {
        flag.show = false
        flag.destroy()
      }

      let par = {
        time: moment(this.currentTime).format('YYYY-MM-DD HH') + ':00:00',
        sysOrgCode: Vue.ls.get(USER_INFO).orgCode,
        factor: this.querParam.sources,
        dataSource: this.querParam.dataSource,
      }
      if (this.querParam.type) {
        if (this.querParam.type.indexOf('最高') != -1) {
          par.numState = 1
          par.time = moment(this.currentTime).format('YYYY-MM-DD')
        } else if (this.querParam.type.indexOf('最低') != -1) {
          par.numState = 2
          par.time = moment(this.currentTime).format('YYYY-MM-DD')
        } else {
          par.numState = null
        }
      }
      if (par.factor == '风力') {
        if (this.querParam.type.indexOf('日最大风速') != -1) {
          par.numState = 1
          par.time = moment(this.currentTime).format('YYYY-MM-DD')
        } else if (this.querParam.type.indexOf('最大风速') != -1) {
          par.numState = 1
          par.time = moment(this.currentTime).format('YYYY-MM-DD')
        } else {
          par.numState = null
        }
      }
      if (par.factor == '无雨日') {
        par.time = moment(this.currentTime).format('YYYY-MM-DD')
        if (this.querParam.type == '其他') {
          par.noRainRange = this.querParam.noRainRange
        } else {
          par.noRainRange = this.querParam.type
        }
      }
      if (par.factor == '降水') {
        par.timeLevel = this.querParam.type.replace(/h/g, '')
      }
      this.topLabel(this.querParam, 2)
      // //对time进行判断,如果是时间<=当前时间,时间减少多少个小时,
      // let curTime = moment().format('YYYY-MM-DD HH') + ':00:00'
      // if(this.currentTime <= curTime){
      //   par.time = moment(this.currentTime).subtract(par.timeLevel, 'hours').format('YYYY-MM-DD HH:mm:ss');
      // }
      postAction('/fgfws-factor-module/weather/weather/getQxProfessional', par)
        .then((res) => {
          layer.close(shadow)
          if (res.code == 500) {
            this.$message.error(res.message)
            return
          }
          this.pointData = res.result
          if (this.querParam.sources == '风力') {
            // 存储原始风力数据
            this.windData = res.result
            // 根据当前地图层级过滤数据
            this.filterWindDataByLevel()
            // 使用过滤后的数据
            this.addPoint(this.filteredWindData)
            this.initFeng(res.result)
          } else {
            this.addPoint(res.result)
            this.addWmsLayer()
          }
        })
        .catch((err) => {
          layer.close(shadow)
          this.$message.error(err.message)
        })
    },
    addWmsLayer() {
      console.log(this.querParam, '参数')
      let layers
      switch (this.querParam.sources) {
        case '降水':
          layers = 'fph:gis_rain'
          break
        case '气温':
          if (this.querParam.type.indexOf('最高') != -1) {
            layers = 'fph:gis_maxTemp'
          } else if (this.querParam.type.indexOf('最低') != -1) {
            layers = 'fph:gis_minTemp'
          } else {
            layers = 'fph:gis_temp_level'
          }
          break
        case '湿度':
          if (this.querParam.type.indexOf('最高') != -1) {
            layers = 'fph:gis_maxHumi'
          } else if (this.querParam.type.indexOf('最低') != -1) {
            layers = 'fph:gis_minHumi'
          } else {
            layers = 'fph:gis_humidity'
          }
          break
        case '气压':
          if (this.querParam.type.indexOf('最高') != -1) {
            layers = 'fph:gis_maxPress'
          } else if (this.querParam.type.indexOf('最低') != -1) {
            layers = 'fph:gis_minPress'
          } else {
            layers = 'fph:gis_pressure'
          }
          break
        case '辐射':
          layers = 'fph:gis_zfs'
          break
        case '无雨日':
          layers = 'fph:gis_noRainDays'
          break
        default:
          break
      }
      if (!layers) {
        return
      }
      let time
      if (this.querParam.type) {
        if (this.querParam.type.indexOf('最高') != -1) {
          time = moment(this.currentTime).format('YYYY-MM-DD') + ' 23:00:00'
        } else if (this.querParam.type.indexOf('最低') != -1) {
          time = moment(this.currentTime).format('YYYY-MM-DD') + ' 23:00:00'
        } else {
          time = moment(this.currentTime).format('YYYY-MM-DD HH') + ':00:00'
        }
      }
      let type = this.querParam.dataSource == -1 ? 2 : this.querParam.dataSource
      var cql = `sysOrgCode like '${Vue.ls.get(USER_INFO).orgCode}%' and type = '${type}' and level_time='${time}' and region like '${this.stationDeed}%'`
      var strlevel
      if (this.querParam.sources == '无雨日') {
        if (this.querParam.type == 'range1') {
          strlevel = ` and gridcode like '%2%'`
        } else if (this.querParam.type == 'range2') {
          strlevel = ` and gridcode like '%3%'`
        } else if (this.querParam.type == 'range3') {
          strlevel = ` and gridcode like '%4%'`
        } else if (this.querParam.type == 'range4') {
          strlevel = ` and gridcode like '%5%'`
        } else {
        }
      }
      if (strlevel) {
        cql = cql + strlevel
      }
      if(this.querParam.sources=='降水'){
        cql = cql + ` and model = ${this.querParam.type.replace(/h/g, '')}`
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
        getCapabilities: false,
        enablePickFeatures: false,
        popup: false,
        show: true,
        zIndex: 17,
        flyTo: false,
      })
      mapsqx.addLayer(tileLayer)
    },
    leftMenu(obj) {
      let that = this
      if (obj.id == 5) {
        if (this.zylayer) {
          this.selectTuli = null
          this.zylayer = false
          that.topTitle = {
            label: null,
            startTime: null,
            endTime: null,
          }
          that.zylayer = null
          that.tuliStatus = false
          that.zhuanyestatus = false
          that.querParam = {
            sources: '降水',
            type: '1h',
            dataSource: '-1',
          }
          graphicLayerQx.clear()
          graphicLayerFeng.clear()
          var flag = mapsqx.getLayerById('qxwd')
          if (flag) {
            flag.show = false
          }
          return
        }
        this.zylayer = true
        this.topTitle = {
          label: null,
          startTime: null,
          endTime: null,
        }
        this.currentTime = moment().format('yyyy-MM-DD HH') + ':00:00'
        graphicLayerQx.clear()
        graphicLayerFeng.clear()
        var flag = mapsqx.getLayerById('qxwd')
        // mapsqx.off('click', this.clickmap)
        if (flag) {
          flag.show = false
        }
        this.tuliStatus = false
        this.selmenu = null
        return
        if (this.zylayer) {
          return
        }
        this.zylayer = layer.open({
          id: `zhuanyesss123`,
          title: '风险研判',
          skin: 'layer_styleback',
          type: 1,
          offset: 'r',
          shade: false,
          resize: false,
          content: $(`#zhuanye`),
          end: function (a, b) {
            that.topTitle = {
              label: null,
              startTime: null,
              endTime: null,
            }
            layer.close(that.zylayer)
            that.zylayer = null
            that.tuliStatus = false
            that.zhuanyestatus = false
            that.querParam = {
              sources: '降水',
              type: null,
              dataSource: '-1',
            }
            graphicLayerQx.clear()
            graphicLayerFeng.clear()
            var flag = mapsqx.getLayerById('qxwd')
            if (flag) {
              flag.show = false
            }
          },
          success: function (layero, index) {},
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
      let par = {
        time: moment(this.currentTime).format('YYYY-MM-DD HH') + ':00:00',
        stationDeed: this.stationDeed,
      }
      if(type=='降水'){
        par.model = 1
      }
      let url = '/fgfws-factor-module/weather/weather/getQxDataBytime'
      let graphic = graphicLayerQx.getGraphicById('billqx')
      let timelevel = null
      if(this.querParam.sources=='降水'||this.querParam.sources=='辐射'){
        timelevel = this.querParam.type.replace(/h/g, '')
      }
      if (graphic) {
        let params = {
          lng: graphic.point.lng,
          lat: graphic.point.lat,
          time: par.time,
          timeLevel:timelevel,
          factor:this.querParam.sources
        }

        let ress = await getAction('/fgfws-factor-module/weather/weather/findQxByCoordinates?dataType=1', params)
        if (ress.code == 200) {
          this.besData = ress.result ? ress.result : { addressAndOrgCodeVO: {} }
        } else {
          this.$message.warning(ress.message)
          this.besData = { addressAndOrgCodeVO: {} }
        }
      }

      getAction(url, par)
        .then((res) => {
          if (res.result.length == 0) {
            this.$message.warning('暂无数据')
            layer.close(shadow)
            return
          }
          this.pointData = res.result //点位数据
          if(this.selectTuli == '风力'){
            this.windData = res.result
          }
          this.addPoint()
          if (this.selmenu == '3') {
            //风场
            this.initFeng(res.result)
            //点位
            this.pointData = res.result
            layer.close(shadow)
          } else {
            let layers
            switch (type) {
              case '降水':
                layers = 'fph:gis_rain'
                break
              case '气温':
                layers = 'fph:gis_temp_level'
                break
              case '湿度':
                layers = 'fph:gis_humidity'
                break
              case '气压':
                layers = 'fph:gis_pressure'
                break
              case '辐射':
                layers = 'fph:gis_zfs'
                break
              case '无雨日':
                layers = 'fph:gis_noRainDays'
                break
              default:
                break
            }
            if (!layers) {
              layer.close(shadow)
              return
            }

            var cql = `sysOrgCode like '${Vue.ls.get(USER_INFO).orgCode}%' and type = '2' and level_time='${moment(this.currentTime).format('YYYY-MM-DD HH') + ':00:00'}' and region like '${
              this.stationDeed
            }%'`
            if(type=='降水'){
              cql = cql + `and model = 1`
            }
            // if (type == '无雨日') {
            //   cql = `level_time='${moment(this.currentTime).format('YYYY-MM-DD') + ' 05:00:00'}'  and region like '%${this.stationDeed}%' and type like '%2%'`
            // }
            var tileLayers = new mars3d.layer.WmsLayer({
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
              flyTo: false,
              zIndex: 17,
            })
            mapsqx.addLayer(tileLayers)

            layer.close(shadow)
          }
        })
        .catch((err) => {
          this.$message.error('网络错误')
          layer.close(shadow)
        })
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
    async clickmap(point) {
      let that = this
      // const cartesian = event.cartesian
      // const point = mars3d.LngLatPoint.fromCartesian(cartesian)
      let timelevel = null
      if(this.querParam.sources=='降水'||this.querParam.sources=='辐射'){
        timelevel = this.querParam.type.replace(/h/g, '')
      }
      let par = {
        lng: point.lng,
        lat: point.lat,
        time: moment(this.currentTime).format('YYYY-MM-DD HH') + ':00:00',
        timeLevel:timelevel,
        factor:this.querParam.sources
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
        let res = await getAction('/fgfws-factor-module/weather/weather/findQxByCoordinates?dataType=1', par)
        if (res.code == 200) {
          this.besData = res.result ? res.result : { addressAndOrgCodeVO: {} }
        } else {
          this.$message.warning(res.message)
          this.besData = { addressAndOrgCodeVO: {} }
          // return
        }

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
      var flag = mapsqx.getLayerById('qxwd')
      if (flag) {
        flag.show = false
        flag.destroy()
      }
      graphicLayerQx.clear()
      graphicLayerFeng.clear()
      this.topTitle = {
        label: null,
        startTime: null,
        endTime: null,
      }
    },
    zhuanyeSearch() {
      this.zhuanyestatus = true
      this.tuliStatus = true
      this.selectTuli = this.querParam.sources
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
      if (this.zylayer) {
        this.$message.warning('请关闭专业模式窗口')
        return
      }
      this.currentTime = moment().format('yyyy-MM-DD HH') + ':00:00'
      // mapsqx.on('click', this.clickmap)
      if (num == 1) {
      } else {
        this.tuliStatus = true
        if (item.id == '1') {
          this.selectTuli = '气温'
        } else if (item.id == '2') {
          this.selectTuli = '湿度'
        } else if (item.id == '3') {
          this.selectTuli = '风力'
        } else if (item.id == '4') {
          this.selectTuli = '降水'
        } else if (item.id == '5') {
          this.selectTuli = '气压'
        } else if (item.id == '8') {
          this.selectTuli = '无雨日'
        } else if (item.id == '6') {
          this.selectTuli = '雷达'
        }
        this.isShow.value = true
        this.isShow.color = true
        if (item.id == 6) {
        } else {
          this.$nextTick(() => {
            if (this.tuliStatus == true) {
              try {
                this.$refs.seTimeLine.getHourlyData(1)
                this.$refs.seTimeLine.setDate()
              } catch (error) {}
            }
          })
        }

        this.seltype = 1

        if (item.id == this.selmenu) {
          this.selectTuli = null
          arrTileLayer.map((item) => {
            mapsqx.removeLayer(item, true)
          })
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
        if (item.id == 6) {
          this.topTitle = {
            label: null,
            startTime: null,
            endTime: null,
          }
          var flag = mapsqx.getLayerById('qxwd')
          if (flag) {
            flag.destroy()
          }
          this.getLD()
          this.selmenu = item.id
          return
        }
      }
      arrTileLayer.map((item) => {
        mapsqx.removeLayer(item, true)
      })
      // this.botStatus = false
      this.selmenu = item.id
      this.topLabel(this.selmenu, 1)
      switch (item.id) {
        case 1:
          //气温
          this.getImg('气温', window._CONFIG['wd'])
          break
        case 2:
          //湿度
          this.getImg('湿度', window._CONFIG['sd'])
          break
        case 3:
          //风速/风向
          this.getImg('风速/风向', window._CONFIG['气温'])
          break
        case 4:
          //降水
          this.getImg('降水', window._CONFIG['jyl'])
          break
        case 5:
          //气压
          this.getImg('气压', window._CONFIG['qy'])
          break
        case 6:
          // this.$message.success('暂无数据')
          // //气象雷达
          // this.getImg('雷达', window._CONFIG['气温'])
          break
        case 7:
          this.$message.success('暂无数据')
          //辐射
          this.getImg('辐射', window._CONFIG['气温'])
          break
        case 8:
          //辐射
          this.getImg('无雨日', window._CONFIG['气温'])
          break

        default:
          break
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
    onMapload(map) {
      let that = this
      mapsqx = map
      mapsqx.scene.morphTo2D()
      graphicLayerQx = new mars3d.layer.GraphicLayer({})
      mapsqx.addLayer(graphicLayerQx)
      graphicLayerFeng = new mars3d.layer.GraphicLayer({})
      mapsqx.addLayer(graphicLayerFeng)
      
      // 添加地图缩放监听
      mapsqx.on(mars3d.EventType.wheel, function (event) {
        that.onMapZoomChange(event.target.level)
      })
      
      graphicLayerFeng.on(mars3d.EventType.click, function (event) {
        let obj = event.graphic.attr.data
        let param = {
          lng: obj.lng,
          lat: obj.lat,
        }
        that.clickmap(param)
      })
      graphicLayerQx.on(mars3d.EventType.click, function (event) {
      })
      mapsqx.on('click', function (event) {
        if (!event.graphic) {
          graphicLayerQx.clear()
        }
      })
    },
    addDemoGraphic1(par) {
      graphicLayerQx.clear()
      let that = this
      const graphic = new mars3d.graphic.BillboardEntity({
        id: 'billqx',
        position: [par.lng, par.lat],
        style: {
          image: require('./qximg/bill.png'),
          horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
        },
      })
      graphicLayerQx.addGraphic(graphic) // 还可以另外一种写法: graphic.addTo(graphicLayer)
      let value
      switch (this.selmenu) {
        case 1:
          value = '气温：' + (that.besData.temp ? that.besData.temp : 0) + '℃'
          break
        case 2:
          value = '湿度：' + (that.besData.humidity ? that.besData.humidity : 0) + '%'
          break
        case 3:
          value = '风速：' + (that.besData.windSpeed ? that.besData.windSpeed : 0) + 'm/s'
          break
        case 4:
          value = '降水：' + (that.besData.rain ? that.besData.rain : 0) + 'mm'
          break
        case 5:
          value = '气压：' + (that.besData.pressure ? that.besData.pressure : 0) + 'hpa'
          break
        case 6:
          value = 0
          break
        case 7:
          value = 0
          break
        case 8:
          value = '无雨日：' + (that.besData.noraindays ? that.besData.noraindays : 0)
          break
        default:
          break
      }
      if(!this.selmenu){
        switch (this.querParam.sources) {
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
        case 6:
          value = 0
          break
        case 7:
          value = 0
          break
        case '无雨日':
          value = '无雨日：' + (that.besData.noraindays ? that.besData.noraindays : 0)
          break
        default:
          break
      }
      }
      let stationId = this.besData.stationId
      if (value) {
      } else {
        value = '0'
      }
      const inthtml = `<div>
<div id="copystationid" style='font-size: 14px margin-bottom: 6px;cursor: pointer;'>${stationId}</div>
        <div style='font-size: 14px;margin-bottom:6px;'>${
          this.besData.addressAndOrgCodeVO.address ? this.besData.addressAndOrgCodeVO.address : '暂无数据'
        }</div>
          <div style='display:flex;width: 100%;justify-content: space-between;align-items: center;'>
            <span style='font-size: 14px;margin-right:5px;' id='typeValue'>${value==0?'0':value}</span>
            <img id="imgselec" style='cursor: pointer;' src=${require('./qximg/jiantou.svg')} />
          </div>
        </div>`

      graphic.on(mars3d.EventType.popupOpen, function (event) {
        const container = event.container // popup对应的DOM
        const btnDetails = container.querySelector('#imgselec')
        const btnCopy =  container.querySelector('#copystationid')
        if (btnDetails) {
          btnDetails.addEventListener('click', (e) => {
            that.botStatus = true
          })
        }
        if (btnCopy) {//复制编号到剪贴板
          btnCopy.addEventListener('click', () => {
            const textToCopy = btnCopy.textContent;
            const textarea = document.createElement('textarea');
            textarea.value = textToCopy;
            document.body.appendChild(textarea);
            textarea.select();
            try {
              document.execCommand('copy');
              that.$message.info('已复制: ' + textToCopy);
            } catch (err) {
              console.error('复制失败:', err);
            }
            document.body.removeChild(textarea);
          });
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
          if(!that.selmenu){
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
          tdTime.innerHTML = values==0?'0':values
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
          case '气温':
            t.push(tempture[i].temp) // 权重值

            break
          case '湿度':
            t.push(tempture[i].humidity) // 权重值
            break
          case '风速':
            t.push(tempture[i].windSpeed) // 权重值
            break
          case '降水':
            t.push(tempture[i].rain) // 权重值
            break
          case '气压':
            t.push(tempture[i].pressure) // 权重值
            break
          case '气象雷达':
            t.push(0)
            // t.push(tempture[i].fuelMoisture) // 权重值
            break
          case '辐射':
            t.push(0)
            // t.push(tempture[i].fuelMoisture) // 权重值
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
          case '气温':
            t.push(tempture[i].temp) // 权重值

            break
          case '湿度':
            t.push(tempture[i].humidity) // 权重值
            break
          case '风速':
            t.push(tempture[i].windSpeed) // 权重值
            break
          case '降水':
            t.push(tempture[i].rain) // 权重值
            break
          case '气压':
            t.push(tempture[i].pressure) // 权重值
            break
          case '气象雷达':
            t.push(0)
            // t.push(tempture[i].fuelMoisture) // 权重值
            break
          case '辐射':
            t.push(tempture[i].zfs)
            // t.push(tempture[i].fuelMoisture) // 权重值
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
    addPoint() {
      graphicLayerFeng.clear()
      console.log(this.selectTuli)
      if (this.selectTuli == '风力') {
        // 使用过滤后的风力数据，如果为空则不显示
        if (this.filteredWindData && this.filteredWindData.length > 0) {
          this.filteredWindData.map((item) => {
            this.addPoints(item)
          })
        }
      } else {
        this.pointData.map((item) => {
          this.addLabel(item)
        })
      }
      // else if (this.selectTuli == '无雨日') {
      //   this.pointData.map((item) => {
      //     this.addPointsWYR(item)
      //   })
      // }
    },
    addLabel(obj) {
      let str
      switch (this.selectTuli) {
        case '降水':
          str = obj.rain// + 'mm'
          break
        case '气温':
          str = obj.temp //+ '℃'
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
      graphicLayerFeng.addGraphic(graphics)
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
          img = require(`./qximg/风/${obj.windDir}/${index}.svg`)
          break
        case '南风':
          img = require(`./qximg/风/${obj.windDir}/${index}.svg`)
          break
        case '西风':
          img = require(`./qximg/风/${obj.windDir}/${index}.svg`)
          break
        case '北风':
          img = require(`./qximg/风/${obj.windDir}/${index}.svg`)
          break
        case '东南风':
          img = require(`./qximg/风/${obj.windDir}/${index}.svg`)
          break
        case '东北风':
          img = require(`./qximg/风/${obj.windDir}/${index}.svg`)
          break
        case '西南风':
          img = require(`./qximg/风/${obj.windDir}/${index}.svg`)
          break
        case '西北风':
          img = require(`./qximg/风/${obj.windDir}/${index}.svg`)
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
            text: obj.windSpeed, //+ 'm/s',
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
      graphicLayerFeng.addGraphic(graphic)
    },
    addPointsWYR(obj) {
      let img
      if (obj.noraindays > 0 && obj.noraindays <= 3) {
        img = require(`./qximg/wyr/2.svg`)
      } else if (obj.noraindays >= 4 && obj.noraindays <= 7) {
        img = require(`./qximg/wyr/3.svg`)
      } else if (obj.noraindays >= 8 && obj.noraindays <= 15) {
        img = require(`./qximg/wyr/4.svg`)
      } else if (obj.noraindays >= 16) {
        img = require(`./qximg/wyr/5.svg`)
      } else {
        img = require(`./qximg/wyr/1.svg`)
      }
      const graphic = new mars3d.graphic.BillboardPrimitive({
        id: obj.id + Math.random(0, 10),
        position: new mars3d.LngLatPoint(obj.lng, obj.lat),
        style: {
          image: img,
          horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          // distanceDisplayCondition:true,
          // distanceDisplayCondition_far:80000,
          // distanceDisplayCondition_near:0,
          label: {
            text: obj.noraindays ? obj.noraindays : '0',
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
    // 监听地图缩放事件
    onMapZoomChange(level) {
      if (this.selectTuli === '风力' && mapsqx) {
        // 使用传入的地图层级
        const currentLevel = level || mapsqx.camera.level || 0
        
        // 当层级变化时更新显示
        if (this.currentMapLevel !== currentLevel) {
          this.currentMapLevel = currentLevel
          this.filterWindDataByLevel()
          // 重新绘制风力点
          graphicLayerFeng.clear()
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
        // 低层级时，只显示source等于1的数据（支持字符串和数字类型）
        this.filteredWindData = this.windData.filter(item => {
          return item.source == 1 || item.source === 1 || item.source === "1"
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
  },
  beforeDestroy() {
    layer.closeAll()
  },
  created() {},
  filters: {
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
      > img {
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
        > span {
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
        > .activeSpan {
          background: rgb(45, 91, 255);
        }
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
    > div {
      width: 50%;
      cursor: pointer;
      height: 30px;
      font-size: 15px;
      color: white;
      display: flex;
      justify-content: center;
      align-items: center;
      background: rgba(255, 255, 255, 0.15);
    }
    > :last-child {
      background: rgba(45, 91, 255, 0.8);
    }
  }
}
.zhuanyeLayer {
  width: 400px;
  padding: 0 17px;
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
    }
  }
  &-bottom {
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 20% 0 10% 0;
    > div {
      width: 74px;
      height: 32px;
      color: white;
      font-size: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    > div:nth-child(1) {
      border: 1px solid rgb(35, 114, 176);
      margin-right: 20px;
    }
    > div:nth-child(2) {
      background: rgb(35, 114, 176);
    }
  }
}
.marsfa {
  width: 100%;
  position: relative;
  height: calc(100vh - 64px);
  &-ldselect {
    position: absolute;
    z-index: 5;
    background: rgba(24, 24, 24, 0.75);
    height: 46px;
    border-radius: 4px;

    color: white;
    left: 3%;
    bottom: 240px;
    display: flex;
    align-items: center;
    padding: 0 9px;
    > span {
      height: 30px;
      font-size: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      background: rgba(255, 255, 255, 0.1);
      padding: 4px 7px;
    }
    > :first-child {
      margin-right: 8px;
    }
    > .selecsty {
      background: rgb(45, 91, 255) !important;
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
    > span {
      display: flex;
      cursor: pointer;
      width: 50%;
      justify-content: center;
      align-items: center;
      font-size: 14px;
      color: #606060;
    }
    > .activespan {
      background: #2d5bff;
      color: white;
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
      width: 376px;
      align-items: center;
      justify-content: space-between;
      > div {
        position: relative;
        height: 12px;
        > span {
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
      > div {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        > span {
          font-size: 12px;
          line-height: 12px;
        }
        > img {
          margin-top: 4px;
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
      height: 65px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: rgb(255, 255, 255);
      position: relative;
      font-size: 14px;
      // border-bottom: 1px dashed #D6D6D6;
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
  &-toolbar {
    position: absolute;
    z-index: 2;
    top: calc(5% + 274px + 65px);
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
      color: rgb(255, 255, 255);
      position: relative;
      font-size: 14px;
      // border-bottom: 1px dashed #D6D6D6;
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
  .fullsceen {
    top: calc(5% + 274px + 144px + 65px);
  }
  .fullsceens {
    top: calc(5% + 274px + 144px + 145px);
  }
}
</style>