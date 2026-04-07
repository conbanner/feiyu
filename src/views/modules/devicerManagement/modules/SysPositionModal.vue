<template>
  <a-drawer title="火险监测站信息" :width="528" :visible="visible" :maskClosable="true" :confirmLoading="confirmLoading"
    @ok="handleOk" @cancel="handleCancel" @close="handleCancel" class="drawersty" :bodyStyle="{ padding: 0 }"
    cancelText="关闭">
    <a-spin :spinning="confirmLoading">
      <div class="formtitle"><span>监测站点信息</span></div>

      <a-form-model ref="form" v-bind="formItemLayout" :model="model" :layout="vertical" :rules="validatorRules">
        <a-row>
          <a-col :xs="12" :sm="12" :md="12" :lg="12" :xl="12" :xxl="12">
        <a-form-model-item class="formsty" prop="stationName1" label="监测站名称">
          <a-input class="inputsty" placeholder="监测站名称" :disabled="true" v-model="model.stationName1" />
        </a-form-model-item>
          </a-col>
          <a-col :xs="12" :sm="12" :md="12" :lg="12" :xl="12" :xxl="12">
        <a-form-model-item class="formsty" prop="stationName1" label="所属区域">
<!--          <a-input class="inputsty" placeholder="所属区域" :disabled="true" v-model="model.departName" />-->
            <j-select-depart
              class="rrp"
              customReturnField="orgCode"
              placeholder="请选择所属区划"
              v-model="model.sysOrgCode"
            />
        </a-form-model-item>
        </a-col>
      </a-row>
        <a-row>
          <a-col :xs="12" :sm="12" :md="12" :lg="12" :xl="12" :xxl="12">
            <a-form-model-item class="formsty" prop="township" label="乡镇">
              <a-input class="inputsty" placeholder="乡镇" v-model="model.township" />
            </a-form-model-item>
          </a-col>
<!--          <a-col :xs="12" :sm="12" :md="12" :lg="12" :xl="12" :xxl="12">-->
<!--            <a-form-model-item class="formsty" prop="stationName1" label="所属区域">-->
<!--              &lt;!&ndash;          <a-input class="inputsty" placeholder="所属区域" :disabled="true" v-model="model.departName" />&ndash;&gt;-->
<!--              <j-select-depart-->
<!--                class="rrp"-->
<!--                customReturnField="orgCode"-->
<!--                placeholder="请选择所属区划"-->
<!--                v-model="model.sysOrgCode"-->
<!--              />-->
<!--            </a-form-model-item>-->
<!--          </a-col>-->
        </a-row>
<!--        <a-form-model-item class="formsty" prop="details" label="小地名">-->
<!--          <a-input class="inputsty" placeholder="小地名" :disabled="true" v-model="model.stationTemp7" />-->
<!--        </a-form-model-item>-->
        <div class="formtitle"><span>空间位置信息</span></div>
      <a-row>
        <a-col :xs="12" :sm="12" :md="12" :lg="12" :xl="12" :xxl="12">
        <a-form-model-item class="formsty" prop="details" label="经度">
          <a-input class="inputsty" placeholder="经度" :disabled="true" v-model="model.stationY" />
        </a-form-model-item>
        </a-col>
          <a-col :xs="12" :sm="12" :md="12" :lg="12" :xl="12" :xxl="12">
        <a-form-model-item class="formsty" prop="details" label="纬度">
          <a-input class="inputsty" placeholder="纬度" :disabled="true" v-model="model.stationX" />
        </a-form-model-item>
        </a-col>
      </a-row>
<!--        <a-form-model-item class="formsty" prop="details" label="海拔（米）">-->
<!--          <a-input class="inputsty" placeholder="海拔" :disabled="true" v-model="model.stationHeight" />-->
<!--        </a-form-model-item>-->
        <div class="formtitle"><span>监测站图片(支持JPG/PNG）</span></div>
        <a-form-model-item class="formsty" prop="img" label="图片">
          <j-image-upload :is-multiple="true" number="2" :forver="true" class="avatar-uploader" text="上传" v-model="model.image"> </j-image-upload>
        </a-form-model-item>
      </a-form-model>
<!--      <div class="formtitle"><span>详情</span></div>-->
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
        add: '/fgfws-factor-module/tedSystemNotice/tedSystemNotice/add',
        edit: '/fgfws-factor-module/txStation/txStation/edit',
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
          // if (!this.model.id) {
          //   httpurl += this.url.add
          //   method = 'post'
          // } else {
          //   httpurl += this.url.edit
          //   method = 'put'
          // }
          httpurl += this.url.edit
          method = 'put'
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
