<template>
  <div style="height: 100%;width: 100%;background: #fff">

    <div class="djyb_header">
      <a-spin :spinning="confirmLoading">
        <a-form-model ref="form" :model="model" labelAlign="left">
          <div class="djyb_header_xian"></div>
          <div class="djyb_header_box djyb_header_editor" >
              <a-form-model-item class="formsty" prop="warningDes">
                <j-editor v-model="model.warningDes"/>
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
import moment from 'moment'
import html2pdf from 'html2pdf.js';
import Vue from 'vue'
import { USER_INFO } from '@/store/mutation-types'

export default {
  props:{
    propmode:'',
    departName:''
  },
  watch: {
    'propmode': {
      immediate: true,
      deep: true,
      handler(news, olds) {
        // console.log('编辑器内容变化', JSON.stringify(news))
        this.model = news
        console.log('编辑器内容变化--------------', JSON.stringify(this.model))
      }
    }
  },
  components: {
    moment
  },
  data() {
    return {
      formLayout: 'horizontal',
      pdfBlob:Object,
      model: {
        name:'',
        level:'',
        grade:'',
        startTime:'',
        endTime:'',
        wayss:[],
        ways:'',
        checker:'', //审核人
        checkername:'',
        pdf:'',
        realname:'',
        sysOrgCode:'',
        defenseGuidelines:'',//防御措施
        warningDes:'',//thinymce
      },
      loading: false,
      confirmLoading: false,
      url: {
        fileUpload: window._CONFIG['domianURL'] + '/fgfws-file/sys/file/upload',
        add: '/fgfws-factor-module/warningSignal/warningSignal/add',
        edit:'/fgfws-factor-module/warningSignal/warningSignal/edit',
      }
    }
  },
  created() {
  },
  mounted() {
    // console.log('userinfo:'+ JSON.stringify(Vue.ls.get(USER_INFO)))
    let savedContent = '<h1 style=\"text-align: center;\"><span style=\"color: #e03e2d;\">'+this.departName+'发布森林草原火险预警信号</span></h1>\n\n' +
      '<p style=\"text-align: center;\"><span style=\"color: #000000;\">森林火险等级预报（2025-73）</span></p>\n\n' +
      ' <div style="overflow: hidden;">\n' +
      '    <span style="float: left;">'+this.departName+'林业局</span>\n' +
      '    <span style="float: right;">2025年6月30日 8时</span>\n' +
      '  </div>\n'+
      '<hr style="border: 1px solid red; height: 1px; background: red;">'+
      '<p>    经综合研判，XX地区自XX月XX日以来已连续5天出现4级及以上森林火险气象等级，'+
      '且未来2天以上仍将持续极端高火险气象条件。根据《森林火险预警信号发布规范》，现发布森林火险红色预警信号。</p>\n<p>'

    this.model.warningDes = savedContent

  },
  methods: {
    // 统一处理日期格式转换
    formatDateForBackend(dateValue) {
      if (!dateValue) return null
      
      try {
        let momentObj
        if (moment.isMoment(dateValue)) {
          momentObj = dateValue
        } else if (typeof dateValue === 'string') {
          momentObj = moment(dateValue)
        } else if (dateValue instanceof Date) {
          momentObj = moment(dateValue)
        } else {
          console.warn('无法识别的日期格式:', dateValue)
          return null
        }
        
        if (momentObj.isValid()) {
          return momentObj.format('YYYY-MM-DD HH:mm:ss')
        } else {
          console.warn('无效的日期值:', dateValue)
          return null
        }
      } catch (error) {
        console.error('日期格式转换失败:', error)
        return null
      }
    },
    
    // 验证数据完整性
    validateFormData() {
      const requiredFields = {
        name: '发布名称',
        level: '预警信号等级',
        orgCodes: '发布区域',
        startTime: '开始时间',
        endTime: '结束时间',
        wayss: '发布渠道',
        checker: '审核人',
        pdf: 'PDF文件'
      }
      
      for (const [field, label] of Object.entries(requiredFields)) {
        const value = this.model[field]
        if (!value || 
            (typeof value === 'string' && value.trim() === '') ||
            (Array.isArray(value) && value.length === 0)) {
          this.$message.warning(`请${label}`)
          return false
        }
      }
      
      return true
    },
    //吧图 片转换成成base64,才能传入url
    async convertImageToBase64(url) {
      url = url.replace("http://","https://")
      console.log("picURL:"+url)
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
      const element = this.model.warningDes;
      // 转换图片
      // console.log("picURL"+this.model.img)
      // const imgSrc = await this.convertImageToBase64(this.model.img);
      // const element = element1.replace(this.model.img,imgSrc)
      // console.log('element====',element)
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
      this.$message.info('正在生成PDF...');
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
          console.log(res)
          if (res.success) {
            this.$message.info('PDF上传成功');
            console.log('pdf路径',res.message)
            this.model.pdf = res.result
          }
          else {
            this.$message.warning(res.message)
          }
        })
    },

    handleOk(time) {
      const that = this
      
      // 使用统一的验证方法
      if (!this.validateFormData()) {
        return false
      }
      
      // 验证时间逻辑
      if (that.model.startTime && that.model.endTime) {
        const startMoment = moment.isMoment(that.model.startTime) ? that.model.startTime : moment(that.model.startTime)
        const endMoment = moment.isMoment(that.model.endTime) ? that.model.endTime : moment(that.model.endTime)
        
        if (endMoment.isBefore(startMoment)) {
          this.$message.warning("结束时间不能早于开始时间")
          return false
        }
      }
      
      // 设置发布渠道
      that.model.ways = that.model.wayss.toString()
      
      // 设置审核状态
      if (that.model.level >= 3) {
        // 3级以上需要审批
        that.model.checkStatus = 0
      } else {
        that.model.checktime = moment().format('YYYY-MM-DD HH:mm:ss')
        that.model.checkStatus = 3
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
          
          // 深拷贝数据，避免修改原始数据
          let form = JSON.parse(JSON.stringify(this.model))
          
          // 使用统一的日期格式转换方法
          try {
            form.startTime = this.formatDateForBackend(form.startTime)
            form.endTime = this.formatDateForBackend(form.endTime)
            form.createTime = moment().format("YYYY-MM-DD HH:mm:ss")
            
            // 确保orgCodes是字符串格式
            if (Array.isArray(form.orgCodes)) {
              form.orgCodes = form.orgCodes.join(',')
            }
            
            console.log('发送给后端的数据:', form)
            
            httpAction(httpurl, form, method)
              .then((res) => {
                if (res.success) {
                  that.$message.success(res.message || '发布成功')
                  this.$router.push('/yjfb/shfb')
                } else {
                  that.$message.error(res.message || '发布失败')
                }
              })
              .catch((error) => {
                console.error('发布请求失败:', error)
                that.$message.error('网络请求失败，请稍后重试')
              })
              .finally(() => {
                that.confirmLoading = false
              })
          } catch (error) {
            console.error('数据处理失败:', error)
            that.$message.error('数据处理失败，请检查数据格式')
            that.confirmLoading = false
          }
        } else {
          console.log('表单验证失败')
          return false
        }
      })
    },
  }
}
</script>

<style scoped lang="less">
@import '~@assets/less/common.less';

.table-page-search-wrapper {
  margin-top: 16px;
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
        display: flex;
        justify-content: center;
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
