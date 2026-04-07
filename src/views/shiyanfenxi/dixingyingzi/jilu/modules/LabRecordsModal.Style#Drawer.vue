<template>
  <a-drawer
      :title="title"
      :width="800"
      placement="right"
      :closable="false"
      @close="close"
      :visible="visible">

    <a-spin :spinning="confirmLoading">
      <a-form-model ref="form" :model="model" :rules="validatorRules">
      
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="dataType" label="类型,1:坡度,2:光照">
<!--          <a-input placeholder="请输入类型,1:坡度,2:光照" v-model="model.dataType" />-->
          <a-radio-group v-model="model.dataType" >
            <a-radio :value="1">坡度</a-radio>
            <a-radio :value="2">光照</a-radio>
          </a-radio-group>
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol"  label="实验开始时间~结束时间">
        <a-range-picker
          showTime
          :showTime="{ format: 'HH:mm:ss' }"
          format="YYYY-MM-DD HH:mm:ss"
          @change="changeTime"/>
        </a-form-model-item>
        <a-form-model-item hidden="true" prop="timeStart" label="实验开始时间">
          <a-date-picker showTime valueFormat='YYYY-MM-DD HH:mm:ss' v-model="model.timeStart" />
        </a-form-model-item>
        <a-form-model-item hidden="true" prop="timeEnd" label="实验结束时间">
          <a-date-picker showTime valueFormat='YYYY-MM-DD HH:mm:ss' v-model="model.timeEnd" />
        </a-form-model-item>
<!--        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="realname" label="操作人姓名">-->
<!--          <a-input placeholder="请输入操作人姓名" v-model="model.realname" />-->
<!--        </a-form-model-item>-->
		
      </a-form-model>
    </a-spin>

    <div class="drawer-bootom-button">
      <a-button type="primary" @click="handleOk">确定</a-button>
      <a-button type="primary" @click="handleCancel">取消</a-button>
    </div>
  </a-drawer>
</template>

<script>
  import { httpAction } from '@/api/manage'
  import moment from "moment"
  import Vue from 'vue'
  import { USER_INFO } from '@/store/mutation-types'

  export default {
    name: "LabRecordsModal",
    data () {
      return {
        title:"操作",
        visible: false,
        model: {},
        labelCol: {
          xs: { span: 24 },
          sm: { span: 5 },
        },
        wrapperCol: {
          xs: { span: 24 },
          sm: { span: 16 },
        },

        confirmLoading: false,
        validatorRules:{
        dataType:[{ required: true, message: '请输入类型,1:坡度,2:光照!' }],
        timeStart:[{ required: true, message: '请输入实验开始时间!' }],
        timeEnd:[{ required: true, message: '请输入实验结束时间!' }],
        },
        url: {
          add: "/fgfws-factor-module/labRecords/labRecords/add",
          edit: "/fgfws-factor-module/labRecords/labRecords/edit",
        },
      }
    },
    created () {
    },
    methods: {
      changeTime(dates, dateStrings) {
        // console.log('Moment对象:', dates);
        // console.log('格式化后的字符串:', dateStrings);
        this.model.timeStart = dateStrings[0]
        this.model.timeEnd = dateStrings[1]
        console.log('timeStart:', this.model.timeStart);
        console.log('timeEnd:', this.model.timeEnd);
        // dateStrings 已经是 ["2025-09-07 08-36-22", "2025-10-14 08-36-22"] 格式
      },
      add () {
        //初始化默认值
        this.edit({});
      },
      edit (record) {
        this.model = Object.assign({}, record);
        this.model.realname = Vue.ls.get(USER_INFO).realname;
        this.visible = true;
      },
      close () {
        this.$emit('close');
        this.visible = false;
        this.$refs.form.clearValidate();
      },
      handleOk () {
        const that = this;
        // 触发表单验证
        this.$refs.form.validate(valid => {
          if (valid) {
            that.confirmLoading = true;
            let httpurl = '';
            let method = '';
            if(!this.model.id){
              httpurl+=this.url.add;
              method = 'post';
            }else{
              httpurl+=this.url.edit;
               method = 'put';
            }
            httpAction(httpurl,this.model,method).then((res)=>{
              if(res.success){
                that.$message.success(res.message);
                that.$emit('ok');
              }else{
                that.$message.warning(res.message);
              }
            }).finally(() => {
              that.confirmLoading = false;
              that.close();
            })
          }else{
            return false;
         }
        })
      },
      handleCancel () {
        this.close()
      },


    }
  }
</script>

<style lang="less" scoped>
  /**Button按钮间距*/
  .ant-btn {
    margin-left: 30px;
    margin-bottom: 30px;
    float: right;
  }
 /**抽屉按钮样式*/
  .drawer-bootom-button {
    position: absolute;
    bottom: -8px;
    width: 100%;
    border-top: 1px solid #e8e8e8;
    padding: 10px 16px;
    text-align: right;
    left: 0;
    background: #fff;
    border-radius: 0 0 2px 2px;
  }
</style>