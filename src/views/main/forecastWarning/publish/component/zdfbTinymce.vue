<template>
  <div style="height: 100%;width: 100%;">

    <div class="djyb_header">
      <a-spin :spinning="confirmLoading">
        <a-form-model ref="form" :model="model" labelAlign="left">
          <div class="djyb_header_xian"></div>
          <div class="djyb_header_box djyb_header_editor" >
              <a-form-model-item class="formsty" ref="tinyContainer" prop="digest">
                <j-editor v-model="model.digest" :heights="containerHeight" />
              </a-form-model-item>
          </div>
        </a-form-model>
      </a-spin>
    </div>
<!--    <div-->
<!--      class="drawer-bootom-button"-->
<!--      :style="{-->
<!--                position: 'absolute',-->
<!--                right: 0,-->
<!--                bottom: 0,-->
<!--                width: '100%',-->
<!--                borderTop: '1px solid #e9e9e9',-->
<!--                padding: '10px 16px',-->
<!--                background: '#fff',-->
<!--                textAlign: 'center',-->
<!--                zIndex: 1,-->
<!--              }"-->
<!--    >-->
<!--&lt;!&ndash;      <span  class="zdfb-colse" @click="setLocalBtn">保存为草稿</span>&ndash;&gt;-->
<!--      <span @click="handleOk" style="margin-left: 24px" class="zdfb-submit">发布</span>-->
<!--    </div>-->
  </div>
</template>

<script>
import { getAction, httpAction } from '@api/manage'
import { ACCESS_TOKEN, USER_INFO } from '@/store/mutation-types'
import { DEPART, USER_CODE } from '@/store/mutation-types'
import Vue from 'vue'
import moment from 'moment'
import html2pdf from 'html2pdf.js';

export default {
  props:{
      propmode:'',
  },
  watch: {
    'propmode': {
      immediate: true,
      deep: true,
      handler(news, olds) {
        // console.log('编辑器内容变化', JSON.stringify(news))
        this.model = news
        // console.log('编辑器内容变化--------------', JSON.stringify(this.model))
      }
    }
  },
  components: {
    moment
  },
  data() {
    return {
      containerHeight:'650px',//tiny高度
      formLayout: 'horizontal',
      pdfBlob:Object,
      model: {
        digest:'',
        tittle:'',
        levels:[],
        level:'',
        timestart:'',
        timeend:'',
        wayss:[],
        ways:'',
        checker:'', //审核人
        checktime:'',
        createTime:'',
        pdf:'',
        sysOrgCode:'',
        img:'',
        base64:'',
      },
      loading: false,
      confirmLoading: false,
      url: {
        fileUpload: window._CONFIG['domianURL'] + '/fgfws-file/sys/file/upload',
        add: '/fgfws-factor-module/tedFireNotice/tedFireNotice/add',
        edit:'/fgfws-factor-module/tedFireNotice/tedFireNotice/edit',
      }
    }
  },
  created() {
// 获取当前分辨率
  },
  mounted() {
    // this.$nextTick(() => {
    //   // 确保DOM更新完成
    //   const height = this.$refs.tinyContainer.Height;
    //   console.log('容器高度:', height);
    //   // 可以将高度保存到data中，以便后续使用
    //   this.containerHeight = height;
    // });
  },
  methods:{
    //吧图片转换成成base64,存入到pdf
    async convertImageToBase64(url) {
      // url = url.replace("http://","https://") //服务器上不屏蔽
      try {
        // 1. 使用fetch获取图片
        const response = await fetch(url, {
          mode: 'cors', // 处理跨域
          credentials: 'omit' // 不需要发送凭据
        });
        // const response = await fetch(url);

        if (!response.ok) {
          throw new Error(`HTTP错误! 状态码: ${response.status}`);
        }

        // 2. 获取Blob对象
        const blob = await response.blob();

        // 3. 正确转换为Base64
        return new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => {
            // 确保结果是有效的图片数据
            if (reader.result && reader.result.startsWith('data:image/')) {
              resolve(reader.result);
            } else {
              this.$message.error('图片格式不正确,请返回上一步重新上传')
              reject(new Error('转换结果不是有效的图片数据'));
            }
          };
          reader.onerror = reject;
          reader.readAsDataURL(blob);
        });
      } catch (error) {
        console.error('图片转换Base64失败:', error);
        throw error;
      }
    },
    async generatePdf() {
      const element1 = this.model.digest;
      // 转换图片
      const imgSrc = await this.convertImageToBase64(this.model.img);
      const element = element1.replace(this.model.img,imgSrc)
      // const element = element1.replace(this.model.img,this.model.base64) //不传到服务器直接在本地转成base64

      const opt = {
        margin: 10,
        filename: `document_${new Date().getTime()}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };

      try {
        // 生成PDF并返回Blob对象
        const pdf = await html2pdf().set(opt).from(element).outputPdf('blob');
        this.pdfBlob = pdf;
        return pdf;
      } catch (error) {
        console.error('生成PDF失败:', error);
        throw error;
      }
    },


    async generateAndUploadPdf() {
      this.isLoading = true
      // this.$message.info('正在生成PDF...');
      try {
        // 1. 生成PDF
        await this.generatePdf()
        if (!this.pdfBlob) {
          throw new Error('PDF生成失败')
        }
        // 2.转成file
        // this.$message.info('正在上传PDF...');
        const fileName = 'downloaded-pdf.pdf';
        const file = this.blobToFile(this.pdfBlob, fileName);
        // 2.上传文件
        this.$message.info('正在上传PDF...');
        const result = await this.uploadFile(file)
        // this.$message.info(`上传成功! 文件路径: ${result}`);
      } catch (error) {
        // this.$message.info(`操作失败: ${error.message}`);
        console.error('Error:', error)
      } finally {
        this.isLoading = false
      }
    },

    blobToFile(blob, fileName) {
      return new File([blob], fileName, { type: blob.type });
    },


    async uploadFile(file) {
      const formData = new FormData();
      formData.append('file', file) // 必须使用'file'作为字段名，与后端@RequestParam("file")一致
      formData.append('perpetual', true) // 添加是否永久保存参数
      const httpurl= window._CONFIG['domianURL'] + '/fgfws-file/sys/file/upload';
      httpAction(httpurl, formData, 'post')
        .then((res) => {
          if (res.success) {
            this.$message.info('PDF上传成功');
            this.model.pdf = res.result
          }
          else {
            this.$message.warning(res.message)
          }
        })
    },

    handleOk() {
      const that = this
      //that.model.level = that.model.levels.toString()
      that.model.ways = that.model.wayss.toString()

      if(that.model.checker.length < 1 && that.model.level >=3){
        this.$message.warning("请选择审核人")
        return false
      }else{
        this.$message.info("等级小于3,直接发布")
        // this.model.checker = Vue.ls.get(USER_INFO).username
        // this.model.checkername = Vue.ls.get(USER_INFO).realname
      }
      if(that.model.pdf.length <1){
        this.$message.warning("请生成pdf文件用于审批")
        return false
      }
      //if(that.model.levels.includes('3') || that.model.levels.includes('4') || that.model.levels.includes('5'))
      // if(/[345]/.test(that.model.level))
      //修改的时候，重制状态
      if(that.model.level >= 3)
      {//3级以上需要审批
        that.model.checkStatus = 0;
      }else{
        that.model.checkStatus = 3;
      }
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
          let form = this.model;
          httpAction(httpurl, form, method)
            .then((res) => {
              if (res.success) {
                that.$message.success(res.message)
                this.$router.push('/yjfb/shfb')
              } else {
                that.$message.warning(res.message)
              }
            })
            .finally(() => {
              that.confirmLoading = false
            })
        } else {
          return false
        }
      })
    },
  }
}
</script>

<style scoped lang="less">
@import '~@assets/less/common.less';
/deep/ .tox-tinymce{
  width: 100% !important;
}
.table-page-search-wrapper {
  margin-top: 10px;
}
.divmessage {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 400px;
  padding: 20px;
  border: 1px solid rgba(40, 92, 141, 0.95);;
  border-radius: 4px;
  background : rgba(40, 92, 141, 0.65);
  z-index: 1000;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.djyb_header {
  height: 100%;
  width: 100%;
  overflow: hidden;

  .ant-spin-nested-loading {
    height: 100%;
    width: 100%;

  }

  /deep/ .ant-spin-container {
    height: 100%;
    width: 100%;
  }

  .ant-form {
    height: 100%;
    width: 100%;
  }

  .djyb_header_box {
    width: 100%;
    overflow: hidden;
    padding: 10px;

    .ant-radio-group {
      display: flex;
      align-items: center;
      justify-content: center;

    }
  }

  .djyb_header_editor {
    padding-top: 5px;
    width: 100%;
    height: 100%;
    padding-bottom: 0;

    .formsty {
      height: 100%;
      width: 100%;
    }
    /deep/.ant-form-item-children{
      height: 100%;
      width: 100%;
      display: block;
      .tinymce-editor{
        height: 100%;
        width: 100%;
        .tox{
          height: 100%;
          width: 100%;
        }
      }
    }
  }

  .djyb_header_xian {
    width: 100%;
    height: 1px;
    background: rgba(196, 196, 196, .5);
  }


}
.drawer-bootom-button{
  >span{
    display: inline-block;
  }
  .zdfb-colse{
    box-sizing: border-box;
    border: 1px solid rgb(0, 82, 217);
    width: 82px;
    height: 35px;
    line-height: 35px;
    color: rgb(0, 82, 217);
    font-size: 13px;
    font-weight: 400;
    cursor: pointer;
  }
  .zdfb-submit{
    width: 66px;
    height: 35px;
    background: rgb(0, 82, 217);
    line-height: 35px;
    color: rgb(255, 255, 255);
    font-size: 13px;
    font-weight: 400;
    cursor: pointer;
  }
}
</style>
