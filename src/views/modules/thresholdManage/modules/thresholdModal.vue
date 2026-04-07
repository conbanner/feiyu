<template>
  <a-drawer
    title="新增阈值"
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
    <div class="firedetail-title">设置温度阈值</div>
    <a-spin :spinning="confirmLoading">
      <a-form-model ref="form" :model="model" :rules="validatorRules">                
        <a-row>
          <a-col :span="10">
            <a-form-model-item class="labless selectdepartsty formsty" placeholder="条件" 
              prop="temperatureConditions"
              label="温度阈值"
              >
            <a-select
              v-model="model.temperatureCondition" >
              <a-select-option 
                v-for="(item, index) in temperatureConditions" 
                :key="index"
                :value="item" 
                >{{ item }}
              </a-select-option>
            </a-select>
          </a-form-model-item>
          </a-col>
          <a-col :span="10">
            <a-form-model-item class="labless selectdepartsty "
              prop="temperatureValue" label="温度">
              <a-input v-model.number="model.temperatureValue" placeholder="请输入温度℃"></a-input>
            </a-form-model-item>
          </a-col>
        </a-row>
        <div class="firedetail-title">设置含水率阈值</div>
        <a-row>
            <a-col :span="10">
              <a-form-model-item class="labless selectdepartsty formsty" 
              prop="temperatureConditions" placeholder="条件" label="含水率阈值">
                <a-select
                  v-model="model.moistureCondition">
                  <a-select-option 
                    v-for="(item, index) in temperatureConditions" 
                    :key="index"
                    :value="item" 
                    >{{ item }}
                  </a-select-option>
                </a-select>
              </a-form-model-item>
            </a-col>
            <a-col :span="10">
              <a-form-model-item class="labless" prop="moistureValue" label="含水率">
                <a-input v-model.number="model.moistureValue" placeholder="请输入含水率%"></a-input>
              </a-form-model-item>
            </a-col>
        </a-row>
        <div class="firedetail-title">关联设备</div>
        <a-form-model-item 
          class="labless selectdepartsty formsty" prop="combustibleType" label="监测站">
          <div class="select-wrap">
            <a-select
              v-model="model.stationId" >
              <a-select-option 
                v-for="(item, index) in stations" 
                :key="item.stationName1"
                :value="item.stationId" 
                >{{ item.stationName1 }}
              </a-select-option>
            </a-select>
          </div>
          
        </a-form-model-item>
      </a-form-model>
    </a-spin>
    <div
      class="drawer-bootom-button"
      :style="{
        position: 'absolute',
        right: 0,
        bottom: 0,
        width: '100%',
        borderTop: '1px solid #e9e9e9',
        padding: '10px 16px',
        background: '#fff',
        textAlign: 'right',
        zIndex: 1,
      }"
    >
      <a-button type="primary" @click="handleCancel">取消</a-button>
      <a-button type="primary" @click="handleOk" style="margin-left: 24px">确定</a-button>
    </div>
  </a-drawer>
</template>

<script>
import { httpAction } from '@api/manage'
import { ACCESS_TOKEN } from '@/store/mutation-types'
import moment from 'moment'
import { DEPART, USER_CODE } from '@/store/mutation-types'
import Vue from 'vue'
export default {
  name: 'ThresholdModal',
  data() {
    return {
      temperatureConditions: ['>', '≥', '<', '≤'],
      confirmLoading: false,
      visible: false,
      model: {},
      validatorRules: {
        temperatureConditions: [{ required: true, message: '请选择' }],
        temperatureConditions: [{ required: true, message: '请选择' }],
        combustibleType:[{ required: true, message: '请选择' }],
        temperatureValue: [{ required: true, pattern: /^[0-9]*$/, message: '请输入数字', trigger: 'change' }],
        moistureValue: [{ required: true, pattern: /^[0-9]*$/, message: '请输入数字', trigger: 'change' }],
      },
      url: {
        add: '/fgfws-factor-module/ewThreshold/ewThreshold/add',
        edit: '/fgfws-factor-module/ewThreshold/ewThreshold/edit',
      },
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
  background-color: rgb(245, 249, 250);
}
.ant-form-item {
  margin-bottom: 12px;
}
.ant-radio-group {
  width: 100%;
  justify-content: space-between;
  display: flex;
  .ant-radio-button-wrapper {
    padding: 0 28px;
    border-radius: 0;
    background-color: rgb(245, 249, 250);
    text-align: center;
  }
}

/deep/.ant-drawer-body {
  padding: 0;
}
.formsty {
  padding: 0 24px;
}
.firedetail-title {
  background-color: rgb(245, 249, 250);
  font-size: 16px;
  font-weight: 700;
  padding: 8px 16px;
  margin-bottom: 12px;
  &:before {
    content: '';
    display: inline-block;
    width: 3px;
    height: 16px;
    background-color: #0052d9;
    margin-right: 8px;
  }
}
</style>