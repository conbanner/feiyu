<template>
  <a-drawer :title="title" :width="528" :visible="visible" :maskClosable="true" :confirmLoading="confirmLoading"
    @ok="handleOk" @cancel="handleCancel" @close="handleCancel" class="drawersty" :bodyStyle="{ padding: 0 }"
    cancelText="关闭">
    <div class="formtitle"><span>燃点信息</span></div>
    <a-spin :spinning="confirmLoading">
      <a-form-model ref="form" v-bind="formItemLayout" :model="model" :layout="vertical" :rules="validatorRules"
        v-if="topstatusds == '1'">
        <a-form-model-item class="formsty" prop="samplePlotNo" label="样地编号">
          <a-input class="inputsty" placeholder="样地编号" v-model="model.samplePlotNo" />
        </a-form-model-item>
        <a-form-model-item class="formsty" prop="toponymy" label="小地名">
          <a-input class="inputsty" placeholder="小地名" v-model="model.toponymy" />
        </a-form-model-item>
        <a-form-model-item class="formsty" prop="agrotype" label="土壤类型">
          <a-input class="inputsty" placeholder="土壤类型" v-model="model.agrotype" />
        </a-form-model-item>
        <a-form-model-item class="formsty" prop="aspect" label="坡向">
          <a-input class="inputsty" placeholder="坡向" v-model="model.aspect" />
        </a-form-model-item>
        <a-form-model-item class="formsty" prop="averageTreeHeight	" label="平均树高单位(米)">
          <a-input class="inputsty" placeholder="平均树高" v-model="model.averageTreeHeight" />
        </a-form-model-item>
        <a-form-model-item class="formsty" prop="averageTreeHeight	" label="郁闭度(树冠覆盖地面的程度)	">
          <a-input class="inputsty" placeholder="郁闭度" v-model="model.canopyDensity" />
        </a-form-model-item>
        <a-form-model-item class="formsty" prop="createBy	" label="创建人">
          <a-input class="inputsty" placeholder="创建人" v-model="model.createBy" />
        </a-form-model-item>
        <a-form-model-item class="formsty" prop="county" label="选择区划">
          <j-select-depart class="selectdepartsty" customReturnField="orgCode" placeholder="请选择所属区划"
            v-model="model.county" :multi="false" />
        </a-form-model-item>
        <!-- <a-form-model-item class="labless formsty" label="创建时间">
          <a-range-picker class="rangestyle" ref="mydatearr" v-model="datearrtow" format="YYYY-MM-DD HH:mm"
            valueFormat="YYYY-MM-DD HH:mm" @change="onChangetwo" />
        </a-form-model-item> -->
        <a-form-model-item class="formsty" prop="dominantTreeSpecies	" label="优势树种">
          <a-input class="inputsty" placeholder="优势树种" v-model="model.dominantTreeSpecies" />
        </a-form-model-item>
        <a-form-model-item class="formsty" prop="elevation	" label="海拔(单位:米)">
          <a-input class="inputsty" placeholder="海拔(单位:米)" v-model="model.elevation" />
        </a-form-model-item>
        <a-form-model-item class="formsty" prop="lat" label="纬度">
          <a-input class="inputsty" placeholder="纬度" v-model="model.lat" />
        </a-form-model-item>
        <a-form-model-item class="formsty" prop="lng" label="经度">
          <a-input class="inputsty" placeholder="经度" v-model="model.lng" />
        </a-form-model-item>
        <a-form-model-item class="formsty" prop="meanDbh" label="平均胸径(单位：厘米)">
          <a-input class="inputsty" placeholder="平均胸径(单位：厘米)" v-model="model.meanDbh" />
        </a-form-model-item>
        <a-form-model-item class="formsty" prop="slope" label="坡度">
          <a-input class="inputsty" placeholder="坡度" v-model="model.slope" />
        </a-form-model-item>
        <a-form-model-item class="formsty" prop="slopePosition" label="坡位">
          <a-input class="inputsty" placeholder="坡位" v-model="model.slopePosition" />
        </a-form-model-item>
        <a-form-model-item class="formsty" prop="soilTexture" label="土壤质地">
          <a-input class="inputsty" placeholder="土壤质地" v-model="model.soilTexture" />
        </a-form-model-item>
        <a-form-model-item class="formsty" prop="sysOrgCode" label="部门编码">
          <a-input class="inputsty" placeholder="部门编码" v-model="model.sysOrgCode" />
        </a-form-model-item>
        <a-form-model-item class="formsty" prop="thicknessOfSoil" label="土壤厚度(单位：厘米)">
          <a-input class="inputsty" placeholder="土壤厚度(单位：厘米)" v-model="model.thicknessOfSoil" />
        </a-form-model-item>
        <a-form-model-item class="formsty" prop="town" label="乡镇(林场)">
          <a-input class="inputsty" placeholder="乡镇(林场)" v-model="model.town" />
        </a-form-model-item>
        <a-form-model-item class="formsty" prop="treeSpeciesComposition" label="树种组成">
          <a-input class="inputsty" placeholder="树种组成" v-model="model.treeSpeciesComposition" />
        </a-form-model-item>
        <a-form-model-item class="formsty" prop="updateBy" label="修改人">
          <a-input class="inputsty" placeholder="修改人" v-model="model.updateBy" />
        </a-form-model-item>
        <a-form-model-item class="formsty" prop="village" label="村(管护站)">
          <a-input class="inputsty" placeholder="村(管护站)" v-model="model.village" />
        </a-form-model-item>
        <!-- <a-form-model-item class="formsty" prop="measure" label="摘要">
          <a-input class="inputsty" placeholder="请输入摘要" v-model="model.digest" />
        </a-form-model-item> -->
        <!-- <a-form-model-item class="formsty" prop="details" label="内容">
          <j-editor v-model="model.details" />
        </a-form-model-item>
        <div class="formtitle"><span>上传图片(支持JPG/PNG）</span></div>
        <a-form-model-item class="formsty" prop="img" label="图片">
          <j-image-upload class="avatar-uploader" text="上传" v-model="model.img"> </j-image-upload>
        </a-form-model-item> -->
      </a-form-model>
      <!-- 调查信息 -->
      <a-form-model ref="form" v-bind="formItemLayout" :model="model" :layout="vertical" :rules="validatorRules" v-else>
        <a-form-model-item class="formsty" prop="samplePlotNo" label="样地编号">
          <a-input class="inputsty" placeholder="样地编号" v-model="model.samplePlotNo" />
        </a-form-model-item>
        <a-form-model-item class="formsty" prop="investigatingOfficer" label="调查人员">
          <a-input class="inputsty" placeholder="调查人员" v-model="model.investigatingOfficer" />
        </a-form-model-item>
        <a-form-model-item class="formsty" prop="testType" label="测试类型">
          <a-input class="inputsty" placeholder="测试类型" v-model="model.testType" />
        </a-form-model-item>
        <a-form-model-item class="formsty" prop="samplePlot1" label="样方1">
          <a-input class="inputsty" placeholder="样方1" v-model="model.samplePlot1" />
        </a-form-model-item>
        <a-form-model-item class="formsty" prop="averageThickness1" label="样方1平均厚度">
          <a-input class="inputsty" placeholder="样方1平均厚度" v-model="model.averageThickness1" />
        </a-form-model-item>
        <a-form-model-item class="formsty" prop="samplePlot2" label="样方2">
          <a-input class="inputsty" placeholder="样方2" v-model="model.samplePlot2" />
        </a-form-model-item>
        <a-form-model-item class="formsty" prop="averageThickness2" label="样方1平均厚度2">
          <a-input class="inputsty" placeholder="样方1平均厚度2" v-model="model.averageThickness2" />
        </a-form-model-item>
        <a-form-model-item class="formsty" prop="samplePlot3" label="样方3">
          <a-input class="inputsty" placeholder="样方3" v-model="model.samplePlot3" />
        </a-form-model-item>
        <a-form-model-item class="formsty" prop="averageThickness3" label="样方1平均厚度3">
          <a-input class="inputsty" placeholder="样方1平均厚度3" v-model="model.averageThickness3" />
        </a-form-model-item>
        <a-form-model-item class="formsty" prop="samplePlot4" label="样方4">
          <a-input class="inputsty" placeholder="样方4" v-model="model.samplePlot4" />
        </a-form-model-item>
        <a-form-model-item class="formsty" prop="averageThickness4" label="样方1平均厚度4">
          <a-input class="inputsty" placeholder="样方1平均厚度4" v-model="model.averageThickness4" />
        </a-form-model-item>
        <a-form-model-item class="formsty" prop="samplePlot5" label="样方5">
          <a-input class="inputsty" placeholder="样方5" v-model="model.samplePlot5" />
        </a-form-model-item>
        <a-form-model-item class="formsty" prop="averageThickness5" label="样方1平均厚度5">
          <a-input class="inputsty" placeholder="样方1平均厚度5" v-model="model.averageThickness5" />
        </a-form-model-item>
        <!-- <a-form-model-item class="formsty" prop="county" label="选择区划">
          <j-select-depart class="selectdepartsty" customReturnField="orgCode" placeholder="请选择所属区划"
            v-model="model.county" :multi="false" />
        </a-form-model-item> -->
        <a-form-model-item class="labless formsty" label="调查日期">
          <a-range-picker class="rangestyle" ref="mydatearr" v-model="model.investigatingDate" format="YYYY-MM-DD HH:mm"
            valueFormat="YYYY-MM-DD HH:mm" @change="onChangetwo" />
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
        add: '/fgfws-factor-module/testCombustibleMsg/testCombustibleMsg/add',
        edit: '/fgfws-factor-module/testCombustibleMsg/testCombustibleMsg/edit',
      },
      readOnly: false,
      topstatusds: '',
      datearrtow: ''
    }
  },
  created() {

  },
  methods: {
    add(topstatus) {
      this.topstatusds = topstatus
      // console.log('携带的参数', topstatus)
      if (topstatus == '1') {
        this.url.add = '/fgfws-factor-module/testCombustibleMsg/testCombustibleMsg/add'
      } else {
        this.url.add = '/fgfws-factor-module/testCombustibleCapacity/testCombustibleCapacity/add'
      }
      this.edit({})
    },
    edit(record, topstatus) {
      this.topstatusds = topstatus
      if (topstatus == '1') {
        this.url.add = '/fgfws-factor-module/testCombustibleMsg/testCombustibleMsg/edit'
      } else {
        this.url.add = '/fgfws-factor-module/testCombustibleCapacity/testCombustibleCapacity/edit'
      }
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
</style>