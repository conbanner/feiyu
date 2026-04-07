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
      
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="waterId" label="编号">
          <a-input placeholder="请输入站点id" v-model="model.waterId" />
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="waterName" label="液位仪名称">
          <a-input placeholder="请输入站点名称" v-model="model.waterName" />
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="xdm" label="小地名">
          <a-input placeholder="请输入小地名" v-model="model.xdm" />
        </a-form-model-item>
<!--        <a-row><a-col>-->
<!--        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="waterWarn" label="水位预警">-->
<!--          <a-input v-model="model.waterWarn" />-->
<!--        </a-form-model-item>-->
<!--        </a-col><a-col>-->
<!--        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="barryWarn" label="电池预警">-->
<!--          <a-input v-model="model.barryWarn" />-->
<!--        </a-form-model-item>-->
<!--        </a-col></a-row>-->
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="typeXc" label="类型,1,水箱,2,水池">
          <a-radio-group v-model="model.typeXc">
            <a-radio value="水箱">水箱</a-radio>
            <a-radio value="水池">水池</a-radio>
          </a-radio-group>
<!--          <a-input placeholder="请输入类型,1,水箱,2,水池" v-model="model.type" />-->
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="intervalTime" label="设备上传时间间隔">
          <a-input-number v-model="model.intervalTime" />(分钟)
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="capacity" label="蓄水量,立方米">
          <a-input-number v-model="model.capacity" />
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="heigh" label="最大深度,米">
          <a-input-number v-model="model.heigh" />
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="area" label="蓄水面积,米">
          <a-input-number v-model="model.area" />
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="lat" label="经纬度">
          <a-input-number style="width: 200px" v-model="model.lat" />
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="lng" label="经纬度">
          <a-input-number style="width: 200px"  v-model="model.lng" />
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="createDepart" label="建设单位">
          <a-input placeholder="请输入建设单位" v-model="model.createDepart" />
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="manger" label="管理人">
          <a-input placeholder="请输入管理人" v-model="model.manger" />
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="phone" label="联系电话">
          <a-input placeholder="请输入联系电话" v-model="model.phone" />
        </a-form-model-item>
        <div class="formtitle"><span>上传图片(支持JPG/PNG）</span></div>
        <a-form-model-item  class="formsty" prop="img" label="图片">
          <j-image-upload class="avatar-uploader" :forver="true" text="上传" v-model="model.img"> </j-image-upload>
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
    name: "WaterStationModal",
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
          add: "/fgfws-factor-module/waterStation/waterStation/add",
          edit: "/fgfws-factor-module/waterStation/waterStation/edit",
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
        if(this.model.intervalTime){
          this.model.intervalTime = this.model.intervalTime/60 //秒变分钟
        }
        this.visible = true;
      },
      close () {
        this.$emit('close');
        this.visible = false;
        this.$refs.form.clearValidate();
      },
      handleOk () {
        const that = this;
        that.model.intervalTime =  that.model.intervalTime * 60 //分钟变成秒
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
                if(res.message.length!=0){
                  that.$message.success(res.message);
                }
                if(res.result.message.length!=0){
                  that.$message.success(res.result.message);
                }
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
  .formtitle {
    height: 42px;
    background: rgb(245, 249, 250);
    color: rgba(3, 10, 34, 0.8);

    display: flex;
    padding-left: 28px;
    align-items: center;
    > span {
      font-size: 15px;
      padding-left: 8px;
      line-height: 15px;
      border-left: 3px solid #0052d9;
    }
  }
  .formsty {
    padding: 0 24px;
  }
</style>