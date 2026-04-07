<template>
  <a-drawer
    title="气象监测-历史数据详情"
    :width="528"
    :visible="visible"
    :footer="false"
    :confirmLoading="confirmLoading"
    @close="handleCancel"
    switchFullscreen
    @ok="handleOk"
    :mask="!dituStatus"
    @cancel="handleCancel"
    cancelText="关闭"
  >
    <a-spin :spinning="confirmLoading">
      <a-form-model ref="form" :model="model" class="formsty"  layout="vertical"
        :rules="validatorRules"
      >
        <a-form-model-item class="labless" label="获取时间">
          <j-input v-model="model.dataTime" disabled></j-input>
        </a-form-model-item>
        <a-form-model-item class="labless" label="数据来源">
          <j-input v-model="model.dataSource" disabled></j-input>
        </a-form-model-item>
        <a-form-model-item class="labless" label="温度">
          <j-input :value="String(model.dataTemperature)" disabled></j-input>
        </a-form-model-item>
        <a-form-model-item class="labless" label="湿度">
          <j-input :value="String(model.dataHumidity)" disabled></j-input>
        </a-form-model-item>
        <a-form-model-item class="labless" label="风速">
          <j-input :value="String(model.dataWindspeed)" disabled></j-input>
        </a-form-model-item>
        <a-form-model-item class="labless" label="风向">
          <j-input :value="String(model.dataWindirect)" disabled></j-input>
        </a-form-model-item>
        <a-form-model-item class="labless" label="雨量">
          <j-input :value="String(model.dataRain)" disabled></j-input>
        </a-form-model-item>
        <a-form-model-item class="labless" label="气压">
          <j-input :value="String(model.dataPressure)" disabled></j-input>
        </a-form-model-item>
      </a-form-model>
    </a-spin>
  </a-drawer>
</template>

<script>
import { httpAction } from '@api/manage'
import moment from 'moment'

export default {
  name: 'WebActivityMonitoringModal',
  props: {
    dituStatus: Boolean,
  },
  data() {
    return {
      title: '操作',
      visible: false,
      model: {},
      datearr: [],
      confirmLoading: false,
      validatorRules: {
        activityName: [{ required: true, message: '请选择' }],
        activeType: [{ required: true, message: '请选择' }],
        flowNum: [{ required: true, pattern: /^[0-9]*$/, message: '请输入数字', trigger: 'change' }],
      },
      url: {
        add: '/fgfws-factor-module/webActivityMonitoring/webActivityMonitoring/add',
        edit: '/fgfws-factor-module/webActivityMonitoring/webActivityMonitoring/edit',
      },
    }
  },
  created() {
    // console.log('时间ref',this.$refs.mydatearr);
    // this.datearr.push(this.model.startTime,this.model.endTime)
    // this.set()
  },
  methods: {
    getLngLat() {
      this.$parent.getPosition(this.model.id)
    },
    onChange(a, b, c) {
      this.model.startTime = b[0]
      this.model.endTime = b[1]
    },
    add() {
      //初始化默认值
      this.edit({})
    },
    edit(record) {
      this.model = Object.assign({}, record)
      this.datearr.push(this.model.startTime, this.model.endTime)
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
            method = 'put'
          }
          httpAction(httpurl, this.model, method)
            .then((res) => {
              if (res.success) {
                that.$message.success(res.message)
                this.datearr = []
                that.$emit('ok')
                if (that.dituStatus) {
                  that.$parent.init()
                }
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
  },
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
.formsty {
  padding: 0 24px;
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