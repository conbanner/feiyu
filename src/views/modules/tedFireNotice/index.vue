<template>
  <a-card :bordered="false">
    <a-tabs defaultActiveKey="1">
      <a-tab-pane key="1">
        <template #tab>
        <span class="custom-tab">
          等级预报
          <span class="badge" v-if="levelCount > 0">{{ levelCount }}</span>
        </span>
        </template>
        <ted-fire-notice-list ref="childTedFire" />
      </a-tab-pane>
      <a-tab-pane key="2">
        <template #tab>
        <span class="custom-tab">
          预警信号
          <span class="badge" v-if="warnCount > 0">{{ warnCount }}</span>
        </span>
        </template>
        <warn-signal-list ref="childWarnSignal" />
      </a-tab-pane>
    </a-tabs>
  </a-card>
</template>
<script setup>
import tedFireNoticeList from './TedFireNoticeList.vue'
import warnSignalList from './WarnSignalList.vue'
import Vue from 'vue'
import { USER_INFO } from '@/store/mutation-types'
import { getAction } from '@api/manage'

export default {
  components: {
    tedFireNoticeList,
    warnSignalList
  },
  data() {
    return {
      queryParam: {
        curUser: Vue.ls.get(USER_INFO).username,
        sysOrgCode: Vue.ls.get(USER_INFO).orgCode,
      },
      warnCount:0,
      levelCount:0,
    }
  },
  created() {
    this.getStaCount()
  },
  methods:{
    getStaCount(){
      getAction('fgfws-factor-module/warningSignal/warningSignal/getStatus0Count', this.queryParam).then(res => {
        // console.log('getStatus0Count' + res)   //res.result
        if(res.success){
          this.levelCount = res.result.levelCount
          this.warnCount = res.result.warnCount
        }
        // console.log('levelCount:' + this.levelCount+'warnCount:' + this.warnCount)   //res.result


      }).catch(() => {
        console.log('getStatus0Count出错')
      })
    }

  }
}
</script>
<style scoped lang="less">
.custom-tab {
  position: relative;
  display: inline-block;
}
.badge {
  position: absolute;
  top: -8px;
  right: -15px;
  background-color: #f5222d;
  color: white;
  border-radius: 10px;
  padding: 0 6px;
  font-size: 12px;
  line-height: 20px;
  height: 20px;
  min-width: 20px;
  text-align: center;
}
</style>