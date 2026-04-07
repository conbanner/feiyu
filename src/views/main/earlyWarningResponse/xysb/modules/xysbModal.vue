<template>
    <a-drawer
            title="响应上报"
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
                <a-row>
                    <div class="firedetail-title">关联响应预警</div>
                </a-row>
                <a-row style="padding: 0 24px">响应预警</a-row>
                <a-row style="padding: 0 24px">
                    <a-form-model-item class="labless formsty" prop="type">
                        <a-radio-group class="radiogroup" v-model="model.type" @change="activeTypeChange">
                            <a-radio-button  value="预警信号"> 预警信号 </a-radio-button>
<!--                            <a-radio-button  value="等级预报"> 等级预报 </a-radio-button>-->
                        </a-radio-group>
                    </a-form-model-item>
                </a-row>
<!--                <a-row style="padding: 0 24px">关联发布事件</a-row>-->
<!--                <a-row style="padding: 0 24px" v-if="model.type == '预警信号'">-->
<!--                    <a-col :span="24">-->
<!--                        <a-form-model-item class="labless" prop="eventId">-->
<!--                            <a-select-->
<!--                                    style="width: 100%"-->
<!--                                    placeholder="选择发布事件"-->
<!--                                    v-model="model.eventId"-->
<!--                            >-->
<!--                                <a-select-option  v-for="(items,index) in fabuData" :value="items.id" :key="index" >-->
<!--                                    {{items.name}}-->
<!--                                </a-select-option>-->
<!--                            </a-select>-->
<!--                        </a-form-model-item>-->
<!--                    </a-col>-->
<!--                </a-row>-->
<!--                <a-row style="padding: 0 24px" v-else>-->
<!--                    <a-col :span="24">-->
<!--                        <a-form-model-item class="labless" prop="eventId">-->
<!--                            <a-select-->
<!--                                    style="width: 100%"-->
<!--                                    placeholder="选择发布事件"-->
<!--                                    v-model="model.eventId"-->
<!--                            >-->
<!--                                <a-select-option  v-for="(items,index) in fabuData" :value="items.id" :key="index" >-->
<!--                                    {{items.tittle}}-->
<!--                                </a-select-option>-->
<!--                            </a-select>-->
<!--                        </a-form-model-item>-->
<!--                    </a-col>-->
<!--                </a-row>-->
                <div class="firedetail-title">响应情况填写</div>
                <a-row style="padding: 0 24px;margin-bottom: 8px">响应类型(可多选)</a-row>
                <a-row style="padding: 0 24px">
                    <a-form-model-item class="labless" prop="responseType">
                        <div class="multispan">
                          <span
                                  v-for="item in xyTypeList"
                                  @click="changeType(item.typeName)"
                                  :class="model.responseType.indexOf(item.typeName) >= 0 ? 'activespan' : ''"
                                  :key="item.typeName"
                          >{{ item.typeName }}</span>
                        </div>
                    </a-form-model-item>
                </a-row>
                <a-row style="padding: 0 24px">响应标题</a-row>
                <a-row style="padding: 0 24px">
                    <a-col :span="24">
                        <a-col :span="20">
                            <a-form-model-item class="labless" prop="title">
                                <a-input class="input-css" placeholder="请输入响应标题" v-model="model.title"></a-input>
                            </a-form-model-item>
                        </a-col>
                    </a-col>
                </a-row>
<!--                <a-row style="padding: 0 24px">响应时间</a-row>-->
<!--                <a-row style="padding: 0 24px">-->
<!--                    <a-form-model-item class="labless">-->
<!--                        <a-range-picker-->
<!--                                class="rangestyle"-->
<!--                                ref="mydatearr"-->
<!--                                v-model="datearr"-->
<!--                                format="YYYY-MM-DD HH:mm:ss"-->
<!--                                valueFormat="YYYY-MM-DD HH:mm:ss"-->
<!--                                @change="onChange"-->
<!--                        />-->
<!--                    </a-form-model-item>-->
<!--                </a-row>-->
                <a-row style="padding: 0 24px">响应描述</a-row>
                <a-row style="padding: 0 24px">
                    <a-col :span="24">
                        <a-form-model-item >
                            <a-textarea placeholder="请输入响应描述" v-model="model.content" />
                        </a-form-model-item>
                    </a-col>
                </a-row>
                <div class="firedetail-title">上传附件(支持PDF/JPG/PNG/XLS/DOCX)</div>
                <a-form-model-item class="labless formsty" prop="fileName">
                    <j-upload class="avatar-uploader" text="上传" v-model="model.file"> </j-upload>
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
            <a-button type="primary" @click="handleCancel" :disabled="disableSubmit">取消</a-button>
            <a-button type="primary" @click="handleOk" style="margin-left: 24px" :disabled="disableSubmit">确定</a-button>
        </div>
    </a-drawer>
</template>

<script>
  import { getAction, getFileAccessHttpUrl } from '@api/manage'
  import { httpAction } from '@api/manage'
  import { ACCESS_TOKEN } from '@/store/mutation-types'
  import moment from 'moment'
  import { DEPART, USER_CODE,USER_INFO } from '@/store/mutation-types'
  import Vue from 'vue'
  export default {
    name: 'xysbModal',
    props: {

    },
    components: {

    },
    data() {
      return {
        disableSubmit:false,
        title: '填报详情',
        visible: false,
        typeList:[],
        model: {
          responseType:[]
        },
        headers: { 'X-Access-Token': Vue.ls.get(ACCESS_TOKEN) },
        previewVisible: false,
        previewImage: '',
        fileList: [],
        loading: false,
        imageUrl: null,
        confirmLoading: false,
        uploadLoading: false,
        datearr: [],
        validatorRules: {
          type: [{ required: true, message: '请选择响应预警' }],
          eventId: [{ required: true, message: '请关联发布事件' }],
          responseType: [{ required: true, message: '请选择' }],
          datearr: [{ required: true, message: '请选择' }],
          title: [{ required: true, message: '请输入响应标题' }],
        },
        url: {
          fileUpload: window._CONFIG['domianURL'] + '/fgfws-file/sys/file/upload',
          add: '/fgfws-factor-module/responseReport/add',
          edit: '/fgfws-factor-module/responseReport/edit',
        },
        fabuData:[],
        xyTypeList:[]
      }
    },
    computed: {
      uploadAction: function () {
        return this.url.fileUpload
      },
      responseTypeArr() {
        return this.model.responseType.split(',')
      },
      formDisabled() {
        return this.disabled
      }
    },
    watch:{
      'model.type'(newVal, oldVal) {
        //this.getGlsj(newVal)
      },
    },
    created() {
      //备份model原始值
      this.modelDefault = JSON.parse(JSON.stringify({ type:'预警信号',responseType:'' }));
      this.getxyTepe()
    },
    methods: {
      onChange(a, b, c) {
        this.model.startTime = b[0]
        this.model.endTime = b[1]
      },
      //获取响应类型
      getxyTepe(){
        getAction('/fgfws-factor-module/responseType/list',{pageSize:1000,pageNo:1}).then((res) => {
          if(res.success){
            if(res.result){
              this.xyTypeList = res.result.records;
              this.xyTypeList.map( item =>{
                item.ischeck = false;
              })
            }
          }
        })
      },
      activeTypeChange(a){
        this.model.type = a.target.value
        console.log(this.model.eventId)
        if(this.model.eventId){
          this.model.eventId = undefined
        }
      },
      //获取关联事件
      getGlsj(item){
        let url = '';
        if(item == '预警信号'){
          url = '/fgfws-factor-module/warningSignal/warningSignal/queryList'
        }else{
          url = '/fgfws-factor-module/tedFireNotice/tedFireNotice/queryList'
        }
        getAction(url,{sysOrgCode:Vue.ls.get(USER_INFO).orgCode}).then((res) => {
          if(res.success){
            if(res.result){
              this.fabuData = res.result
            }
          }
        })
      },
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
        this.datearr.push(this.model.startTime, this.model.endTime)
        if (this.model.responseType) {
          this.model.responseType = this.model.responseType.split(',')
        } else {
          this.model.responseType = []
        }
        if(!this.model.sysOrgCode){
          this.model.sysOrgCode = Vue.ls.get(USER_INFO).orgCode
        }
        this.visible = true
      },
      close() {
        this.$emit('close')
        this.datearr = []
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
            if (obj.responseType) {
              obj.responseType = String(obj.responseType)
            }
            httpAction(httpurl, obj, method)
              .then((res) => {
                if (res.success) {
                  that.$message.success(res.message)
                  that.datearr = []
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
      changeType(type) {
        if (this.model.responseType.indexOf(type) > -1) {
          let num = this.model.responseType.indexOf(type)
          this.model.responseType.splice(num, 1)
          return
        }
        this.model.responseType.push(type)
      },
    },
  }
</script>

<style lang="less" scoped>
    .xylx-box{
        width: 100%;
        display: flex;
        flex-wrap: wrap;
        justify-content: flex-start;
        padding: 10px 0px;
        .xylx-box-box{
            padding: 14px 20px;
            background: rgba(0, 82, 217, 0.1);
            color: rgb(0, 82, 217);
            font-size: 13px;
            border: 2px solid rgba(0, 82, 217,0);
            cursor: pointer;
            margin-right: 10px;
            margin-bottom: 10px;
            line-height: 0;
        }
        .xylx-box-box-active{
            border: 2px solid rgba(0, 82, 217,1);
        }
    }
    .formsty {
        padding: 0 24px;
        /deep/ .ant-radio-button-wrapper{
            padding: 0 20px !important;
        }
    }
    .multispan {
        display: flex;
        justify-content: flex-start;
        flex-wrap: wrap;
        span {
            display: block;
            line-height: 0;
            margin-right: 10px;
            margin-bottom: 10px;
            padding: 14px 20px;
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
        .ant-radio-button-wrapper {
            margin-right: 16px;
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
