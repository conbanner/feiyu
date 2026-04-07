<template>
  <a-drawer :title="title" :width="528" :visible="visible" :maskClosable="true" :confirmLoading="confirmLoading"
    @ok="handleOk" @cancel="handleCancel" @close="handleCancel" class="drawersty" :bodyStyle="{ padding: 0 }"
    cancelText="关闭">
    <div class="formtitle"><span>光照实验数据</span></div>
    <a-spin :spinning="confirmLoading">
      <a-form-model ref="form" v-bind="formItemLayout" :model="model" :layout="vertical" :rules="validatorRules">
        <a-form-model-item class="formsty" prop="deviceId" label="设备编号">
          <a-input class="inputsty" placeholder="请输入设备编号" v-model="model.deviceId" />
        </a-form-model-item>
        
        <a-form-model-item class="formsty" prop="weight" label="湿重(g)">
          <a-input-number class="inputsty" placeholder="请输入湿重" v-model="model.weight" style="width: 100%" />
        </a-form-model-item>
        
        <a-form-model-item class="formsty" prop="weight1" label="干重(g)">
          <a-input-number class="inputsty" placeholder="请输入干重" v-model="model.weight1" style="width: 100%" />
        </a-form-model-item>
        
        <a-form-model-item class="formsty" prop="slope" label="坡度(°)">
          <a-input-number class="inputsty" placeholder="请输入坡度" v-model="model.slope" style="width: 100%" />
        </a-form-model-item>
        
        <a-form-model-item class="formsty" prop="hsl" label="含水率">
          <a-input-number class="inputsty" placeholder="请输入含水率" v-model="model.hsl" style="width: 100%" />
        </a-form-model-item>
        
        <a-form-model-item class="formsty" prop="radation1" label="辐射1">
          <a-input-number class="inputsty" placeholder="请输入辐射1" v-model="model.radation1" style="width: 100%" />
        </a-form-model-item>
        
        <a-form-model-item class="formsty" prop="sunshine1" label="光照1">
          <a-input-number class="inputsty" placeholder="请输入光照1" v-model="model.sunshine1" style="width: 100%" />
        </a-form-model-item>
        
        <a-form-model-item class="formsty" prop="radation2" label="辐射2">
          <a-input-number class="inputsty" placeholder="请输入辐射2" v-model="model.radation2" style="width: 100%" />
        </a-form-model-item>
        
        <a-form-model-item class="formsty" prop="sunshine2" label="光照2">
          <a-input-number class="inputsty" placeholder="请输入光照2" v-model="model.sunshine2" style="width: 100%" />
        </a-form-model-item>
        
        <a-form-model-item class="formsty" prop="radation3" label="辐射3">
          <a-input-number class="inputsty" placeholder="请输入辐射3" v-model="model.radation3" style="width: 100%" />
        </a-form-model-item>
        
        <a-form-model-item class="formsty" prop="sunshine3" label="光照3">
          <a-input-number class="inputsty" placeholder="请输入光照3" v-model="model.sunshine3" style="width: 100%" />
        </a-form-model-item>
        
        <a-form-model-item class="formsty" prop="radation4" label="辐射4">
          <a-input-number class="inputsty" placeholder="请输入辐射4" v-model="model.radation4" style="width: 100%" />
        </a-form-model-item>
        
        <a-form-model-item class="formsty" prop="sunshine4" label="光照4">
          <a-input-number class="inputsty" placeholder="请输入光照4" v-model="model.sunshine4" style="width: 100%" />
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
        deviceId: [{ required: true, message: '请输入设备编号' }],
        weight: [{ required: true, message: '请输入湿重' }],
        weight1: [{ required: true, message: '请输入干重' }],
        slope: [{ required: true, message: '请输入坡度' }],
        hsl: [{ required: true, message: '请输入含水率' }],
        radation1: [{ required: true, message: '请输入辐射1' }],
        sunshine1: [{ required: true, message: '请输入光照1' }],
        radation2: [{ required: true, message: '请输入辐射2' }],
        sunshine2: [{ required: true, message: '请输入光照2' }],
        radation3: [{ required: true, message: '请输入辐射3' }],
        sunshine3: [{ required: true, message: '请输入光照3' }],
        radation4: [{ required: true, message: '请输入辐射4' }],
        sunshine4: [{ required: true, message: '请输入光照4' }]
      },
      url: {
        add: '/fgfws-factor-module/labLight/add',
        edit: '/fgfws-factor-module/labLight/edit',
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