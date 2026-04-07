<template>
  <a-drawer
    title="新增"
    :width="528"
    :visible="visible"
    :confirmLoading="confirmLoading"
    @close="handleCancel"
    switchFullscreen
    @ok="handleOk"
    :mask="true"
    @cancel="handleCancel"
    cancelText="关闭"
  >
  <div class="firedetail-title"><span>等级预报信息</span></div>
    <a-spin :spinning="confirmLoading">
      <a-form-model 
        ref="form" 
        :model="model" 
        layout="vertical"
        :rules="validatorRules">
        <a-form-model-item class="labless formsty" prop="tittle" label="标题">
          <a-input v-model="model.tittle" placeholder="请填写"></a-input>
        </a-form-model-item>
        <a-form-model-item class="labless formsty" prop="digest" label="摘要">
          <a-input v-model="model.digest" placeholder="请填写"></a-input>
        </a-form-model-item>
        <a-form-model-item class="labless formsty" prop="level" label="等级">
          <div class="multispan">
                  <span v-for="item in checkOptions" @click="changeType(item.label)" :class="model.level.indexOf(item.label)>=0?'activespan':''"  :key="item.label">{{item.label}}</span>
                </div>
          <!-- <a-select v-model="model.level" placeholder="全部">
            <a-select-option value="极高">极高 </a-select-option>
            <a-select-option value="高">高</a-select-option>
            <a-select-option value="较高">较高</a-select-option>
            <a-select-option value="较低">较低</a-select-option>
            <a-select-option value="低">低</a-select-option>
          </a-select> -->
        </a-form-model-item>
        <a-form-model-item prop="des" class="formsty" label="描述">
          <j-editor v-model="model.des"/>
        </a-form-model-item>
          <div class="firedetail-title">上传图片(支持JPG/PNG)</div>
          <a-form-model-item class="labless formsty" prop="img">
            <j-image-upload class="avatar-uploader" text="上传" v-model="model.img"> </j-image-upload>
          </a-form-model-item>
      </a-form-model>
    </a-spin>
    <div
      class="drawer-bootom-button"
      :style="{
        position: 'absolute',
        right: 0,
        bottom: 0,
        width: '100%',
        borderTop: '1px solid #e9e9e9',
        padding: '10px 16px',
        background: '#fff',
        textAlign: 'right',
        zIndex: 1,
      }"
    >
      <a-button type="primary" @click="handleCancel">取消</a-button>
      <a-button type="primary" @click="handleOk" style="margin-left: 24px">确定</a-button>
    </div>
  </a-drawer>
</template>

<script>
import { httpAction } from '@api/manage'
import { ACCESS_TOKEN } from '@/store/mutation-types'
import moment from 'moment'
import { DEPART, USER_CODE } from '@/store/mutation-types'
import Vue from 'vue'
const levelColorMapping = {
  极高: '#f84a25',
  高: '#d29943',
  较高: '#edff72',
  较低: '#81d9f9',
  低: '#ffffff',
}
export default {
  name: 'ThresholdModal',
  data() {
    return {
      checkOptions: [
        { label: '极高', value: '极高' },
        { label: '高', value: '高' },
        { label: '较高', value: '较高' },
        { label: '较低', value: '较低' },
        { label: '低', value: '低' },
      ],
      levelColor: '#fff',
      confirmLoading: false,
      visible: false,
      model: {
        level:[]
      },
      validatorRules: {
        tittle: [{ required: true, message: '请填写' }],
        digest: [{ required: true, message: '请填写' }],
        level: [{ required: true, message: '请选择' }],
        des: [{ required: true, message: '请填写' }],
        img: [{ required: true, message: '请上传' }],
      },
      url: {
        add: '/fgfws-factor-module/tedFireNotice/tedFireNotice/add',
        edit: '/fgfws-factor-module/tedFireNotice/tedFireNotice/edit',
      },
    }
  },
  methods: {
    changeType(type){
      if(this.model.level.indexOf(type)>-1){
        let num = this.model.level.indexOf(type)
        this.model.level.splice(num,1)
        return
      }
      this.model.level.push(type)
    },
    add() {
      //初始化默认值
      this.edit({
        level:[]
      })
    },
    edit(record) {
      this.model = JSON.parse(JSON.stringify(record))
      if(this.model.level.length!=0){
        this.model.level = this.model.level.split(',')
      }else{
      }
      this.visible = true
    },
    close() {
      this.$emit('close')
      this.visible = false
      this.$refs.form.clearValidate()
    },
    handleOk() {
      const that = this
      // 触发表单验证
      this.$refs.form.validate((valid) => {
        if (valid) {
          that.confirmLoading = true
          let httpurl = ''
          let method = ''
          if (!this.model.id) {
            httpurl += this.url.add
            method = 'post'
          } else {
            httpurl += this.url.edit
            method = 'put'
          }
          let obj = JSON.parse(JSON.stringify(this.model))
          if(obj.level){
            obj.level = String(obj.level)
          }
          httpAction(httpurl, obj, method)
            .then((res) => {
              if (res.success) {
                that.$message.success(res.message)
                that.$emit('ok')
                // if (that.dituStatus) {
                //   that.$parent.init()
                // }
              } else {
                that.$message.warning(res.message)
              }
            })
            .finally(() => {
              that.confirmLoading = false
              that.close()
            })
        } else {
          return false
        }
      })
    },
    handleCancel() {
      // if (this.dituStatus) {
      //   this.$parent.init()
      // }
      this.close()
    },
  }
}
</script>

<style lang="less" scoped>
.multispan{
  display: flex;
  justify-content: space-between;
  span{
    width: 84px;
    height: 32px;
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: #f5f9fa;
    border: 1px solid #d9d9d9;
    &:hover{
    color: #0052d9;    }
  }
  .activespan{
    color: #0052d9;
    border: 1px solid #0052d9;
  }
}
/deep/ .ant-input {
  background-color: rgb(245, 249, 250);
}
.ant-form-item {
  margin-bottom: 12px;
}
.ant-radio-group {
  width: 100%;
  justify-content: space-between;
  display: flex;
  .ant-radio-button-wrapper {
    padding: 0 28px;
    border-radius: 0;
    background-color: rgb(245, 249, 250);
    text-align: center;
  }
}

/deep/.ant-drawer-body {
  padding: 0;
}

/deep/ .ant-select-selection--single {
  background: rgb(245, 249, 250);
}
.formsty {
  padding: 0 24px;
}
.firedetail-title {
  background-color: rgb(245, 249, 250);
  font-size: 16px;
  font-weight: 700;
  padding: 8px 16px;
  margin-bottom: 12px;
  &:before {
    content: '';
    display: inline-block;
    width: 3px;
    height: 16px;
    background-color: #0052d9;
    margin-right: 8px;
  }
}
</style>