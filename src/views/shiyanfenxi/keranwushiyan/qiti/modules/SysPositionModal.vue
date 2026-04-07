<template>
  <a-drawer :title="title" :width="528" :visible="visible" :maskClosable="true" :confirmLoading="confirmLoading"
    @ok="handleOk" @cancel="handleCancel" @close="handleCancel" class="drawersty" :bodyStyle="{ padding: 0 }"
    cancelText="关闭">
    <div class="formtitle"><span>气体实验数据</span></div>
    <a-spin :spinning="confirmLoading">
      <a-form-model ref="form" v-bind="formItemLayout" :model="model" :layout="vertical" :rules="validatorRules">
        <a-form-model-item class="formsty" prop="sample" label="样品">
          <a-input class="inputsty" placeholder="请输入样品" v-model="model.sample" />
        </a-form-model-item>
        
        <a-form-model-item class="formsty" prop="sampleWeight" label="样品质量 (g)">
          <a-input-number class="inputsty" placeholder="请输入样品质量" v-model="model.sampleWeight" style="width: 100%" />
        </a-form-model-item>
        
        <a-form-model-item class="formsty" prop="sodiumChloride" label="氯化钠 (g)">
          <a-input-number class="inputsty" placeholder="请输入氯化钠质量" v-model="model.sodiumChloride" style="width: 100%" />
        </a-form-model-item>
        
        <a-form-model-item class="formsty" prop="ultrapureWater" label="超纯水 (ml)">
          <a-input-number class="inputsty" placeholder="请输入超纯水体积" v-model="model.ultrapureWater" style="width: 100%" />
        </a-form-model-item>
        
        <a-form-model-item class="formsty" prop="sampleBalanceTemp" label="样品平衡温控 (°C)">
          <a-input-number class="inputsty" placeholder="请输入样品平衡温度" v-model="model.sampleBalanceTemp" style="width: 100%" />
        </a-form-model-item>
        
        <a-form-model-item class="formsty" prop="injectionTemp" label="进样温度 (°C)">
          <a-input-number class="inputsty" placeholder="请输入进样温度" v-model="model.injectionTemp" style="width: 100%" />
        </a-form-model-item>
        
        <a-form-model-item class="formsty" prop="monitoringTemp" label="监测温度 (°C)">
          <a-input-number class="inputsty" placeholder="请输入监测温度" v-model="model.monitoringTemp" style="width: 100%" />
        </a-form-model-item>
        
        <a-form-model-item class="formsty" prop="columnOvenTemp" label="柱箱温度 (°C)">
          <a-input-number class="inputsty" placeholder="请输入柱箱温度" v-model="model.columnOvenTemp" style="width: 100%" />
        </a-form-model-item>
        
        <a-form-model-item class="formsty" prop="gasType" label="含有气体">
          <a-input class="inputsty" placeholder="请输入气体类型" v-model="model.gasType" />
        </a-form-model-item>
        
        <a-form-model-item class="formsty" prop="gasConcentration" label="气体浓度 (ppm)">
          <a-input-number class="inputsty" placeholder="请输入气体浓度" v-model="model.gasConcentration" style="width: 100%" />
        </a-form-model-item>
        
        <a-form-model-item class="formsty" prop="txtFile" label="txt (图片对应的函数关系)">
          <a-input class="inputsty" placeholder="请输入txt文件路径" v-model="model.txtFile" />
        </a-form-model-item>
       
        <a-form-model-item class="formsty" prop="technician" label="实验人员">
          <a-input class="inputsty" placeholder="请输入实验人员" v-model="model.technician" />
        </a-form-model-item>
        
        <a-form-model-item class="formsty" prop="remark" label="备注">
          <a-input class="inputsty" placeholder="请输入备注" v-model="model.remark" />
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
        sample: [{ required: true, message: '请输入样品' }],
        sampleWeight: [{ required: true, message: '请输入样品质量' }],
        sodiumChloride: [{ required: true, message: '请输入氯化钠质量' }],
        ultrapureWater: [{ required: true, message: '请输入超纯水体积' }],
        sampleBalanceTemp: [{ required: true, message: '请输入样品平衡温度' }],
        injectionTemp: [{ required: true, message: '请输入进样温度' }],
        monitoringTemp: [{ required: true, message: '请输入监测温度' }],
        columnOvenTemp: [{ required: true, message: '请输入柱箱温度' }],
        gasType: [{ required: true, message: '请输入气体类型' }],
        gasConcentration: [{ required: true, message: '请输入气体浓度' }]
      },
      url: {
        add: '/fgfws-factor-module/gasContent/add',
        edit: '/fgfws-factor-module/gasContent/edit',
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