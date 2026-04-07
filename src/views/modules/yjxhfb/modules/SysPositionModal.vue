<template>
  <a-drawer
    :title="title"
    :width="528"
    :visible="visible"
    :maskClosable="true"
    :confirmLoading="confirmLoading"
    @ok="handleOk"
    @cancel="handleCancel"
    @close="handleCancel"
    class="drawersty"
    :bodyStyle="{ padding: 0 }"
    cancelText="关闭"
  >
    <div class="formtitle"><span>预警信号信息</span></div>
    <a-spin :spinning="confirmLoading">
      <a-form-model
        class="formsty"
        ref="form"
        v-bind="formItemLayout"
        :model="model"
        :layout="vertical"
        :rules="validatorRules"
      >
        <a-form-model-item prop="code" label="预警信号名称">
          <a-input  class="inputsty" placeholder="请选择预警信号名称" v-model="model.name" />
        </a-form-model-item>
        <a-form-model-item prop="code" label="预警信号">
          <a-select class="selectdepartsty" placeholder="请选择预警信号" v-model="model.grade">
            <a-select-option value='中度危险'>中度危险</a-select-option>
            <a-select-option value='较高危险'>较高危险</a-select-option>
            <a-select-option value='高度危险'>高度危险</a-select-option>
            <a-select-option value='极度危险'>极度危险</a-select-option>
          </a-select>
          <!-- <a-input class="inputsty" placeholder="请选择预警信号" v-model="model.grade" /> -->
        </a-form-model-item>
        <a-form-model-item prop="name" label="选择区划">
          <j-select-depart
            class="selectdepartsty"
            customReturnField="orgCode"
            placeholder="请选择所属区划"
            v-model="model.sysOrgCode"
            :multi="false"
          />
        </a-form-model-item>
        <a-form-model-item prop="code" label="开始日期">
          <j-Date  class="selectdepartsty" placeholder="请选择开始日期" style="width:100%" v-model="model.startTime"></j-Date>
        </a-form-model-item>
        <a-form-model-item prop="code" label="结束日期">
          <j-Date  class="selectdepartsty" placeholder="请选择结束日期" style="width:100%" v-model="model.endTime"></j-Date>
        </a-form-model-item>
        <a-form-model-item prop="measure" label="摘要">
          <a-input class="inputsty" placeholder="请输入摘要" v-model="model.measure" />
        </a-form-model-item>
        <a-form-model-item prop="postRank" label="预警信息描述">
          <!-- <a-textarea
            class="inputsty"
            placeholder="请填写"
            :auto-size="{ minRows: 4, maxRows: 5 }"
            v-model="model.warningDes"
          ></a-textarea> -->
          <j-editor v-model="model.warningDes"/>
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
        // name: [{ required: true, message: '请输入职务名称' }] ,
        // postRank:  [{ required: true, message: '请选择职级' }] ,
      },
      url: {
        add: '/fgfws-factor-module/warningSignal/warningSignal/add',
        edit: '/fgfws-factor-module/warningSignal/warningSignal/edit',
      },
      readOnly: false,
    }
  },
  created() {},
  methods: {
    add() {
      this.edit({})
    },
    edit(record) {
      this.model = Object.assign({}, record)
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
