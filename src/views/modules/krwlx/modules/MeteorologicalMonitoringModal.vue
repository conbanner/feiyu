<template>
  <a-modal
    title="火灾详情"
    :width="1300"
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
    <div class="hzdetail">
      <div class="hzdetail-basic">
        <div class="hzdetail-basic-tit">
          火灾基本信息
        </div>
        <div class="hzdetail-basic-content">
          <div class="hzdetail-basic-content-item">
            <div>
              <span>区县</span>
              <span>{{model.county | textDefault }}</span>
            </div>
            <div>
              <span>乡镇</span>
              <span>{{model.town | textDefault }}</span>
            </div>
            <div>
              <span>村</span>
              <span>{{model.village | textDefault }}</span>
            </div>
            <div>
              <span>小地名</span>
              <span>{{model.placeName | textDefault }}</span>
            </div>
            <div>
              <span>经度</span>
              <span>{{model.lng | textDefault }}</span>
            </div>
            <div>
              <span>纬度</span>
              <span>{{model.lat | textDefault }}</span>
            </div>
            <div>
              <span>起火时间</span>
              <span>{{model.fireTime | textDefault }}</span>
            </div>
            <div>
              <span>起火原因</span>
              <span>{{model.reason | textDefault }}</span>
            </div>
          </div>
          <div class="hzdetail-basic-content-item">
            <div>
              <span>火灾名称</span>
              <span>{{model.fireName | textDefault }}</span>
            </div>
            <div>
              <span>火灾编号</span>
              <span>{{model.fireCode | textDefault }}</span>
            </div>
            <div>
              <span>火灾等级</span>
              <span>{{model.fireLevel | textDefault }}</span>
            </div>
            <div>
              <span>火险气象等级</span>
              <span>{{model.meteorologicalLevel | textDefault }}</span>
            </div>
          </div>
          <div class="hzdetail-basic-content-item">
            <div>
              <span>火场地貌类型</span>
              <span>{{model.landforms | textDefault }}</span>
            </div>
            <div>
              <span>坡向</span>
              <span>{{model.slopeDirection | textDefault }}</span>
            </div>
            <div>
              <span>海拔(m)</span>
              <span>{{model.altitude | textDefault }}</span>
            </div>
            <div>
              <span>坡位</span>
              <span>{{model.slopePosition | textDefault }}</span>
            </div>
            <div>
              <span>坡度(°)</span>
              <span>{{model.slope | textDefault }}</span>
            </div>
            <div>
              <span>天气</span>
              <span>{{model.weather | textDefault }}</span>
            </div>
            <div>
              <span>气温(℃)</span>
              <span>{{model.temperature | textDefault }}</span>
            </div>
            <div>
              <span>风力(级)</span>
              <span>{{model.windPower | textDefault }}</span>
            </div>
            <div>
              <span>风向</span>
              <span>{{model.windDirection | textDefault }}</span>
            </div>
            <div>
              <span>降雨(雪)</span>
              <span>{{model.rain | textDefault }}</span>
            </div>
            <div>
              <span>前期连晴日数(天)</span>
              <span>{{model.noRainDays | textDefault }}</span>
            </div>
            <div>
              <span>干旱情况</span>
              <span>{{model.droughtSituation | textDefault }}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="hzdetail-basic">
        <div class="hzdetail-basic-tit">
          森林受灾情况
        </div>
        <div class="hzdetail-basic-content">
          <div class="hzdetail-basic-content-item">
            <div>
              <span>火场总面积(公顷)</span>
              <span>{{model.fireArea | textDefault }}</span>
            </div>
            <div>
              <span>受害公益林面积(公顷)</span>
              <span>{{model.publicForestArea | textDefault }}</span>
            </div>
            <div>
              <span>受害商品林面积(公顷)</span>
              <span>{{model.commercialForestArea | textDefault }}</span>
            </div>
            <div>
              <span>林分组成</span>
              <span>{{model.standComposition | textDefault }}</span>
            </div>
            <div>
              <span>受害草原面积(公顷)</span>
              <span>{{model.grasslandArea | textDefault }}</span>
            </div>
            <div>
              <span>受害成林蓄积量(立方米)</span>
              <span>{{model.forestAccumulation | textDefault }}</span>
            </div>
            <div>
              <span>受害幼林株数(株)</span>
              <span>{{model.youngForestNum | textDefault }}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="hzdetail-basic">
        <div class="hzdetail-basic-tit">
          人员伤亡情况
        </div>
        <div class="hzdetail-basic-content">
          <div class="hzdetail-basic-content-item">
            <div>
              <span>轻伤(人)</span>
              <span>{{model.minorWoundNum | textDefault }}</span>
            </div>
            <div>
              <span>重伤(人)</span>
              <span>{{model.seriousInjuryNum | textDefault }}</span>
            </div>
            <div>
              <span>死亡(人)</span>
              <span>{{model.deathNum | textDefault }}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="hzdetail-basic">
        <div class="hzdetail-basic-tit">
          人员出动情况
        </div>
        <div class="hzdetail-basic-content">
          <div class="hzdetail-basic-content-item">
            <div>
              <span>森林草原消防专业队(人)</span>
              <span>{{model.fireBrigadeNum | textDefault }}</span>
            </div>
            <div>
              <span>军队(人)</span>
              <span>{{model.armyNum | textDefault }}</span>
            </div>
            <div>
              <span>武警(人)</span>
              <span>{{model.armedPoliceNum | textDefault }}</span>
            </div>
            <div>
              <span>森警(人)</span>
              <span>{{model.senjingNum | textDefault }}</span>
            </div>
            <div>
              <span>群众(人)</span>
              <span>{{model.massesNum | textDefault }}</span>
            </div>
            <div>
              <span>其他队伍(人)</span>
              <span>{{model.otherNum | textDefault }}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="hzdetail-basic">
        <div class="hzdetail-basic-tit">
          物资出动情况
        </div>
        <div class="hzdetail-basic-content">
          <div class="hzdetail-basic-content-item">
            <div>
              <span>有人机飞行小时</span>
              <span>{{model.flightHours | textDefault }}</span>
            </div>
            <div>
              <span>有人机飞行费用(万元)</span>
              <span>{{model.flightCost | textDefault }}</span>
            </div>
            <div>
              <span>有人机吊桶飞行架次</span>
              <span>{{model.flightBucketNum | textDefault }}</span>
            </div>
            <div>
              <span>有人机洒水(吨)</span>
              <span>{{model.sprayingVolume | textDefault }}</span>
            </div>
            <div>
              <span>有人机机(索)降架次</span>
              <span>{{model.airlandSortie | textDefault }}</span>
            </div>
            <div>
              <span>有人机机(索)降人次</span>
              <span>{{model.airlandNum | textDefault }}</span>
            </div>
          </div>
          <div class="hzdetail-basic-content-item">
            <div>
              <span>无人机飞行小时</span>
              <span>{{model.uavFlightHours | textDefault }}</span>
            </div>
            <div>
              <span>无人机飞行架次</span>
              <span>{{model.uavFlightSortie | textDefault }}</span>
            </div>
            <div>
              <span>指挥车(台/辆)</span>
              <span>{{model.commandCar | textDefault }}</span>
            </div>
            <div>
              <span>运兵车(台/辆)</span>
              <span>{{model.troopCar | textDefault }}</span>
            </div>
            <div>
              <span>其他车(台/辆)</span>
              <span>{{model.othersCar | textDefault }}</span>
            </div>
            <div>
              <span>携带电台(部)</span>
              <span>{{model.radioStation | textDefault }}</span>
            </div>
          </div>
          <div class="hzdetail-basic-content-item">
            <div>
              <span>其他机具(台、把)</span>
              <span>{{model.otherImplement | textDefault }}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="hzdetail-basic">
        <div class="hzdetail-basic-tit">
          损失情况
        </div>
        <div class="hzdetail-basic-content">
          <div class="hzdetail-basic-content-item">
            <div>
              <span>扑火经费(万元)</span>
              <span>{{model.firefightingCost | textDefault }}</span>
            </div>
            <div>
              <span>林木损失(万元)</span>
              <span>{{model.treeLossCost | textDefault }}</span>
            </div>
            <div>
              <span>其他损失折款(万元)</span>
              <span>{{model.otherLossCost | textDefault }}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="hzdetail-basic">
        <div class="hzdetail-basic-tit">
          主要扑救过程
        </div>
        <div class="hzdetail-basic-content">
          <div class="hzdetail-basic-content-item">
            <div>
              <span>描述</span>
              <span>{{model.firefightingProcess | textDefault }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </a-modal>
</template>

<script>
import { httpAction } from '@api/manage'
import moment from 'moment'

export default {
  name: 'WebActivityMonitoringModal',
  props: {
    dituStatus: Boolean,
  },
  data() {
    return {
      title: '操作',
      visible: false,
      model: {},
      datearr: [],
      confirmLoading: false,
      validatorRules: {
        activityName: [{ required: true, message: '请选择' }],
        activeType: [{ required: true, message: '请选择' }],
        flowNum: [{ required: true, pattern: /^[0-9]*$/, message: '请输入数字', trigger: 'change' }],
      },
      url: {
        add: '/fgfws-factor-module/webActivityMonitoring/webActivityMonitoring/add',
        edit: '/fgfws-factor-module/webActivityMonitoring/webActivityMonitoring/edit',
      },
    }
  },
  filters:{
    textDefault(text){
      return text?text:'/'
    }
  },
  created() {
    // console.log('时间ref',this.$refs.mydatearr);
    // this.datearr.push(this.model.startTime,this.model.endTime)
    // this.set()
  },
  methods: {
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
      this.model = Object.assign({}, record)
      this.datearr.push(this.model.startTime, this.model.endTime)
      this.visible = true
    },
    close() {
      this.$emit('close')
      this.datearr = []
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
::v-deep{
  .ant-modal-body{
    padding: 0 24px 24px 24px;
  }
}
.hzdetail{
  &-basic{
    &-tit{
      font-size: 16px;
      height: 45px;
      color: #191919;
      display: flex;
      align-items: center;
    }
    &-content{
      background: #F5F5F5;
      padding: 0 21px;
      >:nth-child(2){
        border-bottom: 1px solid #D0D4DD;
        border-top: 1px solid #D0D4DD;
      }
      &-item{
        display: flex;
        height: 90px;
        align-items: center;
        justify-content: space-between;
        
        >div{
          display: flex;
          flex-direction: column;
          font-size: 15px;
          color: #6E6E6E;
          line-height: 21px;
          >span:nth-child(2){
            color: #191919;
          }
        }
      }
    }
  }
}
</style>