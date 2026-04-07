<template>
  <a-drawer
    :title="title"
    :width="528"
    :visible="visible"
    :confirmLoading="confirmLoading"
    @close="handleCancel"
    switchFullscreen
    @ok="handleOk"
    :mask="true"
    @cancel="handleCancel"
    cancelText="关闭"
  >

    <a-spin :spinning="confirmLoading">
      <a-form-model 
        ref="form" 
        :model="model" 
        layout="vertical"
        :rules="validatorRules">
        <a-tabs v-model="activeKey" @change="callback">
          <a-tab-pane key="1" tab="信息">
            <!--            <div class="firedetail-title"><span>信息</span></div>-->
            <a-form-model-item class="labless formsty" prop="modelName" label="模型名称">
              <a-input v-model="model.modelName" placeholder="请填写"></a-input>
            </a-form-model-item>
            <a-form-model-item class="labless formsty" prop="status" label="状态">
              <j-switch :options="['1','0']" v-model="model.status" placeholder="请填写"></j-switch>
            </a-form-model-item>
            <a-form-model-item class="labless formsty" prop="descri" label="模型描述">
              <a-textarea v-model="model.descri" :auto-size="{ minRows: 5, maxRows: 8 }"></a-textarea>
            </a-form-model-item>
          </a-tab-pane>
          <a-tab-pane v-if="model.modelName==='火险模型' || this.model.id === 179 " key="2" tab="参数调整">
            <!--        <div class="firedetail-title"><span>参数调整</span></div>-->
            <div class="firedetail-title1"><span>核心气象参数(直接影响U值)</span></div>
            <a-form-model-item class="labless formsty" prop="temperature" label="温度(T)">
              <a-slider :min="1" :max="200" :marks=marks tooltip-format="value => `${value}%`"
                        v-model="model.temperature"/>
            </a-form-model-item>
            <a-form-model-item class="labless formsty" prop="humidity" label="湿度(RH)">
              <a-slider :min="1" :max="200" :marks=marks v-model="model.humidity"/>
            </a-form-model-item>
            <a-form-model-item class="labless formsty" prop="windspeed" label="风速(V)">
              <a-slider :min="1" :max="200" :marks=marks v-model="model.windspeed"/>
            </a-form-model-item>
            <a-form-model-item class="labless formsty" prop="windspeed" label="降水(R)">
              <a-slider :min="1" :max="200" :marks=marks v-model="model.rain"/>
            </a-form-model-item>
            <a-form-model-item class="labless formsty" prop="norainday" label="连续无雨日(M)">
              <div class="onlinebetween">
                <a-slider style="width: 80%" :min="0" :max="30" v-model="model.norainday"/>
                <input style="width: 15%;border: 1px solid #D0D4DD" type="number" v-model="model.norainday"/>
              </div>
            </a-form-model-item>
<!--            <div class="firedetail-title1"><span>修正系数(可手动覆盖或自动计算)</span></div>-->
<!--            <div class="onlinebetween firedetail-title1">-->
<!--              <span>积雪修正系数(Cr)</span>-->
<!--              <div>-->
<!--                <span style="padding-right: 10px">(自动计算)</span>-->
<!--                <a-switch :options="['1','0']" :checked="showSnowChange==1?true:false" size='small'-->
<!--                          disabled="true"></a-switch>-->
<!--              </div>-->
<!--            </div>-->
            <div class="firedetail-title1"><span>无雨日配置(M)</span></div>
            <a-form-model-item class="formvalue1 divradiogroupfb" prop="time" label="">
              <a-radio-group v-model="model.rainType">
                <a-radio :value="0"> 真实降雨 </a-radio>
                <a-radio :value="1"> 有效降雨(日降雨>=0.3)</a-radio>
              </a-radio-group>
            </a-form-model-item>
<!--            <div class="onlinebetween firedetail-title1">-->
<!--              <span>无雨日配置(M)</span>-->
<!--              <div>-->
<!--                <span style="padding-right: 10px">{{getTitle1}}</span>-->
<!--                <a-switch :options="['1','0']" :checked="model.rainType==1?true:false"-->
<!--                          v-model="model.rainType" size='small'></a-switch>-->
<!--              </div>-->
<!--            </div>-->

          </a-tab-pane>
          <a-tab-pane v-if="model.modelName==='因子权重'" key="3" tab="参数调整">
            <a-form-model-item v-if="model.modelName==='因子权重'" class="labless formsty" prop="hsl" label="含水率">
              <a-slider :min="0" :max="200" :marks=marks v-model="model.hsl"/>
            </a-form-model-item>
          </a-tab-pane>
        </a-tabs>
      </a-form-model>
    </a-spin>
    <div
      v-if="title!='详情'"
      class="drawer-bootom-button"
      :style="{
        position: 'absolute',
        right: 0,
        bottom: 0,
        width: '100%',
        borderTop: '1px solid #e9e9e9',
        padding: '10px 16px',
        background: '#fff',
        textAlign: 'left',
        zIndex: 1,
      }"
    >
      <a-button type="primary" @click="handleCancel">取消</a-button>
      <a-button type="primary" @click="handleReset" style="margin-left: 24px">重置</a-button>
      <a-button type="primary" @click="handleOk" style="margin-left: 24px">确定</a-button>
    </div>
  </a-drawer>
</template>

<script>
import { httpAction } from '@api/manage'
import { ACCESS_TOKEN } from '@/store/mutation-types'
import moment from 'moment'
import { DEPART, USER_CODE } from '@/store/mutation-types'
import Vue from 'vue'
import JSwitch from '../../../components/jeecg/JSwitch.vue'

export default {
  components: { JSwitch },
  name: 'ThresholdModal',
  data() {
    return {
      originalRecord:'',//用来存贮model初始值
      //showRainChange:1,
      //showSnowChange:1,
      activeKey:"1",
      marks: {
        1: '0%',
        100: '100%',
        200: {
          style: {
            color: '#f50',
          },
          label: <strong>200%</strong>,
        },
      },
      title:null,
      confirmLoading: false,
      visible: false,
      model: {
      },
      validatorRules: {
        tittle: [{ required: true, message: '请填写' }],
        digest: [{ required: true, message: '请填写' }],
        level: [{ required: true, message: '请选择' }],
        des: [{ required: true, message: '请填写' }],
        img: [{ required: true, message: '请上传' }],
      },
      url: {
        add: '/fgfws-factor-module/modelGodown/add',
        edit: '/fgfws-factor-module/modelGodown/edit',
      },
    }
  },
  methods: {
    getrainType(){
      if(this.model.rainType ==1){
        return "有效降雨"
      }else{
        return "有雨就算"
      }
    },
    callback(key) {
      console.log(key)
    },
    changeType(type){
      if(this.model.level.indexOf(type)>-1){
        let num = this.model.level.indexOf(type)
        this.model.level.splice(num,1)
        return
      }
      this.model.level.push(type)
    },
    add() {
      //初始化默认值
      this.edit({
        
      })
    },
    edit(record) {
      this.model = JSON.parse(JSON.stringify(record))
      // 深拷贝保存原始值
      this.originalRecord = JSON.parse(JSON.stringify(record))
      this.visible = true
      console.log('this.model:',this.model)
      console.log('raintype:'+this.model.rainType)
    },
    close() {
      this.$emit('close')
      this.visible = false
      this.$refs.form.clearValidate()
    },
    async handleOk() {
      const that = this
      // First show confirmation dialog
      try {
        await this.$confirm({
          title: '确认参数修改',
          content: '是否确定修改参数？这些修改将影响未来的防火等级算法，请重启服务端,将在下一个小时生效。',
          okText: '确认',
          okType: 'danger',
          cancelText: '取消',
        });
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
            if (obj.level) {
              obj.level = String(obj.level)
            }
            httpAction(httpurl, obj, method)
              .then((res) => {
                if (res.success) {
                  // that.$message.success(res.message)
                  that.$emit('ok')
                  // if (that.dituStatus) {
                  //   that.$parent.init()
                  // }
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
      } catch (e) {
        // User canceled - reset the form
        this.handleReset();
        console.log('User canceled the operation');
      }
    },

    handleReset() {
      // 1. 恢复到最初接收的 record 值（从父组件传入的初始值）
      this.model.rain = 100;
      this.model.temperature =100;
      this.model.humidity = 100;
      this.model.windspeed =100;
      this.model.norainday = 0;
      // 2. 重置其他UI状态
      //this.showRainChange = 1;
      //this.showSnowChange = 1;
      // 3. 清除验证状态
      this.$nextTick(() => {
        if (this.$refs.form) {
          this.$refs.form.clearValidate();
        }
      });
    },
      handleCancel()
      {
        // if (this.dituStatus) {
        //   this.$parent.init()
        // }
        this.close()
      }
    ,
    }
}
</script>

<style lang="less" scoped>
.multispan{
  display: flex;
  justify-content: space-between;
  span{
    width: 84px;
    height: 32px;
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: #f5f9fa;
    border: 1px solid #d9d9d9;
    &:hover{
    color: #0052d9;    }
  }
  .activespan{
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

/deep/ .ant-select-selection--single {
  background: rgb(245, 249, 250);
}
.formsty {
  padding: 0 24px;
  border-bottom: 1px solid #F0F0F0;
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
.firedetail-title1 {
  background-color: rgb(245, 249, 250);
  font-size: 16px;
  font-weight: 700;
  padding: 8px 16px;
  margin-bottom: 12px;
}
.formvalue1 {
  //margin: 5px 0px;
  height: 60px;
  padding: 10px 0px;
  background: rgb(245, 249, 250);
  color: rgba(3, 10, 34, 0.8);
  display: flex;
  align-items: center;
  justify-content: space-around;
}
.divradiogroupfb {
  /deep/ .ant-radio-group {
    width: 100%;
    align-items: start;
    justify-items: start;
    justify-content: space-evenly;
    //display: flex;

    .ant-radio-button-wrapper {
      border-radius: 0;
      background-color: rgb(245, 249, 250);
      text-align: center;
    }

    .ant-radio-wrapper {
      margin-right: 8px; /* 根据需要调整 */
    }

    .ant-radio {
      border-radius: 2px !important; /* 设置边框圆角为方形 */
    }

    .ant-radio-inner {
      width: 14px !important; /* 设置内部圆点的大小 */
      height: 14px !important;
      border-radius: 2px !important; /* 设置内部圆点的圆角为方形 */
    }

    .ant-radio-checked .ant-radio-inner::after {
      margin-left: -3px;
      margin-top: -3px;
      width: 12px !important; /* 设置选中时内部圆点的大小 */
      height: 12px !important;
      border-radius: 2px !important; /* 设置选中时内部圆点的圆角为方形 */
    }
  }
}
.onlinebetween{
  width:100%; display: flex;flex-direction: row; justify-content: space-between
}
</style>