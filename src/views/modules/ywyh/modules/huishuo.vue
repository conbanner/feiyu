<template>
  <div>
   <div class="content">
      <a-timeline class="timeLinestyhoutai">
        <a-timeline-item
          v-for="(item, index) in timeData"
          :key="item.id"
          :class="index == 0 ? 'colorfirst' : ''"
          :color="index == 0 ? '#41C542' : '#41C542'"
        >
        
          <p>{{ item.type }}</p>
          <p>{{ item.createTime }}</p>
          <p>{{ item.userName }}</p>
          <template v-if="item.escalation">
            <p>定位名：{{item.escalation.address}}</p>
            <p>是否涉林：{{item.escalation.forestRelated}}</p>
            <p>是否国有林场：{{item.escalation.stateOwned}}</p>
            <p>是否控制/扑灭：{{item.escalation.control}}</p>
            <p v-if="item.escalation.img">图片：
              <viewer :images="[item.escalation.img]">
                <img :src="handleRequestUrl(item.escalation.img)" style="width: 149px; height: 104px" />
              </viewer>
            </p>
            <p v-if="item.escalation.videoUrl">视频：<video controls style="width: 100%; height: 104px" :src="item.escalation.videoUrl"></video></p>
          </template>
          <template v-if="item.liveFeedback">
            <p>温度：{{item.liveFeedback.temperature}}</p>
            <p>湿度：{{item.liveFeedback.humidity}}</p>
            <p>风向：{{item.liveFeedback.direction}}</p>
            <p>风速：{{item.liveFeedback.wind}}</p>
            <p>调度人：{{item.liveFeedback.dispatcher}}</p>
            <p>联系方式：{{item.liveFeedback.contactInformation}}</p>
            <p>扑火队长：{{item.liveFeedback.teamCaptain}}</p>
            <p>队长联系方式：{{item.liveFeedback.teamPhone}}</p>
            <p>是否控制/扑灭：{{item.liveFeedback.control}}</p>
            <p>过火面积：{{item.liveFeedback.fireArea}}</p>
            <p>受灾森林面积：{{item.liveFeedback.disasterArea}}</p>
            <p>受伤人数：{{item.liveFeedback.theInjured}}</p>
            <p>死亡人数：{{item.liveFeedback.deathToll}}</p>
            <p v-if="item.liveFeedback.img">图片：
              <viewer :images="[item.liveFeedback.img]">
                <img :src="handleRequestUrl(item.liveFeedback.img)" style="width: 149px; height: 104px" />
              </viewer>
            </p>
            <p v-if="item.liveFeedback.videoUrl">视频：<video style="width: 100%; height: 104px" controls :src="item.liveFeedback.videoUrl"></video></p>
          </template>
          <p v-if="item.des">{{ item.des }}</p>
          <p v-if="item.img">
            <viewer :images="[item.img]">
              <img :src="handleRequestUrl(item.img)" style="width: 149px; height: 104px" />
            </viewer>
          </p>
        </a-timeline-item>
      </a-timeline>
    </div>
  </div>
</template>

<script>
import { getAction } from '@/api/manage'
export default {
  props:{
    record:Object
  },
  data(){
    return {
      timeData:[]
    }
  },
  created(){
    this.getData()
  },
  methods:{
    getData(){
      let par = {
        fireId:this.record.id
      }
      getAction('/ffw-patorl-alarm/pa/paMsgRecord/paMsgRecord/list',par).then(res=>{
        this.timeData = res.result.records
        this.timeData.map(item=>{
          if(item.escalation){
            item.escalation = JSON.parse(item.escalation)
          }
          if(item.liveFeedback){
            item.liveFeedback = JSON.parse(item.liveFeedback)
          }
        })
      })
    },
  }
}
</script>

<style scoped lang='less'>
.content {
    padding: 30px 20px;
    height: 668px;
    overflow: hidden;
    overflow-y: scroll;
  }
</style>