<template>
  <div class="logo" style="display: flex;align-items: center;">
    <a  style="display:flex;align-items: center;">

      <!-- update-begin- author:sunjianlei --- date:20190814 --- for: logo颜色根据主题颜色变化 -->
      <!-- <img v-if="navTheme === 'dark'" src="~@/assets/logo-white.png" alt="logo"> -->
      <!-- <img  src="./森防logo.png" alt="logo"> -->
      <!-- update-begin- author:sunjianlei --- date:20190814 --- for: logo颜色根据主题颜色变化 -->

      <!-- <h1 v-if="showTitle"></h1> -->
      <img class="logoimg" src="./LOGO.svg" alt="">
    </a>
  </div>
</template>

<script>
  import { mixin } from '@/utils/mixin.js'

  export default {
    name: 'Logo',
    mixins: [mixin],
    props: {
      title: {
        type: String,
        default: '重庆市森林草原火险预警系统',
        required: false
      },
      showTitle: {
        type: Boolean,
        default: true,
        required: false
      },
      // 点击Logo跳转地址
      // routerLinkTo: {
      //   type: Object,
      //   default:({path: '/1'}),
      //   // default: () => ({path: '/mainaction'}),
      // },
    }
  }
</script>
<style lang="less" scoped>
.logoimg{
  width: 258px;
}
  /*缩小首页布 局顶部的高度*/
  @height: 64px;

  .sider {
    box-shadow: none !important;
    .logo {
      
      height: @height !important;
      line-height: @height !important;
      box-shadow: none !important;
      transition: background 300ms;

      a {
        color: white;
        &:hover {
          color: rgba(255, 255, 255, 0.8);
        }
      }
    }

    &.light .logo {
      background-color: @primary-color;
    }
  }
</style>