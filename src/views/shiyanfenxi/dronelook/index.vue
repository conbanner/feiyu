<template>
  <div class="drone-monitor"></div>
</template>

<script>
import { getAction } from '@/api/manage'
import { ACCESS_TOKEN,USER_INFO } from '@/store/mutation-types'
import Vue from 'vue'

export default {
  name: 'DroneMonitor',
  mounted() {
    this.checkCodeAndOpenLink()
    // this.toFk()
  },
  methods: {
    //  toFk() {
    //       window.open(
    //         `http://36.133.236.122:10008`
    //       );
    //     },
   async checkCodeAndOpenLink() {

     const userInfo = Vue.ls.get(USER_INFO)
      const phone = userInfo.phone
      console.log('当前登录用户手机号:', phone)
      const token = Vue.ls.get(ACCESS_TOKEN)
      console.log('当前登录 token:', token)

      getAction(`/sys/checkCode/${phone}/uav`)
        .then(res => {
          console.log('res:', res)
          if (res && res.success) {
            const returnedToken = res.result 
            
            if (returnedToken) {
              console.log('验证成功，获取到跳转 token:', returnedToken)
              //线上
              window.open(`http://36.133.236.122:10008?token=${encodeURIComponent(returnedToken)}`)
              //测试
              // window.open(`http://192.168.0.33:3100?token=${encodeURIComponent(returnedToken)}`)
               window.location.href = `/shiyanfenxi/experimental`
            } else {
              console.warn('验证成功但未返回 token')
            }
          } else {
            console.error('验证失败:', res.message || '未知错误')
          }
        })
        .catch(error => {
          console.error('请求出错:', error)
        })
    }
  }
}
</script>

<style scoped lang="less"></style>