<template>
  <a-drawer :title="title" :width="528" :visible="visible" :maskClosable="true" :confirmLoading="confirmLoading"
    @ok="handleOk" @cancel="handleCancel" @close="handleCancel" class="drawersty" :bodyStyle="{ padding: 0 }"
    cancelText="关闭">
    <div class="formtitle"><span>点燃实验数据</span></div>
    <a-spin :spinning="confirmLoading">
      <a-form-model ref="form" v-bind="formItemLayout" :model="model" :layout="vertical" :rules="validatorRules">
        <a-form-model-item class="formsty" prop="firesType" label="火源类型">
          <a-input class="inputsty" placeholder="请输入火源类型" v-model="model.firesType" />
        </a-form-model-item>
        
        <a-form-model-item class="formsty" prop="sampleHumidity" label="样品湿度">
          <a-input-number class="inputsty" placeholder="请输入样品湿度" v-model="model.sampleHumidity" style="width: 100%" />
        </a-form-model-item>
        
        <a-form-model-item class="formsty" prop="fireIntroduceTime" label="火源引入时间">
          <a-date-picker 
            class="inputsty" 
            placeholder="请选择火源引入时间" 
            v-model="model.fireIntroduceTime" 
            format="YYYY-MM-DD HH:mm:ss"
            valueFormat="YYYY-MM-DD HH:mm:ss"
            style="width: 100%" />
        </a-form-model-item>
        
        <a-form-model-item class="formsty" prop="environmentTemp" label="环境温度">
          <a-input-number class="inputsty" placeholder="请输入环境温度" v-model="model.environmentTemp" style="width: 100%" />
        </a-form-model-item>
        
        <a-form-model-item class="formsty" prop="environmentHumidity" label="环境湿度">
          <a-input-number class="inputsty" placeholder="请输入环境湿度" v-model="model.environmentHumidity" style="width: 100%" />
        </a-form-model-item>
        
        <a-form-model-item class="formsty" prop="windSpeed" label="风速 (m/s)">
          <a-input-number class="inputsty" placeholder="请输入风速" v-model="model.windSpeed" style="width: 100%" />
        </a-form-model-item>
        
        <a-form-model-item class="formsty" prop="igniteFlag" label="是否点燃">
          <a-select class="inputsty" placeholder="请选择是否点燃" v-model="model.igniteFlag">
            <a-select-option :value="1">是</a-select-option>
            <a-select-option :value="0">否</a-select-option>
          </a-select>
        </a-form-model-item>
        
        <a-form-model-item class="formsty" prop="igniteTime" label="点燃时间">
          <a-date-picker 
            class="inputsty" 
            placeholder="请选择点燃时间" 
            v-model="model.igniteTime" 
            format="YYYY-MM-DD HH:mm:ss"
            valueFormat="YYYY-MM-DD HH:mm:ss"
            style="width: 100%" />
        </a-form-model-item>
        
        <a-form-model-item class="formsty" prop="igniteTemp" label="点燃温度 (℃)">
          <a-input-number class="inputsty" placeholder="请输入点燃温度" v-model="model.igniteTemp" style="width: 100%" />
        </a-form-model-item>
        
        <a-form-model-item class="formsty" prop="extinguishTime" label="熄灭时间">
          <a-date-picker 
            class="inputsty" 
            placeholder="请选择熄灭时间" 
            v-model="model.extinguishTime" 
            format="YYYY-MM-DD HH:mm:ss"
            valueFormat="YYYY-MM-DD HH:mm:ss"
            style="width: 100%" />
        </a-form-model-item>
      </a-form-model>
    </a-spin>

    <div class="drawer-bootom-button" :style="{
      position: 'absolute',
      right: 0,
      bottom: 0,
      width: '100%',
      borderTop: '1px solid #e9e9e9',
      padding: '10px 16px',
      background: '#fff',
      textAlign: 'right',
      zIndex: 1,
    }">
      <a-button type="primary" @click="handleCancel">取消</a-button>
      <a-button type="primary" @click="handleOk" style="margin-left: 24px">确定</a-button>
    </div>
  </a-drawer>
</template>
<script>
import pick from 'lodash.pick'
import { httpAction } from '@/api/manage'
import { duplicateCheck } from '@/api/api'
import JDictSelectTag from '@/components/dict/JDictSelectTag'

let validatorCodeTimer = null

export default {
  name: 'SysPositionModal',
  components: { JDictSelectTag },
  data() {
    return {
      vertical: 'vertical',
      title: '操作',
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
      validatorRules: {
        firesType: [{ required: true, message: '请输入火源类型' }],
        sampleHumidity: [{ required: true, message: '请输入样品湿度' }],
        fireIntroduceTime: [{ required: true, message: '请选择火源引入时间' }],
        environmentTemp: [{ required: true, message: '请输入环境温度' }],
        environmentHumidity: [{ required: true, message: '请输入环境湿度' }],
        windSpeed: [{ required: true, message: '请输入风速' }],
        igniteFlag: [{ required: true, message: '请选择是否点燃' }],
        igniteTime: [{ required: true, message: '请选择点燃时间' }],
        igniteTemp: [{ required: true, message: '请输入点燃温度' }],
        extinguishTime: [{ required: true, message: '请选择熄灭时间' }]
      },
      url: {
        add: '/fgfws-factor-module/igniteExperiment/add',
        edit: '/fgfws-factor-module/igniteExperiment/edit',
      },
      readOnly: false,
    }
  },
  created() { },
  methods: {
    add() {
      this.edit({})
    },
    edit(record) {
      this.model = Object.assign({}, record)
      console.log(this.model, '传递的参数')
      this.visible = true
      if (record.id) {
        this.readOnly = true
      } else {
        this.readOnly = false
      }
    },
    close() {
      this.$emit('close')
      this.visible = false
      this.$refs.form.resetFields()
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
      this.close()
    },
  },
  computed: {
    formItemLayout() {
      const vertical = this.vertical
      return vertical === 'horizontal'
        ? {
          labelCol: { span: 4 },
          wrapperCol: { span: 14 },
        }
        : {}
    },
  },
}
</script>

<style lang="less" scoped>
::v-deep {
  .ant-form-item-label {
    color: rgb(3, 10, 34);
    font-weight: 500;
  }
}

.formtitle {
  height: 42px;
  background: rgb(245, 249, 250);
  color: rgba(3, 10, 34, 0.8);

  display: flex;
  padding-left: 28px;
  align-items: center;

  >span {
    font-size: 15px;
    padding-left: 8px;
    line-height: 15px;
    border-left: 3px solid #0052d9;
  }
}

.formsty {
  padding: 0 24px;
}

.inputsty {
  width: 100%;
}
</style>