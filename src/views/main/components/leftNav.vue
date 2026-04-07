<template>
  <div class="yumenu">
    <div class="yumenuh2">
      <span>{{menuData.name}}</span>
    </div>
    <a-menu v-model="activemId"
        class="yumenus" 
        mode="inline"
        theme="dark"
        :openKeys.sync='defaultOpenKeys'
        :inline-collapsed="false">
        <template v-for="item in menuData.data">
          <a-menu-item @click="selecMenu(item)" v-if="!item.children" class="flex"  :key="item.id">
            <img :src="item.icon" alt="">
            <span >{{item.name}}</span>
          </a-menu-item>
          <a-sub-menu v-if="item.children" :key="item.id">
            <span slot="title" class="flex">
              <img :src="item.icon" alt="">
              <span >{{item.name}}
              </span>
            </span>
            <a-menu-item @click="selecMenu(items)" v-for="items in item.children" :key="items.id" class="flex"> <img :src="items.icon" alt="">
            <span >{{items.name}}</span>  </a-menu-item>
          </a-sub-menu>
        </template>
    </a-menu>
  </div>
</template>

<script>
export default {
  data(){
    return{
      defaultOpenKeys:[1,2],
      activemId:[],
      menuData:{
        name:'火险预警',
        data:[
          // ,children:[
          //   {id:11,name:'林区气象分析'},
          //   {id:12,name:'林区物侯分析'},
          //   {id:13,name:'人为因子分析'},
          // ]
          {id:1,name:'风险研判',icon:require('../img/fxyp.svg')},
          {id:2,name:'预报预警',icon:require('../img/ybyj.svg'),children:[
            {id:21,name:'阈值预警'},
            {id:22,name:'趋势预测'},
            {id:23,name:'等级预报'},
            {id:24,name:'预警信号'},
          ]},
          {id:3,name:'预警发布',icon:require('../img/yjfb.svg'),children:[
            {id:31,name:'人工发布'},
            {id:32,name:'自动发布'},
            {id:33,name:'流程监控'},
          ]},
          {id:4,name:'预警响应',icon:require('../img/yjxy.svg'),children:[
            {id:41,name:'响应上报'},
            {id:42,name:'响应监测'},
            {id:43,name:'分析报告'},
          ]}
        ]
      }
    }
  },
  methods:{
    chengeMenu(item){
      this.activemId = [item.id]
    },
    selecMenu(item){
      if(this.activemId[0] == item.id){
        this.activemId = []
        this.$emit('changRnav',{id:null},1)
      }else{
        this.$emit('changRnav',item,1)
      }
    }
  }
}
</script>

<style scoped lang='less'>
::v-deep .flex{
  display: flex;
  align-items: center;
  img{
    margin-right: 10px;
  }
}
.yumenu{
  position: fixed;
  top: 59px;
  left: 0;
  height: 100vw;
  width: 208px !important;
  z-index: 2;
  >.yumenus{
    height: calc(100vw - 48px);
  }
  >.yumenuh2{
    color: white;
    font-size: 17px;
    font-weight: bold;
    background: #001529;
    height: 48px;
    display: flex;
    // justify-content: center;
    padding-left: 16px;
    align-items: center;
  }
}
</style>