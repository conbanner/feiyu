<template>
  <a-drawer
    :title="title"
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
          <template v-if="title=='新增'">
            <a-row>
            <a-row>
              <div class="firedetail-title">阈值设置方式</div>
            </a-row>
            <a-row style="padding: 0 24px">
              <a-col :span="24" style="padding: 15px 0">
                <a-form-model-item class="labless">
                  <a-radio-group class="colorMulti" v-model="type">
                    <a-radio-button class="colorMultiitem" :class="type == 1 ? 'colorMultisty' : ''" value="1">
                      全局
                    </a-radio-button>
                    <a-radio-button class="colorMultiitem" :class="type == 2 ? 'colorMultisty' : ''" value="2">
                      单个
                    </a-radio-button>
                  </a-radio-group>
                </a-form-model-item>
              </a-col>
            </a-row>
          </a-row>
          <a-row v-if="type == 1">
            <a-row>
              <div class="firedetail-title">选择设置区域</div>
            </a-row>
            <a-row style="padding: 0 24px">
              <a-col :span="24" style="padding: 15px 0">
                <a-form-model-item class="labless" prop="sysOrgCode">
                  <j-select-depart
                    customReturnField="orgCode"
                    placeholder="请选择设置区域"
                    v-model="model.sysOrgCode"
                  />
                </a-form-model-item>
              </a-col>
            </a-row>
          </a-row>
          <a-row v-if="type == 2">
            <a-row>
              <div class="firedetail-title">设置监测站</div>
            </a-row>
            <a-row style="padding: 0 24px">
              <a-col :span="12" style="padding: 15px 10px 15px 0">
                <a-form-model-item  class="labless">
                  <j-select-depart
                    customReturnField="orgCode"
                    placeholder="请选择区划筛选"
                    v-model="filterCode"
                    @change="selectDepart"
                  />
                </a-form-model-item>
              </a-col>
              <a-col :span="12" style="padding: 15px 0px 15px 0">
                <a-form-model-item class="labless" prop="stationId">
                  <a-select :allowClear="true" v-model="model.stationId" class="input-css" placeholder="关联监测站">
                    <a-select-option v-for="(item, index) in stations" :key="item.stationName1" :value="item.stationId"
                      >{{ item.stationName1 || item.stationId }}
                    </a-select-option>
                  </a-select>
                </a-form-model-item>
              </a-col>
            </a-row>
          </a-row>
          </template>
          <a-row>
            <a-row>
              <div class="firedetail-title">请设置阈值</div>
            </a-row>
            <a-row>
              <a-col :span="24">
                <a-form-model-item class="labless">
                  <div class="box-content" style="padding: 0 24px">
                    <div class="box-content-l">温度<span>(Temperature)</span></div>
                    <div class="box-content-r">
                      <div class="box-content-r-l">
                        <a-form-model-item class="labless">
                          <a-select
                            :disabled="title=='详情'?true:false"
                            :allowClear="true"
                            v-model="model.temperatureCondition"
                            placeholder="条件"
                            class="input-css"
                          >
                            <a-select-option value=">"> > </a-select-option>
                            <a-select-option value="≥"> ≥ </a-select-option>
                            <a-select-option value="<"> < </a-select-option>
                            <a-select-option value="≤"> ≤ </a-select-option>
                          </a-select>
                        </a-form-model-item>
                      </div>
                      <div class="box-content-r-r">
                        <a-form-model-item class="labless">
                          <a-input
                          :disabled="title=='详情'?true:false"
                            :allowClear="true"
                            class="input-css"
                            v-model="model.temperatureValue"
                            placeholder="℃"
                          />
                        </a-form-model-item>
                      </div>
                    </div>
                  </div>
                </a-form-model-item>
              </a-col>
            </a-row>
            <a-row>
              <a-col :span="24">
                <a-form-model-item class="labless">
                  <div class="box-content" style="padding: 0 24px">
                    <div class="box-content-l">湿度<span>(Humidity)</span></div>
                    <div class="box-content-r">
                      <div class="box-content-r-l">
                        <a-form-model-item class="labless">
                          <a-select
                          :disabled="title=='详情'?true:false"
                            :allowClear="true"
                            v-model="model.humidityCondition"
                            placeholder="条件"
                            class="input-css"
                          >
                            <a-select-option value=">"> > </a-select-option>
                            <a-select-option value="≥"> ≥ </a-select-option>
                            <a-select-option value="<"> < </a-select-option>
                            <a-select-option value="≤"> ≤ </a-select-option>
                          </a-select>
                        </a-form-model-item>
                      </div>
                      <div class="box-content-r-r">
                        <a-form-model-item class="labless">
                          <a-input :disabled="title=='详情'?true:false" :allowClear="true" class="input-css" v-model="model.humidityValue" placeholder="%" />
                        </a-form-model-item>
                      </div>
                    </div>
                  </div>
                </a-form-model-item>
              </a-col>
            </a-row>
            <a-row>
              <a-col :span="24">
                <a-form-model-item class="labless">
                  <div class="box-content" style="padding: 0 24px">
                    <div class="box-content-l">风速<span>(Wind speed)</span></div>
                    <div class="box-content-r">
                      <div class="box-content-r-l">
                        <a-form-model-item class="labless">
                          <a-select
                            :allowClear="true"
                            :disabled="title=='详情'?true:false"
                            v-model="model.windspeedCondition"
                            placeholder="条件"
                            class="input-css"
                          >
                            <a-select-option value=">"> > </a-select-option>
                            <a-select-option value="≥"> ≥ </a-select-option>
                            <a-select-option value="<"> < </a-select-option>
                            <a-select-option value="≤"> ≤ </a-select-option>
                          </a-select>
                        </a-form-model-item>
                      </div>
                      <div class="box-content-r-r">
                        <a-form-model-item class="labless">
                          <a-input
                          :disabled="title=='详情'?true:false"
                            :allowClear="true"
                            class="input-css"
                            v-model="model.windspeedValue"
                            placeholder="m/s"
                          />
                        </a-form-model-item>
                      </div>
                    </div>
                  </div>
                </a-form-model-item>
              </a-col>
            </a-row>
            <a-row>
              <a-col :span="24">
                <a-form-model-item class="labless">
                  <div class="box-content" style="padding: 0 24px">
                    <div class="box-content-l">雨量<span>(Rainfall)</span></div>
                    <div class="box-content-r">
                      <div class="box-content-r-l">
                        <a-form-model-item class="labless">
                          <a-select
                          :disabled="title=='详情'?true:false"
                            :allowClear="true"
                            v-model="model.rainfallCondition"
                            placeholder="条件"
                            class="input-css"
                          >
                            <a-select-option value=">"> > </a-select-option>
                            <a-select-option value="≥"> ≥ </a-select-option>
                            <a-select-option value="<"> < </a-select-option>
                            <a-select-option value="≤"> ≤ </a-select-option>
                          </a-select>
                        </a-form-model-item>
                      </div>
                      <div class="box-content-r-r">
                        <a-form-model-item class="labless">
                          <a-input
                          :disabled="title=='详情'?true:false"
                            :allowClear="true"
                            class="input-css"
                            v-model="model.rainfallValue"
                            placeholder="mm"
                          />
                        </a-form-model-item>
                      </div>
                    </div>
                  </div>
                </a-form-model-item>
              </a-col>
            </a-row>
            <a-row>
              <a-col :span="24">
                <a-form-model-item class="labless">
                  <div class="box-content" style="padding: 0 24px">
                    <div class="box-content-l">气压<span>(Pressure)</span></div>
                    <div class="box-content-r">
                      <div class="box-content-r-l">
                        <a-form-model-item class="labless">
                          <a-select
                          :disabled="title=='详情'?true:false"
                            :allowClear="true"
                            v-model="model.pressureCondition"
                            placeholder="条件"
                            class="input-css"
                          >
                            <a-select-option value=">"> > </a-select-option>
                            <a-select-option value="≥"> ≥ </a-select-option>
                            <a-select-option value="<"> < </a-select-option>
                            <a-select-option value="≤"> ≤ </a-select-option>
                          </a-select>
                        </a-form-model-item>
                      </div>
                      <div class="box-content-r-r">
                        <a-form-model-item class="labless">
                          <a-input
                          :disabled="title=='详情'?true:false"
                            :allowClear="true"
                            class="input-css"
                            v-model="model.pressureValue"
                            placeholder="Pa"
                          />
                        </a-form-model-item>
                      </div>
                    </div>
                  </div>
                </a-form-model-item>
              </a-col>
            </a-row>
            <a-row>
              <a-col :span="24">
                <a-form-model-item class="labless">
                  <div class="box-content" style="padding: 0 24px">
                    <div class="box-content-l">可燃物含水率<span>(Moisture content)</span></div>
                    <div class="box-content-r">
                      <div class="box-content-r-l">
                        <a-form-model-item class="labless">
                          <a-select
                          :disabled="title=='详情'?true:false"
                            :allowClear="true"
                            v-model="model.moistureCondition"
                            placeholder="条件"
                            class="input-css"
                          >
                            <a-select-option value=">"> > </a-select-option>
                            <a-select-option value="≥"> ≥ </a-select-option>
                            <a-select-option value="<"> < </a-select-option>
                            <a-select-option value="≤"> ≤ </a-select-option>
                          </a-select>
                        </a-form-model-item>
                      </div>
                      <div class="box-content-r-r">
                        <a-form-model-item class="labless">
                          <a-input :disabled="title=='详情'?true:false" :allowClear="true" class="input-css" v-model="model.moistureValue" placeholder="%" />
                        </a-form-model-item>
                      </div>
                    </div>
                  </div>
                </a-form-model-item>
              </a-col>
            </a-row>
            <a-row>
              <a-col :span="24">
                <a-form-model-item class="labless">
                  <div class="box-content" style="padding: 0 24px">
                    <div class="box-content-l">火险等级<span>(Fire danger rating)</span></div>
                    <div class="box-content-r">
                      <div class="box-content-r-l">
                        <a-form-model-item class="labless">
                          <a-select
                          :disabled="title=='详情'?true:false"
                            :allowClear="true"
                            v-model="model.firedangeratingCondition"
                            placeholder="条件"
                            class="input-css"
                          >
                            <a-select-option value=">"> > </a-select-option>
                            <a-select-option value="≥"> ≥ </a-select-option>
                            <a-select-option value="<"> < </a-select-option>
                            <a-select-option value="≤"> ≤ </a-select-option>
                          </a-select>
                        </a-form-model-item>
                      </div>
                      <div class="box-content-r-r">
                        <a-form-model-item class="labless">
                          <a-select
                          :disabled="title=='详情'?true:false"
                            :allowClear="true"
                            v-model="model.firedangeratingValue"
                            placeholder="等级"
                            class="input-css"
                          >
                            <a-select-option value="1"> 一级（低） </a-select-option>
                            <a-select-option value="2"> 二级（较低） </a-select-option>
                            <a-select-option value="3"> 三级（较高） </a-select-option>
                            <a-select-option value="4"> 四级（高） </a-select-option>
                            <a-select-option value="5"> 五级（极高） </a-select-option>
                          </a-select>
                        </a-form-model-item>
                      </div>
                    </div>
                  </div>
                </a-form-model-item>
              </a-col>
            </a-row>
          </a-row>
        </a-col>
      </a-form-model>
    </a-spin>
    <div
      v-if="title != '详情'"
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
import { getAction, httpAction } from '@api/manage'
import { ACCESS_TOKEN } from '@/store/mutation-types'
import { DEPART, USER_CODE, USER_INFO } from '@/store/mutation-types'
import Vue from 'vue'
export default {
  name: 'thresholdSettingmodal',
  props: {
    dituStatus: Boolean,
  },
  data() {
    return {
      type: 1,
      title: '',
      visible: false,
      model: {},
      filterCode: Vue.ls.get(USER_INFO).orgCode,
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
        stationId: [{ required: true, message: '请关联监测站' }],
      },
      stations: [],
      url: {
        fileUpload: window._CONFIG['domianURL'] + '/fgfws-file/sys/file/upload',
        add: '/fgfws-factor-module/ewThreshold/ewThreshold/add',
        edit: '/fgfws-factor-module/ewThreshold/ewThreshold/edit',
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
  created() {
    this.getStation()
  },
  methods: {
    selectDepart(a, b, c) {
      this.getStation()
      console.log(a, b, c)
    },
    //获取站点
    getStation() {
      let par = {
        sysOrgCode: this.filterCode + '*',
      }
      getAction('/fgfws-factor-module/txStation/txStation/list', { pageSize: 1000, ...par }).then((res) => {
        this.stations = res.result.records
      })
    },
    add() {
      //初始化默认值
      this.edit({})
    },
    edit(record) {
        this.type = 1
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
                that.$parent.searchReset()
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
.colorMultisty {
  position: relative;
  border: 2px solid rgb(45, 91, 255);
  &::after {
    content: '';
    position: absolute;
    top: -10px;
    right: -10px;
    border-width: 10px;
    border-style: solid;
    transform: rotate(45deg);
    border-color: transparent transparent rgb(45, 91, 255) transparent;
  }
}
.colorMulti {
  display: flex;
  justify-content: flex-start !important;
  .colorMultiitem {
    margin-right: 14px;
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

/deep/ .ant-drawer-body {
  padding: 0;
}

.firedetail-title {
  background-color: rgb(245, 249, 250);
  font-size: 16px;
  font-weight: 700;
  padding: 8px 16px;
  margin-bottom: 0px;
  &:before {
    content: '';
    display: inline-block;
    width: 3px;
    height: 16px;
    background-color: #0052d9;
    margin-right: 8px;
  }
}
/deep/.ant-form-item {
  margin-bottom: 0;
}
/deep/.ant-select-selection {
  background: #f5f9fa;
}
.box-content {
  width: 100%;
  height: 42px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid rgb(240, 240, 240);
  .box-content-l {
    color: rgb(3, 10, 34);
    font-size: 13px;
    font-weight: 400;
    line-height: 18px;
    letter-spacing: 1px;
    > span {
      margin-left: 9px;
      color: rgb(153, 153, 153);
      font-size: 13px;
      font-weight: 400;
      line-height: 18px;
    }
  }
  .box-content-r {
    display: flex;
    align-items: center;
    justify-content: space-between;
    .box-content-r-l {
      width: 80px;
    }
    .box-content-r-r {
      width: 145px;
      margin-left: 10px;
    }
  }
}
</style>
