<template>
    <div style="height: 100%;width: 100%;">
        <div class="djyb_header">
            <a-spin :spinning="confirmLoading">
                <a-form-model ref="form" :model="model" :rules="validatorRules" labelAlign="left">
                    <div class="djyb_header_box">
                        <a-col :span="12">
                            <a-form-model-item label="标题" :labelCol="labelCol" :wrapperCol="wrapperCol" prop="tittle">
                                <a-input :allowClear='true' placeholder="请输入标题" v-model="model.tittle"/>
                            </a-form-model-item>
                        </a-col>
                        <a-col :span="12">
                            <a-form-model-item label="选择部门" :labelCol=" { xs: { span: 24 },sm: { span: 4 } }" :wrapperCol="wrapperCol" prop="sysOrgCode">
                                <j-select-depart
                                        :allowClear='true'
                                        customReturnField="orgCode"
                                        placeholder="请选择部门"
                                        v-model="model.sysOrgCode"
                                        :multi="false"
                                />
                            </a-form-model-item>
                        </a-col>
                    </div>

                    <div class="djyb_header_xian"></div>
                    <div class="djyb_header_box djyb_header_editor" >
                        <a-col :span="24">
                            <a-form-model-item class="formsty" prop="digest">
                                <j-editor v-model="model.digest" :heights="'100%'"/>
                            </a-form-model-item>
                        </a-col>
                    </div>
                </a-form-model>
            </a-spin>
        </div>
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
                textAlign: 'center',
                zIndex: 1,
              }"
        >
            <span  class="djyb-colse" @click="setLocalBtn">保存为草稿</span>
            <span @click="handleOk" style="margin-left: 24px" class="djyb-submit">发布</span>
        </div>
    </div>
</template>

<script>
  import { getAction, httpAction } from '@api/manage'
  import { ACCESS_TOKEN } from '@/store/mutation-types'
  import { DEPART, USER_CODE } from '@/store/mutation-types'
  import Vue from 'vue'

  export default {
    name: 'qsyc',
    data() {
      return {
        formLayout: 'horizontal',
        model: {},
        loading: false,
        confirmLoading: false,
        validatorRules: {
          tittle: [{ required: true, message: '请填写标题' }],
          sysOrgCode: [{ required: true, message: '请选择部门' }],
          levelRisk: [{ required: true, message: '请选择预险等级' }],
          digest: [{ required: true, message: '请输入内容' }],
        },
        labelCol: {
          xs: { span: 24 },
          sm: { span: 4 }
        },
        wrapperCol: {
          xs: { span: 24 },
          sm: { span: 18 }
        },
        url: {
          fileUpload: window._CONFIG['domianURL'] + '/fgfws-file/sys/file/upload',
          add: '/fgfws-factor-module/tedTrendPrediction/tedTrendPrediction/add',
        }
      }
    },
    mounted() {
      if(localStorage.getItem('quycRichTextContent')){
        let savedContent = localStorage.getItem('quycRichTextContent');
        this.model = JSON.parse(savedContent)
      }

    },
    methods:{
      //保存为草稿
      setLocalBtn(){
        let richTextContent = JSON.stringify(this.model);
        localStorage.setItem('quycRichTextContent', richTextContent);
        this.$message.success('保存成功')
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
                  if(localStorage.getItem('quycRichTextContent')){
                    localStorage.removeItem('quycRichTextContent')
                  }
                  that.model = {};
                } else {
                  that.$message.warning(res.message)
                }
              })
              .finally(() => {
                that.confirmLoading = false

              })
          } else {
            return false
          }
        })
      },
    }
  }
</script>

<style scoped lang="less">
    @import '~@assets/less/common.less';

    .table-page-search-wrapper {
        margin-top: 16px;
    }

    .djyb_header {
        height: calc(100% - 52px);
        width: 100%;
        overflow: hidden;
        .ant-spin-nested-loading{
            height: 100%;
            width: 100%;

        }
        /deep/.ant-spin-container{
            height: 100%;
            width: 100%;
        }
        .ant-form{
            height: 100%;
            width: 100%;
        }
        .djyb_header_box{
            width: 100%;
            overflow: hidden;
            padding: 20px;
            padding-bottom: 0;
            .ant-radio-group{
                display: flex;
                align-items: center;
                justify-content: left;
                .djyb_aradio{
                    width: 105px;
                    height: 30px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin-right: 15px;
                }
            }
        }
        .djyb_header_editor{
            padding-top: 0px;
            width: calc(100% - 221px - 221px);
            height: calc(100% - 110px);
            margin-left: 221px;
            padding-bottom: 0;
            .ant-col{
                height: 100%;
                width: 100%;
                .formsty{
                    height: 100%;
                    width: 100%;
                    /deep/.ant-col{
                        height: 100%;
                        width: 100%;

                    }
                    /deep/.ant-form-item-control{
                        height: 100%!important;
                        width: 100%!important;

                    }

                }
                /deep/.ant-form-item-children{
                    height: 100%;
                    width: 100%;
                    display: block;
                    .tinymce-editor{
                        height: 100%;
                        width: 100%;
                        .tox{
                            height: 100%;
                            width: 100%;
                        }
                    }
                }
            }
        }
        .djyb_header_xian{
            width: 100%;
            height: 1px;
            background: rgba(196,196,196,.5);
        }


    }
    .drawer-bootom-button{
        >span{
            display: inline-block;
        }
        .djyb-colse{
            box-sizing: border-box;
            border: 1px solid rgb(0, 82, 217);
            width: 82px;
            height: 35px;
            line-height: 35px;
            color: rgb(0, 82, 217);
            font-size: 13px;
            font-weight: 400;
            cursor: pointer;
        }
        .djyb-submit{
            width: 66px;
            height: 35px;
            background: rgb(0, 82, 217);
            line-height: 35px;
            color: rgb(255, 255, 255);
            font-size: 13px;
            font-weight: 400;
            cursor: pointer;
        }
    }

</style>
