<template>
  <a-drawer
      title="详情"
      :width="500"
      placement="right"
      :closable="false"
      @close="close"
      :visible="visible">

    <a-spin :spinning="confirmLoading">
      <a-form-model ref="form" :model="model" :rules="validatorRules">

        <div class="detail-container">
          <div class="notification">
            <img :src="require(`../image/checkstatus_${model.checkStatus}.png`)" />
<!--            <img :src="'../image/checkstatus_'+model.checkStatus+'.png'" />-->

          </div>
          <!-- 基本信息区域 -->
          <div class="title-section">
<!--            <h3 class="section-title">详情</h3>-->
            <div class="detail-row">
<!--              <span class="detail-label"></span>-->
              <span class="section-title">预报ID：{{ model.id }}</span>
            </div>
            <div class="detail-row">
              <span class="detail-value">{{model.createByname}}提交的的审核申请</span>
            </div>
          </div>

          <!-- 预报信息区域 -->
          <div class="detail-section">
            <div class="section-title">预报标题</div>
            <div class="detail-row">
              <span class="detail-value">{{ model.name }}</span>
            </div>
          </div>

          <div class="detail-section">
            <div class="section-title">预报区域</div>
            <div class="detail-row">
              <span class="detail-value">{{ model.departName }}</span>
            </div>
          </div>

          <div class="detail-section">
            <div class="section-title">生效时间</div>
            <div class="detail-row">
              <span class="detail-value">{{ getTimeRange() }} </span>
            </div>
          </div>

          <div class="detail-section">
            <div class="section-title">发布预警信号</div>
            <div class="detail-row">
              <span class="detail-value">
                 <span :class="['level-span','level-'+model.grade]">{{ model.grade }}</span>
<!--               <span v-for="(item, index) in model.level.split(',')" :key="index" :class="['level-span','level-'+item]">-->
<!--                {{ item }} 级-->
<!--              </span>-->
                </span>
            </div>
          </div>

          <div class="detail-section">
            <div class="section-title">发布渠道</div>
            <div class="detail-row">
              <span class="detail-value">{{ model.ways }}</span>
            </div>
          </div>

          <div class="detail-section">
            <div class="section-title">发布内容</div>
            <div class="detail-row">
              <a :href="model.pdf" target="_blank" class="detail-link">{{ getPdfFileName() }} 查看</a>
            </div>
          </div>

          <!-- 流程信息区域 -->
          <div class="section-title">流程</div>
          <a-timeline >
            <a-timeline-item>发起申请:<br>{{ model.createByname }} {{ model.createTime }}</a-timeline-item>
            <a-timeline-item>审批人:<br>{{ model.checkername }}{{ model.checktime }}</a-timeline-item>
          </a-timeline>
<!--          <div class="detail-section">-->
<!--            <h3 class="section-title">流程</h3>-->
<!--            <div class="detail-row">-->
<!--              <span class="detail-label">发起申请:</span>-->
<!--              <span class="detail-value">{{ model.createByname }} {{ model.createTime }}</span>-->
<!--            </div>-->
<!--            <div class="detail-row">-->
<!--              <span class="detail-label">审批人:</span>-->
<!--              <span class="detail-value">{{ model.checkername }}</span>-->
<!--            </div>-->
<!--          </div>-->

        </div>

        <div v-if="showApproval" ref="approval-container" class="approval-container">
          <div>审批同意意见</div>

          <a-textarea
            placeholder="请输入同意理由"
            :rows="4"
            v-model="model.checkInfo"
            class="reason-input"
          />

          <div class="recommended-replies">
            <span>推荐回复</span>
            <div class="reply-buttons">
              <a-button
                v-for="(reply, index) in recommendedReplies"
                :key="index"
                type="text"
                @click="selectReply(reply)"
                class="reply-btn"
              >
                {{ reply }}
              </a-button>
            </div>
          </div>

          <div class="action-buttons">
            <a-button @click="handleCancels" class="cancel-btn">取消</a-button>
            <a-button type="primary" @click="handleConfirm" class="confirm-btn">确定</a-button>
          </div>
        </div>

<!--        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="checkInfo" label="审核意见">-->
<!--          <a-input placeholder="请输入审核意见" v-model="model.checkInfo" />-->
<!--        </a-form-model-item>-->

      </a-form-model>
    </a-spin>

<!--    <div class="drawer-bootom-button">-->
<!--      <a-button type="primary" @click="handleOk">驳回</a-button>-->
<!--      <a-button type="primary" @click="handleCancel">通过</a-button>-->
<!--    </div>-->
    <!-- 操作按钮区域 -->
    <div class="action-buttons">
<!--      在线:{{ onlineUser }} 创建人: {{ model.createBy}}审批人:{{model.checker}},Status {{model.checkStatus}}-->
      <a-button v-if="model.checkStatus === 0 && onlineUser === model.createBy" @click="handleCancle" style="background-color: #fff;
      border-color: #686769; color:#686769;">撤回</a-button>
<!--      <a-button v-if="model.checkStatus === 2 && onlineUser === model.createBy" @click="handleChange" type="primary">-->
<!--        修改-->
<!--      </a-button>-->
      <a-button v-if="model.checkStatus === 3 && onlineUser === model.checker" @click="handleReless" style="background-color: #FF6C6C;
      border-color: #722ed1; color: white;">解除</a-button>
      <a-button v-if="model.checkStatus === 0 && onlineUser === model.checker" @click="handleReject" style="background-color: #FF6C6C;
      border-color: #722ed1; color: white;">驳回</a-button>
      <a-button v-if="model.checkStatus === 0 && onlineUser === model.checker" type="primary" @click="handleApprove"
                style="margin-right: 8px;">通过</a-button>
    </div>
  </a-drawer>
</template>

<script>
  import { httpAction } from '@/api/manage'
  import moment from "moment"
  import Vue from 'vue'
  import {USER_INFO} from '@/store/mutation-types'

  export default {
    name: "TedFireNoticeModal",
    components: {
    },
    data () {
      return {
        showApproval:false,
        title:"操作",
        visible: false,
        model: {},
        onlineUser: Vue.ls.get(USER_INFO).username,
        recommendedReplies: [
          '同意',
          '确认',
          'OK',
          '已审核',
          '同意发布，加强响应措施'
        ],

        confirmLoading: false,
        validatorRules:{
        },
        url: {
          // add: "/tedFireNotice/tedFireNotice/add",
          edit: "/fgfws-factor-module//warningSignal/warningSignal/edit",
        },
      }
    },
    created () {
    },
    methods: {
      getTimeRange(){
        if(this.model.startTime && this.model.endTime){
          return this.model.startTime.substring(0,10) +' 至 ' + this.model.endTime.substring(0,10)
        }
        return '/'
      },
      handleChange(){
        // this.$refs.childTedfire.currentStep = 2
        // this.$refs.childTedfire.s2a = this.model
        this.model.wayss = this.model.ways.split(',')
        this.$router.push({
          path: '/zdfb',
          query: {
            step: 2,
            model: this.model,
          }
        });
      },
      //页面显示pdf的名称
      getPdfFileName() {
        if(this.model.pdf){
          const url = this.model.pdf; // 'http://192.168.0.240:18888/images/A01/18108263301/20250406/1106054844548521984.pdf'
          const parts = url.split('/');
          return parts.pop(); // '1106054844548521984.pdf'
        }
      },
      selectReply(reply) {
        this.model.checkInfo = reply
      },
      handleCancels() {
        //通过里面的取消选择
        this.showApproval = false
        console.log('取消')
        this.close()
      },
      handleCancle(){
        console.log('撤销')
        this.model.checkStatus = 1
        this.handleOk();
        this.close();
      },

      handleApprove() {
        // 处理通过逻辑
        this.showApproval = true; //显示同意理由
      },
      handleConfirm() {
        console.log('通过')
        // 0,未审核,1,撤回,2,驳回,3通过,4,解除
        this.model.checkStatus = 3;
        this.model.checktime = moment().format('YYYY-MM-DD HH:mm:ss');
        this.showApproval = false;
        this.handleOk();
        this.close();
      },
      handleReless() {
        // 处理返回/驳回逻辑
        this.model.checkStatus = 4
        this.model.checktime = moment().format('YYYY-MM-DD HH:mm:ss');
        console.log('checktime = '+ this.model.checktime)
        this.handleOk();
        this.close();
      },
      handleReject() {
        // 处理返回/驳回逻辑
        this.model.checkStatus = 2
        this.model.checktime = moment().format('YYYY-MM-DD HH:mm:ss');
        console.log('checktime = '+ this.model.checktime)
        this.handleOk();
        this.close();
      },
      add () {
        //初始化默认值
        this.edit({});
      },
      edit (record) {
        this.model = Object.assign({}, record);
        this.visible = true;
      },
      close () {
        this.$emit('close');
        this.visible = false;
        this.$refs.form.clearValidate();
      },
      handleOk () {
        const that = this;
        // 触发表单验证
        this.$refs.form.validate(valid => {
          if (valid) {
            that.confirmLoading = true;
            let httpurl = '';
            let method = '';
            httpurl+=this.url.edit;
            method = 'put';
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
//右上角状态图层
.notification {
  position: absolute;
  padding: 0px 20px;
  right: 5px;
  margin: 0px 20px;
}
.hiddend {
  display: none;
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
  .detail-container {
    padding: 0 12px;
    background: #F5F9FA;
  }
.title-section{
  margin-bottom: 12px;
  border-bottom: 1px solid #f0f0f0;
  background: #fff;
  &:last-child {
    border-bottom: none;
  }
}
  .detail-section {

    border-bottom: 1px solid #f0f0f0;
    padding-bottom: 12px;
    background: #fff;

    &:last-child {
      border-bottom: none;
    }
  }

  .section-title {
    font-size: 14px;
    color: rgba(0, 0, 0, 0.55);
    //margin-bottom:5px;
    //font-weight: 500;
  }

  .detail-row {
    margin-bottom: 12px;
    display: flex;
    align-items: start;

    &:last-child {
      margin-bottom: 0;
    }
  }

  .detail-label {
    color: rgba(0, 0, 0, 0.9);
    font-size: 14px;
    //min-width: 100px;
    //text-align: right;
    //margin-right: 8px;
  }

  .detail-value {
    display: flex;
    font-size: 14px;
    color: rgba(0, 0, 0, 0.95);
    flex: 1;
  }

  .detail-link {
    color: #1890ff;
    text-decoration: none;

    &:hover {
      color: #40a9ff;
    }
  }

  .action-buttons {
    margin-top: 24px;
    text-align: right;
    padding-top: 16px;
    border-top: 1px solid #f0f0f0;
  }

    .approval-container {
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 500px;
      padding: 20px;
      border: 1px solid #e8e8e8;
      border-radius: 4px;
      background: #fff;
      z-index: 1000;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }

  .approval-container h3 {
    margin-bottom: 16px;
    font-size: 16px;
    color: rgba(0, 0, 0, 0.85);
  }

  .reason-input {
    margin-bottom: 16px;
  }

  .recommended-replies {
    margin-bottom: 12px;
  }

  .recommended-replies span {
    display: block;
    margin-bottom: 8px;
    color: rgba(0, 0, 0, 0.45);
  }

  .reply-buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .reply-btn {
    padding: 0 8px;
    height: 24px;
    font-size: 12px;
    border: 1px solid #d9d9d9;
    border-radius: 2px;
  }

  .action-buttons {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
  }

  .cancel-btn {
    margin-right: 8px;
  }

  .level-span{
    display: flex;
    justify-content: center;
    padding: 2px 8px;
    border-radius: 4px;
    font-size: 12px;
    margin-right: 20px;;
    width: 80px;
  }

.level-1 {
  background-color: rgb(255, 255, 226);
  //border: 1px solid #2D5BFF;
  //color: #2D5BFF;
}
.level-2 {
  background-color: rgb(114, 223, 255);
}
.level-3 {
  background-color: rgb(255, 255, 0);
}
.level-高度危险 {
  background-color:rgb(255, 173, 10);
}
.level-极度危险 {
  background-color: rgb(255, 0, 0);

}
</style>