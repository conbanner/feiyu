<template>
  <j-modal
    :title="title"
    :width="800"
    :visible="visible"
    :confirmLoading="confirmLoading"
    switchFullscreen
    @ok="handleOk"
    @cancel="handleCancel"
    cancelText="关闭">
    
    <a-spin :spinning="confirmLoading">
      <a-form-model ref="form" :model="model" :rules="validatorRules">
      
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="apiName" label="接口名称">
          <a-input placeholder="请输入接口名称" v-model="model.apiName" />
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="externalUnit" label="对外单位（客户/合作方名称）">
          <a-input placeholder="请输入对外单位（客户/合作方名称）" v-model="model.externalUnit" />
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="callCount" label="调用次数（默认0）">
          <a-input-number v-model="model.callCount"/>
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="remark" label="备注信息">
          <a-input placeholder="请输入备注信息" v-model="model.remark" />
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="apiEndpoint" label="接口地址">
          <a-input placeholder="请输入接口地址" v-model="model.apiEndpoint" />
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="status" label="状态（1启用 0停用）">
          <a-input placeholder="请输入状态（1启用 0停用）" v-model="model.status" />
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="inOut" label="进出方向(0 调用数据,1添加数据)">
          <a-input placeholder="请输入进出方向(0 调用数据,1添加数据)" v-model="model.inOut" />
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="createdAt" label="创建时间">
          <a-date-picker showTime valueFormat='YYYY-MM-DD HH:mm:ss' v-model="model.createdAt" />
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="updatedAt" label="更新时间">
          <a-date-picker showTime valueFormat='YYYY-MM-DD HH:mm:ss' v-model="model.updatedAt" />
        </a-form-model-item>
		
      </a-form-model>
    </a-spin>
  </j-modal>
</template>

<script>
  import { httpAction } from '@/api/manage'
  import moment from "moment"

  export default {
    name: "ExternalApiCallsModal",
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
        apiName:[{ required: true, message: '请输入接口名称!' }],
        externalUnit:[{ required: true, message: '请输入对外单位（客户/合作方名称）!' }],
        callCount:[{ required: true, message: '请输入调用次数（默认0）!' }],
        apiEndpoint:[{ required: true, message: '请输入接口地址!' }],
        status:[{ required: true, message: '请输入状态（1启用 0停用）!' }],
        createdAt:[{ required: true, message: '请输入创建时间!' }],
        updatedAt:[{ required: true, message: '请输入更新时间!' }],
        },
        url: {
          add: "/externalApiCalls/externalApiCalls/add",
          edit: "/externalApiCalls/externalApiCalls/edit",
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

</style>