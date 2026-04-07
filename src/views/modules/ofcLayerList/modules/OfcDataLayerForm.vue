<template>
  <a-spin :spinning="confirmLoading">
    <j-form-container :disabled="formDisabled">
      <a-form-model ref="form" :model="model" :rules="validatorRules" slot="detail">
        <a-row>
          <a-col :span="12">
            <a-form-model-item label="图层名称" :labelCol="labelCol" :wrapperCol="wrapperCol" prop="layerName">
              <a-input v-model="model.layerName" placeholder="请输入图层名称"></a-input>
            </a-form-model-item>
          </a-col>
          <a-col :span="12">
            <a-form-model-item label="层级类型" :labelCol="labelCol" :wrapperCol="wrapperCol" prop="indexType">
              <a-select v-model="model.indexType" placeholder="请选择层级类型">
                <a-select-option value="0">目录</a-select-option>
                <a-select-option value="1">图层</a-select-option>
              </a-select>
            </a-form-model-item>
          </a-col>
          <a-col :span="24">
            <a-form-model-item label="上级id" :labelCol="labelCol" :wrapperCol="wrapperCol" prop="pid">
              <!--              <a-input-number v-model="model.pid" placeholder="请输入上级id" style="width: 100%" />-->
              <a-tree-select
                v-model="model.pid"
                style="width: 100%"
                :dropdown-style="{ maxHeight: '400px', overflow: 'auto' }"
                :tree-data="pidData"
                show-search
                :replace-fields="replaceFields"
                :allowClear="true"
                placeholder="请选择部门"
                treeNodeFilterProp="title"
              ></a-tree-select>
            </a-form-model-item>
          </a-col>
          <a-col :span="24">
            <a-form-model-item label="服务请求参数" :labelCol="labelCol" :wrapperCol="wrapperCol" prop="parameters">
              <a-input v-model="model.parameters" placeholder="请输入服务请求参数"></a-input>
            </a-form-model-item>
          </a-col>
          <a-col :span="24">
            <a-form-model-item label="服务地址" :labelCol="labelCol" :wrapperCol="wrapperCol" prop="url">
              <a-input v-model="model.url" placeholder="请输入服务地址"></a-input>
            </a-form-model-item>
          </a-col>
          <a-col :span="12">
            <a-form-model-item label="显示顺序" :labelCol="labelCol" :wrapperCol="wrapperCol" prop="orderNum">
              <a-input-number v-model="model.orderNum" placeholder="请输入显示顺序" style="width: 100%" />
            </a-form-model-item>
          </a-col>

          <a-col :span="12">
            <a-form-model-item label="图层类型" :labelCol="labelCol" :wrapperCol="wrapperCol" prop="layerType">
              <a-input v-model="model.layerType" placeholder="请输入图层类型"></a-input>
            </a-form-model-item>
          </a-col>
          <a-col :span="12">
            <a-form-model-item label="包含图层" :labelCol="labelCol" :wrapperCol="wrapperCol" prop="layers">
              <a-input v-model="model.layers" placeholder="请输入包含图层"></a-input>
            </a-form-model-item>
          </a-col>
          <a-col :span="12">
            <a-form-model-item label="瓦片数据坐标系信息" :labelCol="labelCol" :wrapperCol="wrapperCol" prop="crs">
              <a-input v-model="model.crs" placeholder="请输入瓦片数据坐标系信息"></a-input>
            </a-form-model-item>
          </a-col>
          <a-col :span="12">
            <a-form-model-item
              label="瓦片支持最低层级"
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              prop="minimumLevel"
            >
              <a-input-number v-model="model.minimumLevel" placeholder="请输入瓦片支持最低层级" style="width: 100%" />
            </a-form-model-item>
          </a-col>
          <a-col :span="12">
            <a-form-model-item
              label="瓦片支持最高层级"
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              prop="maximumLevel"
            >
              <a-input-number v-model="model.maximumLevel" placeholder="请输入瓦片支持最高层级" style="width: 100%" />
            </a-form-model-item>
          </a-col>
          <a-col :span="12">
            <a-form-model-item label="图层叠加层次" :labelCol="labelCol" :wrapperCol="wrapperCol" prop="zIndex">
              <a-input-number v-model="model.zIndex" placeholder="请输入图层叠加层次" style="width: 100%" />
            </a-form-model-item>
          </a-col>
          <a-col :span="12">
            <a-form-model-item label="透明度" :labelCol="labelCol" :wrapperCol="wrapperCol" prop="opacity">
              <a-slider :default-value="0" :min="0" :max="1" v-model="model.opacity" :step="0.1" />
            </a-form-model-item>
          </a-col>
          <a-col :span="12">
            <a-form-model-item label="显示" :labelCol="labelCol" :wrapperCol="wrapperCol" prop="isShow">
              <j-switch v-model="model.isShow"></j-switch>
            </a-form-model-item>
          </a-col>

          <a-col :span="12">
            <a-form-model-item label="高亮显示样式" :labelCol="labelCol" :wrapperCol="wrapperCol" prop="highLight">
              <a-input v-model="model.highLight" placeholder="请输入高亮显示样式"></a-input>
            </a-form-model-item>
          </a-col>
          <a-col :span="12">
            <a-form-model-item label="定位视角" :labelCol="labelCol" :wrapperCol="wrapperCol" prop="center">
              <a-input v-model="model.center" placeholder="请输入定位视角"></a-input>
            </a-form-model-item>
          </a-col>
          <a-col :span="12">
            <a-form-model-item label="弹窗值" :labelCol="labelCol" :wrapperCol="wrapperCol" prop="popup">
              <a-input v-model="model.popup" placeholder="请输入弹窗值"></a-input>
            </a-form-model-item>
          </a-col>
          <a-col :span="12">
            <a-form-model-item label="数据样式" :labelCol="labelCol" :wrapperCol="wrapperCol" prop="symbol">
              <a-input v-model="model.symbol" placeholder="请输入数据样式"></a-input>
            </a-form-model-item>
          </a-col>
          <a-col :span="12">
            <a-form-model-item label="状态" :labelCol="labelCol" :wrapperCol="wrapperCol" prop="showStatus">
              <j-switch v-model="model.showStatus"></j-switch>
            </a-form-model-item>
          </a-col>
          <a-col :span="12">
            <a-form-model-item label="图标" :labelCol="labelCol" :wrapperCol="wrapperCol" prop="showStatus">
              <j-image-upload v-model="model.img" ></j-image-upload>
            </a-form-model-item>
          </a-col>
        </a-row>
      </a-form-model>
    </j-form-container>
  </a-spin>
</template>

<script>
import { httpAction, getAction } from '@/api/manage'
import { validateDuplicateValue } from '@/utils/util'
import Vue from 'vue'

export default {
  name: 'OfcDataLayerForm',
  components: {},
  props: {
    //表单禁用
    disabled: {
      type: Boolean,
      default: false,
      required: false,
    },
  },
  data() {
    return {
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
      validatorRules: {},
      url: {
        add: '/fgfws-factor-module/office/ofcDataLayer/add',
        edit: '/fgfws-factor-module/office/ofcDataLayer/edit',
        queryById: '/fgfws-factor-module/office/ofcDataLayer/queryById',
      },
      replaceFields: {
        title: 'layerName',
        value: 'id',
        key: 'id',
      },
      pidData: [],
    }
  },
  computed: {
    formDisabled() {
      return this.disabled
    },
  },
  created() {
    //备份model原始值
    this.modelDefault = JSON.parse(JSON.stringify(this.model))
    this.getPid()
  },
  methods: {
    getPid() {
      getAction('/fgfws-factor-module/office/ofcDataLayer/getDataLayerMenu').then((res) => {
        this.pidData = res.result
      })
    },
    add() {
      this.edit(this.modelDefault)
    },
    edit(record) {
      this.model = Object.assign({}, record)
      this.visible = true
    },
    submitForm() {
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
            })
        }
      })
    },
  },
}
</script>
