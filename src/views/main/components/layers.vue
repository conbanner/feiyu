<template>
  <div class="layerSty" :class="(activeId<=13&&activeId>0)||yjxhstatus ? 'layerSty-active' : ''">
    <a-tabs v-model="activeTab" @tabClick="callback">
      <a-tab-pane key="1" >
        <span class="layerSty-title" slot="tab">
          <img src="../img/layers.svg" alt="">
          <span>行政区划</span>
          <img :class="activeTab==1?'turn':''" src="../img/arrow.svg" alt="">
        </span>
        暂无数据
      </a-tab-pane>
      <a-tab-pane key="2" >
        <span class="layerSty-title" slot="tab">
          <img src="../img/layers.svg" alt="">
          <span>图层控制</span>
          <img :class="activeTab==2?'turn':''" src="../img/arrow.svg" alt="">
        </span>
        <div class="layers-content">
          <a-tree
            v-model="checkedKeys"
            checkable
            class="treeSty"
            :auto-expand-parent="true"
            :replaceFields='replaceFields'
            :tree-data="mapTree"
            
            @check="onSelect"
          />
        </div>
      </a-tab-pane>
    </a-tabs>
  </div>
</template>

<script>
import { getAction } from '../../../api/manage';
import Vue from 'vue'
import { ACCESS_TOKEN, TENANT_ID ,USER_INFO} from "@/store/mutation-types"
export default {
  data(){
    return {
      activeTab:3,
      mapTree:[],
      replaceFields:{
        key:'id',
        children: 'children',
        title: 'layerName',
      },
      selectedKeys:[],
      checkedKeys:[],
      layersObj:{},
    }
  },
  created(){
    this.getLayer()
  },
  props:{
    activeId: Number,
    yjxhstatus:Boolean
  },
  methods:{
    getLayer(){
      let par = {
        pageSize:500,
        sysOrgCode:Vue.ls.get(USER_INFO).orgCode+'*'
      }
      getAction('/fgfws-factor-module/office/ofcDataLayer/list',par).then(res=>{
        this.mapTree = this.handleTree(res.result.records, 'id', 'pid')
        res.result.records.map(item=>{
          this.layersObj[item.id] = item
        })
      })
    },
    
    onSelect(selectedKeys, info) {
      let that = this
      console.log('onSelect',selectedKeys, info,this.checkedKeys);

        this.selectedKeys.forEach((item, index) => {
         let layers = this.$parent.getLayerById(item)
         if(layers){
          layers.show = false
         }
        })
        selectedKeys.map(item=>{
          let layers = this.$parent.getLayerById(item)
          if (layers) {
            layers.show = true
          }else{
            this.$emit('addLayers',this.layersObj[item])
          }
        })



      this.selectedKeys = selectedKeys;
    },
    callback(key){
      if(key==this.activeTab){
        this.activeTab = null
      }
      console.log(key)
    }
  }
}
</script>

<style scoped lang='less'>
.treeSty{
  ::v-deep{
    .ant-tree-title{
      font-size: 14px;
      color: white;
    }
    .ant-tree-switcher{
      color: white;
    }
  }
}

  .layerSty{
    position: fixed;
    top: 76px;
    z-index: 3;
    right: 60px;
    background: rgba(21, 24, 34, 0.9);
    border-radius:4px;
    ::v-deep{
      .ant-tabs{
        max-width: 300px;
        color: white !important;
      }
      .ant-tabs-nav-scroll{
        width: 300px;
      }
      .ant-tabs-nav-container{
        margin-top: 0;
      }
      .ant-tabs-bar{
        border: none;
        margin-bottom: 0 !important;
      }
      .ant-tree-node-content-wrapper{
        background: transparent !important;
      }
      .layers-content{
        max-width: 300px;
        margin: 0 20px 20px 20px;
        margin-top: 10px;
        height: 600px;
        overflow: hidden;
        overflow-y: scroll;
        &::-webkit-scrollbar{
          width: 2px;
        }
        &::-webkit-scrollbar-track{
          background: transparent;
        }
        &::-webkit-scrollbar-thumb{
          background: #0052D9;
        }
      }
    }
    &-title{
      display: flex;
      align-items: center;
      font-size: 15px;
      color: white !important;
      >span{
        margin:0 5px;
      }
      .turn{
        transform: rotateZ(180deg);
      }
    }
    
  }
  .layerSty-active {
    right: 259px;
  }
</style>