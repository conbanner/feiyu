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
      
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="apiName" label="接口名称">
          <a-input placeholder="请输入接口名称" v-model="model.apiName" />
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="userName" label="用户名">
          <a-input placeholder="请输入用户名" v-model="model.userName" @change="hasUser"/>
          <!-- 用户名提示信息 -->
          <a-alert
            v-if="showUsernameTip"
            :message="usernameTipText"
            :type="usernameTipType"
            :showIcon="true"
            :style="{ marginTop: '8px' }"
          />
          <div  v-if="showActiveBtn" >
          <a-button type="primary">
            <a-popconfirm title="激活持久化token?" @confirm="() => activeToken()">
              <a>1.激活token---{{model.userName}}</a>
            </a-popconfirm>
          </a-button>
          </div>
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="externalUnit" label="对外单位（客户/合作方名称）">
          <a-input placeholder="请输入对外单位（客户/合作方名称）" v-model="model.externalUnit" />
        </a-form-model-item>

<!--        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="callCount" label="调用次数（默认0）">-->
<!--          <a-input-number v-model="model.callCount" readonly/>-->
<!--        </a-form-model-item>-->
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="remark" label="备注信息">
          <a-input placeholder="请输入备注信息" v-model="model.remark" />
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="apiEndpoint" label="接口地址">
          <a-input placeholder="请输入接口地址" v-model="model.apiEndpoint" />
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="status" label="状态（1启用 0停用）">
<!--          <a-input placeholder="请输入状态（1启用 0停用）" v-model="model.status" />-->
          <a-switch
            :checked="model.status === 1"
            @change="(checked) => model.status = checked ? 1 : 0"
          />
        </a-form-model-item>
        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="inOut" label="进出方向">
<!--          <a-input placeholder="请输入进出方向(0 调用数据,1添加数据)" v-model="model.inOut" />-->
          <a-radio-group v-model="model.inOut">
            <a-radio :value = 0>出站</a-radio>
            <a-radio :value = 1>入站</a-radio>
          </a-radio-group>
        </a-form-model-item>
<!--        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="createdAt" label="创建时间">-->
<!--          <a-date-picker showTime valueFormat='YYYY-MM-DD HH:mm:ss' v-model="model.createdAt" />-->
<!--        </a-form-model-item>-->
<!--        <a-form-model-item :labelCol="labelCol" :wrapperCol="wrapperCol" prop="updatedAt" label="更新时间">-->
<!--          <a-date-picker showTime valueFormat='YYYY-MM-DD HH:mm:ss' v-model="model.updatedAt" />-->
<!--        </a-form-model-item>-->
		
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

  export default {
    name: "ExternalApiCallsModal",
    data () {
      return {
        title:"操作",
        visible: false,
        showUsernameTip: false,    // 控制提示显示
        usernameTipText: '',       // 提示内容
        usernameTipType: 'info',   // 提示类型(info/success/warning/error)
        showActiveBtn: false,      // 控制激活按钮显示
        model: {},
        labelCol: {
          xs: { span: 24 },
          sm: { span: 7 },
        },
        wrapperCol: {
          xs: { span: 24 },
          sm: { span: 14 },
        },

        confirmLoading: false,
        validatorRules:{
        apiName:[{ required: true, message: '请输入接口名称!' }],
        externalUnit:[{ required: true, message: '请输入对外单位（客户/合作方名称）!' }],
        userName:[{ required: true, message: '请输入用户名' }],
        apiEndpoint:[{ required: true, message: '请输入接口地址!' }],
        status:[{ required: true, message: '请输入状态（1启用 0停用）!' }],
        // createdAt:[{ required: true, message: '请输入创建时间!' }],
        // updatedAt:[{ required: true, message: '请输入更新时间!' }],
        },
        url: {
          add: "/fgfws-factor-module/externalApiCalls/externalApiCalls/add",
          edit: "/fgfws-factor-module/externalApiCalls/externalApiCalls/edit",
        },
      }
    },
    created () {
    },
    methods: {
      async hasUser() {
        console.log('检查是否在持久token表,并系统里面有该用户')
        let par = {
          username: this.model.userName,
        }
        try {
          const res = await getAction('/fgfws-factor-module/sysRedis/sysRedis/queryByUsername', par)
          console.log('res.result:{}',res.result)
          if(res.result === null){
            this.showUsernameTip = true
            this.usernameTipText = '还未激活,激活后到共享用户管理,初始化,确认'
            this.usernameTipType = 'info'
            const user = await this.getUserByName()
            console.log('user:',user)
            if (!user || !user.id) {
              console.error('未获取到用户ID')
              this.showUsernameTip = true
              this.usernameTipText = '系统里不存在该用户'
              this.usernameTipType = 'warning'
              return
            }
            this.showActiveBtn = true
            return false
          }else{
            // this.$message.info('该用户token已经激活过了')
            console.log('已激活')
            this.showUsernameTip = true
            this.usernameTipText = '该用户token已经激活过了,token='+res.result.cacheValue
            this.usernameTipType = 'warning'
            this.showActiveBtn = false
            return false
          }
        } catch (error) {
          console.error('获取用户信息失败:', error)
          未获取到用户ID
          throw error // 可以选择抛出错误让调用者处理
        }
      },
      async getUserByName() { //获得系统内用户
        let par = {
          username: this.model.userName,
        }
        try {
          const res = await getAction('/fgfws-system/sys/api/getUserByName', par)
          console.log(res)
          return res
        } catch (error) {
          console.error('获取用户信息失败:', error)
          未获取到用户ID
          throw error // 可以选择抛出错误让调用者处理
        }
      },
      async activeToken() { //把用户添加到持久化token表
        try {
          const user = await this.getUserByName()
          console.log('user:',user)
          if (!user || !user.id) {
            console.error('未获取到用户ID')
            this.$message.error('用户不存在,请先创建用户')
            return
          }

          let par = {
            userId: user.id,
            unit:this.model.externalUnit,
          }
          const res = await getAction('/fgfws-system/sys/lastingToekn', par)
          console.log(res)
          if (res.success) {
            console.log(res.message)
            this.$message.info(res.message)
          }
        } catch (error) {
          console.error('激活token失败:', error)
        }
      },

      add () {
        this.model.status = this.model.status ? 1 : 0
        //初始化默认值
        this.edit({});
      },
      edit (record) {
        this.model = Object.assign({}, record);
        this.visible = true;
        this.hasUser();
      },
      close () {
        this.$emit('close');
        this.visible = false;
        this.$refs.form.clearValidate();
      },
      handleOk () {
        const that = this;
        this.model.status = this.model.status ? 1 : 0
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
</style>