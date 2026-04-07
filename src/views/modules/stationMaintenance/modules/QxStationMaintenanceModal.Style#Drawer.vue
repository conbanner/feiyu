<template>
  <a-drawer
      :title="title"
      :width="800"
      placement="right"
      :closable="false"
      @close="close"
      :visible="visible">

    <a-spin :spinning="confirmLoading">
      <a-form-model ref="form" :model="model" :rules="validatorRules">
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="stationId" label="监测站名称">
            <a-select
              v-model="model.stationId"
              style="width: 60%"
              placeholder="请选择监测站名称"
              @change="statSelectChange"
            >
              <a-select-option v-for="(item) in stationList" :key="item.stationId" :value="item.stationId"
              >{{ item.stationName1 || item.stationId }}
              </a-select-option>
            </a-select>
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="stationName1" label="站台id" class="hidden">
          <a-input v-model="model.stationName1" />
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="sysOrgCode" label="区划" class="hidden">
          <a-input v-model="model.sysOrgCode" />
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="stationName" label="站台名称"  class="hidden">
          <a-input placeholder="请输入站台名称" v-model="model.stationName" />
        </a-form-model-item>
        <div class="formtitle"><span>站点完好性巡检</span></div>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol"
                           prop="b1aStation" label="站点完好性巡检" class="hidden">
          <a-input placeholder="请输入站点完好性巡检" v-model="model.b1aStation" />
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol"
                           class="formtitle divradiogroupqx" prop="b1Fence" label="围栏设施是否完好">
<!--          <a-input placeholder="请输入围栏设施是否完好" v-model="model.b1Fence" />-->
<!--          <div class="item-yesno">-->
            <a-radio-group v-model="model.b1Fence">
              <a-radio :value="1"> 是 </a-radio>
              <a-radio :value="0"> 否 </a-radio>
            </a-radio-group>
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol"
                           class="formtitle divradiogroupqx" prop="b1Power" label="供电设施是否完好">
<!--          <a-input placeholder="请输入供电设施是否完好" v-model="model.b1Power" />-->
          <a-radio-group class="colorMulti" v-model="model.b1Power">
            <a-radio :value="1"> 是 </a-radio>
            <a-radio :value="0"> 否 </a-radio>
          </a-radio-group>
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol"
                           class="formtitle divradiogroupqx" prop="b1Monitor" label="监测设备是否完好">
<!--          <a-input placeholder="请输入监测设备是否完好" v-model="model.b1Monitor" />-->
          <a-radio-group class="colorMulti" v-model="model.b1Monitor">
            <a-radio :value="1"> 是 </a-radio>
            <a-radio :value="0"> 否 </a-radio>
          </a-radio-group>

        </a-form-model-item>
        <a-form-model-item v-if="model.b1Monitor==0" :labelCol="labelCol" :wrapperCol="wrapperCol"
                           class="formtitle divradiogroupqx" prop="b1MonitorReson" label="监测设备不完好原因">
<!--          <a-input placeholder="请输入监测设备不完好原因" v-model="model.b1MonitorReson" />-->
          <a-radio-group class="colorMulti" v-model="model.b1MonitorReson">
            <a-radio value="生锈"> 生锈 </a-radio>
            <a-radio value="损坏"> 损坏 </a-radio>
            <a-radio value="丢失"> 丢失 </a-radio>
          </a-radio-group>
        </a-form-model-item>
<!--        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol"
                           class="formtitle" prop="pic1" label="站点完好性图片">-->
<!--          <a-input placeholder="请输入站点完好性图片" v-model="model.pic1" />-->
<!--        </a-form-model-item>-->
        <a-form-model-item class="formsty" prop="img" label="站点完好性图片">
          <j-image-upload class="avatar-uploader" text="上传" v-model="model.pic1"> </j-image-upload>
        </a-form-model-item>
        <div class="formtitle"><span>气象传感器维护</span></div>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol"
                            prop="b2aMeteoro" label="气象传感器维护"  class="hidden">
          <a-input placeholder="请输入气象传感器维护" v-model="model.b2aMeteoro" />
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol"
                           class="formtitle" prop="b2Temperature" label="温湿度传感器是否维护">
<!--          <a-input placeholder="请输入温湿度传感器是否维护" v-model="model.b2Temperature" />-->
          <div class="img-line divradiogroupqx">
            <a-tooltip class="tooltipColor"
                       title="清理表面青苔">
              <img src = "../image/yellow.png" alt=""/>
            </a-tooltip>
          <a-radio-group class="colorMulti" v-model="model.b2Temperature">
            <a-radio :value="1"> 是 </a-radio>
            <a-radio :value="0">否 </a-radio>
          </a-radio-group>
          </div>
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol"
                           class="formtitle" prop="b2Light" label="光照辐射计是否维护">
<!--          <a-input placeholder="请输入光照辐射计是否维护" v-model="model.b2Light" />-->
          <div class="img-line divradiogroupqx">
            <a-tooltip class="tooltipColor"
                       title="适时更换干燥机、擦拭玻璃罩">
              <img src = "../image/yellow.png" alt=""/>
            </a-tooltip>
          <a-radio-group class="colorMulti" v-model="model.b2Light">
            <a-radio :value="1"> 是 </a-radio>
            <a-radio :value="0">否 </a-radio>
          </a-radio-group>
          </div>
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol"
                           class="formtitle" prop="b2Rain" label="雨量桶是否维护">
<!--          <a-input placeholder="请输入雨量桶是否维护" v-model="model.b2Rain" />-->
          <div class="img-line divradiogroupqx">
            <a-tooltip class="tooltipColor"
                       title="清洗内外堵点">
              <img src = "../image/yellow.png" alt=""/>
            </a-tooltip>
          <a-radio-group class="colorMulti" v-model="model.b2Rain">
            <a-radio :value="1"> 是 </a-radio>
            <a-radio :value="0">否 </a-radio>
          </a-radio-group>
          </div>
        </a-form-model-item>
<!--        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol"
                           class="formtitle" prop="pic2" label="气象设备图片">-->
<!--          <a-input placeholder="请输入气象设备图片" v-model="model.pic2" />-->
<!--        </a-form-model-item>-->
        <a-form-model-item class="formsty" prop="img" label="气象设备图片">
          <j-image-upload class="avatar-uploader" text="上传" v-model="model.pic2"> </j-image-upload>
        </a-form-model-item>
        <div class="formtitle"><span>物候传感器维护</span></div>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol"
                            prop="b3aPheno" label="物候传感器维护"  class="hidden">
          <a-input placeholder="请输入物候传感器维护" v-model="model.b3aPheno" />
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol"
                           class="formtitle" prop="b31hourWater" label="1H时滞含水率监测设备是否维护">
<!--          <a-input placeholder="请输入1H时滞含水率监测设备是否维护" v-model="model.b31hourWater" />-->
          <div class="img-line divradiogroupqx">
            <a-tooltip class="tooltipColor"
                       title="清理光谱镜头">
              <img src = "../image/yellow.png" alt=""/>
            </a-tooltip>
          <a-radio-group class="colorMulti" v-model="model.b3Water1hour">
            <a-radio :value="1"> 是 </a-radio>
            <a-radio :value="0">否 </a-radio>
          </a-radio-group>
          </div>
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol"
                           class="formtitle" prop="b3Sample" label="观测样本区是否维护">
<!--          <a-input placeholder="请输入观测样本区是否维护" v-model="model.b3Sample" />-->
          <div class="img-line divradiogroupqx">
            <a-tooltip class="tooltipColor"
                       title="清理样本区杂草">
              <img src = "../image/yellow.png" alt=""/>
            </a-tooltip>
          <a-radio-group class="colorMulti" v-model="model.b3Sample">
            <a-radio :value="1"> 是 </a-radio>
            <a-radio :value="0">否 </a-radio>
          </a-radio-group>
          </div>
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol"
                           class="formtitle" prop="b310hourWater" label="10H时滞含水率监测设备是否维护">
<!--          <a-input placeholder="请输入10H时滞含水率监测设备是否维护" v-model="model.b310hourWater" />-->
          <div class="img-line divradiogroupqx">
            <a-tooltip class="tooltipColor"
                       title="每年更换一次样本">
              <img src = "../image/yellow.png" alt=""/>
            </a-tooltip>
          <a-radio-group class="colorMulti" v-model="model.b3Water10hour">
            <a-radio :value="1"> 是 </a-radio>
            <a-radio :value="0">否 </a-radio>
          </a-radio-group>
          </div>
        </a-form-model-item>
<!--        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol"
                           class="formtitle" prop="pic3" label="物候设备图片">-->
<!--          <a-input placeholder="请输入物候设备图片" v-model="model.pic3" />-->
<!--        </a-form-model-item>-->
        <a-form-model-item class="formsty" prop="img" label="物候设备图片">
          <j-image-upload class="avatar-uploader" text="上传" v-model="model.pic3"> </j-image-upload>
        </a-form-model-item>
        <div class="formtitle"><span>监测站环境整治</span></div>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol"
                           prop="b4aEnv" label="监测站环境整治"  class="hidden">
          <a-input placeholder="请输入监测站环境整治" v-model="model.b4aEnv" />
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol"
                           class="formtitle" prop="b4In" label="监测站内清理是否维护">
<!--          <a-input placeholder="请输入监测站内清理是否维护" v-model="model.b4In" />-->
          <div class="img-line divradiogroupqx">
            <a-tooltip class="tooltipColor"
                       title="物理、化学除草">
              <img src = "../image/yellow.png" alt=""/>
            </a-tooltip>
          <a-radio-group class="colorMulti" v-model="model.b4In">
            <a-radio :value="1"> 是 </a-radio>
            <a-radio :value="0">否 </a-radio>
          </a-radio-group>
          </div>
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol"
                           class="formtitle" prop="b4Out" label="监测站周边清理是否维护">
<!--          <a-input placeholder="请输入监测站周边清理是否维护" v-model="model.b4Out" />-->
          <div class="img-line divradiogroupqx">
            <a-tooltip class="tooltipColor"
                       title="修剪、砍伐">
              <img src = "../image/yellow.png" alt=""/>
            </a-tooltip>
          <a-radio-group class="colorMulti" v-model="model.b4Out">
            <a-radio :value="1"> 是 </a-radio>
            <a-radio :value="0">否 </a-radio>
          </a-radio-group>
          </div>
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol"
                           class="formtitle" prop="b4Sign" label="监测站标示标牌是否维护">
<!--          <a-input placeholder="请输入监测站标示标牌是否维护" v-model="model.b4Sign" />-->
          <div class="img-line divradiogroupqx">
            <a-tooltip class="tooltipColor"
              title="清洗整理">
              <img src = "../image/yellow.png" alt=""/>
            </a-tooltip>
          <a-radio-group class="colorMulti" v-model="model.b4Sign">
            <a-radio :value="1"> 是 </a-radio>
            <a-radio :value="0">否 </a-radio>
          </a-radio-group>
          </div>
        </a-form-model-item>
<!--        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol"
                           class="formtitle" prop="pic4" label="环境图片">-->
<!--          <a-input placeholder="请输入环境图片" v-model="model.pic4" />-->
<!--        </a-form-model-item>-->
        <a-form-model-item class="formsty" prop="img" label="环境图片">
          <j-image-upload class="avatar-uploader" text="上传" v-model="model.pic4"> </j-image-upload>
        </a-form-model-item>
        <div class="formtitle"><span>监测站周边采样</span></div>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol"
                          prop="b5aSurround" label="监测站周边采样"  class="hidden">
          <a-input placeholder="请输入监测站周边采样" v-model="model.b5aSurround" />
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol"
                           class="formtitle divradiogroupqx" prop="b5Sample" label="观测区样本是否采集">
<!--          <a-input placeholder="请输入观测区样本是否采集" v-model="model.b5Sample" />-->
          <a-radio-group class="colorMulti" v-model="model.b5Sample">
            <a-radio :value="1"> 是 </a-radio>
            <a-radio :value="0">否 </a-radio>
          </a-radio-group>
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol"
                           class="formtitle divradiogroupqx" prop="b5SampleAdd" label="观测区样本是否增补">
<!--          <a-input placeholder="请输入观测区样本是否增补" v-model="model.b5SampleAdd" />-->
          <a-radio-group class="colorrMulti" v-model="model.b5SampleAdd">
          <a-radio :value="1"> 是 </a-radio>
          <a-radio :value="0">否 </a-radio>
        </a-radio-group>

        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol"
                           class="formtitle divradiogroupqx" prop="b5Forest" label="周边林区是否采样">
<!--          <a-input placeholder="请输入周边林区是否采样" v-model="model.b5Forest" />-->
          <a-radio-group class="colorrMulti" v-model="model.b5Forest">
            <a-radio :value="1"> 是 </a-radio>
            <a-radio :value="0">否 </a-radio>
          </a-radio-group>
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol"
                           class="formtitle" prop="upTime" label="采集时间">
          <a-date-picker showTime valueFormat='YYYY-MM-DD HH:mm:ss' v-model="model.upTime" />
        </a-form-model-item>
<!--        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol"-->
<!--                           class="formtitle" prop="picBefor" label="维护前照片">-->
<!--          <a-input placeholder="请输入维护前照片" v-model="model.picBefor" />-->
<!--        </a-form-model-item>-->
<!--        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol"-->
<!--                           class="formtitle" prop="picAfter" label="维护后照片">-->
<!--          <a-input placeholder="请输入维护后照片" v-model="model.picAfter" />-->
<!--        </a-form-model-item>-->
        <a-form-model-item class="formsty" prop="picBefor" label="维护前照片">
          <j-image-upload class="avatar-uploader" text="上传" :is-multiple="true" v-model="model.picBefor"> </j-image-upload>
        </a-form-model-item>
        <a-form-model-item class="formsty" prop="picAfter" label="维护后照片">
          <j-image-upload class="avatar-uploader" text="上传" :is-multiple="true" v-model="model.picAfter"> </j-image-upload>
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol"
                           class="formtitle" prop="memo" label="备注">
          <a-input placeholder="请输入备注" v-model="model.memo" />
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol"
                           class="formtitle " prop="optor" label="操作人" >
          <a-input placeholder="请输入操作人" v-model="model.optor"/>
<!--          <a-input placeholder="请输入备注" v-model="model.optor" disabled/>-->
        </a-form-model-item>
		<div style="height: 100px;width: 100%" />
      </a-form-model>
    </a-spin>

    <div class="drawer-bootom-button">
      <a-button type="primary" @click="handleOk">确定</a-button>
      <a-button type="primary" @click="handleCancel">取消</a-button>
    </div>
  </a-drawer>
</template>

<script>
import { getAction, httpAction } from '@/api/manage'
  import moment from "moment"
import { USER_NAME ,USER_INFO } from '@/store/mutation-types'
import Vue from 'vue'

export default {
    name: "QxStationMaintenanceModal",
    data () {
      return {
        station:{},
        stationList:[
          { stationId: 1, stationName1: '监测站1' },
          { stationId: 2, stationName1: '监测站2' }
        ],
        title:"操作",
        visible: false,
        model: {},
        labelCol: {
          xs: { span: 24 },
          sm: { span: 6 },
        },
        wrapperCol: {
          xs: { span: 24 },
          sm: { span: 16 },
        },

        confirmLoading: false,
        validatorRules:{
        stationId:[{ required: true, message: '请输入站台数据!' }],
        stationName:[{ required: true, message: '请输入站台名称!' }],
        picBefor:[{ required: true, message: '请输入维护前照片!' }],
        picAfter:[{ required: true, message: '请输入维护后照片!' }],
        },
        url: {
          add: "/fgfws-factor-module/qxStationMaintenance/qxStationMaintenance/add",
          edit: "/fgfws-factor-module/qxStationMaintenance/qxStationMaintenance/edit",
        },
      }
    },
    created () {
      // console.log('init station list')
      this.getStation()
    },
    methods: {
      statSelectChange(val){
        console.log('select change'+val)
        let obj = this.stationList.filter(item => item.stationId === val.toString()) // 查找id为2的元素
        console.log('obj:',obj)
        this.model.stationId = obj[0].stationId
        this.model.stationName = obj[0].stationName1
        this.model.sysOrgCode = obj[0].sysOrgCode
        console.log(this.model.stationId,this.model.stationName)
      },
      getStation(){
        // //实体监测站列表
        getAction('/fgfws-factor-module/txStation/txStation/getStationStatus').then(res => {
          if (res.success) {
            //console.log(res)
            //console.log('数据变化'+JSON.stringify(res.result))
            this.stationList = res.result
            // this.stationList.forEach(function (item,index) {
            //     // 遍历数组，对每个元素进行操作
            //   // console.log('item'+index+':'+JSON.stringify(item))
            //   });
          }
        })
      },
      add () {
        console.log("add")
        //初始化默认值 //添加的时候设置默认值
        // this.model = {
        //   b1Fence: 1,
        //   b1Power: 1,
        //   b1Monitor: 1,
        //   // b1MonitorReson:"生锈",
        //   b2aMeteoro: 1,
        //   b2Temperature: 1,
        //   b2Light: 1,
        //   b2Rain: 1,
        //   b3Water1hour: 1,
        //   b3Sample: 1,
        //   b3Water10hour: 1,
        //   b4In: 1,
        //   b4Out: 1,
        //   b4Sign: 1,
        //   b5Sample: 1,
        //   b5SampleAdd: 1,
        //   b5Forest: 1
        // }

        this.edit({});
      },
      edit (record) {
        // console.log("edit")
        // console.log(this.model,"model")
        // if(!this.model.b1Fence){
        //   this.model = Object.assign({}, record);
        // }
        this.model = Object.assign({}, record);

        // JSON.stringify(obj);
        // console.log(JSON.stringify(this.model));
        this.visible = true;
      },
      close () {
        this.$emit('close');
        this.visible = false;
        this.$refs.form.clearValidate();
      },
      getbool(list){
        for (const item of list) {
          if (item == '0'){
            return '0'
          }
        }
        return '1'
      },
      //获得总体情况
      setAllbool(){
        if(this.model.optor.length ===0){
          this.model.optor = Vue.ls.get(USER_INFO).realname
        }
        // console.log('realname',Vue.ls.get(USER_INFO).realname)
        this.model.b1aStation = this.getbool([this.model.b1Fenc,this.model.b1Power,this.model.b1Monitor])
        this.model.b2aMeteoro = this.getbool([this.model.b2Temperature,this.model.b2Light,this.model.b2Rain])
        this.model.b3aPheno = this.getbool([this.model.b3Water1hour,this.model.b3Sample,this.model.b3Water10hour])
        this.model.b4aEnv = this.getbool([this.model.b4In,this.model.b4Out,this.model.b4Sign])
        this.model.b5aSurround = this.getbool([this.model.b5Sample,this.model.b5SampleAdd,this.model.b5Forest])
      },
      handleOk () {
        const that = this;
        //组合验证
        this.setAllbool()
        // 触发表单验证
        this.$refs.form.validate(valid => {
          if (valid) {
            that.confirmLoading = true;
            let httpurl = '';
            let method = '';
            if(!this.model.id){
              httpurl+=this.url.add;
              method = 'post';
            }else{
              httpurl+=this.url.edit;
               method = 'put';
            }
            httpAction(httpurl,this.model,method).then((res)=>{
              if(res.success){
                that.$message.success(res.message);
                that.$emit('ok');
              }else{
                that.$message.warning(res.message);
              }
            }).finally(() => {
              that.confirmLoading = false;
              that.close();
            })
          }else{
            return false;
         }
        })
      },
      handleCancel () {
        this.close()
      },


    }
  }
</script>

<style lang="less" scoped>
.hidden {
  display: none;
}

.divradiogroupqx {
  /deep/ .ant-radio-group {
    width: 100%;
    align-items: center;
    justify-items: flex-end;
    justify-content: flex-end;
    display: flex;
    //background-color: rgb(245, 249, 250);
    //color: rgba(3, 10, 34, 0.8);
    .ant-radio-button-wrapper {
      padding: 0 10px;
      border-radius: 0;
      background-color: rgb(245, 249, 250);
      text-align: center;
    }

    .ant-radio-wrapper {
      margin-right: 10px; /* 根据需要调整 */
    }

    .ant-radio {
      margin-left: 50px;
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

.tooltipColor {
  margin-left: 10px;

  .ant-tooltip-inner {
    color: #333; // 这里是框框
    background-color: #fff !important;
  }

  .ant-tooltip-arrow-content {
    background-color: #fff !important;
  }
}

.img-line {
  width: 100%;
  display: flex;
  align-items: center;
}

.formtitle {
  height: 42px;
  background: rgb(245, 249, 250);
  color: rgba(3, 10, 34, 0.8);

  display: flex;
  padding-left: 28px;
  align-items: center;

  > span {
    font-size: 15px;
    padding-left: 8px;
    line-height: 15px;
    border-left: 3px solid #0052d9;
  }
}

/**Button按钮间距*/
.ant-btn {
  margin-left: 30px;
  margin-bottom: 30px;
  float: right;
}

/**抽屉按钮样式*/
.drawer-bootom-button {
  position: absolute;
  bottom: -8px;
  width: 100%;
  border-top: 1px solid #e8e8e8;
  padding: 10px 16px;
  text-align: right;
  left: 0;
  background: #fff;
  border-radius: 0 0 2px 2px;
}

.formsty {
  padding: 0 24px;
}
</style>