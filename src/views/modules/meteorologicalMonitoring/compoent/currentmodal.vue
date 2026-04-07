<template>
  <a-drawer
    title="新增站点"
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
              <div class="firedetail-title">站点信息</div>
            </a-row>
            <a-row style="padding: 0 24px">*站点名称</a-row>
            <a-row style="padding: 0 24px">
              <a-col :span="24">
                <a-form-model-item class="labless" prop="stationName1">
                  <a-input class="input-css" placeholder="请输入站点名称" v-model="model.stationName1"></a-input>
                </a-form-model-item>
              </a-col>
            </a-row>
            <a-row style="padding: 0 24px">*所属部门区划</a-row>
            <a-row style="padding: 0 24px">
              <a-col :span="24">
                <a-form-model-item class="labless" prop="stationTemp9">
                  <j-select-depart
                      customReturnField="orgCode"
                      placeholder="请选择所属部门"
                      v-model="model.stationTemp9"
                    />
                </a-form-model-item>
              </a-col>
            </a-row>
          </a-row>
           <a-row>
            <a-row>
              <div class="firedetail-title">空间位置信息</div>
            </a-row>
            <a-row style="padding-left: 24px">
              <a-col :span="10">*经度</a-col>
              <a-col :span="10">*纬度</a-col>
            </a-row>
            <a-row type="flex" justify="space-between" style="padding: 0 24px">
              <a-col>
                <a-form-model-item class="labless" >
                  <a-input class="input-css" v-model="model.stationX" placeholder="选择经纬度" />
                </a-form-model-item>
              </a-col>
              <a-col>
                <a-form-model-item class="labless" >
                  <a-input class="input-css" v-model="model.stationY" placeholder="选择经纬度" />
                </a-form-model-item>
              </a-col>
              <a-col>
                <a-form-model-item class="labless">
                  <a-button  @click="openMap" type="primary">选择点位</a-button>
                </a-form-model-item>
              </a-col>
            </a-row>
            <a-row style="padding: 0 24px">海拔(米)</a-row>
            <a-row style="padding: 0 24px">
              <a-col :span="10">
                <a-form-model-item class="labless" prop="stationHeight">
                  <a-input class="input-css" placeholder="请输入海拔" v-model="model.stationHeight"></a-input>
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
      <Map v-if="mapVisible" @changeMap='changeMap' :edit='true' :centerLatLng="centers" @mapHandleCancel='mapHandleCancel' :mapVisible='mapVisible' :special="3"></Map>
    <!-- </a-modal> -->
  </a-drawer>
</template>

<script>
import { httpAction } from '@api/manage'
import { ACCESS_TOKEN } from '@/store/mutation-types'
import Map from '@comp/mars-map/map.vue'
import moment from 'moment'
import { DEPART, USER_CODE } from '@/store/mutation-types'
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
      model: {},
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
        stationName1: [{ required: true,  message: '请输入站点名称'}],
        stationTemp9: [{ required: true}],
        stationX: [{ required: true}],
        stationY: [{ required: true }],
        combustibleType: [{ required: true, message: '请选择' }],
        img: [{ required: true, message: '请上传图片' }],
      },
      url: {
        fileUpload: window._CONFIG['domianURL'] + '/fgfws-file/sys/file/upload',
        add: '/fgfws-factor-module/txStation/txStation/add',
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
    changeMap(obj){
      this.model.stationX = obj.lng
      this.model.stationY = obj.lat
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
      if(this.model.stationX&&this.model.stationY){
        this.centers = [this.model.stationY, this.model.stationX]
      }else{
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
                // that.$emit('ok')
                that.$parent.getStation()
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
</style>