<template>
  <a-drawer :title="title" :width="528" :visible="visible" :maskClosable="true" :confirmLoading="confirmLoading"
    @ok="handleOk" @cancel="handleCancel" @close="handleCancel" class="drawersty" :bodyStyle="{ padding: 0 }"
    cancelText="关闭">
    <div class="formtitle"><span>样地信息</span></div>
    <a-spin :spinning="confirmLoading">
      <a-form-model ref="form" v-bind="formItemLayout" :model="model" :layout="vertical" :rules="validatorRules">
        <a-form-model-item class="formsty" prop="devNo" label="名称">
          <a-input class="inputsty" placeholder="名称" v-model="model.name" />
        </a-form-model-item>
        <a-form-model-item label="是否启用" class="formsty" prop="indexType">
          <a-select v-model="model.isUsing" placeholder="">
            <a-select-option value="">请选择</a-select-option>
            <a-select-option value="是">是</a-select-option>
            <a-select-option value="否">否</a-select-option>
          </a-select>
        </a-form-model-item>
        <a-form-model-item label="是否为城市面山区域范围" class="formsty" prop="indexType">
          <a-select v-model="model.isCityMount" placeholder="">
            <a-select-option value="">请选择</a-select-option>
            <a-select-option value="是">是</a-select-option>
            <a-select-option value="否">否</a-select-option>
          </a-select>
        </a-form-model-item>
        <a-form-model-item label="是否为重点没施" class="formsty" prop="indexType">
          <a-select v-model="model.isMajorProject" placeholder="">
            <a-select-option value="">请选择</a-select-option>
            <a-select-option value="是">是</a-select-option>
            <a-select-option value="否">否</a-select-option>
          </a-select>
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
import { httpAction, getAction, postAction } from '@/api/manage'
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
        add: '/fgfws-factor-module/qrCodeManagement/qrCodeManagement/add',
        edit: '/fgfws-factor-module/flowCheckPoint/flowCheckPoint/edit',
        seltlist: '/fgfws-factor-module/testCombustibleMsg/testCombustibleMsg/list?pageSize=1000'
      },
      readOnly: false,
    }
  },
  created() {
    this.seltedist()
  },
  methods: {
    // 获取样地信息
    seltedist() {
      getAction(this.url.seltlist).then((res) => {

        let resliast = res.result.records
        let list = []
        resliast.map(item => {
          let data = {
            value: item.id,
            label: item.samplePlotNo,
          }
          list.push(data)
        })
        this.options1 = list
        console.log(this.options1, '获取的样地信息')
      })
    },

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
            this.model.h5Url = "http://yj.cqslfh.com/h5/#/pages/index/yangdixinxi?id="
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
</style>
