<template>
  <div class="basicfire">
    <div class="basic">
      <span>报警时间</span>
      <span>{{ record.createTime }}</span>
    </div>
    <div class="basic">
      <span>报警设备</span>
      <span>{{ record.deviceName }}</span>
    </div>
    <div class="basic">
      <span>类型</span>
      <span>{{ record.alarmName }}</span>
    </div>
    <div class="basic">
      <span>标签</span>
      <span>{{ record.labelName ? record.labelName : '无' }}</span>
    </div>
    <div class="basic">
      <span>火险等级</span>
      <span>{{ record.fireRiskLevel }}</span>
    </div>
    <div class="basic">
      <span>识别说明</span>
      <span>{{ record.fireRiskLevelDesc }}</span>
    </div>
    <div class="bott">
      <div>
        <span>报警坐标</span>
        <div id="map" class="allsty"></div>
      </div>
      <div>
        <span>报警图片</span>
        <div>
          <img
            :src="getImgView(handleRequestUrl(record.img))"
            :preview="record.id"
            alt=""
            class="allsty"
            style="font-size: 12px; font-style: italic"
          />
        </div>
      </div>
      <div>
        <span>短视频回放</span>
        <div>
          <video
            v-if="record.fireVideo.indexOf('flv') == -1"
            class="allsty"
            :controls="true"
            :src="handleRequestUrl(record.fireVideo)"
          ></video>
          <div v-else id="wasmpllalarmhoutai" style="width: 100%; height: 163px"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { deleteAction, getAction, downFile, getFileAccessHttpUrl } from '@/api/manage'
export default {
  props: {
    record: Object,
  },
  data() {
    return {
      wasmplayer: null,
      map: null,
      marker: null,
    }
  },
  created() {
    let that = this
    this.$nextTick(() => {
      this.getUrl(this.record)
      this.initMap()
    })
  },
  methods: {
    closewasm(){
      if (this.wasmplayer) {
            this.wasmplayer.destroy()
            this.wasmplayer = null
          }
    },
    async getUrl(obj) {
      if (obj.videoStartTime && obj.videoEndTime) {
        // {
        //   expand:"transcode=1&videotype=h265",
        //   streamform:"rtp"
        // }
        let par = {
          sysOrgCode:obj.sysOrgCode,
          alarmType: obj.alarmType,
          deviceId: obj.source,
          beginTime: new Date(obj.videoStartTime).toISOString(),
          endTime: new Date(obj.videoEndTime).toISOString(),
        }
        let res = await getAction('/fgfws-factor-module/pa/fireAlarm/fireAlarm/replayVideo', par)
        if (res.result) {
          obj.fireVideo = await this.handleRequestUrl(res.result.url ? res.result.url : obj.fireVideo)
        } else {
          obj.fireVideo = await this.handleRequestUrl(obj.fireVideo)
        }
      } else {
        obj.fireVideo = await this.handleRequestUrl(obj.fireVideo)
      }
      if (obj.fireVideo) {
      } else {
        obj.fireVideo = ''
      }

      this.$nextTick(()=>{
        if (obj.fireVideo) {
        if (obj.fireVideo.indexOf('flv') >= 0) {
          if (this.wasmplayer) {
            this.wasmplayer.destroy()
            this.wasmplayer = null
          }
          this.wasmplayer = new WasmPlayer(null, 'wasmpllalarmhoutai')
          this.wasmplayer.play(obj.fireVideo, 1)
        } else {
        }
      }
      })
    },
    initMap() {
      let that = this
      let map = L.map('map', {
        center: [that.record.lat, that.record.lng],
        zoom: 12,
        zoomControl: true,
        attributionControl: false,
      })
      this.map = map //data上需要挂载
      L.tileLayer(
        'https://t{s}.tianditu.gov.cn/img_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILECOL={x}&TILEROW={y}&TILEMATRIX={z}&tk=88f43917129aff96f871ac3fed279d7d',
        { subdomains: ['0', '1', '2', '3', '4', '5', '6', '7'] }
      ).addTo(map)
      L.tileLayer(
        'https://t{s}.tianditu.gov.cn/cia_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=cia&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILECOL={x}&TILEROW={y}&TILEMATRIX={z}&tk=88f43917129aff96f871ac3fed279d7d',
        { subdomains: ['0', '1', '2', '3', '4', '5', '6', '7'] }
      ).addTo(map)
      that.marker = L.marker([that.record.lat, that.record.lng]).addTo(that.map)
    },
    /* 图片预览 */
    getImgView(text) {
      if (text && text.indexOf(',') > 0) {
        text = text.substring(0, text.indexOf(','))
      }
      return getFileAccessHttpUrl(text)
    },
  },
}
</script>

<style scoped lang='less'>
.basicfire {
  .allsty {
    width: 100%;
    height: 163px;
  }
  .basic {
    
    display: flex;
    > span:nth-child(1) {
      line-height: 46px;
      display: block;
      color: rgb(37, 37, 37);
      font-weight: bold;
      font-size: 15px;
      width: 100px;
    }
    > span:nth-child(2) {
      display: flex;
      align-items: center;
      width: calc(100% - 100px);
      color: rgb(78, 78, 78);
      font-size: 15px;
    }
  }
  .bott {
    display: flex;
    > div {
      width: 32%;
      height: 300px;
      > span {
        color: rgb(37, 37, 37);
        font-weight: bold;
        font-size: 15px;
        line-height: 30px;
        display: block;
        margin: 5px 0;
      }
    }
    > div:nth-child(2) {
      margin: 0 2%;
    }
  }
}
</style>