<template>
  <j-modal
    title="选择部门"
    :width="modalWidth"
    :visible="visible"
    :confirmLoading="confirmLoading"
    @ok="handleSubmit"
    @cancel="handleCancel"
    @update:fullscreen="isFullscreen"
    wrapClassName="j-depart-select-modal"
    switchFullscreen
    cancelText="关闭">
    <a-spin tip="Loading..." :spinning="false">
      <a-input-search v-model="searchValue" style="margin-bottom: 1px" placeholder="请输入部门名称按回车进行搜索" />
      <a-empty v-if="filterTreeData.length===0"></a-empty>
      <a-tree
        v-else
        checkable
        :class="treeScreenClass"
        :treeData="filterTreeData"
        :checkStrictly="checkStrictly"
        @check="onCheck"
        @select="onSelect"
        @expand="onExpand"
        :autoExpandParent="autoExpandParent"
        :expandedKeys="expandedKeys"
        :checkedKeys="checkedKeys">

      </a-tree>
    </a-spin>
    <!--底部父子关联操作和确认取消按钮-->
    <template slot="footer" v-if="treeOpera && multi">
      <div class="drawer-bootom-button">
        <a-dropdown style="float: left" :trigger="['click']" placement="topCenter">
          <a-menu slot="overlay">
            <a-menu-item key="1" @click="switchCheckStrictly(1)">父子关联</a-menu-item>
            <a-menu-item key="2" @click="switchCheckStrictly(2)">取消关联</a-menu-item>
          </a-menu>
          <a-button>
            树操作 <a-icon type="up" />
          </a-button>
        </a-dropdown>
        <a-button @click="handleCancel" type="primary" style="margin-right: 0.8rem">关闭</a-button>
        <a-button @click="handleSubmit" type="primary" >确认</a-button>
      </div>
    </template>
  </j-modal>
</template>

<script>
  import Vue from 'vue'
  import { ACCESS_TOKEN, TENANT_ID, USER_INFO } from "@/store/mutation-types"
  import { queryDepartTreeList } from '@/api/api'
  export default {
    name: 'JSelectDepartModal',
    props:['modalWidth','multi','rootOpened','departId', 'store', 'text','treeOpera', 'type'],
    data(){
      return {
        visible:false,
        confirmLoading:false,
        treeData:[],
        originalTreeData:[], // 保存原始的树数据
        autoExpandParent:true,
        expandedKeys:[],
        dataList:[],
        checkedKeys:[],
        checkedRows:[],
        searchValue:"",
        checkStrictly: true,
        fullscreen:false
      }
    },
    created(){
      this.loadDepart();
    },
    watch:{
      departId(){
        this.initDepartComponent()
      },
      visible: {
        handler() {
          this.initDepartComponent(true)
        }
      },
      type: {
        handler(newType) {
          // 当type为twoType时，设置checkStrictly为false以支持父子关联
          if(newType === 'twoType') {
            this.checkStrictly = false
            // 重新过滤dataList
            if(this.dataList && this.dataList.length > 0){
              this.dataList = this.dataList.filter(item => {
                return !item.orgCode || item.orgCode.length < 7
              })
            }
          }
        },
        immediate: true
      }
    },
    computed:{
      treeScreenClass() {
        return {
          'my-dept-select-tree': true,
          'fullscreen': this.fullscreen,
        }
      },
             filterTreeData(){
         if(!this.searchValue){
           return this.treeData
         }
         
         // 搜索时，我们需要在原始的treeData中查找匹配的节点
         let searchResults = []
         
         const searchInTree = (nodes) => {
           for (let node of nodes) {
             // 检查当前节点是否匹配搜索条件
             if (node.title && node.title.includes(this.searchValue)) {
               // 如果type是twoType，只显示符合条件的节点
               if (this.type === 'twoType') {
                 if (!node.orgCode || node.orgCode.length < 7) {
                   // 保持完整的节点结构，包括children信息
                   searchResults.push(Object.assign({}, node))
                 }
               } else {
                 searchResults.push(Object.assign({}, node))
               }
             }
             
             // 递归搜索子节点
             if (node.children && node.children.length > 0) {
               searchInTree(node.children)
             }
           }
         }
         
         // 在原始的treeData中搜索（在过滤之前的数据）
         let originalTreeData = this.getOriginalTreeData()
         searchInTree(originalTreeData)
         
         console.log('Search results:', searchResults)
         console.log('Search results keys:', searchResults.map(item => ({key: item.key, title: item.title, orgCode: item.orgCode})))
         return searchResults
       },
    },
    methods:{
      show(){
        this.visible=true
        this.checkedRows=[]
        this.checkedKeys=[]
      },
      loadDepart(){
        // 这个方法是找到所有的部门信息
        let par = {
          orgCode:Vue.ls.get(USER_INFO).orgCode
        }
        queryDepartTreeList(par).then(res=>{
          if(res.success){
            console.log(res.result);
            
            let arr = [...res.result]
            this.reWriterWithSlot(arr)
            this.originalTreeData = arr // 保存原始数据
            this.treeData = arr
            this.initDepartComponent()
            if(this.rootOpened){
              this.initExpandedKeys(res.result)
            }
            if(this.type === 'twoType'){
              this.treeData = this.filterDepartByOrgCode(this.treeData)
              // 同时过滤dataList，确保搜索时也应用过滤逻辑
              this.dataList = this.dataList.filter(item => {
                return !item.orgCode || item.orgCode.length < 7
              })
            }
            console.log(this.treeData);
            
          }
        })
      },
      initDepartComponent(flag){
        let arr = []
        //该方法两个地方用 1.visible改变事件重新设置选中项 2.组件编辑页面回显
        let fieldName = flag==true?'key':this.text
        if(this.departId){
          let arr2 = this.departId.split(',')
          for(let item of this.dataList){
            if(arr2.indexOf(item[this.store])>=0){
              arr.push(item[fieldName])
            }
          }
        }
        if(flag==true){
          this.checkedKeys = [...arr]
        }else{
          this.$emit("initComp", arr.join(','))
        }
      },
      reWriterWithSlot(arr){
        for(let item of arr){
          if(item.children && item.children.length>0){
            this.reWriterWithSlot(item.children)
            let temp = Object.assign({},item)
            temp.children = {}
            this.dataList.push(temp)
          }else{
            this.dataList.push(item)
            item.scopedSlots={ title: 'title' }
          }
        }
      },
      initExpandedKeys(arr){
        if(arr && arr.length>0){
          let keys = []
          for(let item of arr){
            if(item.children && item.children.length>0){
              keys.push(item.id)
            }
          }
          this.expandedKeys=[...keys]
          //全部keys
          //this.allTreeKeys = [...keys]
        }else{
          this.expandedKeys=[]
          //this.allTreeKeys = []
        }
      },
             onCheck (checkedKeys,info) {
         console.log('onCheck triggered:', checkedKeys, info)
         
         // 在twoType模式下，让Ant Design的默认行为处理父子关联，但过滤掉父节点
         if(this.type === 'twoType'){
           console.log('onCheck for twoType - filtering parent nodes')
           let checkedKeysArray = this.checkStrictly ? (checkedKeys.checked || []) : (checkedKeys || [])
           
           // 对于twoType模式，我们需要特殊处理：
           // 1. 如果选中的是父节点，我们选择它的所有子节点
           // 2. 如果选中的是叶子节点，直接选择
           let finalKeys = []
           for(let key of checkedKeysArray){
             let node = this.findNodeByKey(key)
             console.log('Checking node for key:', key, 'node:', node)
             
             if(node){
               if(node.children && node.children.length > 0){
                 // 如果是父节点，选择它的所有子节点
                 let childKeys = this.getAllChildKeys(node)
                 finalKeys = [...finalKeys, ...childKeys]
               } else {
                 // 如果是叶子节点，直接选择
                 finalKeys.push(key)
               }
             }
           }
           
           // 去重
           finalKeys = [...new Set(finalKeys)]
           
           console.log('Original checkedKeys:', checkedKeysArray, 'Final keys:', finalKeys)
           this.checkedKeys = finalKeys
           this.checkedRows = this.getCheckedRows(this.checkedKeys)
         }else{
           // 原有的onCheck逻辑
           if(!this.multi){
             let checkedKeysArray = this.checkStrictly ? (checkedKeys.checked || []) : (checkedKeys || [])
             let arr = checkedKeysArray.filter(item => this.checkedKeys.indexOf(item) < 0)
             this.checkedKeys = [...arr]
             this.checkedRows = (this.checkedKeys.length === 0) ? [] : [info.node.dataRef]
           }else{
             if(this.checkStrictly){
               this.checkedKeys = checkedKeys.checked || []
             }else{
               this.checkedKeys = checkedKeys || []
             }
             this.checkedRows = this.getCheckedRows(this.checkedKeys)
           }
         }
       },
      onSelect(selectedKeys,info) {
        // 当type为twoType时，点击父部门自动勾选所有子部门
        if(this.type === 'twoType' && info.node.dataRef.children && info.node.dataRef.children.length > 0){
          console.log('onSelect triggered for twoType, node:', info.node.dataRef.title)
          let allChildKeys = this.getAllChildKeys(info.node.dataRef)
          let currentKey = info.node.dataRef.key
          
          // 检查当前节点是否已选中
          let isCurrentSelected = this.checkedKeys.indexOf(currentKey) >= 0
          console.log('onSelect - isCurrentSelected:', isCurrentSelected, 'currentKey:', currentKey, 'checkedKeys:', this.checkedKeys)
          
                     if(!this.checkedKeys || this.checkedKeys.length === 0 || !this.multi){
             // 单选模式或首次选择
             if(isCurrentSelected){
               // 如果已选中，则取消选中当前节点和所有子节点
               this.checkedKeys = this.checkedKeys.filter(key => key !== currentKey && allChildKeys.indexOf(key) < 0)
             }else{
               // 如果未选中，则只选中所有子节点，不选中父节点
               this.checkedKeys = [...allChildKeys]
             }
           }else{
             // 多选模式
             if(isCurrentSelected){
               // 如果已选中，则取消选中当前节点和所有子节点
               this.checkedKeys = this.checkedKeys.filter(key => key !== currentKey && allChildKeys.indexOf(key) < 0)
             }else{
               // 如果未选中，则只选中所有子节点，不选中父节点
               this.checkedKeys = [...this.checkedKeys, ...allChildKeys]
             }
           }
          console.log('onSelect - final checkedKeys:', this.checkedKeys)
          this.checkedRows = this.getCheckedRows(this.checkedKeys)
        }else{
          // 原有的onSelect逻辑
          if(this.checkStrictly){
            let keys = []
            keys.push(selectedKeys[0])
            if(!this.checkedKeys || this.checkedKeys.length===0 || !this.multi){
              this.checkedKeys = [...keys]
              this.checkedRows=[info.node.dataRef]
            }else{
              let currKey = info.node.dataRef.key
              if(this.checkedKeys.indexOf(currKey)>=0){
                this.checkedKeys = this.checkedKeys.filter(item=> item !==currKey)
              }else{
                this.checkedKeys.push(...keys)
              }
            }
            this.checkedRows = this.getCheckedRows(this.checkedKeys)
          }
        }
      },
      onExpand (expandedKeys) {
        this.expandedKeys = expandedKeys
        this.autoExpandParent = false
      },
      handleSubmit(){
        if(!this.checkedKeys || this.checkedKeys.length==0){
          this.$emit("ok",'')
        }else{
          let checkRow = this.getCheckedRows(this.checkedKeys)
          let keyStr = this.checkedKeys.join(",")
          this.$emit("ok", checkRow, keyStr)
        }
        this.handleClear()
      },
      handleCancel(){
        this.handleClear()
      },
      handleClear(){
        this.visible=false
        this.checkedKeys=[]
      },
      getParentKey(currKey,treeData){
        let parentKey
        for (let i = 0; i < treeData.length; i++) {
          const node = treeData[i]
          if (node.children) {
            if (node.children.some(item => item.key === currKey)) {
              parentKey = node.key
            } else if (this.getParentKey(currKey, node.children)) {
              parentKey = this.getParentKey(currKey, node.children)
            }
          }
        }
        return parentKey
      },
             // 根据 checkedKeys 获取 rows
       getCheckedRows(checkedKeys) {
         const forChildren = (list, key) => {
           for (let item of list) {
             if (item.id === key) {
               return item
             }
             if (item.children instanceof Array) {
               let value = forChildren(item.children, key)
               if (value != null) {
                 return value
               }
             }
           }
           return null
         }

         let rows = []
         for (let key of checkedKeys) {
           // 先在当前显示的树数据中查找
           let row = forChildren(this.treeData, key)
           if (row == null) {
             // 如果没找到，在原始数据中查找（用于搜索结果）
             row = forChildren(this.getOriginalTreeData(), key)
           }
           if (row != null) {
             rows.push(row)
           }
         }
         return rows
       },
      switchCheckStrictly (v) {
        if(v==1){
          this.checkStrictly = false
        }else if(v==2){
          this.checkStrictly = true
        }
      },
      isFullscreen(val){
        this.fullscreen=val
      },
      // 递归过滤部门树，只保留orgCode长度小于6的部门
      filterDepartByOrgCode(departList) {
        if (!departList || departList.length === 0) {
          return []
        }
        
        return departList.filter(item => {
          // 如果当前部门的orgCode长度大于等于6，则过滤掉
          if (item.orgCode && item.orgCode.length >= 7) {
            return false
          }
          
          // 如果有子部门，递归过滤子部门
          if (item.children && item.children.length > 0) {
            item.children = this.filterDepartByOrgCode(item.children)
          }
          
          return true
        })
      },
             // 获取指定节点的所有子节点key
       getAllChildKeys(node) {
         let childKeys = []
         
         const collectChildKeys = (currentNode) => {
           if (currentNode.children && currentNode.children.length > 0) {
             for (let child of currentNode.children) {
               childKeys.push(child.key)
               collectChildKeys(child)
             }
           }
         }
         
         collectChildKeys(node)
         console.log('getAllChildKeys for node:', node.title, 'childKeys:', childKeys)
         return childKeys
       },
               // 根据key查找节点
        findNodeByKey(key) {
          const findNode = (nodes) => {
            for (let node of nodes) {
              if (node.key === key) {
                return node
              }
              if (node.children && node.children.length > 0) {
                let found = findNode(node.children)
                if (found) {
                  return found
                }
              }
            }
            return null
          }
          
          // 先在当前显示的树数据中查找
          let node = findNode(this.treeData)
          if (node == null) {
            // 如果没找到，在原始数据中查找（用于搜索结果）
            node = findNode(this.getOriginalTreeData())
          }
          return node
        },
        
        // 获取原始树数据
        getOriginalTreeData() {
          return this.originalTreeData || this.treeData
        }
    }
  }

</script>

<style lang="less" scoped>
  // 限制部门选择树高度，避免部门太多时点击确定不便
  .my-dept-select-tree{
    height:350px;
    
    &.fullscreen{
      height: calc(100vh - 250px);
    }
    overflow-y: scroll;
  }
  .drawer-bootom-button {
    position: absolute;
    bottom: 0;
    width: 100%;
    border-top: 1px solid #e8e8e8;
    padding: 10px 16px;
    text-align: right;
    left: 0;
    background: #fff;
    border-radius: 0 0 2px 2px;
  }
</style>