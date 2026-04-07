<template>
  <a-layout-header
    v-if="!headerBarFixed"
    :class="[
      fixedHeader && 'ant-header-fixedHeader',
      sidebarOpened ? 'ant-header-side-opened' : 'ant-header-side-closed',
    ]"
    :style="{ padding: '0' }"
  >
    <div v-if="mode === 'sidemenu'" class="header" :class="theme">
      <div class="header-left-content">
        <a-icon
          v-if="device === 'mobile'"
          class="trigger"
          :type="collapsed ? 'menu-fold' : 'menu-unfold'"
          @click="toggle"
        ></a-icon>
        <a-icon v-else class="trigger" :type="collapsed ? 'menu-unfold' : 'menu-fold'" @click="toggle" />
        <span v-if="device === 'desktop'" style="margin-left: 16px;">欢迎进入 重庆市森林草原火险预警系统</span>
      </div>
      <user-menu :theme="theme" />
    </div>

    <!-- 顶部导航栏模式 -->
    <div v-else ref="headNav" :class="['top-nav-header-index', theme]">
      <div class="header-left">
        <div
          v-for="item in leftMenus"
          :key="item.id"
          class="nav-item"
          :class="{ active: item.path === currentHeadNavItem }"
          @click="selects(item)"
          v-if="!item.hidden && item.meta.title"
        >
          <span>{{ item.meta.title }}</span>
        </div>
      </div>

      <div class="header-title-placeholder"></div>
      <div class="header-title"></div>

      <div class="header-right">
        <div
          v-for="item in rightMenus"
          :key="item.id"
          class="nav-item"
          :class="{ active: item.path === currentHeadNavItem }"
          @click="selects(item)"
          v-if="!item.hidden && item.meta.title"
        >
          <span>{{ item.meta.title }}</span>
        </div>
        <user-menu class="user-menu" :theme="theme" />
      </div>
    </div>
  </a-layout-header>
</template>

<script>
import UserMenu from '../tools/UserMenu'
import SMenu from '../menu/'
import Logo from '../tools/Logo'
import { mixin } from '@/utils/mixin.js'

export default {
  name: 'GlobalHeader',
  components: {
    UserMenu,
    SMenu,
    Logo,
  },
  mixins: [mixin],
  props: {
    mode: {
      type: String,
      default: 'sidemenu',
    },
    menus: {
      type: Array,
      required: true,
    },
    theme: {
      type: String,
      required: false,
      default: 'dark',
    },
    collapsed: {
      type: Boolean,
      required: false,
      default: false,
    },
    device: {
      type: String,
      required: false,
      default: 'desktop',
    },
  },
  data() {
    return {
      innerWidth: 0,
      currentHeadNavItem: null,
      headerBarFixed: false,
      topMenuStyle: {
        headerIndexLeft: {},
        topNavHeader: {},
        headerIndexRight: {},
        topSmenuStyle: {},
      },
      chatStatus: '',
    }
  },
  computed: {
    leftMenus() {
      const visibleMenus = this.menus.filter(item => !item.hidden && item.meta && item.meta.title && item.meta.title !== '监测大屏' && item.meta.title !== '系统管理');
      return visibleMenus.slice(0, 3);
    },
    rightMenus() {
      const visibleMenus = this.menus.filter(item => !item.hidden && item.meta && item.meta.title && item.meta.title !== '监测大屏' && item.meta.title !== '系统管理');
      return visibleMenus.slice(3);
    }
  },
  watch: {
    device() {
      if (this.mode === 'topmenu') {
        this.buildTopMenuStyle()
      }
    },
    mode(newVal) {
      if (newVal === 'topmenu') {
        this.buildTopMenuStyle()
      }
    },
    $route: {
      immediate: true,
      handler(a, b) {
        if (a.params.childRoute) {
          let url = a.path
          this.turnTO(url)
        }
      },
    },
  },
  mounted() {
    window.addEventListener('resize', this.handleResize)
    this.innerWidth = this.getResolution()
  },
  created() {
    let activePath = this.$router.currentRoute.path
    var obj = []
    if(activePath=='/dpIndexs'){//登录之后首页按钮菜单选中
      this.currentHeadNavItem = '/minaction'
      this.menus.map(item=>{
        if(item.path=='/mainaction'){
          this.selects(item)
        }
      })
      return
    }
    this.menus.map((item) => {
      if (item.path === activePath) {
        obj = [item]
      } else if (item.children) {
        item.children.map((a) => {
          if (a.path === activePath) {
            obj = [item, a]
          } else if (a.children) {
            a.children.map((b) => {
              if (b.path === activePath) {
                obj = [item, a, b]
              }
            })
          }
        })
      }
    })
    if (obj.length > 0) {
      this.currentHeadNavItem = obj[0].path
      this.selects(obj[0], 1)
      if (obj.length > 1) {
        this.$emit('activeMenuIndex', obj.length === 2 ? obj[1].id : obj[2].id)
      }
    }
  },
  methods: {
    handleResize() {
      this.innerWidth = this.getResolution()
    },
    getResolution() {
      return window.innerWidth
    },
    turnTO(url) {
      let activePath = url
      var obj = []
      this.menus.map((item) => {
        if (item.path === activePath) {
          obj = [item]
        } else if (item.children) {
          item.children.map((a) => {
            if (a.path === activePath) {
              obj = [item, a]
            } else if (a.children) {
              a.children.map((b) => {
                if (b.path === activePath) {
                  obj = [item, a, b]
                }
              })
            }
          })
        }
      })

      if (obj.length > 0) {
        this.currentHeadNavItem = obj[0].path
        this.selects(obj[0], 1)
        if (obj.length > 1) {
          this.$emit('activeMenuIndex', obj.length === 2 ? obj[1].id : obj[2].id)
        }
      }
    },
    selects(obj, num) {
      const arr = this.menus.filter(item => item.path == obj.path)
      const targetMenu = arr[0]

      if (num !== 1) {
        this.currentHeadNavItem = obj.path
      }

      if (targetMenu) {
        const children = targetMenu.children || []
        this.$emit('setSidleMenuData', { name: obj.meta.title, data: children }, num === 1 ? 1 : undefined)
        if (!children.length && num !== 1) {
          this.$router.push(targetMenu.path).catch(err => { console.log('路由跳转错误', err) })
        }
      } else {
        this.$emit('setSidleMenuData', { name: obj.meta.title, data: [] }, num === 1 ? 1 : undefined)
      }
    },

    handleScroll() {
      if (this.autoHideHeader) {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop
        if (scrollTop > 100) {
          this.headerBarFixed = true
        } else {
          this.headerBarFixed = false
        }
      } else {
        this.headerBarFixed = false
      }
    },
    toggle() {
      this.$emit('toggle')
    },
    buildTopMenuStyle() {
      // This method might need adjustments based on the new layout
    },

    handleUpdateMenuTitle(value) {
      this.$emit('updateMenuTitle', value)
    },
  },
}
</script>

<style lang="less" scoped>
@height: 80px;

.top-nav-header-index {
  display: flex;
  align-items: center;
  width: 100%;
  height: @height;
  color: white;
  position: relative;

  .header-left, .header-right {
    display: flex;
    align-items: center;
    flex: 1;
    height: 100%;
    z-index: 4; // Ensure menus are on top
  }

  .header-left {
    justify-content: flex-end;
    padding-right: 20px;
    position: relative;
    background: none;

    &::before {
      content: '';
      position: absolute;
      top: -5px;
      left: -5px;
      width: 1000px;
      height: 120px;
      background: url('~@/assets/nav/bg_nav_leftbg.png') no-repeat top left;
      background-size: contain;
      z-index: -1; // Increased z-index to lift it above the central title
    }
  }

  .header-right {
    justify-content: flex-start;
    padding-left: 20px;
    position: relative;
    background: none;

    &::before {
      content: '';
      position: absolute;
      top: -10px;
      right: -5px;
      width: 1000px;
      height: 125px;
      background: url('~@/assets/nav/bg_nav_item_rightbg.png') no-repeat right center;
      background-size: contain;
      z-index: -1;
    }
  }

  .header-title-placeholder {
    width: 700px;
    flex-shrink: 0;
  }

  .header-title {
    width: 700px;
    height: 130px;
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    top: -25px;
    background: url('~@/assets/nav/bg_nav_background.png') no-repeat center center;
    background-size: contain;
    z-index: 5;
  }

  .nav-item {
    cursor: pointer;
    padding: 0 20px;
    height: 45px;
    line-height: 45px;
    text-align: center;
    background: url('~@/assets/nav/bg_nav_item.png') no-repeat center center;
    background-size: 100% 100%;
    margin: 0 5px;
    font-size: 16px;
    transition: all 0.3s;

    &:hover {
      opacity: 0.9;
    }

    &.active {
      background: url('~@/assets/nav/bg_nav_item_active.png') no-repeat center center;
      background-size: 100% 100%;
      color: #fff;
    }
  }

  .user-menu {
    margin-left: auto;
  }
}

.header-left-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.ant-layout-header {
  height: @height;
  line-height: @height;
  overflow: visible;
  position: relative;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 24px;
  z-index: 2;
  color: white;
  height: @height;
  background-color: #001529; // fallback color
  transition: background 300ms;

  &.dark {
    color: #000000;
    box-shadow: 0 0 4px rgba(0, 0, 0, 0.2);
    background-color: white !important;
  }
}
</style>