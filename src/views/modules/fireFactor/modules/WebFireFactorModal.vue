<template>
  <a-drawer
    title="可燃物干湿度填报"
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
    <a-spin :spinning="confirmLoading">
      <a-form-model ref="form" :model="model" :rules="validatorRules">
        <a-col>
          <a-row>
            <a-row>
              <div class="firedetail-title">空间位置信息</div>
            </a-row>
            <a-row style="padding: 0 24px">部门</a-row>
            <a-row style="padding: 0 24px">
              <a-col :span="24">
                <a-form-model-item class="labless" prop="elevation">
                  <j-select-depart
                      disabled
                      customReturnField="orgCode"
                      placeholder="请选择所属部门"
                      v-model="model.sysOrgCode"
                    />
                </a-form-model-item>
              </a-col>
            </a-row>
            <a-row style="padding-left: 24px">
              <a-col :span="10">*经度</a-col>
              <a-col :span="10">*纬度</a-col>
            </a-row>
            <a-row type="flex" justify="space-between" style="padding: 0 24px">
              <a-col>
                <a-form-model-item class="labless">
                  <a-input class="input-css" v-model="model.lng" placeholder="选择经纬度" />
                </a-form-model-item>
              </a-col>
              <a-col>
                <a-form-model-item class="labless">
                  <a-input class="input-css" v-model="model.lat" placeholder="选择经纬度" />
                </a-form-model-item>
              </a-col>
              <a-col>
                <a-form-model-item class="labless">
                  <a-button v-if="!dituStatus" @click="openMap" type="primary">选择点位</a-button>
                  <a-button v-if="dituStatus" @click="getLngLat" type="primary">获取定位</a-button>
                </a-form-model-item>
              </a-col>
            </a-row>
            <a-row style="padding: 0 24px">*海拔(米)</a-row>
            <a-row style="padding: 0 24px">
              <a-col :span="10">
                <a-form-model-item class="labless" prop="elevation">
                  <a-input class="input-css" placeholder="请输入海拔" v-model="model.elevation"></a-input>
                </a-form-model-item>
              </a-col>
              <!-- <a-col :span="4" style="margin-left: 10px">
                <a-button @click="getElevation(model.lng, model.lat)" 
                          :disabled="!model.lng || !model.lat">
                  获取海拔
                </a-button>
              </a-col> -->
            </a-row>
          </a-row>
          <a-row>
            <a-row>
              <div class="firedetail-title">可燃物干湿程度</div>
            </a-row>
            <a-row style="padding: 0 24px">
              <a-form-model-item class="labless" prop="wetDryLevel">
                <a-radio-group class="colorMulti" v-model="model.wetDryLevel">
                  <a-radio-button class="colorMulti很湿" value="很湿"> 很湿 </a-radio-button>
                  <a-radio-button class="colorMulti湿" value="湿"> 湿 </a-radio-button>
                  <a-radio-button class="colorMulti一般" value="一般"> 一般 </a-radio-button>
                  <a-radio-button class="colorMulti干" value="干"> 干 </a-radio-button>
                  <a-radio-button class="colorMulti很干" value="很干"> 很干 </a-radio-button>
                </a-radio-group>
              </a-form-model-item>
            </a-row>
          </a-row>
          <a-row>
            <a-row>
              <div class="firedetail-title">可燃物类型(多选)</div>
            </a-row>
            <a-row style="padding: 0 24px">
              <a-form-model-item class="labless" prop="combustibleType">
                <div class="multispan">
                  <span
                    v-for="item in checkOptions"
                    @click="changeType(item.label)"
                    :class="model.combustibleType.indexOf(item.label) >= 0 ? 'activespan' : ''"
                    :key="item.label"
                    >{{ item.label }}</span
                  >
                </div>
                <!-- <JCheckbox v-model="model.combustibleType" :options="checkOptions" @change="onChange"> </JCheckbox> -->
              </a-form-model-item>
            </a-row>
          </a-row>
          <a-row>
            <a-row>
              <div class="firedetail-title">上传图片</div>
            </a-row>
            <a-row style="padding: 0 24px">
              <a-form-model-item class="labless" prop="img">
                <j-image-upload class="avatar-uploader" text="上传" v-model="model.img"> </j-image-upload>
              </a-form-model-item>
            </a-row>
          </a-row>
          <a-row>
            <a-row>
              <div class="firedetail-title">备注信息</div>
            </a-row>
            <a-row style="padding: 0 24px">
              <a-col :span="24">
                <a-form-model-item prop="remark">
                  <a-textarea placeholder="请填写备注信息" v-model="model.remark" />
                </a-form-model-item>
              </a-col>
            </a-row>
          </a-row>
        </a-col>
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
    <!-- <a-modal
      title="上报位置"
      :width="800"
      style="height: 800px"
      :visible="mapVisible"
      class="modals"
      @cancel="mapHandleCancel"
      cancelText="关闭"
      footer
    > -->
    <Map
      v-if="mapVisible"
      @changeMap="changeMap"
      :edit="true"
      :centerLatLng="centers"
      @mapHandleCancel="mapHandleCancel"
      :mapVisible="mapVisible"
      :special="3"
    ></Map>
    <!-- </a-modal> -->
  </a-drawer>
</template>

<script>
import { httpAction } from '@api/manage'
import { ACCESS_TOKEN } from '@/store/mutation-types'
import Map from '@comp/mars-map/map.vue'
import moment from 'moment'
import { DEPART, USER_CODE,USER_INFO } from '@/store/mutation-types'
import Vue from 'vue'
export default {
  name: 'WebFireFactorModal',
  props: {
    dituStatus: Boolean,
  },
  components: {
    Map,
  },
  data() {
    return {
      checkOptions: [
        { label: '针叶', value: '针叶' },
        { label: '阔叶', value: '阔叶' },
        { label: '竹叶', value: '竹叶' },
        { label: '草本', value: '草本' },
        { label: '其他', value: '其他' },
      ],
      centers: [],
      mapVisible: false,
      title: '填报详情',
      visible: false,
      model: {
        combustibleType: [],
      },
      headers: { 'X-Access-Token': Vue.ls.get(ACCESS_TOKEN) },
      previewVisible: false,
      previewImage: '',
      fileList: [],
      loading: false,
      // imgUploadUrl:window._CONFIG['domianURL']+"/sys/common/uploadFile",
      imageUrl: null,
      confirmLoading: false,
      uploadLoading: false,
      validatorRules: {
        lng: [{ required: true, pattern: /^[0-9]*$/, message: '请输入数字', trigger: 'change' }],
        lat: [{ required: true, pattern: /^[0-9]*$/, message: '请输入数字', trigger: 'change' }],
        elevation: [{ required: true, pattern: /^[0-9]*$/, message: '请输入数字', trigger: 'change' }],
        wetDryLevel: [{ required: true, message: '请选择' }],
        combustibleType: [{ required: true, message: '请选择' }],
      },
      url: {
        fileUpload: window._CONFIG['domianURL'] + '/fgfws-file/sys/file/upload',
        add: '/fgfws-factor-module/webCombustible/webCombustible/add',
        edit: '/fgfws-factor-module/webCombustible/webCombustible/edit',
      },
    }
  },
  computed: {
    uploadAction: function () {
      return this.url.fileUpload
    },
    combustibleTypeArr() {
      return this.model.combustibleType.split(',')
    },
  },
  created() {},
  methods: {
    changeMap(obj) {
      this.model.lng = obj.lng
      this.model.lat = obj.lat
      this.getElevation(obj.lng, obj.lat)
    },
    async getElevation(lng,lat){
      if(!lng||!lat){
        this.$message.warning('请先选择经纬度')
        return
      }
      try {
        this.confirmLoading = true
        // 使用公共高程服务API
        const url = `https://api.open-elevation.com/api/v1/lookup?locations=${lat},${lng}`
        const response = await fetch(url)
        const data = await response.json()
        
        if (data.results && data.results.length > 0) {
          // 四舍五入取整，单位米
          this.model.elevation = Math.round(data.results[0].elevation)
        }
      } catch (error) {
        console.error('获取海拔失败:', error)
        this.$message.error('海拔获取失败，请手动输入')
      } finally {
        this.confirmLoading = false
      }
    },
    getLngLat() {
      this.$parent.getPosition(this.model.id)
    },
    onChange(checkedValues) {
      console.log('checked = ', checkedValues)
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
    getBase64(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.readAsDataURL(file)
        reader.onload = () => resolve(reader.result)
        reader.onerror = (error) => reject(error)
      })
    },
    handleCancels() {
      this.previewVisible = false
    },
    async handlePreview(file) {
      if (!file.url && !file.preview) {
        file.preview = await getBase64(file.originFileObj)
      }
      this.previewImage = file.url || file.preview
      this.previewVisible = true
    },
    handleChange(info) {
      let fileList = [...info.fileList]

      // 限制文件列表的长度为3
      fileList = fileList.slice(-1)

      // 更新文件列表
      this.fileList = fileList

      // 处理上传结果
      // let hopeImg = this.fileList.at(-1);
      fileList.forEach((file) => {
        if (file.response && file.response.success) {
          // 上传成功
          console.log('上传成功图图', file)
          this.imageUrl = file.response.result
          this.model.img = this.imageUrl
          console.log(this.imageUrl)
        } else if (!file.response.success) {
          // 上传失败
          console.log('shibai')
        }
      })
    },
    beforeUpload(file) {
      const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png'
      if (!isJpgOrPng) {
        this.$message.error('You can only upload JPG file!')
      }
      const isLt2M = file.size / 1024 / 1024 < 2
      if (!isLt2M) {
        this.$message.error('Image must smaller than 2MB!')
      }
      return isJpgOrPng && isLt2M
    },
    add() {
      //初始化默认值
      this.edit({ combustibleType: '' })
    },
    edit(record) {
      this.model = Object.assign({}, record)
      if (this.model.combustibleType) {
        this.model.combustibleType = this.model.combustibleType.split(',')
      } else {
        this.model.combustibleType = []
      }
      if(!this.model.sysOrgCode){
        this.model.sysOrgCode = Vue.ls.get(USER_INFO).orgCode
      }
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
          let obj = JSON.parse(JSON.stringify(this.model))
          if (obj.combustibleType) {
            obj.combustibleType = String(obj.combustibleType)
          }
          httpAction(httpurl, obj, method)
            .then((res) => {
              if (res.success) {
                that.$message.success(res.message)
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
    changeType(type) {
      if (this.model.combustibleType.indexOf(type) > -1) {
        let num = this.model.combustibleType.indexOf(type)
        this.model.combustibleType.splice(num, 1)
        return
      }
      this.model.combustibleType.push(type)
    },
  },
}
</script>

<style lang="less" scoped>
.multispan {
  display: flex;
  justify-content: space-between;
  span {
    width: 84px;
    height: 32px;
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: #f5f9fa;
    border: 1px solid #d9d9d9;
    &:hover {
      color: #0052d9;
    }
  }
  .activespan {
    color: #0052d9;
    border: 1px solid #0052d9;
  }
}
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
.colorMulti很湿 {
  position: relative;
  // border: 2px solid #6ca7fc;
  &::after {
    content: '';
    position: absolute;
    top: -10px;
    right: -10px;
    border-width: 10px;
    border-style: solid;
    transform: rotate(45deg);
    border-color: transparent transparent #6ca7fc transparent;
  }
}
.colorMulti湿 {
  position: relative;
  // border: 2px solid #60A6A6;
  &::after {
    content: '';
    position: absolute;
    top: -10px;
    right: -10px;
    border-width: 10px;
    border-style: solid;
    transform: rotate(45deg);
    border-color: transparent transparent #60A6A6 transparent;
  }
}
.colorMulti一般 {
  position: relative;
  // border: 2px solid #2D5BFF;
  &::after {
    content: '';
    position: absolute;
    top: -10px;
    right: -10px;
    border-width: 10px;
    border-style: solid;
    transform: rotate(45deg);
    border-color: transparent transparent #2D5BFF transparent;
  }
}
.colorMulti干 {
  position: relative;
  // border: 2px solid #E9A226;
  &::after {
    content: '';
    position: absolute;
    top: -10px;
    right: -10px;
    border-width: 10px;
    border-style: solid;
    transform: rotate(45deg);
    border-color: transparent transparent #E9A226 transparent;
  }
}
.colorMulti很干 {
  position: relative;
  // border: 2px solid #DB0000;
  &::after {
    content: '';
    position: absolute;
    top: -10px;
    right: -10px;
    border-width: 10px;
    border-style: solid;
    transform: rotate(45deg);
    border-color: transparent transparent #DB0000 transparent;
  }
}
.colorMulti{
  ::v-deep{
    .ant-radio-button-wrapper-checked{
      border: 1px solid #0052D9;
    }
  }
}
</style>