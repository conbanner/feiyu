<template>
  <a-drawer
    title="阈值报警详情"
    :width="528"
    :visible="visible"
    :confirmLoading="confirmLoading"
    @close="handleCancel"
    switchFullscreen
    @ok="handleOk"
    :mask="true"
    @cancel="handleCancel"
    cancelText="关闭"
  >
    <a-spin :spinning="confirmLoading">
      <a-form-model ref="form" :model="model" :rules="validatorRules">
        <a-form-model-item class="labless" style="padding: 0 24px" 
          label="阈值预警时间">
          <j-input v-model="model.createTime" disabled></j-input>
        </a-form-model-item>
        <a-form-model-item class="labless" style="padding: 0 24px" label="阈值设备">
          <j-input v-model="model.stationName" disabled></j-input>
        </a-form-model-item>
        <a-form-model-item class="labless" 
          style="padding: 0 24px" label="阈值区域">
          <j-input :value="model.stationDepart" disabled></j-input>
        </a-form-model-item>
        <a-form-model-item class="labless" 
          style="padding: 0 24px" label="触发阈值条件">
          <j-input :value="model.triggeringCondition" disabled></j-input>
        </a-form-model-item>
      </a-form-model>
    </a-spin>
  </a-drawer>
</template>

<script>
import { httpAction } from '@api/manage'
export default {
  name: 'ThresholdModal',
  data() {
    return {
      temperatureConditions: ['>', '≥', '<', '≤'],
      confirmLoading: false,
      visible: false,
      model: {},
      validatorRules: {},
    }
  },
  props: {
    stations: {
      type: Array,
      default: () => [],
    },
  },
  methods: {
    add() {
      //初始化默认值
      this.edit({})
    },
    edit(record) {
      this.model = Object.assign({}, record)

      this.visible = true
    },
    close() {
      this.$emit('close')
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
            method = 'put'
          }
          httpAction(httpurl, this.model, method)
            .then((res) => {
              if (res.success) {
                that.$message.success(res.message)
                that.$emit('ok')
                // if (that.dituStatus) {
                //   that.$parent.init()
                // }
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
      // if (this.dituStatus) {
      //   this.$parent.init()
      // }
      this.close()
    },
  }
}
</script>

<style lang="less" scoped>
/deep/ .ant-input {
  background-color: #bedaff;
}

/deep/.ant-drawer-body {
  padding: 0;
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
</style>