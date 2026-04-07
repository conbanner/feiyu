<template>
  <div class="newdetailModules" :class="collapsedSlider ? 'newdetailModulesshou' : 'newdetailModulesexpand'">
    <div class="newdetailModules-left">
      <div class="newdetailModules-left-tit">详情基本信息</div>
      <div class="newdetailModules-left-content">
        <div class="newdetailModules-left-content-one">
          <span>区县</span>
          <span>乡镇/国有林场</span>
          <span>上报人</span>
          <span>上报时间</span>
          <span>位置信息</span>
        </div>
        <div class="newdetailModules-left-content-two">
          <span>{{ selecrObj.county }}</span>
          <span>{{ selecrObj.townForest }}</span>
          <span>{{ selecrObj.createBy_dictText }}</span>
          <span>{{ selecrObj.createTime }}</span>
          <span>经度:{{ selecrObj.lng }}, 纬度:{{ selecrObj.lat }}</span>
        </div>
        <div class="newdetailModules-left-content-one">
          <span>活动名称</span>
          <span>人为活动类型</span>
          <span>活动起止时间</span>
          <span>备注信息</span>
        </div>
        <div class="newdetailModules-left-content-two">
          <span>{{ selecrObj.activityName }}</span>
          <span>{{ selecrObj.activeType }}</span>
          <span>{{ selecrObj.startTime }}-{{ selecrObj.endTime }}</span>
          <span>无</span>
        </div>
      </div>
    </div>
    <div class="newdetailModules-right">
      <div class="newdetailModules-right-tit">
        地理空间信息
        <img @click="closeModal" src="./close.svg" alt="" />
      </div>
      <div class="newdetailModules-right-content">
        <div style="z-index: 1; position: relative;height:100%" id="dilimap"></div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapActions, mapState } from 'vuex'
import GfzSeven from '@/components/highCharts/gfzSeven.vue'
import { getAction } from '@/api/manage'
export default {
  components: { GfzSeven },
  data() {
    return {
      selecrObj: {},
      gfzSevenData: [],
      marker:null,
      map:null,
    }
  },
  created() {},
  methods: {
    setData(obj) {
      this.selecrObj = obj
      this.initMap()
    },
    initMap() {
      var customIcon = L.icon({
          iconUrl: require('./billboard.svg'),
          iconSize: [50,50], // 图标尺寸
          iconAnchor: [16, 32] // 图标锚点
      });
      let that = this
      if(this.map){
        this.map.removeLayer(this.marker)
        that.marker = L.marker([this.selecrObj.lat,this.selecrObj.lng], {icon: customIcon}).addTo(this.map)
        this.map.setView([this.selecrObj.lat,this.selecrObj.lng], 12);
        return
      }
      this.map = L.map('dilimap', {
        center: [this.selecrObj.lat,this.selecrObj.lng],
        zoom: 12,
        zoomControl: false,
        attributionControl: false,
      })
      L.tileLayer(
        'http://t{s}.tianditu.gov.cn/img_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILECOL={x}&TILEROW={y}&TILEMATRIX={z}&tk=88f43917129aff96f871ac3fed279d7d',
        { subdomains: ['0', '1', '2', '3', '4', '5', '6', '7'] }
      ).addTo(this.map)
      L.tileLayer(
        'http://t{s}.tianditu.gov.cn/cia_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=cia&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILECOL={x}&TILEROW={y}&TILEMATRIX={z}&tk=88f43917129aff96f871ac3fed279d7d',
        { subdomains: ['0', '1', '2', '3', '4', '5', '6', '7'] }
      ).addTo(this.map)
      that.marker = L.marker([this.selecrObj.lat,this.selecrObj.lng], {icon: customIcon}).addTo(this.map)
       this.map.setView([this.selecrObj.lat,this.selecrObj.lng], 12);
    },
    closeModal() {
      this.$parent.closeeDetailMoudle({})
    },
  },
  computed: {
    ...mapState({
      collapsedSlider: (state) => state.user.collapsedSlider,
    }),
  },
}
</script>

<style scoped lang='less'>
.newdetailModulesshou {
  width: calc(100% - 52px - 24px);
}
.newdetailModulesexpand {
  width: calc(100% - 171px - 24px);
}
.newdetailModules {
  position: fixed;
  bottom: 0;
  height: 270px;
  background: white;
  box-shadow: 2px 1px 20px rgba(0, 0, 0, 0.2);
  display: flex;
  &-left {
    width: 60%;
    height: 100%;
    border-right: 1px solid #f0f0f0;
    &-tit {
      height: 47px;
      display: flex;
      align-items: center;
      color: #181818;
      font-size: 15px;
      font-weight: 700;
      padding-left: 21px;
      border-bottom: 1px solid #f0f0f0;
    }
    &-content {
      font-size: 15px;
      width: 100%;
      padding: 0 21px;
      height: calc(100% - 47px);
      display: flex;
      &-one {
        width: 25%;
        color: #a6a6a6;
        display: flex;
        flex-direction: column;
        span {
          height: 45px;
          line-height: 45px;
        }
      }
      &-two {
        width: 33%;
        color: #181818cc;
        display: flex;
        flex-direction: column;
        span {
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          height: 45px;
          line-height: 45px;
        }
      }
    }
  }
  &-right {
    height: 100%;
    width: 40%;
    &-tit {
      height: 47px;
      display: flex;
      padding-left: 21px;
      align-items: center;
      justify-content: space-between;
      color: #181818;
      font-size: 15px;
      font-weight: 700;
      padding-right: 21px;
      border-bottom: 1px solid #f0f0f0;
      > img {
        cursor: pointer;
      }
    }
    &-content {
      width: 100%;
      height: calc(100% - 45px);
    }
  }
  .spanss {
    display: flex;
    align-items: center;
  }
  .level1,
  .level2,
  .level3,
  .level4,
  .level5 {
    width: 59px;
    height: 27px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #ffffff;
  }
}
</style>