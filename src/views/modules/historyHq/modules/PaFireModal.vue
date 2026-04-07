<template>
  <j-modal
    :title="title"
    :width="width"
    :visible="visible"
    @ok="handleOk"
    :okButtonProps="{ class: { 'jee-hidden': disableSubmit } }"
    @cancel="handleCancel"
    cancelText="关闭"
  >
    <template  slot="footer">
      <!-- <a-button v-has="'chuzhi'" v-if="record.disposalStatus == '未处置'" type="primary" @click="openBiao('误报')">误报</a-button> -->
      <a-button  v-if="record.disposalStatus == '未处置' " type="primary" @click="openBiao('屏蔽')">屏蔽</a-button>
      <a-button v-has="'chuzhi'" v-if="record.disposalStatus == '未处置' " type="primary" @click="openBiao('火情')">处置</a-button>
        <a-button v-has="'labelName:eidt'" v-if="record.disposalStatus == '已处置'" type="primary" @click="openBiao('火情')">处置</a-button>
        <a-button v-has="'labelName:eidt'" v-if="record.disposalStatus == '已处置'" type="primary" @click="openBiao('屏蔽')">屏蔽</a-button>
      <a-button @click="handleCancel">关闭</a-button>
    </template>
    <a-tabs v-model="activeKey" :tab-position="tabPosition">
      <a-tab-pane key="1" tab="报警信息">
        <BASIC ref="basics" :record="record"></BASIC>
      </a-tab-pane>
      <!-- <a-tab-pane key="2" tab="事件回溯">
        <Huishuo :record="record"></Huishuo>
      </a-tab-pane> -->
      <!-- <a-tab-pane key="3" tab="流程图">
        <img :src="handleRequestUrl(record.tree)" :preview="handleRequestUrl(record.tree)" style="width: 100%" alt="" />
      </a-tab-pane>
      <a-tab-pane key="4" tab="灾后报告">
        <Bao :record="record"></Bao>
      </a-tab-pane> -->
    </a-tabs>
    <a-modal
      :title="'请选择'+alarmType+'标签'"
      :visible="alarmType?true:false"

      @ok="handleOk"
      @cancel="handleCancel"
    >
    <div v-if="alarmType" class="biaoqiansty">
      <div>

        <div class="biaoqiansty-contain">
          <div class="firstfenlei" v-if="alarmType == '火情'">
            <div
              :class="activeId == item.name ? 'activediv' : ''"
              @click="getFireBiao(item)"
              v-for="item in firstBiao"
              :key="item.id"
            >
              {{ item.name }}
            </div>
          </div>
          <span
            @click="changeSelBiao(item)"
            :class="
              selectedBiaoqian === item.labelName || selectedBiaoqian === item.name
                ? alarmType == '误报'
                  ? 'a'
                  : alarmType == '屏蔽'
                  ? 'b'
                  : alarmType == '火情'
                  ? 'c'
                  : ''
                : ''
            "
            v-for="item in biaoqianData"
            :key="item.id"
            >{{ item.labelName ? item.labelName : item.name }}</span
          >
        </div>
        <!-- <div class="biaoqiansty-footer">
          <span @click="handCancel()">取消</span>
          <span @click="handSure()">确认</span>
        </div> -->
      </div>
    </div>
    <template  slot="footer">
      <a-button  type="primary" @click="handCancel()">取消</a-button>
      <a-button  type="primary" @click="handSure()">确认</a-button>
    </template>
    </a-modal>
    <!-- <pa-fire-form ref="realForm" @ok="submitCallback" :disabled="disableSubmit"></pa-fire-form> -->
  </j-modal>
</template>

<script>
import BASIC from './basicInfor.vue'
import Huishuo from './huishuo.vue'
import PaFireForm from './PaFireForm'
import Bao from './baogao.vue'
import { getAction, postAction } from '@/api/manage'
export default {
  name: 'PaFireModal',
  components: {
    PaFireForm,
    BASIC,
    Bao,
    Huishuo,
  },
  data() {
    return {
      selectedBiaoqian: null,
      activeId: null,
      firstBiao: [],
      biaoqianData: [],
      alarmType: null,
      activeKey: '1',
      record: {},
      tabPosition: 'left',
      title: '',
      width: 800,
      visible: false,
      disableSubmit: false,
    }
  },
  methods: {
    openBiao(type) {
      this.alarmType = type
      this.getBiao()
    },
    getBiao() {
      if (this.alarmType == '误报') {
        getAction('/ffw-patorl-alarm/pa/firelabel/fireLabel/list', { type: 1, pageSize: 1000 }).then((res) => {
          this.biaoqianData = res.result.records
        })
      } else if (this.alarmType == '屏蔽') {
        getAction('/ffw-patorl-alarm/pa/firelabel/fireLabel/list', { type: 2, pageSize: 1000 }).then((res) => {
          this.biaoqianData = res.result.records
        })
      } else if (this.alarmType == '火情') {
        getAction('/ffw-patorl-alarm/paLabel/paLabel/list', { pageSize: 1000 }).then((res) => {
          this.firstBiao = res.result.records
          if (this.firstBiao.length >= 1) {
          } else {
            return
          }
          this.getFireBiao(this.firstBiao[0])
        })
      }
    },
    getFireBiao(item) {
      this.activeId = item.name;
      getAction('/ffw-patorl-alarm/paLabelType/paLabelType/list', { pageSize: 1000, paLabelId: item.id }).then((res) => {
        this.biaoqianData = res.result.records
      })
    },
    handSure() {
      //status 3火情1误报2屏蔽
      //火情 label 1级  2级labelName
      let par = JSON.parse(JSON.stringify(this.record))
      let pars = {
        id:par.id
      };
      if (this.alarmType == '火情') {
        par.label = this.activeId
        pars.label =  par.label
        par.status = 3
        pars.status =  3
      } else if (this.alarmType == '误报') {
        par.status = 1
        pars.status =  1
      } else if (this.alarmType == '屏蔽') {
        par.status = 2
        pars.status =  2
      }
      par.labelName = this.selectedBiaoqian
      pars.labelName = this.selectedBiaoqian
      if (par.labelName){
        if(this.record.disposalStatus != '已处置'){
          postAction('/ffw-patorl-alarm/pa/fireAlarm/fireAlarm/edit', par).then((res) => {
            this.$message.success(res.result)
            this.record.disposalStatus = '已处置'
            this.alarmType = null
            this.handCancel()
            this.$emit('ok')
          })
        }else{
          getAction('/ffw-patorl-alarm/pa/fireAlarm/fireAlarm/updateLabel', pars).then((res) => {
            this.$message.success(res.result)
            this.alarmType = null
            this.handCancel()
            this.close()
            this.$emit('ok')
          })
        }
      }

    },
    handCancel() {
      this.selectedBiaoqian = null
      this.record = {}
      this.activeId = null
      this.alarmType = null
    },
    changeSelBiao(item) {
      this.selectedBiaoqian = item.name ? item.name : item.labelName
    },
    add() {
      this.visible = true
      this.$nextTick(() => {
        // this.$refs.realForm.add();
      })
    },
    edit(record, a) {
      if (a) {
        this.activeKey = '4'
      } else {
        this.activeKey = '1'
      }
      this.alarmType = null;
      this.record = record;
      if(this.record.disposalStatus == '已处置'){
        if (this.record.status == 3) {
          this.activeId = this.record.label
        };
        this.selectedBiaoqian = this.record.labelName
      }
      this.visible = true
      this.$nextTick(() => {
        // this.$refs.realForm.edit(record);
      })
    },
    close() {
      this.$emit('close')
      this.visible = false
    },
    handleOk() {
      // this.$refs.realForm.submitForm();
    },
    submitCallback() {
      this.$emit('ok')
      this.visible = false
    },
    handleCancel() {
      this.$refs.basics.closewasm()
      this.close()
    },
  },
}
</script>
<style scoped lang='less'>
.treestys {
  width: 300px;
}
.biaoqiansty {
  min-width: 451px;
  max-width: 686px;
  // height: 453px;
  // position: fixed;
  // top: 50%;
  // left: 50%;
  // transform: translate(-50%, -50%);
  // z-index: 2147483647;
  // padding: 0 22px;
  // background: rgba(0, 0, 0, 0.35);
  // border: 1px solid rgb(2, 250, 110);
  // backdrop-filter: blur(35px);
  // border-radius: 5px;
  .a {
    background: rgba(255, 198, 51, 0.2);
    border: 1px solid rgb(255, 198, 51);
  }
  .b {
    background: rgba(3, 230, 107, 0.2);
    border: 1px solid rgb(3, 230, 107);
  }
  .c {
    background: rgba(250, 52, 23, 0.2);
    border: 1px solid rgb(250, 52, 23);
  }
  &-contain {
    height: 345px;

    .firstfenlei {
      height: 40px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      > div {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 40px;
        cursor: pointer;
      }
      .activediv {
        border-bottom: 2px solid #73d13d;
      }
    }
    > span {
      cursor: pointer;
      display: inline-block;
      line-height: 32px;
      align-items: center;
      margin: 9px 3px 9px 3px;
      height: 32px;
      padding: 0px 24px;
      border-radius: 4px;
      font-size: 14px;
      background: rgba(255, 255, 255, 0.2);
      border: 1px solid rgba(0, 0, 0,.15);
    }
  }
  &-header {
    height: 50px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 15px;
    font-weight: 600;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }
  &-footer {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 58px;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    span {
      cursor: pointer;
      border-radius: 10px 0px 10px 0px;
      margin: 0 10px;
      font-size: 14px;
      display: flex;
      width: 55px;
      height: 32px;
      justify-content: center;
      align-items: center;
    }
    > span:nth-child(1) {
      background: rgba(255, 255, 255, 0.2);
      border: 1px solid rgb(255, 255, 255);
    }
    > span:nth-child(2) {
      background: rgba(3, 230, 107, 0.2);
      border: 1px solid rgb(3, 230, 107);
    }
  }
}
</style>
