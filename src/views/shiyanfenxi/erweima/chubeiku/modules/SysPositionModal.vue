<template>
  <a-drawer :title="title" :width="528" :visible="visible" :maskClosable="true" :confirmLoading="confirmLoading"
    @ok="handleOk" @cancel="handleCancel" @close="handleCancel" class="drawersty" :bodyStyle="{ padding: 0 }"
    cancelText="关闭">
    <div class="formtitle"><span>货架信息</span></div>
    <a-spin :spinning="confirmLoading">
      <a-form-model ref="form" v-bind="formItemLayout" :model="model" :layout="vertical" :rules="validatorRules">
        <a-form-model-item class="formsty" prop="name" label="物资名称">
          <a-input class="inputsty" placeholder="物资名称" v-model="model.name" />
        </a-form-model-item>
        <a-form-model-item class="formsty" prop="testContent" label="型号">
          <a-input class="inputsty" placeholder="型号" v-model="model.modelType" />
        </a-form-model-item>
        <a-form-model-item class="formsty" prop="num" label="数量">
          <a-input class="inputsty" placeholder="数量" v-model="model.num" />
        </a-form-model-item>
        <a-form-model-item class="formsty" prop="status" label="状态">
          <a-input class="inputsty" placeholder="状态" v-model="model.status" />
        </a-form-model-item>
        <a-form-model-item class="formsty" prop="img" label="图片">
          <j-image-upload class="avatar-uploader" text="上传" v-model="model.img"> </j-image-upload>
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
        edit: '/fgfws-factor-module/reserveManagement/reserveManagement/edit',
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

      this.porptype = this.model.reserveName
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
