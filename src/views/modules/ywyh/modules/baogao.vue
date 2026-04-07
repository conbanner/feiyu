<template>
  <div>
    <div class="hand_input">
      <div>
        <span>森林受损面积</span>
        <a-textarea :disabled='disabled' v-model="param.area" :auto-size="{ minRows: 3, maxRows: 5 }"></a-textarea>
      </div>
      <div>
        <span>财产损失记录</span>
        <a-textarea :disabled='disabled' v-model="param.property" :auto-size="{ minRows: 3, maxRows: 5 }"></a-textarea>
      </div>
      <div>
        <span>应急物资使用记录</span>
        <a-textarea :disabled='disabled' v-model="param.resources" :auto-size="{ minRows: 3, maxRows: 5 }"></a-textarea>
      </div>
      <div>
        <span>人员车辆使用记录</span>
        <a-textarea :disabled='disabled' v-model="param.peopleVehicles" :auto-size="{ minRows: 3, maxRows: 5 }"></a-textarea>
      </div>
    </div>
    <div v-if="flag.length==0" class="han_bot">
      <a-button @click="clear">清空</a-button>
      <a-button @click="handAdd" type="primary">提交</a-button>
    </div>
  </div>
</template>

<script>
import { getAction, postAction } from '@/api/manage'
export default {
  props: {
    record: Object,
  },
  data() {
    return {
      disabled:false,
      flag:[0],
      param: {
        area: null,
        property: null,
        resources: null,
        peopleVehicles: null,
      },
    }
  },
  created(){
    this.getData()
  },
  methods: {
    clear(){
      this.param = {
        area: null,
        property: null,
        resources: null,
        peopleVehicles: null,
      }
    },
    handAdd(){
      if(!this.param.area || !this.param.property || !this.param.resources || !this.param.peopleVehicles){
        this.$message.warning('请全部填写')
        return
      }
      this.param.fireId = this.record.id
      postAction('/ffw-patorl-alarm/pa/PaDisasterReport/PaDisasterReport/add',this.param).then(res=>{
        this.getData()
      })
    },
    getData(){
      let par = {
        fireId:this.record.id
      }
      getAction('/ffw-patorl-alarm/pa/PaDisasterReport/PaDisasterReport/list',par).then(res=>{
        this.flag = res.result.records
        if(res.result.records.length==0){
        }else{
          this.disabled = true
          this.param = res.result.records[0]
        }
      })
    }
  },
}
</script>

<style scoped lang='less'>
.han_bot {
  display: flex;
  justify-content: center;
  .ant-btn {
    margin: 0 10px;
  }
}
.hand_input {
  > div {
    display: flex;
    margin-bottom: 20px;
    > span {
      display: inline-block;
      text-align: center;
      width: 190px;
    }
  }
}
</style>