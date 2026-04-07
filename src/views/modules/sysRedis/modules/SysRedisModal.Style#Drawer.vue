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
      
<!--        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="cacheKey" label="缓存key">-->
<!--          <a-input placeholder="请输入缓存key" v-model="model.cacheKey" />-->
<!--        </a-form-model-item>-->
<!--        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="cacheValue" label="缓存value">-->
<!--          <a-input placeholder="请输入缓存value" v-model="model.cacheValue" />-->
<!--        </a-form-model-item>-->

        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="userName" label="关联用户姓名">
          <a-input placeholder="请输入关联用户姓名" v-model="model.userName" disabled="true"/>
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="userPhone" label="关联手机号">
          <a-input placeholder="请输入关联手机号" v-model="model.userPhone" disabled="true"/>
        </a-form-model-item>
<!--        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="ip" label="ip">-->
<!--          <a-input placeholder="请输入ip" v-model="model.ip" />-->
<!--        </a-form-model-item>-->
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="initialize" label="是否初始持久化">
          <!--          <a-input placeholder="请输入是否初始持久化" v-model="model.initialize" />-->
          <a-switch v-model="model.initialize" />
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="affirm" label="是否确认">
<!--          <a-input placeholder="请输入是否确认" v-model="model.affirm" />-->
          <a-switch v-model="model.affirm" />
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="del" label="是否删除(目前没有页面，置为true程序重启时会删除)">
<!--          <a-input placeholder="请输入是否删除(目前没有页面，置为true程序重启时会删除)" v-model="model.del" />-->
          <a-switch v-model="model.del" />
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="affirmName" label="确认人用户名">
          <a-input placeholder="请输入确认人用户名" v-model="model.affirmName" disabled="true"/>
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="remark" label="备注">
          <a-input placeholder="请输入备注" v-model="model.remark" />
        </a-form-model-item>
		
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

  export default {
    name: "SysRedisModal",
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
        },
        url: {
          add: "/fgfws-factor-module/sysRedis/sysRedis/add",
          edit: "/fgfws-factor-module/sysRedis/sysRedis/edit",
        },
      }
    },
    created () {
    },
    methods: {
      add () {
        //初始化默认值
        this.edit({});
      },
      edit (record) {
        this.model = Object.assign({}, record);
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