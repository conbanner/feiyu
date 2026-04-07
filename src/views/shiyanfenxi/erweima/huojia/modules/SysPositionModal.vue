<template>
  <a-drawer :title="title" :width="528" :visible="visible" :maskClosable="true" :confirmLoading="confirmLoading"
    @ok="handleOk" @cancel="handleCancel" @close="handleCancel" class="drawersty" :bodyStyle="{ padding: 0 }"
    cancelText="关闭">
    <div class="formtitle"><span>货架信息</span></div>
    <a-spin :spinning="confirmLoading">
      <a-form-model ref="form" v-bind="formItemLayout" :model="model" :layout="vertical" :rules="validatorRules">
        <a-form-model-item v-if="porptype == '测量设备'" class="formsty" prop="name" label="测量设备名称">
          <a-input class="inputsty" placeholder="测量设备名称" v-model="model.name" />
        </a-form-model-item>
        <a-form-model-item v-if="porptype == '测量设备'" class="formsty" prop="testContent" label="测量内容">
          <a-input class="inputsty" placeholder="测量内容" v-model="model.testContent" />
        </a-form-model-item>
        <a-form-model-item v-if="porptype == '测量设备'" class="labless formsty" label="计时时间">
          <a-range-picker class="rangestyle" ref="mydatearr" v-model="datearrtow" format="YYYY-MM-DD HH:mm"
            valueFormat="YYYY-MM-DD HH:mm" @change="onChangetwo" />
        </a-form-model-item>
        <a-form-model-item v-if="porptype == '测量设备'" class="formsty" prop="testPerson" label="测量人员">
          <a-input class="inputsty" placeholder="测量人员" v-model="model.testPerson" />
        </a-form-model-item>

        <a-form-model-item v-if="porptype == '实验样品1' || porptype == '实验样品2' || porptype == '实验样品3' || porptype == '实验样品4'"
          class="formsty" prop="name" label="样品名称">
          <a-input class="inputsty" placeholder="样品名称" v-model="model.name" />
        </a-form-model-item>
        <a-form-model-item v-if="porptype == '实验样品1' || porptype == '实验样品2' || porptype == '实验样品3' || porptype == '实验样品4'"
          class="labless formsty" label="采样时间">
          <a-range-picker class="rangestyle" ref="mydatearr" v-model="datearrtow" format="YYYY-MM-DD HH:mm"
            valueFormat="YYYY-MM-DD HH:mm" @change="onChangetwo" />
        </a-form-model-item>
        <a-form-model-item v-if="porptype == '实验样品1' || porptype == '实验样品2' || porptype == '实验样品3' || porptype == '实验样品4'"
          class="formsty" prop="num" label="样品数量">
          <a-input class="inputsty" placeholder="样品数量" v-model="model.num" />
        </a-form-model-item>
        <a-form-model-item v-if="porptype == '实验样品1' || porptype == '实验样品2' || porptype == '实验样品3' || porptype == '实验样品4'"
          class="formsty" prop="residueNum" label="剩余数量">
          <a-input class="inputsty" placeholder="剩余数量" v-model="model.residueNum" />
        </a-form-model-item>

        <a-form-model-item v-if="porptype == '实验工具' || porptype == '检修工具'" class="formsty" prop="name" label="工具名称">
          <a-input class="inputsty" placeholder="工具名称" v-model="model.name" />
        </a-form-model-item>
        <a-form-model-item v-if="porptype == '实验工具' || porptype == '检修工具'" class="formsty" prop="purpose" label="工具用途">
          <a-input class="inputsty" placeholder="工具用途" v-model="model.purpose" />
        </a-form-model-item>
        <a-form-model-item v-if="porptype == '实验工具' || porptype == '检修工具'" class="formsty" prop="num" label="工具数量">
          <a-input class="inputsty" placeholder="工具数量" v-model="model.num" />
        </a-form-model-item>

        <a-form-model-item v-if="porptype == '检修设备1' || porptype == '检修设备2'" class="formsty" prop="name" label="设备名称">
          <a-input class="inputsty" placeholder="设备名称" v-model="model.name" />
        </a-form-model-item>
        <a-form-model-item v-if="porptype == '检修设备1' || porptype == '检修设备2'" class="formsty" prop="num" label="设备数量">
          <a-input class="inputsty" placeholder="设备数量" v-model="model.num" />
        </a-form-model-item>

        <a-form-model-item class="formsty" prop="des" label="备注">
          <a-input class="inputsty" placeholder="备注" v-model="model.des" />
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
        // name: [{ required: true, message: '请输入职务名称' }] ,
        // postRank:  [{ required: true, message: '请选择职级' }] ,
      },
      url: {
        add: '/fgfws-factor-module/goodsShelf/goodsShelf/add',
        edit: '/fgfws-factor-module/goodsShelf/goodsShelf/edit',
      },
      readOnly: false,
      datearrtow: '',
      porptype: ""
    }
  },
  created() { },
  methods: {
    add(adds) {
      this.porptype = adds
      console.log(this.porptype, 'this.porptype11111111')
      this.visible = true
      // this.edit({})
    },
    edit(record) {
      this.model = Object.assign({}, record)

      this.porptype = this.model.goodsType
      console.log(this.model, '传递的参数')
      this.visible = true
      if (record.id) {
        this.readOnly = true
      } else {
        this.readOnly = false
      }
    },
    onChangetwo(e) {
      this.model.dataTime = e[1]
      console.log(e, '时间选择器')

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
            this.model.goodsType = this.porptype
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
</style>
