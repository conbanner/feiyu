<template>
  <a-drawer
    title="人为活动监测填报"
    :width="528"
    :visible="visible"
    :confirmLoading="confirmLoading"
    @close="handleCancel"
    switchFullscreen
    @ok="handleOk"
    :mask="!dituStatus"
    @cancel="handleCancel"
    cancelText="关闭"
  >
    <div class="firedetail-title">人为活动情况</div>
    <a-spin :spinning="confirmLoading">
      <a-form-model ref="form" :model="model" :rules="validatorRules">
        <a-form-model-item class="labless formsty" prop="activeType">
          <a-radio-group class="radiogroup" :disabled='title=="编辑"?true:false' v-model="model.activeType" @change="activeTypeChange">
             <a-radio-button value="重大活动">重大活动</a-radio-button>
            <a-radio-button value="重大事件">重大事件</a-radio-button>
            
            <a-radio-button value="其他">其他</a-radio-button>
          </a-radio-group>
        </a-form-model-item>
        <a-row v-if="model.activeType === '重大活动'" type="flex" justify="space-between">
          <a-col :span="11">
            <a-form-model-item class="labless formsty" label="活动名称" prop="activityName">
              <a-input class="input-css" v-model="model.activityName" placeholder="请输入活动名称" />
            </a-form-model-item>
          </a-col>
          <a-col :span="11">
            <a-form-model-item class="labless formsty" label="预计参与人次" prop="flowNum">
              <a-input class="input-css" v-model="model.flowNum" placeholder="请输入预计参与人次" />
            </a-form-model-item>
          </a-col>
        </a-row>
        <a-row v-if="model.activeType === '重大事件'" type="flex" justify="space-between">
          <a-col :span="11">
            <a-form-model-item class="labless formsty" label="事件名称" prop="activityName">
              <a-input class="input-css" v-model="model.activityName" placeholder="请输入事件名称" />
            </a-form-model-item>
          </a-col>
          <a-col :span="11">
            <a-form-model-item class="labless formsty" label="预计参与人次" prop="flowNum">
              <a-input class="input-css" v-model="model.flowNum" placeholder="请输入预计参与人次" />
            </a-form-model-item>
          </a-col>
        </a-row>
        <a-form-model-item class="labless formsty" label="起止时间">
          <a-range-picker
            class="rangestyle"
            ref="mydatearr"
            v-model="datearr"
            format="YYYY-MM-DD HH:mm"
            valueFormat="YYYY-MM-DD HH:mm"
            @change="onChange"
          />
        </a-form-model-item>
        <a-row v-if="model.activeType === '重大活动'">
          <a-form-model-item class="formsty" prop="activeExplain" label="活动详情">
            <a-textarea placeholder="类型为重大活动时应明确活动名称、参与人数等内容" v-model="model.activeExplain" />
          </a-form-model-item>
        </a-row>
        <a-row v-if="model.activeType === '重大事件'">
          <a-form-model-item class="formsty" prop="activeExplain" label="事件详情">
            <a-textarea placeholder="类型为重大事件时应明确事件名称、参与人数等内容" v-model="model.activeExplain" />
          </a-form-model-item>
        </a-row>
        <!-- </a-row> -->
        <!-- <a-row>
            <a-row style="padding: 0 24px"> *重复上报时间 </a-row>
            <a-row> -->
        <a-form-model-item class="labless formsty" prop="repeatTime" label="重复上报时间">
          <a-radio-group v-model="model.repeatTime">
            <a-radio-button value="不重复"> 不重复 </a-radio-button>
            <a-radio-button value="重复"> 重复 </a-radio-button>
            <template v-if="model.repeatTime=='重复'">
              <a-radio-button value="日"> 日 </a-radio-button>
              <a-radio-button value="周"> 周 </a-radio-button>
              <a-radio-button value="月"> 月 </a-radio-button>
              <a-radio-button value="年"> 年 </a-radio-button>
            </template>
             <a-radio-button v-if="model.repeatTime=='日'" value="日"> 日 </a-radio-button>
              <a-radio-button v-if="model.repeatTime=='周'" value="周"> 周 </a-radio-button>
              <a-radio-button v-if="model.repeatTime=='月'" value="月"> 月 </a-radio-button>
              <a-radio-button v-if="model.repeatTime=='年'" value="年"> 年 </a-radio-button>
          </a-radio-group>
        </a-form-model-item>
        <!-- </a-row>
          </a-row> -->
        <a-row v-if="model.activeType === '重大活动'">
          <a-row>
            <div class="firedetail-title">空间位置信息</div>
          </a-row>
         <a-row style="padding: 0 24px">部门</a-row>
            <a-row style="padding: 0 24px">
              <a-col :span="24">
                <a-form-model-item class="labless" prop="elevation">
                  <j-select-depart
                      customReturnField="orgCode"
                      placeholder="请选择所属部门"
                      v-model="model.sysOrgCode"
                    />
                </a-form-model-item>
              </a-col>
            </a-row>
          <a-row type="flex" justify="space-between">
            <a-col :span="8">
              <a-form-model-item class="labless formsty" label="经度">
                <a-input class="input-css" v-model="model.lng" placeholder="选择经纬度" />
              </a-form-model-item>
            </a-col>
            <a-col :span="8">
              <a-form-model-item class="labless formsty" label="纬度">
                <a-input class="input-css" v-model="model.lat" placeholder="选择经纬度" />
              </a-form-model-item>
            </a-col>
            <a-col class="disbtn" :span="8">
              <!-- <a-form-model-item class="labless"> -->
              <a-button v-if="!dituStatus" type="primary" @click="openMap">选择点位</a-button>
              <a-button v-if="dituStatus" @click="getLngLat" type="primary">获取定位</a-button>
              <!-- </a-form-model-item> -->
            </a-col>
          </a-row>
        </a-row>
        <a-row v-if="model.activeType === '重大事件'">
          <a-row>
            <div class="firedetail-title">空间位置信息</div>
          </a-row>
          <a-row style="padding: 0 24px">部门</a-row>
            <a-row style="padding: 0 24px">
              <a-col :span="24">
                <a-form-model-item class="labless" prop="elevation">
                  <j-select-depart
                      customReturnField="orgCode"
                      placeholder="请选择所属部门"
                      v-model="model.sysOrgCode"
                    />
                </a-form-model-item>
              </a-col>
            </a-row>
          <a-row type="flex" justify="space-between">
            <a-col :span="8">
              <a-form-model-item class="labless formsty" label="经度">
                <a-input class="input-css" v-model="model.lng" placeholder="选择经纬度" />
              </a-form-model-item>
            </a-col>
            <a-col :span="8">
              <a-form-model-item class="labless formsty" label="纬度">
                <a-input class="input-css" v-model="model.lat" placeholder="选择经纬度" />
              </a-form-model-item>
            </a-col>
            <a-col class="disbtn" :span="8">
              <!-- <a-form-model-item class="labless"> -->
              <a-button v-if="!dituStatus" type="primary" @click="openMap">选择点位</a-button>
              <a-button v-if="dituStatus" @click="getLngLat" type="primary">获取定位</a-button>
              <!-- </a-form-model-item> -->
            </a-col>
          </a-row>
        </a-row>
        <!-- <a-row>
            <a-row> -->
        <div class="firedetail-title">上传附件(支持PDF/JPG/PNG/XLS/DOCX)</div>
        <!-- </a-row>
            <a-row> -->
        <a-form-model-item class="labless formsty" prop="fileName">
          <j-upload class="avatar-uploader" text="上传" v-model="model.fileName"> </j-upload>
        </a-form-model-item>
        <!-- </a-row>
          </a-row> -->
        <!-- </a-col> -->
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
    <Map
      v-if="mapVisible"
      @changeMap="changeMap"
      :edit="true"
      :centerLatLng="centers"
      @mapHandleCancel="mapHandleCancel"
      :mapVisible="mapVisible"
      :special="3"
    ></Map>
  </a-drawer>
</template>

<script>
import { httpAction } from '@api/manage'
import Map from '@comp/mars-map/map.vue'
import moment from 'moment'
import { DEPART, USER_CODE,USER_INFO } from '@/store/mutation-types'
import Vue from 'vue'

export default {
  name: 'WebActivityMonitoringModal',
  props: {
    dituStatus: Boolean,
  },
  components: {
    Map,
  },
  data() {
    return {
      centers: [],
      mapVisible: false,
      title: '操作',
      visible: false,
      model: {},
      datearr: [],
      confirmLoading: false,
      validatorRules: {
        // fileName: [{ required: true, message: '请上传' }],
        activeExplain: [{ required: true, message: '请填写' }],
        mydatearr: [{ required: true, message: '请选择' }],
        activityName: [{ required: true,pattern: /^.{4,}$/, message: '请填写至少4个字符' }],
        activeType: [{ required: true, message: '请选择' }],
        datearr: [{ required: true, message: '请选择' }],
        repeatTime: [{ required: true, message: '请选择' }],
        flowNum: [{ required: true, pattern: /^[0-9]*$/, message: '请输入数字' }],
      },
      url: {
        add: '/fgfws-factor-module/webActivityMonitoring/webActivityMonitoring/add',
        edit: '/fgfws-factor-module/webActivityMonitoring/webActivityMonitoring/edit',
      },
    }
  },
  created() {},
  methods: {
    activeTypeChange(a){
      this.model = {
        activeType:a.target.value
      }
    },
    getLngLat() {
      this.$parent.getPosition(this.model.id)
    },
    onChange(a, b, c) {
      this.model.startTime = b[0]
      this.model.endTime = b[1]
    },
    changeMap(obj) {
      this.model.lng = obj.lng
      this.model.lat = obj.lat
    },
    mapHandleCancel() {
      this.mapVisible = false
    },
    openMap() {
      if (this.model.lng && this.model.lat) {
        this.centers = [this.model.lat, this.model.lng]
      } else {
        this.centers = [29.655125, 106.908065]
      }
      this.mapVisible = !this.mapVisible
    },
    add() {
      //初始化默认值
      this.edit({ repeatTime: '不重复',activeType:'重大活动' })
    },
    edit(record) {
      this.model = Object.assign({}, record)
      this.datearr.push(this.model.startTime, this.model.endTime)
      if(!this.model.sysOrgCode){
        this.model.sysOrgCode = Vue.ls.get(USER_INFO).orgCode
      }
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
          if(this.model.repeatTime=='重复'){
            this.$message.warning('重复上报时间请选择日，周，月，年！')
            that.confirmLoading = false
            return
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
.disbtn {
  display: flex;
  justify-content: center;
  // align-items: center;
  padding-top: 44px;
}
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
.formsty {
  padding: 0 24px;
  /deep/ .ant-radio-button-wrapper{
    padding: 0 20px !important;
  }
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