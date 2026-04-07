<template>
    <a-modal
            :title="titles"
            :width="1294"
            :visible="visible"
            :footer="false"
            :confirmLoading="confirmLoading"
            @close="handleCancel"
            switchFullscreen
            @ok="handleOk"
            :mask="!dituStatus"
            @cancel="handleCancel"
            cancelText="关闭"
    >
        <a-card class="barcard">
            <div class="barsty">
                <div class="barsty-top">
                    <a-radio-group @change="typeChange" v-model="params.typeTag">
                        <a-radio-button value="1" style="border-radius: 4px 0px 0px 4px;"> 综合 </a-radio-button>
                        <a-radio-button value="2"> 温度 </a-radio-button>
                        <a-radio-button value="3"> 湿度 </a-radio-button>
                        <a-radio-button value="4"> 风速 </a-radio-button>
                        <a-radio-button value="5"> 雨量 </a-radio-button>
                        <a-radio-button value="6" style="border-radius: 0px 4px 4px 0px;"> 气压 </a-radio-button>
                    </a-radio-group>
                    <a-radio-group @change="typeChange" v-model="params.timeTag">
                        <a-radio-button value="4" style="border-radius: 4px 0px 0px 4px;"> 24h </a-radio-button>
                        <a-radio-button value="5" > 48h </a-radio-button>
                        <a-radio-button value="6" style="border-radius: 0px 4px 4px 0px;"> 72h </a-radio-button>
                        <!--                      <a-radio-button value="3" > 近7日 </a-radio-button>-->
                        <!--                      <a-radio-button value="2" style="border-radius: 0px 4px 4px 0px;"> 近30日 </a-radio-button>-->

                    </a-radio-group>
                </div>
                <div class="barsty-content">
                    <Zonghe :datasbar='datasbar' v-if="params.typeTag == '1'" idnum="zonghe"></Zonghe>
                    
                </div>
            </div>
        </a-card>
        <div class="model_table_boxs">
            <meteorological-observation-details :stationId="model.stationId" v-if="visible"></meteorological-observation-details>
        </div>

    </a-modal>
</template>

<script>
  import { httpAction } from '@api/manage'
  // import { JeecgListMixin } from '@/mixins/JeecgListMixin'
  import { getAction, getFileAccessHttpUrl } from '@api/manage'
  import Zonghe from '../chart/zonghe.vue'

 import meteorologicalObservationDetails from './meteorologicalObservationDetails'
  export default {
    name: 'meteorologicalObservationModal',
    components:{
     
      Zonghe,
    
      meteorologicalObservationDetails
    },
    props: {
      dituStatus: Boolean,
    },
    // mixins: [JeecgListMixin],
    data() {
      return {
        dataSource: [],
        titles: '',
        title:'',
        visible: false,
        params: {
          timeTag: '4',
          typeTag: '1',
          stationId: null,
        },
        datasbar: {
          label: [],
          value: [],
          wendu: [],
          shidu: [],
          yuliang: [],
        },
        model: {},
        datearr: [],
        confirmLoading: false,
        validatorRules: {
          activityName: [{ required: true, message: '请选择' }],
          activeType: [{ required: true, message: '请选择' }],
          flowNum: [{ required: true, pattern: /^[0-9]*$/, message: '请输入数字', trigger: 'change' }],
        },
        columns: [
          {
            title: '#',
            dataIndex: '',
            key: 'rowIndex',
            width: 60,
            align: 'center',
            customRender: function (t, r, index) {
              return parseInt(index) + 1
            },
          },
          {
            title: '设备名称',
            align: 'center',
            dataIndex: 'dataTemp3',
          },
          {
            title: '获取时间',
            align: 'center',
            dataIndex: 'dataTime',
            sorter: true,
          },
          {
            title: '数据来源',
            align: 'center',
            dataIndex: 'dataSource',
          },
          {
            title: '温度',
            align: 'center',
            dataIndex: 'dataTemperature',
            scopedSlots: { customRender: 'dataTemperatureSlot' },
          },
          {
            title: '湿度',
            align: 'center',
            dataIndex: 'dataHumidity',
            scopedSlots: { customRender: 'dataHumiditySlot' },
          },
          {
            title: '风速',
            align: 'center',
            dataIndex: 'dataWindspeed',
            scopedSlots: { customRender: 'dataWindspeedSlot' },
          },
          {
            title: '风向',
            align: 'center',
            dataIndex: 'dataWindirect',
          },
          {
            title: '雨量',
            align: 'center',
            dataIndex: 'dataRain',
            scopedSlots: { customRender: 'dataRainSlot' },
          },
          {
            title: '气压',
            align: 'center',
            dataIndex: 'dataPressure',
            scopedSlots: { customRender: 'dataPressureSlot' },
          },
          {
            title: '火险等级',
            align: 'center',
            dataIndex: 'dataFire',
          },
        ],
        url: {
          // list: '/fgfws-factor-module/txDataHourCq/txDataHourCq/queryByCondition?dataSources=1',
          add: '/fgfws-factor-module/webActivityMonitoring/webActivityMonitoring/add',
          edit: '/fgfws-factor-module/webActivityMonitoring/webActivityMonitoring/edit',
        },
      }
    },
    created() {

    },
    methods: {
      typeChange() {
        this.chartData(this.params.stationId)
      },
      chartData(stationId) {
        // if(stationId){
        this.params.stationId = stationId
        // }
        getAction('/fgfws-factor-module/txDataHourCq/txDataHourCq/weatherStat', this.params).then(res => {
          console.log(res)
          if (this.params.typeTag == '1') {
            this.datasbar.label = res.result.dates
            this.datasbar.wendu = res.result.temp
            this.datasbar.shidu = res.result.humi
            this.datasbar.yuliang = res.result.rain
          } else {
            this.datasbar.label = res.result.dates
            switch (this.params.typeTag) {
              case "2":
                this.datasbar.value = res.result.temp
                break;
              case "3":
                this.datasbar.value = res.result.humi
                break; case "4":
                this.datasbar.value = res.result.wind
                break; case "5":
                this.datasbar.value = res.result.rain
                break; case "6":
                this.datasbar.value = res.result.pres
                break;
              default:
                break;
            }

          }
        })
      },
      // getList(){
      //   this.$emit('getList')
      // },
      getLngLat() {
        this.$parent.getPosition(this.model.id)
      },
      onChange(a, b, c) {
        this.model.startTime = b[0]
        this.model.endTime = b[1]
      },
      add() {
        //初始化默认值
        this.edit({})
      },
      edit(record) {
        console.log(record)
        this.model = Object.assign({}, record)
        this.titles = this.model.smallplace;
        this.params.timeTag = '4';
        this.params.typeTag = '1';
        // this.datearr.push(this.model.startTime, this.model.endTime)
        // this.queryParam.dataStation = this.model.dataStation
        // getAction('/fgfws-factor-module/txDataHourCq/txDataHourCq/queryByCondition?dataSources=1&dataStation=',
        //   { dataStation: this.model.dataStation }).then((res) => {
        //   this.dataSource = res.result.records;
        // })
        this.chartData(this.model.stationId)
        // this.searchQuery()
        this.visible = true
      },
      close() {
        this.$emit('close')
        this.datearr = []
        this.model = {};
        this.visible = false
        // this.$refs.form.clearValidate()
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
    /deep/.ant-modal{
        top: 50px;
        height: calc(100% - 50px);
        overflow-y: hidden;
        .ant-modal-content{
            height: 100%;
            width: 100%;
            .ant-modal-body{
                width: 100%;
                height: calc(100% - 50px);
                padding-bottom: 0;
                .model_table_boxs{
                    width: 100%;
                    height: calc(100% - 270px);
                }
            }
        }
    }
    /deep/.ant-card-bordered{
        border: 0;
    }
    /deep/.ant-card-body{
        padding: 0;
        height: 100%;
        width: 100%;
    }
    .barsty{
        height: 100%;
        width: 100%;
    }
    .barcard {
        margin-bottom: 20px;
        height: 273px;
        width: 100%;
        border-radius: 4px;
        /* General Shadows/Shadow 01 */
        box-shadow: 0px 2px 6px 0px rgba(13, 10, 44, 0.08);
        /* Neutral Colors/White */
        background: rgb(255, 255, 255);
    }

    .barsty {
        &-top {
            height: 32px;
            width: 100%;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        &-content {
            width: 100%;
            height: calc(100% - 32px);
        }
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
    /*.ant-radio-group {*/
    /*  width: 100%;*/
    /*  .ant-radio-button-wrapper {*/
    /*    margin-right: 16px;*/
    /*    padding: 0 28px;*/
    /*    border-radius: 0;*/
    /*    background-color: rgb(245, 249, 250);*/
    /*    text-align: center;*/
    /*  }*/
    /*}*/
</style>
