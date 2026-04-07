<template>
    <div style="height: 100%; width: 100%">
        <div class="djyb_header">
            <a-spin :spinning="confirmLoading">
                <a-form-model ref="form" :model="model" :rules="validatorRules" labelAlign="left">
                    <div class="djyb_header_box">
                        <a-row>


                            <a-col :span="12">
                                <a-form-model-item label="标题" :labelCol="labelCol" :wrapperCol="wrapperCol" prop="name">
                                    <a-input :allowClear="true" placeholder="请输入标题" v-model="model.name" />
                                </a-form-model-item>
                            </a-col>
                            <a-col :span="12">
                                <a-form-model-item
                                        label="选择部门"
                                        :labelCol="{ xs: { span: 24 }, sm: { span: 4 } }"
                                        :wrapperCol="wrapperCol"
                                        prop="sysOrgCode"
                                >
                                    <j-select-depart
                                            :allowClear="true"
                                            customReturnField="orgCode"
                                            placeholder="请选择部门"
                                            v-model="model.sysOrgCode"
                                            :multi="false"
                                    />
                                </a-form-model-item>
                            </a-col>
                            <a-col :span="12">
                                <a-form-model-item
                                        label="生效时间"
                                        :labelCol="{ xs: { span: 24 }, sm: { span: 4 } }"
                                        :wrapperCol="wrapperCol"
                                        prop="startTime"
                                >
                                    <j-date
                                            :show-time="{ defaultValue: moment('00:00', 'mm:ss'),format: 'HH' }"
                                            dateFormat="YYYY-MM-DD HH:mm:ss"
                                            placeholder="请选择开始日期"
                                            class="query-group-cust"
                                            v-model="model.startTime"
                                    ></j-date>
                                    <span class="query-group-split-cust"></span>
                                    <j-date
                                            :show-time="{ defaultValue: moment('00:00', 'mm:ss') ,format: 'HH'}"
                                            dateFormat="YYYY-MM-DD HH:mm:ss"
                                            placeholder="请选择结束日期"
                                            class="query-group-cust"
                                            v-model="model.endTime"
                                    ></j-date>
                                </a-form-model-item>
                            </a-col>
                            <a-col :span="12">
                                <a-form-model-item label="预警信号" :labelCol="labelCol" :wrapperCol="wrapperCol" prop="grade">
                                    <a-radio-group v-model="model.grade">
                                        <a-radio-button value="3" class="djyb_aradio"> 橙色预警 </a-radio-button>
                                        <a-radio-button value="4" class="djyb_aradio"> 红色预警 </a-radio-button>
                                    </a-radio-group>
                                </a-form-model-item>
                            </a-col>
                          <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="name"  style="display: none">
                            <a-input :allowClear="true" placeholder="时间点" v-model="model.pointHour" />
                          </a-form-model-item>
                        </a-row>
                    </div>

                    <div class="djyb_header_xian"></div>
                    <div class="djyb_header_box djyb_header_editor">
                        <a-col :span="24">
                            <a-form-model-item class="formsty" prop="warningDes">
                                <j-editor v-model="model.warningDes" :heights="'100%'" />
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
            <span class="djyb-colse" @click="setLocalBtn">保存为草稿</span>
            <span @click="handleOk" style="margin-left: 24px" class="djyb-submit">发布</span>
        </div>
    </div>
</template>

<script>
  import { getAction, httpAction } from '@api/manage'
  import { ACCESS_TOKEN } from '@/store/mutation-types'
  import { DEPART, USER_CODE } from '@/store/mutation-types'
  import Vue from 'vue'
  import moment from 'moment'

  export default {
    name: 'yjxh',
    data() {
      return {
        formLayout: 'horizontal',
        model: {
          pointHour:  moment().format('HH'),
        },
        loading: false,
        confirmLoading: false,
        validatorRules: {
          // startTime: [{ required: true, message: '请选择生效时间' }],
          name: [{ required: true, message: '请填写标题' }],
          sysOrgCode: [{ required: true, message: '请选择部门' }],
          grade: [{ required: true, message: '请选择预险等级' }],
          warningDes: [{ required: true, message: '请输入内容' }],
        },
        labelCol: {
          xs: { span: 24 },
          sm: { span: 4 },
        },
        wrapperCol: {
          xs: { span: 24 },
          sm: { span: 18 },
        },
        url: {
          fileUpload: window._CONFIG['domianURL'] + '/fgfws-file/sys/file/upload',
          add: '/fgfws-factor-module/warningSignal/warningSignal/add',
        },
      }
    },
    created() {},
    mounted() {
      if (localStorage.getItem('yjxhRichTextContent')) {
        let savedContent = localStorage.getItem('yjxhRichTextContent')
        this.model = JSON.parse(savedContent)
      }
    },
    methods: {
      moment,
      //保存为草稿
      setLocalBtn() {
        let richTextContent = JSON.stringify(this.model)
        localStorage.setItem('yjxhRichTextContent', richTextContent)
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
                  if (localStorage.getItem('yjxhRichTextContent')) {
                    localStorage.removeItem('yjxhRichTextContent')
                  }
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
    },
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
        .ant-spin-nested-loading {
            height: 100%;
            width: 100%;
        }
        /deep/.ant-spin-container {
            height: 100%;
            width: 100%;
        }
        .ant-form {
            height: 100%;
            width: 100%;
        }
        .djyb_header_box {
            width: 100%;
            // overflow: hidden;
            padding: 20px;
            padding-bottom: 0;
            .ant-radio-group {
                display: flex;
                align-items: center;
                justify-content: left;
                .djyb_aradio {
                    width: 105px;
                    height: 30px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin-right: 15px;
                }
            }
        }
        .djyb_header_editor {
            padding-top: 0px;
            width: calc(100% - 221px - 221px);
            height: calc(100% - 173px);
            margin-left: 221px;
            padding-bottom: 0;
            .ant-col {
                height: 100%;
                width: 100%;
                .formsty {
                    height: 100%;
                    width: 100%;
                    /deep/.ant-col {
                        height: 100%;
                        width: 100%;
                    }
                    /deep/.ant-form-item-control {
                        height: 100% !important;
                        width: 100% !important;
                    }
                }
                /deep/.ant-form-item-children {
                    height: 100%;
                    width: 100%;
                    display: block;
                    .tinymce-editor {
                        height: 100%;
                        width: 100%;
                        .tox {
                            height: 100%;
                            width: 100%;
                        }
                    }
                }
            }
        }
        .djyb_header_xian {
            width: 100%;
            height: 1px;
            background: rgba(196, 196, 196, 0.5);
        }
    }
    .drawer-bootom-button {
        > span {
            display: inline-block;
        }
        .djyb-colse {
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
        .djyb-submit {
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
