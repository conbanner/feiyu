<template>
  <a-spin :spinning="confirmLoading">
    <j-form-container :disabled="formDisabled">
      <a-form-model ref="form" :model="model" :rules="validatorRules" slot="detail">
        <a-row>
          <a-col :span="24">
            <a-form-model-item label="类型(0可见光报警、1热成像报警、2小程序群众报警、3电话报警、4观察报警、11病虫害情、12侵占林地、13盗伐滥伐、14盗捕滥猎、15其他)" :labelCol="labelCol" :wrapperCol="wrapperCol" prop="alarmType">
              <a-input v-model="model.alarmType" placeholder="请输入类型(0可见光报警、1热成像报警、2小程序群众报警、3电话报警、4观察报警、11病虫害情、12侵占林地、13盗伐滥伐、14盗捕滥猎、15其他)"  ></a-input>
            </a-form-model-item>
          </a-col>
          <a-col :span="24">
            <a-form-model-item label="0云台报警（AI算法）、1智能卡口报警、2林下监测报警、3无人机报警、4卫星遥感报警;5110/119电话报警，6巡护报警" :labelCol="labelCol" :wrapperCol="wrapperCol" prop="alarmName">
              <a-input v-model="model.alarmName" placeholder="请输入0云台报警（AI算法）、1智能卡口报警、2林下监测报警、3无人机报警、4卫星遥感报警;5110/119电话报警，6巡护报警"  ></a-input>
            </a-form-model-item>
          </a-col>
          <a-col :span="24">
            <a-form-model-item label="设备名称" :labelCol="labelCol" :wrapperCol="wrapperCol" prop="deviceName">
              <a-input v-model="model.deviceName" placeholder="请输入设备名称"  ></a-input>
            </a-form-model-item>
          </a-col>
          <a-col :span="24">
            <a-form-model-item label="火情状态(0未核实、1误报、2屏蔽、3火情、-1完成)" :labelCol="labelCol" :wrapperCol="wrapperCol" prop="status">
              <j-dict-select-tag type="list" v-model="model.status" dictCode="" placeholder="请选择火情状态(0未核实、1误报、2屏蔽、3火情、-1完成)" />
            </a-form-model-item>
          </a-col>
          <a-col :span="24">
            <a-form-model-item label="所属部门" :labelCol="labelCol" :wrapperCol="wrapperCol" prop="sysOrgCode">
              <j-select-depart v-model="model.sysOrgCode" :multi="true"  />
            </a-form-model-item>
          </a-col>
          <a-col :span="24">
            <a-form-model-item label="预警截图" :labelCol="labelCol" :wrapperCol="wrapperCol" prop="img">
              <j-image-upload  v-model="model.img" ></j-image-upload>
            </a-form-model-item>
          </a-col>
          <a-col :span="24">
            <a-form-model-item label="经度" :labelCol="labelCol" :wrapperCol="wrapperCol" prop="lng">
              <a-input-number v-model="model.lng" placeholder="请输入经度" style="width: 100%" />
            </a-form-model-item>
          </a-col>
          <a-col :span="24">
            <a-form-model-item label="纬度" :labelCol="labelCol" :wrapperCol="wrapperCol" prop="lat">
              <a-input-number v-model="model.lat" placeholder="请输入纬度" style="width: 100%" />
            </a-form-model-item>
          </a-col>
          <a-col :span="24">
            <a-form-model-item label="报警类型(0可见光报警、1热成像报警、2小程序群众报警、3电话报警、4观察报警、5APP报警)" :labelCol="labelCol" :wrapperCol="wrapperCol" prop="alarmSubType">
              <j-dict-select-tag type="list" v-model="model.alarmSubType" dictCode="" placeholder="请选择报警类型(0可见光报警、1热成像报警、2小程序群众报警、3电话报警、4观察报警、5APP报警)" />
            </a-form-model-item>
          </a-col>
          <a-col :span="24">
            <a-form-model-item label="des" :labelCol="labelCol" :wrapperCol="wrapperCol" prop="des">
              <a-input v-model="model.des" placeholder="请输入des"  ></a-input>
            </a-form-model-item>
          </a-col>
          <a-col :span="24">
            <a-form-model-item label="labelName" :labelCol="labelCol" :wrapperCol="wrapperCol" prop="labelName">
              <a-input v-model="model.labelName" placeholder="请输入labelName"  ></a-input>
            </a-form-model-item>
          </a-col>
        </a-row>
      </a-form-model>
    </j-form-container>
  </a-spin>
</template>

<script>

  import { httpAction, getAction } from '@/api/manage'
  import { validateDuplicateValue } from '@/utils/util'

  export default {
    name: 'PaFireForm',
    components: {
    },
    props: {
      //表单禁用
      disabled: {
        type: Boolean,
        default: false,
        required: false
      }
    },
    data () {
      return {
        model:{
         },
        labelCol: {
          xs: { span: 24 },
          sm: { span: 5 },
        },
        wrapperCol: {
          xs: { span: 24 },
          sm: { span: 16 },
        },
        confirmLoading: false,
        validatorRules: {
        },
        url: {
          add: "/ffw-patorl-alarm/pa/fireAlarm/fireAlarm/add",
          edit: "/ffw-patorl-alarm/pa/fireAlarm/fireAlarm/edit",
          queryById: "/ffw-patorl-alarm/pa/fireAlarm/fireAlarm/queryById"
        }
      }
    },
    computed: {
      formDisabled(){
        return this.disabled
      },
    },
    created () {
       //备份model原始值
      this.modelDefault = JSON.parse(JSON.stringify(this.model));
    },
    methods: {
      add () {
        this.edit(this.modelDefault);
      },
      edit (record) {
        this.model = Object.assign({}, record);
        this.visible = true;
      },
      submitForm () {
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
            })
          }

        })
      },
    }
  }
</script>
