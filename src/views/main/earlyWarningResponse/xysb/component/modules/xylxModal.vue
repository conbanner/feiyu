<template>
    <a-drawer
            title="响应类型"
            :width="528"
            :visible="visible"
            :confirmLoading="confirmLoading"
            @close="handleCancel"
            switchFullscreen
            @ok="handleOk"
            @cancel="handleCancel"
            cancelText="关闭"
    >
        <a-spin :spinning="confirmLoading">
                <a-form-model ref="form" :model="model" :rules="validatorRules" >
                    <a-col>
                        <a-row>
                            <a-row>
                                <div class="firedetail-title">响应描述</div>
                            </a-row>
                            <a-row style="padding: 0 24px">响应类型名称</a-row>
                            <a-row style="padding: 0 24px">
                                <a-col :span="24">
                                    <a-col :span="20">
                                        <a-form-model-item class="labless" prop="typeName">
                                            <a-input class="input-css" placeholder="请输入响应类型名称" v-model="model.typeName"></a-input>
                                        </a-form-model-item>
                                    </a-col>
                                </a-col>
                            </a-row>
                            <a-row style="padding: 0 24px">响应类容描述</a-row>
                            <a-row style="padding: 0 24px">
                                <a-col :span="24">
                                    <a-form-model-item >
                                        <a-textarea placeholder="请输入响应类容描述" v-model="model.content" />
                                    </a-form-model-item>
                                </a-col>
                            </a-row>
                        </a-row>
                        <a-row>
                            <a-row>
                                <div class="firedetail-title">关联角色</div>
                            </a-row>
                            <a-row style="padding: 0 24px">选择关联角色（多选）</a-row>
                            <a-row style="padding: 0 24px">
                                <a-form-model-item class="labless" prop="relatedRole">
                                    <a-select
                                            mode="multiple"
                                            style="width: 100%"
                                            placeholder="选择关联角色"
                                            v-model="model.relatedRole"
                                    >
                                        <a-select-option :value="item.roleName" v-for="(item,index) in sysRoleData" :key="index">
                                            {{item.roleName}}
                                        </a-select-option>
                                    </a-select>
                                </a-form-model-item>
                            </a-row>
                        </a-row>
                    </a-col>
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
            <a-button type="primary" @click="handleCancel" :disabled="disableSubmit">取消</a-button>
            <a-button type="primary" @click="handleOk" style="margin-left: 24px" :disabled="disableSubmit">确定</a-button>
        </div>
    </a-drawer>
</template>

<script>
  import { httpAction } from '@api/manage'
  import { ACCESS_TOKEN } from '@/store/mutation-types'
  import Map from '@comp/mars-map/map.vue'
  import moment from 'moment'
  import { DEPART, USER_CODE,USER_INFO } from '@/store/mutation-types'
  import JFormContainer from '@/components/jeecg/JFormContainer'
  import JDate from '@/components/jeecg/JDate'
  import JDictSelectTag from "@/components/dict/JDictSelectTag"
  import Vue from 'vue'
  export default {
    name: 'WebFireFactorModal',
    props: {
      //表单禁用
      disabled: {
        type: Boolean,
        default: false,
        required: false,
      },
      sysRoleData:{
        type: Array,
        default: false,
        required: false,
      },
    },
    components: {
      JFormContainer,
      JDate,
      JDictSelectTag,
    },
    data() {
      return {
        disableSubmit:false,
        title: '填报详情',
        visible: false,
        model: {
          combustibleType: [],
        },
        headers: { 'X-Access-Token': Vue.ls.get(ACCESS_TOKEN) },
        previewVisible: false,
        previewImage: '',
        fileList: [],
        loading: false,
        imageUrl: null,
        confirmLoading: false,
        uploadLoading: false,
        validatorRules: {
          typeName: [{ required: true, message: '请填写响应名称' }],
          content: [{ required: true, message: '请填写内容描述' }],
          relatedRole: [{ required: true, message: '请选择角色' }],
        },
        url: {
          fileUpload: window._CONFIG['domianURL'] + '/fgfws-file/sys/file/upload',
          add: '/fgfws-factor-module/responseType/add',
          edit: '/fgfws-factor-module/responseType/edit',
        },
      }
    },
    computed: {
      uploadAction: function () {
        return this.url.fileUpload
      },
      combustibleTypeArr() {
        return this.model.combustibleType.split(',')
      },
      formDisabled() {
        return this.disabled
      }
    },
    created() {
      //备份model原始值
      this.modelDefault = JSON.parse(JSON.stringify(this.model))
    },
    methods: {
      getBase64(file) {
        return new Promise((resolve, reject) => {
          const reader = new FileReader()
          reader.readAsDataURL(file)
          reader.onload = () => resolve(reader.result)
          reader.onerror = (error) => reject(error)
        })
      },
      handleCancels() {
        this.previewVisible = false
      },
      async handlePreview(file) {
        if (!file.url && !file.preview) {
          file.preview = await getBase64(file.originFileObj)
        }
        this.previewImage = file.url || file.preview
        this.previewVisible = true
      },
      handleChange(info) {
        let fileList = [...info.fileList]

        // 限制文件列表的长度为3
        fileList = fileList.slice(-1)

        // 更新文件列表
        this.fileList = fileList

        // 处理上传结果
        // let hopeImg = this.fileList.at(-1);
        fileList.forEach((file) => {
          if (file.response && file.response.success) {
            // 上传成功
            console.log('上传成功图图', file)
            this.imageUrl = file.response.result
            this.model.img = this.imageUrl
            console.log(this.imageUrl)
          } else if (!file.response.success) {
            // 上传失败
            console.log('shibai')
          }
        })
      },
      beforeUpload(file) {
        const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png'
        if (!isJpgOrPng) {
          this.$message.error('You can only upload JPG file!')
        }
        const isLt2M = file.size / 1024 / 1024 < 2
        if (!isLt2M) {
          this.$message.error('Image must smaller than 2MB!')
        }
        return isJpgOrPng && isLt2M
      },
      add() {
        //初始化默认值
        this.edit(this.modelDefault)
      },
      edit(record) {
        this.model = Object.assign({}, record)
        if(!this.model.sysOrgCode){
          this.model.sysOrgCode = Vue.ls.get(USER_INFO).orgCode
        }
        if(this.model.relatedRole && this.model.relatedRole != ''){
          this.model.relatedRole = this.model.relatedRole.split(',')
          console.log(this.model.relatedRole)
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
              method = 'post'
            }
            let obj = JSON.parse(JSON.stringify(this.model))
            obj.relatedRole = obj.relatedRole.toString()
            httpAction(httpurl, obj, method)
              .then((res) => {
                if (res.success) {
                  that.$message.success(res.message)
                  that.$emit('ok')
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
        if (this.dituStatus) {
          this.$parent.init()
        }
        this.close()
      },
    },
  }
</script>

<style lang="less" scoped>
    .multispan {
        display: flex;
        justify-content: space-between;
        span {
            width: 84px;
            height: 32px;
            cursor: pointer;
            display: flex;
            justify-content: center;
            align-items: center;
            background-color: #f5f9fa;
            border: 1px solid #d9d9d9;
            &:hover {
                color: #0052d9;
            }
        }
        .activespan {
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
    .colorMulti很湿 {
        position: relative;
        // border: 2px solid #6ca7fc;
        &::after {
            content: '';
            position: absolute;
            top: -10px;
            right: -10px;
            border-width: 10px;
            border-style: solid;
            transform: rotate(45deg);
            border-color: transparent transparent #6ca7fc transparent;
        }
    }
    .colorMulti湿 {
        position: relative;
        // border: 2px solid #60A6A6;
        &::after {
            content: '';
            position: absolute;
            top: -10px;
            right: -10px;
            border-width: 10px;
            border-style: solid;
            transform: rotate(45deg);
            border-color: transparent transparent #60A6A6 transparent;
        }
    }
    .colorMulti一般 {
        position: relative;
        // border: 2px solid #2D5BFF;
        &::after {
            content: '';
            position: absolute;
            top: -10px;
            right: -10px;
            border-width: 10px;
            border-style: solid;
            transform: rotate(45deg);
            border-color: transparent transparent #2D5BFF transparent;
        }
    }
    .colorMulti干 {
        position: relative;
        // border: 2px solid #E9A226;
        &::after {
            content: '';
            position: absolute;
            top: -10px;
            right: -10px;
            border-width: 10px;
            border-style: solid;
            transform: rotate(45deg);
            border-color: transparent transparent #E9A226 transparent;
        }
    }
    .colorMulti很干 {
        position: relative;
        // border: 2px solid #DB0000;
        &::after {
            content: '';
            position: absolute;
            top: -10px;
            right: -10px;
            border-width: 10px;
            border-style: solid;
            transform: rotate(45deg);
            border-color: transparent transparent #DB0000 transparent;
        }
    }
    .colorMulti{
        ::v-deep{
            .ant-radio-button-wrapper-checked{
                border: 1px solid #0052D9;
            }
        }
    }
</style>
