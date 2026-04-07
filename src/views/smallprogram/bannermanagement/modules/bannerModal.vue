<template>
  <a-drawer
    title="新增轮播图"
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
  <div class="firedetail-title"><span>新增轮播图</span></div>
    <a-spin :spinning="confirmLoading">
      <a-form-model
        ref="form"
        :model="model"
        layout="vertical"
        :rules="validatorRules">
        <a-form-model-item class="labless formsty" prop="bannerName" label="轮播图名称">
          <a-input v-model="model.bannerName" placeholder="请填写"></a-input>
        </a-form-model-item>
        <a-form-model-item class="labless formsty" prop="ranking" label="排序">
          <a-input v-model="model.ranking" placeholder="请填写"></a-input>
        </a-form-model-item>
          <a-form-model-item class="labless formsty" prop="des" label="内容">
              <j-editor v-model="model.des" />
          </a-form-model-item>
        <div class="firedetail-title">上传图片(支持JPG/PNG,尺寸340*116px)</div>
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
export default {
  name: 'BannerdModal',
  data() {
    return {
      confirmLoading: false,
      visible: false,
      model: {},
      validatorRules: {
        img: [{ required: true, message: '请上传' }],
        bannerName: [{ required: true, message: '请填写' }],
        ranking: [{ required: true, pattern: /^[0-9]*$/, message: '请输入数字', trigger: 'change' }],
        des: [{ required: true, message: '请填写' }],
      },
      url: {
        add: '/fgfws-factor-module/tedFireBanner/tedFireBanner/add',
        edit: '/fgfws-factor-module/tedFireBanner/tedFireBanner/edit',
      },
    }
  },
  methods: {
    add() {
      //初始化默认值
      this.edit({})
    },
    edit(record) {
      this.model = Object.assign({}, record)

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
          httpAction(httpurl, this.model, method)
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
.firedetail-titles {
  background-color: rgb(245, 249, 250);
  font-size: 16px;
  font-weight: 700;
  padding: 8px 0px;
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
