<template>
  <div class="mainwall">
    <!-- 顶部返回按钮 -->
    <!-- <div class="header-with">
      <span class="header-with-back" @click="handleBack">< 返回</span>
    </div> -->
    <div class="divall">
      <div class="step-all">

          <div class="step-map">
<!--            <a-form-model-item class="formsty" prop="warningDes">-->
<!--              <j-editor v-model="model.warningDes"/>-->
<!--            </a-form-model-item>-->
              <yjxh-tinymce :propmode="model" :depart-name="departName" ref="childTinymce" />
          </div>
          <div class="step-content">
            <div class="step-content-title">
              <span>发布信息</span>
            </div>
            <a-form-model ref="form" :model="model" :rules="rules">
            <div class="publish-section">
              <div class="publish-label">预警信号等级<span class="red-star">*</span></div>
              <a-form-model-item prop="level">
                <div class="warning-level-cards">
                  <div 
                    class="warning-card" 
                    :class="{ 'active': model.level === '3' }"
                    @click="selectWarningLevel('3')"
                  >
                    <div class="warning-card-left-box">
                      <img src="../img/yellow.svg" alt="">
                    </div>
                    <div class="card-content">
                      <div class="card-title">橙色预警信号</div>
                      <div class="card-desc">表示未来24小时内可能发生森林火灾</div>
                    </div>
                    <div class="card-check" v-if="model.level === '3'">
                      <img src="../img/selectedIcon.svg" alt="">
                    </div>
                  </div>
                  <div 
                    class="warning-card" 
                    :class="{ 'active': model.level === '4' }"
                    @click="selectWarningLevel('4')"
                  >
                    <div class="warning-card-left-box">
                      <img src="../img/red.svg" alt="">
                    </div>
                    <div class="card-content">
                      <div class="card-title">红色预警信号</div>
                      <div class="card-desc">表示未来24小时内极易发生森林火灾</div>
                    </div>
                    <div class="card-check" v-if="model.level === '4'">
                      <img src="../img/selectedIcon.svg" alt="">
                    </div>
                  </div>
                </div>
              </a-form-model-item>
            </div>
            <div class="publish-section">
              <div class="publish-label">发布名称<span class="red-star">*</span></div>
              <a-form-model-item prop="name">
                  <a-input class="formvalue-input" size="small" v-model="model.name" placeholder="例如:重庆市发布森林草原火险红色预警信号"/>
              </a-form-model-item>
            </div>
            <!-- 选择区域 -->
            <div class="publish-section">
              <div class="publish-label">选择区域<span class="red-star">*</span></div>
              <a-form-model-item prop="orgCodes">
                <j-select-depart
                    :allowClear='true'
                    customReturnField="orgCode"
                    placeholder="请选择区县（可多选）"
                    v-model="model.orgCodes"
                    :multi="true"
                    :backDepart="true"
                    @back="handleDepartBack"
                    type="twoType"
                  />
              </a-form-model-item>
            </div>
            <div class="publish-section">
              <div class="publish-label">生效时间<span class="red-star">*</span></div>
              <div class="date-range-container">
                <div class="date-item">
                  <div class="date-label">开始日期</div>
                  <a-form-model-item prop="startTime">
                    <a-date-picker
                      v-model="model.startTime"
                      :disabled-date="disabledStartDate"
                      show-time
                      format="YYYY-MM-DD HH:mm:ss"
                      placeholder="开始时间"
                      class="date-picker-item"
                      @openChange="handleStartOpenChange"
                      @change="handleStartDateChange"
                    >
                      <template slot="suffixIcon">
                        <img src="../img/calendar.svg" alt="calendar" class="calendar-icon" />
                      </template>
                    </a-date-picker>
                  </a-form-model-item>
                </div>
                <div class="date-item">
                  <div class="date-label">结束日期</div>
                  <a-form-model-item prop="endTime">
                    <a-date-picker
                      v-model="model.endTime"
                      :disabled-date="disabledEndDate"
                      show-time
                      format="YYYY-MM-DD HH:mm:ss"
                      placeholder="结束时间"
                      class="date-picker-item"
                      :open="endOpen"
                      @openChange="handleEndOpenChange"
                      @change="handleEndDateChange"
                    >
                      <template slot="suffixIcon">
                        <img src="../img/calendar.svg" alt="calendar" class="calendar-icon" />
                      </template>
                    </a-date-picker>
                  </a-form-model-item>
                </div>
              </div>
            </div>
            <!-- 发布渠道 -->
            <div class="publish-section">
              <div class="publish-label">发布渠道<span class="red-star">*</span></div>
              <a-form-model-item prop="wayss">
                <div class="channel-cards">
                  <div 
                    v-for="channel in channelList" 
                    :key="channel.value"
                    class="channel-card"
                    :class="{ 
                      'active': model.wayss.includes(channel.value),
                      'disabled': channel.disabled 
                    }"
                    @click="channel.disabled ? null : toggleChannel(channel.value)"
                  >
                    <div class="channel-icon">
                      <img :src="channel.icon" alt="" />
                    </div>
                    <div class="channel-content">
                      <div class="channel-name">{{ channel.name }}</div>
                      <div class="channel-desc">{{ channel.desc }}</div>
                    </div>
                    <div class="channel-check" v-if="model.wayss.includes(channel.value)">
                      <img src="../img/check.svg" alt="" />
                    </div>
                  </div>
                </div>
              </a-form-model-item>
            </div>
            <div class="publish-section">
              <div class="publish-label">选择审核人<span class="red-star">*</span></div>
              <a-form-model-item prop="checker">
                <input v-model="model.checkername" class="hiddend"/>
                <a-select class="formvalue-input" @change="checkerChange" v-model="model.checker" placeholder="选择审核人">
                  <a-select-option v-for="item in checkerList" :key="item.id" :value="item.username">{{ item.realname }}</a-select-option>
                  <template slot="suffixIcon">
                    <img src="../img/xialaBtn.svg" alt="dropdown" class="dropdown-icon" />
                  </template>
                </a-select>
              </a-form-model-item>
            </div>
            </a-form-model>
            <div class="step-actions">
              <a-button type="primary" @click="handlechangeSteps()">上一步</a-button>
              <a-button type="primary" @click="handleCreatePdf">
                <img src="../img/pdfIcon.svg" alt="" class="pdfIcon">
                生成PDF
              </a-button>
              <a-button type="primary" @click="handleOk">
                <img src="../img/plant.svg" alt="" class="plant">
                发布
              </a-button>
            </div>
          </div>

      </div>
    </div>
  </div>

</template>
<script>
import { getAction } from '@api/manage'
import moment from 'moment'
import Vue from 'vue'
import { USER_INFO } from '@/store/mutation-types'
import yjxhTinymce from './yjxhTinymce.vue'
import { point } from 'leaflet'

export default {
  props: {
    showType: '',
    pointData:Array,
    currentTime:String
  },
  components: {
    yjxhTinymce
  },
  data() {
    const now = moment();
    return {
      departName:'',
      selectedAreaNames: '', // 存储选中的区域名称
      checkerList: [],
      areaLevel:0,
      colorLevel:'',
      endOpen: false, // 控制结束日期选择器的打开状态
      // 表单验证规则
      rules: {
        name: [
          { required: true, message: '请输入发布名称', trigger: 'blur' }
        ],
        level: [
          { required: true, message: '请选择预警信号等级', trigger: 'change' }
        ],
        orgCodes: [
          { required: true, message: '请选择发布区域', trigger: 'change' }
        ],
        startTime: [
          { required: true, message: '请选择开始时间', trigger: 'change' }
        ],
        endTime: [
          { required: true, message: '请选择结束时间', trigger: 'change' },
          { 
            validator: (rule, value, callback) => {
              if (value && this.model.startTime) {
                if (value.isBefore(this.model.startTime)) {
                  callback(new Error('结束时间不能早于开始时间'));
                } else {
                  callback();
                }
              } else {
                callback();
              }
            }, 
            trigger: 'change' 
          }
        ],
        wayss: [
          { 
            required: true, 
            type: 'array', 
            message: '请选择发布渠道', 
            trigger: 'change' 
          }
        ],
        checker: [
          { required: true, message: '请选择审核人', trigger: 'change' }
        ]
      },
      model: {
        warningDes:'',
        name:'重庆市发布森林草原火险橙色预警信号',
        level:'3',
        grade:'高度危险',
        ways:'',
        wayss: ['火险官网', '小程序'],
        checker:'', //审核人
        checkername:'',
        pdf:'',
        realname:Vue.ls.get(USER_INFO).realname,
        sysOrgCode:Vue.ls.get(USER_INFO).orgCode,
        orgCodes:'',
        createTime:now.format("YYYY-MM-DD HH:mm:ss"),
        pointHour:now.hour(),
        startTime: moment(now.format('YYYY-MM-DD HH')+':00:00'),
        endTime: moment(now.add(1, 'days').format('YYYY-MM-DD HH')+':00:00'),
        defenseGuidelines:'',
      },
      channelList: [
        { 
          value: '火险官网', 
          name: '官网', 
          desc: '发布至火险预警官方网站首页',
          icon: '/svg/gw.svg',
          disabled: false
        },
        { 
          value: '小程序', 
          name: '小程序', 
          desc: '发布至微信小程序首页',
          icon: '/svg/xcx.svg',
          disabled: false
        },
        { 
          value: '智能发布终端', 
          name: '智能发布终端', 
          desc: '发布至林区户外显示终端',
          icon: '/svg/znfbzd.svg',
          disabled: true
        },
        { 
          value: '门户网站', 
          name: '门户网站', 
          desc: '发布至政府门户网站',
          icon: '/svg/mhwz.svg',
          disabled: true
        }
      ],
      level3:'1. 密切关注天气、林区物候等情况，及时开展火险形势会商，适时调整森林草原火险预警信号。<br>\n'
        +'2. 利用广播、电视、报刊、网络等媒体宣传报道橙色预警信号及其响应措施，在森林草原防火检查站悬挂橙色预警信号标识牌<br>\n'
        +'3. 充分运用新媒体、传统媒体和无人机宣传等手段，组织“敲门”“万护”等行动，加大森林草原防火宣传频次和广度<br>\n'
        +'4. 增设林区路口临时卡口、增加巡护人员，加大巡山护林、隐患排查、瞭望监测，严格执行扫码入林。加强野外用火管理，停止一切野外用火审批<br>\n'
        +'5. 派出检查组，采取“四不两直”等方式对橙色预警地区森林草原防火工作进行督导检查<br>\n'
        +'6. 掌握橙色预警地区早期火情处理队伍布防情况，国有林场森林消防专业队伍靠前驻防、“五人一车”带装巡护，乡镇综合应急救援队伍或森林消防专业、半专业队伍进入待命状态，做好早期火情处理有关准备<br>\n'
        +'7. 严格落实值班值守和“一日三报”制度，及时掌握本地区森林草原火情动态，做好火情调度处理<br>\n',
      level4:'1. 密切关注天气、林区物候等情况，及时开展火险形势会商，适时调整森林草原火险预警信号。<br>\n'
        +'2. 利用广播、电视、报刊、网络等媒体宣传报道红色预警信号及其响应措施，在森林草原防火检查站悬挂红色预警信号标识牌。<br>\n'
        +'3. 充分运用新媒体、传统媒体和无人机宣传等手段，组织“敲门”“万护”“夜巡”等行动，持续加大森林草原防火宣传频次和广度。<br>\n'
        +'4. 增设林区路口检查卡点、增加巡护人员，进一步加大防火宣传、巡山护林、隐患排查、瞭望监测力度，严格执行扫码入林。严管野外火源，加大违法违规野外用火打击力度，必要时请示区县政府发布禁火令、封山令。<br>\n'
        +'5. 派出检查组，对红色预警地区的森林防火工作进行蹲点督导检查。<br>\n'
        +'6. 检查红色预警地区先期火情处理队伍部署情况，督促红色预警地区国有林场森林消防专业队伍、乡镇综合应急救援队伍或乡镇森林消防专业半专业队伍进入戒备状态，靠前驻防，做好早期火情处理准备<br>\n'
        +'7. 严格落实值班值守和“一日三报”制度，及时掌握本地区森林草原火情动态，做好火情调度处理。森林草原防火简易和标准检查站守卡人员24小时值班值守。\n'
    }
  },
  watch: {
    // 监听配置栏数据变化，自动更新PDF内容
    'model.level': {
      handler(newVal) {
        if (newVal) {
          this.generatePdfContent()
        }
      },
      immediate: false
    },
    'model.orgCodes': {
      handler(newVal) {
        if (newVal) {
          this.generatePdfContent()
        }
      },
      immediate: false
    },
    'model.startTime': {
      handler(newVal) {
        if (newVal) {
          this.generatePdfContent()
        }
      },
      immediate: false
    },
    'model.endTime': {
      handler(newVal) {
        if (newVal) {
          this.generatePdfContent()
        }
      },
      immediate: false
    }
  },
  created() {
    this.getcheckerlist();
    this.getdepartName();
    // 初始化时生成PDF内容
    this.$nextTick(() => {
      this.generatePdfContent()
    })
  },
  methods: {
    handlechangeSteps(){
      this.$router.push('/yjxh')
    },
    async handleCreatePdf() {
      try {
        // 根据配置栏数据生成PDF内容
        await this.generatePdfContent()
        this.$refs.childTinymce.generateAndUploadPdf()
        //this.$message.success('流程已完成!')
      } catch (error) {
        console.error('生成PDF内容失败:', error)
        this.$message.error('生成PDF内容失败')
      }
    },
    // 根据配置栏数据生成PDF内容
    async generatePdfContent() {
      // 获取预警信号等级对应的颜色和描述
      const levelInfo = this.getLevelInfo(this.model.level)
      
      // 获取当前时间
      const currentTime = moment().format('MM月DD日HH时')
      const currentDate = moment().format('YYYY年MM月DD日')
      
      // 获取生效时间
      const startTime = this.model.startTime.format('MM月DD日HH时')
      const endTime = this.model.endTime.format('MM月DD日HH时')
      
      // 获取发布区域名称
      let areaNames = this.selectedAreaNames
      if (!areaNames) {
        areaNames = await this.getAreaInfo(this.model.orgCodes)
      }
      
      // 生成PDF内容
      let pdfContent = `
        <div style="text-align: center; margin-top: 50px;">
          <h1 style="color: #e03e2d; font-size: 28pt; margin: 0; font-weight: bold;">森林草原火险预警信号 (${levelInfo.colorName})</h1>
        </div>
        
        <div style="display: flex; align-items: center; justify-content: center; margin: 20px 0;">
          <img src="${levelInfo.img}" alt="" style="width: 95px; height: 50px;">
        </div>
        
        <div style="width: 60%; margin: 0 auto; line-height: 1.8;">
          <p style="text-indent: 2em; margin-bottom: 15px;">
            重庆市森林草原防灭火指挥部、重庆市应急管理局、重庆市林业局、重庆市气象局${currentTime}联合发布"森林草原火险${levelInfo.colorName}预警信号"。
            我市${areaNames}等地已出现高或极高森林草原火险气象等级，预计${startTime}到${endTime}上述区县仍将持续高或极高森林草原火险气象等级，发生森林草原火灾的风险高。
          </p>
        </div>
        
        <div style="width: 60%; margin: 0 auto; margin-top: 20px;">
          <div style="color: #000; font-size: 20px;">响应措施：</div>
          <div style="line-height: 2.0;padding-left: 3em;">
            ${this.getDefenseGuidelines(this.model.level)}
          </div>
        </div>
        
        <div style="width: 60%; margin: 0 auto; margin-top: 30px; text-align: center; padding-top: 30px;">
          <p style="margin: 8px 0; font-size: 12pt;">重庆市森林草原防灭火指挥部 重庆市应急管理局</p>
          <p style="margin: 8px 0; font-size: 12pt;">重庆市林业局 重庆市气象局</p>
          <p style="margin: 8px 0; font-size: 12pt;">${currentDate}</p>
        </div>
      `
      
      // 更新编辑器内容
      this.model.warningDes = pdfContent
    },
    
    // 获取预警信号等级信息
    getLevelInfo(level) {
      console.log('getLevelInfo called with level:', level)
      const levelMap = {
        '3': {
          img: require('@/views/main/forecastWarning/precautionSignal/img/gdwx.svg'),
          name: '橙色预警信号',
          colorName: '橙色'
        },
        '4': {
          img: require('@/views/main/forecastWarning/precautionSignal/img/jdwx.svg'),
          name: '红色预警信号',
          colorName: '红色'
        }
      }
      const result = levelMap[level] || levelMap['3']
      console.log('getLevelInfo result:', result)
      return result
    },
    
    // 获取区域信息的方法
    async getAreaInfo(orgCodes) {
      try {
        // 如果orgCodes为空，返回默认值
        if (!orgCodes || orgCodes === '') {
          return '未知区域'
        }
        
        // 如果orgCodes是字符串，说明是单选或多选（逗号分隔）
        if (typeof orgCodes === 'string') {
          // 分割多个orgCode
          const codeArray = orgCodes.split(',').filter(code => code.trim() !== '')
          if (codeArray.length === 0) {
            return '未知区域'
          }
          
          const areaNames = []
          for (const code of codeArray) {
            const name = await this.getAreaNameByCode(code.trim())
            if (name !== '未知区域') {
              areaNames.push(name)
            }
          }
          return areaNames.join('、')
        }
        
        // 如果orgCodes是数组，说明是多选
        if (Array.isArray(orgCodes)) {
          if (orgCodes.length === 0) {
            return '未知区域'
          }
          
          const areaNames = []
          for (const code of orgCodes) {
            const name = await this.getAreaNameByCode(code)
            if (name !== '未知区域') {
              areaNames.push(name)
            }
          }
          return areaNames.join('、')
        }
        
        return '未知区域'
      } catch (error) {
        console.error('获取区域信息失败:', error)
        return '未知区域'
      }
    },
    
    // 根据区域代码获取区域名称
    async getAreaNameByCode(orgCode) {
      try {
        // 调用API获取区域信息
        const url = '/sys/depart/api/departInfo'
        const par = {
          orgCode: orgCode,
        }
        const res = await getAction(url, par)
        if (res.success && res.departName) {
          return res.departName
        }
      } catch (error) {
        console.error('获取区域名称失败:', error)
      }
    },
    
    // 获取防御指南
    getDefenseGuidelines(level) {
      if (level === '3') {
        return this.level3
      } else if (level === '4') {
        return this.level4
      }
      return this.level3
    },
    
    // 调试方法：打印当前配置信息
    debugConfig() {
      console.log('当前配置信息:', {
        level: this.model.level,
        orgCodes: this.model.orgCodes,
        selectedAreaNames: this.selectedAreaNames,
        startTime: this.model.startTime,
        endTime: this.model.endTime,
        departName: this.departName
      })
    },
    //发布
    handleOk() {
      this.$refs.form.validate(valid => {
        if (valid) {
          // 额外验证逻辑
          if (!this.model.name || this.model.name.trim().length === 0) {
            this.$message.error('请填写发布名称')
            return false
          }
          
          if (!this.model.level) {
            this.$message.error('请选择预警信号等级')
            return false
          }
          
          if (!this.model.orgCodes || (Array.isArray(this.model.orgCodes) && this.model.orgCodes.length === 0)) {
            this.$message.error('请选择发布区域')
            return false
          }
          
          if (!this.model.startTime) {
            this.$message.error('请选择开始时间')
            return false
          }
          
          if (!this.model.endTime) {
            this.$message.error('请选择结束时间')
            return false
          }
          
          if (!this.model.wayss || this.model.wayss.length === 0) {
            this.$message.error('请选择发布渠道')
            return false
          }
          
          if (!this.model.checker) {
            this.$message.error('请选择审核人')
            return false
          }
          
          // 验证时间逻辑
          if (this.model.startTime && this.model.endTime) {
            const startMoment = moment.isMoment(this.model.startTime) ? this.model.startTime : moment(this.model.startTime)
            const endMoment = moment.isMoment(this.model.endTime) ? this.model.endTime : moment(this.model.endTime)
            
            if (!startMoment.isValid()) {
              this.$message.error('开始时间格式不正确')
              return false
            }
            
            if (!endMoment.isValid()) {
              this.$message.error('结束时间格式不正确')
              return false
            }
            
            if (endMoment.isBefore(startMoment)) {
              this.$message.error('结束时间不能早于开始时间')
              return false
            }
          }
          
          // 验证通过，调用子组件方法
          try {
            this.$refs.childTinymce.handleOk(this.currentTime)
          } catch (error) {
            console.error('调用子组件方法失败:', error)
            this.$message.error('发布失败，请稍后重试')
          }
        } else {
          console.log('表单验证失败!')
          this.$message.error('请检查必填字段')
          return false
        }
      })
    },
    setTinymce(){
      this.pointData.map((item) => {
        if(item.sysCode == Vue.ls.get(USER_INFO).orgCode){
          this.areaLevel = item.signalLevel
          console.log(JSON.stringify(item))
        }
      })
      let time1 = moment().format('YYYY年MM月DD日')
      let iday = 0
      if(this.areaLevel >=3){    //3是橙色,4是红色
        iday = this.areaLevel +1;
      }
      console.log('this.model.level:'+this.model.level)
      if(this.model.level >= 3){
        iday = parseInt(this.model.level) + 1;
      }
      console.log('iday:'+iday)

      this.colorLevel = this.model.level == 3 ? "橙色预警信号" :"红色预警信号"
      console.log('颜色:'+this.colorLevel)

      let starttime = moment(moment().startOf('day')).add(-(iday), 'days').format('MM月DD日')
      //把数据植入tinymce
      let savedContent = '<div style=\"text-align: center;\"><span style=\"color: #e03e2d;font-size: 24pt;\">'+this.departName+'发布森林草原火险预警信号</span></div>\n\n' +
        '<p style=\"text-align: center;\"><span>森林草原火险预警（2025-73）</span></p>\n\n' +
        ' <div style="overflow: hidden;">\n' +
        '    <span style="float: left;">'+this.departName+'林业局</span>\n' +
        '    <span style="float: right;">'+time1+this.model.s2a.pointHour+' 时</span>\n' +
        '  </div>\n'+
        '<hr style="border: 1px solid red; height: 1px; background: red;">'+
        '<p>    经综合研判，'+this.departName+'地区自'+starttime+'以来已连续'+iday+'天出现4级及以上森林火险气象等级，且未来2天以上仍将持续极端高火险气象条件。'+
        '根据《森林火险预警信号发布规范》，现发布森林火险'
        + this.colorLevel +'。</p>\n<p>'
        +'生效时间:'+this.model.startTime.format('YYYY-MM-DD HH:mm:ss') +' 至 '
        + this.model.endTime.format('YYYY-MM-DD HH:mm:ss') +'<p>'

      console.log('tinymce:' + this.model.warningDes)
      this.model.warningDes = savedContent


    },
    getdepartName() {   //获得区划名称
      const url = '/sys/depart/api/departInfo'
      let par = {
        orgCode: Vue.ls.get(USER_INFO).orgCode,
      }
      getAction(url, par).then(res => {
        // console.log(res)
        // console.log(res.departName)
        this.departName = res.departName
      })
    },
    handleBack() {
      this.$parent.showType = '地图'
    },
    getcheckerlist() {   //获得有审核权限的人
      let orgCode = Vue.ls.get(USER_INFO).orgCode
      console.log(orgCode +'长度'+ orgCode.length)
      let roleId = '1907670328241065985' //市级管理员-审核
      if(orgCode.length > 3){
        roleId = '1915673068191911937'  //区县管理员-审核
      }
      const url = '/sys/user/userRoleList'
      let par = {
        roleId: roleId,
        pageNo:1,
        pageSize:500,
      }
      getAction(url, par).then(res => {
        if (res.success) {
          if (res.result.records.length > 0) {
            let users = []
            users = res.result.records
            this.checkerList = users.filter(user => user.orgCode === orgCode);//只显示本区域管理员
          } else {
            this.checkerList = []
          }
        } else {
          that.$message.error(res.message)
        }
        //console.log(JSON.stringify(this.checkerList))
      })
    },
    checkerChange() {
      let item = this.checkerList.filter(item => item.username === this.model.checker) // 查找id为2的元素
      this.model.checkername = item[0].realname
    },
    // 日期选择相关方法
    disabledStartDate(startValue) {
      const endValue = this.model.endTime;
      if (!startValue || !endValue) {
        return false;
      }
      return startValue.valueOf() > endValue.valueOf();
    },
    disabledEndDate(endValue) {
      const startValue = this.model.startTime;
      if (!endValue || !startValue) {
        return false;
      }
      return startValue.valueOf() >= endValue.valueOf();
    },
    handleStartOpenChange(open) {
      if (!open) {
        this.endOpen = true;
      }
    },
    handleEndOpenChange(open) {
      this.endOpen = open;
    },
    handleStartDateChange(date) {
      console.log('开始时间变化:', date);
      this.setTinymce();
    },
    handleEndDateChange(date) {
      console.log('结束时间变化:', date);
      this.setTinymce();
    },
    rangeDPchange(dates, dateStrings) {
      // dates: [moment, moment] 对象（Ant Design 的 moment 格式）
      dateStrings: ["YYYY-MM-DD HH", "YYYY-MM-DD HH"] //字符串格式
      const [startTime, endTime] = dateStrings
      //console.log("开始时间:", startTime); // 如 "2023-01-01"
      //console.log("结束时间:", endTime);   // 如 "2023-01-31"
      // 可以存储到 data 里
      this.model.startTime = startTime
      this.model.endTime = endTime
      this.setTinymce()
    },
    toggleChannel(channelValue) {
      // 检查是否为禁用的选项
      const channel = this.channelList.find(item => item.value === channelValue);
      if (channel && channel.disabled) {
        return; // 禁用的选项不允许操作
      }
      
      const index = this.model.wayss.indexOf(channelValue)
      if (index > -1) {
        this.model.wayss.splice(index, 1)
      } else {
        this.model.wayss.push(channelValue)
      }
      this.changeFbqd(this.model.wayss)
      // 触发表单验证
      this.$nextTick(() => {
        this.$refs.form.validateField('wayss');
      });
    },
    changeFbqd(val) {
      console.log('发布渠道修改', val)
      // 使用Vue的响应式更新
      this.$set(this.model, 'wayss', val)
      this.setTinymce()
    },
    selectWarningLevel(level) {
      this.model.level = level;
      this.changeLevel({ target: { value: level } });
      // 触发表单验证
      this.$nextTick(() => {
        this.$refs.form.validateField('level');
      });
    },
    changeLevel(e){
      console.log('发布等级修改', e)

      let level = e.target.value;
      let str=''
      if(level < 3){
        this.model.grade = "中度危险"
        this.$message.warning("该等级预警信号无需发布")
      }else{
        str = this.areaLevel == 3 ? "橙色预警信号" :"红色预警信号"
      }
      if(level < this.areaLevel){
        this.$message.warning("当前系统生成的系统预警信号为"+str+"不能选择低于当前系统生成的预警信号")
      }
      if(level === 3){
        this.model.grade = "高度危险"
        this.model.name = this.departName+"发布森林草原火险"+"橙色预警信号"
        // this.$message.info("选择橙色预警信号")
        this.model.defenseGuidelines=this.level3;
      }
      if(level === 4){
        // this.$message.info("选择红色预警信号")
        this.model.grade = "极度危险"
        this.model.name = this.departName+"发布森林草原火险"+"红色预警信号"
        this.model.defenseGuidelines=this.level4;
      }

      this.setTinymce()
    },
    handleDepartBack(departInfo) {
      // departInfo是一个数组，包含选中的部门信息
      if (departInfo && departInfo.length > 0) {
        // 提取区域名称
        const areaNames = departInfo.map(item => item.text).join('、')
        this.selectedAreaNames = areaNames
        console.log('选中的区域名称:', areaNames)
      } else {
        this.selectedAreaNames = ''
      }
      // 更新PDF内容
      this.generatePdfContent()
    }
  }
}
</script>
<style scoped lang="less">

.hiddend {
  display: none;
}
.colorMulti{
  ::v-deep{
    .ant-radio-button-wrapper{
      margin-right: 18px;
      margin-top: -20px;
    }
    .ant-radio-button-wrapper-checked{
      border: 1px solid #0052D9;
    }
  }
}
.colorMulti1 {
  position: relative;
  margin-right:8px ;
  // border: 2px solid #60A6A6;
  &::after {
    content: '';
    position: absolute;
    top: -10px;
    right: -10px;
    border-width: 10px;
    border-style: solid;
    transform: rotate(45deg);
    border-color: transparent transparent #60A6A6 transparent;
  }
}
.colorMulti2 {
  position: relative;
  margin-right:8px ;
  // border: 2px solid #2D5BFF;
  &::after {
    content: '';
    position: absolute;
    top: -10px;
    right: -10px;
    border-width: 10px;
    border-style: solid;
    transform: rotate(45deg);
    border-color: transparent transparent #2D5BFF transparent;
  }
}
.colorMulti3 {
  position: relative;
  margin-right:8px ;
  // border: 2px solid #E9A226;
  &::after {
    content: '';
    position: absolute;
    top: -10px;
    right: -10px;
    border-width: 10px;
    border-style: solid;
    transform: rotate(45deg);
    border-color: transparent transparent #E9A226 transparent;
  }
}
.colorMulti4 {
  position: relative;
  // border: 2px solid #DB0000;
  &::after {
    content: '';
    position: absolute;
    top: -10px;
    right: -10px;
    border-width: 10px;
    border-style: solid;
    transform: rotate(45deg);
    border-color: transparent transparent #DB0000 transparent;
  }
}
.draggable-container {
  overflow: visible; /* 默认值，确保不裁剪子元素 */
  position: fixed;
  bottom: 40px;
  right: 5px;
  width: 500px; /* 固定宽度 */
  height: 500px;
  cursor: move; /* 鼠标悬停时显示可拖动图标 */
  user-select: none; /* 防止拖动时选中文字 */
  z-index: 2;

  .close-btn {
    position: absolute;
    top: 5px;
    right: 5px;
    background: #0052D9;
    color: white;
    border: none;
    border-radius: 50%;
    width: 20px;
    height: 20px;
    margin: 3px;
    cursor: pointer;
    z-index: 100000;
  }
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

.radio-grid3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-row-gap: 10px;
  align-items: center; /* 垂直居中（可选） */
  justify-items: stretch; /* 水平拉伸填充（默认值，可省略） */
}

.radio-grid4 {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-row-gap: 10px;
  align-items: center; /* 垂直居中（可选） */
  justify-items: stretch; /* 水平拉伸填充（默认值，可省略） */
}

.firegroup {
  width: 100%;
  height: 80px;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-around;
  background: #fff;
}

.fire {
  width: 18%;
  height: 80%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-around;
  background: #F5F9FA;
  border-radius: 5px;

  > span {
    font-size: 13px;
  }

  &-item {
    width: 20px;
    height: 20px;
    border-radius: 5px;
  }
}

.inputnum {
  width: 50px;
  border-radius: 5px;
}

.mainwall {
  width: 100%;
  height: calc(100% - 60px);
  //background: #f0f2f5;
  .divall {
    display: flex;
    align-items: center;
    flex-direction: column;
    //padding-top: 10px;

    .fbsteps {
      background: #ffffff;
      width: 99%;
      padding: 0px 50px;
      height: 96px;
      display: flex;
      border-radius: 3px;
      flex-wrap: wrap;
      align-content: center
    }
  }
}

/* 顶部返回按钮样式 */
.header-with {
  &-back {
    width: 100%;
    height: 40px;
    background: white;
    display: flex;
    padding-left: 26px;
    align-items: center;
    cursor: pointer;

    > span {
      cursor: pointer;
    }
  }
}

.step-all {
  display: flex;
  flex-direction: 'column';
  width: 100%;
  height: calc(100vh - 115px);
  padding: 10px 10px 0 10px;

  .step-map {
    width: calc(100% - 530px);
    height: calc(100vh - 115px);
    border-radius: 10px;
    ::v-deep {
      .ant-form-item{
        margin-bottom: 0;
      }
      .ant-form-item-control-wrapper{
        width: 100%;
        height: 100%;
        .ant-form-item-control{
          height: 100%;
          .tox-tinymce{
            width: 100% !important;
            height: 100% !important;
          }
        }
      }
      .djyb_header_box{
        padding: 0 !important;
        border: none !important;
      }
      .tox-tinymce{
        border: none !important;
      }
      .tox-toolbar{
        border-top: none !important;
      }
    }
  }
}

/* 原有样式保持不变 */
.step-content {
  //margin-top: 24px;
  //padding: 20px;
  position: relative;
  width: 520px;
  height: calc(100vh - 130px);
  margin-left: 10px;
  background-color: #fff;
  border: none;
  border-radius: 5px;
  &-title{
    width: 100%;
    height: 25px;
    color: rgba(0, 0, 0, 1);
    font-family: Alibaba PuHuiTi 2.0;
    font-size: 18px;
    line-height: 25px;
    padding: 16px;
    font-weight: 550;
    margin-bottom: 20px;
    
  }
}

.step-panel {
  padding: 10px;
  min-height: 200px;
  height: calc(100vh - 150px);
}

.step-actions {
  position: absolute;
  text-align: center;
  bottom: 0;
  width: 100%;
  border-top: 1px solid #e8e8e8;
  padding: 10px 16px;
  right: 0;
  background: #fff;
  border-radius: 0 0 2px 2px;
}

.step-actions button {
  margin-right: 8px;
}

.colorMulti {
  width: 30%;
  display: flex;
  padding-top: 20px;
  justify-content: space-evenly;

  ::v-deep {
    .ant-radio-button-wrapper-checked {
      border: 1px solid #0052D9;
    }
  }
}

/**表格标题**/
.formtitle {
  height: 30px;
  color: rgba(3, 10, 34, 0.8);
  display: flex;
  padding: 15px 0px;
  margin: 10px 0px 10px 8px; 
  align-items: center;
  justify-content: space-between;
  > span {
    font-size: 15px;
    padding-left: 8px;
    line-height: 15px;
  }
}

.formvalue {
  //margin: 5px 0px;
  height: 50px;
  padding: 10px 16px;
  color: rgba(3, 10, 34, 0.8);
  display: flex;
  align-items: center;
  justify-content: space-between;
  ::v-deep .ant-form-item-control-wrapper{
    width: 100%;
  }
  ::v-deep .ant-form-item-control{
    width: 100%;
  }

  .formvalue-input{
    width: 100%;
    
    ::v-deep .ant-select {
      width: 100%;
      
      .dropdown-icon {
        width: 11px;
        height: 6px;
        opacity: 0.6;
      }
    }
  }
  .formvalue-select{
    width: 100%;
  }
  ::v-deep .ant-calendar-picker{
    width: 100% !important;
  }
}
.formvalue1 {
  //margin: 5px 0px;
  height: 60px;
  padding: 10px 16px;
  color: rgba(3, 10, 34, 0.8);
  display: flex;
  align-items: center;
  justify-content: space-between;

}

.formtiline {
  height: 80px;
  margin-top: 10px;
  //padding: 20px 0px;
  color: rgba(3, 10, 34, 0.8);
  display: flex;
  //padding-left: 10px;
  //padding-right: 10px;
  align-items: center;
  justify-content: space-around;
}

.formtitle1 {
  height: 30px;
  padding: 20px 20px;
  color: rgba(3, 10, 34, 0.8);

  display: flex;
  padding-left: 20px;
  padding-right: 20px;
  align-items: center;
  justify-content: space-between;

  > span {
    font-size: 15px;
    padding-left: 8px;
    line-height: 15px;
  }
}

.warning-level-cards {
  width: 100%;
  height: 60px;
  display: flex;
  justify-content: space-between;
  gap: 15px;
  padding: 10px 0;
}

.warning-card {
  width: 240px;
  height: 58px;
  position: relative;
  display: flex;
  align-items: center;
  border: 1px solid rgba(229, 231, 235, 1);
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
  background-color: #fff;
  &-left-box{
    width: 20px;
    height: 20px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-left: 10px;
    margin-right: 7px;
    img{
      width: 100%;
      height: 100%;
    }
  }

  &:hover {
    border-color: #40a9ff;
    box-shadow: 0 2px 8px rgba(24, 144, 255, 0.2);
  }

  &.active {
    border: 1px solid rgba(45, 91, 255, 1);
  }
}

.card-content {
  text-align: center;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
}

.card-title {
  color: rgba(0, 0, 0, 1);
  font-family: Alibaba PuHuiTi 2.0;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  margin-bottom: 0;
}

.card-desc {
  color: rgba(0, 0, 0, 0.5);
  font-family: Alibaba PuHuiTi 2.0;
  font-size: 12px;
  line-height: 17px;
}

.card-check {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  img{
    width: 100%;
    height: 100%;
  }
}

// 发布渠道样式
.publish-section {
  margin-bottom: 20px;
  padding: 0px 16px;
  
  .publish-label {
    font-size: 14px;
    font-weight: 550;
    color: #000000;
    margin-bottom: 8px;
  }
  
  .red-star {
    color: red;
    margin-left: 3px;
  }
  
  // 统一表单项样式
  ::v-deep .ant-form-item {
    margin-bottom: 0;
    
    .ant-form-item-control-wrapper {
      width: 100%;
    }
    
    .ant-form-item-control {
      width: 100%;
    }
  }
  
  // 输入框样式
  .formvalue-input {
    width: 100%;
    
    ::v-deep .ant-select {
      width: 100%;
      
      .dropdown-icon {
        width: 11px;
        height: 6px;
        opacity: 0.6;
      }
    }
  }
  
  // 日期选择器样式
  ::v-deep .ant-calendar-picker {
    width: 100% !important;
  }
  
  // 部门选择器样式
  ::v-deep .j-select-depart {
    width: 100%;
  }
}

.channel-cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  
  .channel-card {
    height: 80px;
    border: 1px solid #d9d9d9;
    border-radius: 6px;
    background: white;
    display: flex;
    align-items: center;
    padding: 12px;
    cursor: pointer;
    transition: all 0.3s ease;
    position: relative;
    
    &:hover {
      border-color: #1890ff;
    }
    
    &.active {
      border: 2px solid #1890ff;
      background-color: #f0f8ff;
    }

    &.disabled {
      opacity: 1;
      cursor: not-allowed;
      background-color: #f5f5f5;
      border-color: #d9d9d9;
      
      .channel-icon {
        opacity: 0.5;
      }
      
      .channel-content {
        .channel-name {
          color: #999;
        }
        
        .channel-desc {
          color: #ccc;
        }
      }
      
      &:hover {
        border-color: #d9d9d9;
        background-color: #f5f5f5;
      }
    }
    
    .channel-icon {
      width: 24px;
      height: 24px;
      margin-right: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      
      img {
        width: 20px;
        height: 20px;
      }
    }
    
    .channel-content {
      flex: 1;
      
      .channel-name {
        height: 20px;
        line-height: 20px;
        font-size: 14px;
        font-weight: 550;
        margin-bottom: 2px;
        color: rgba(0, 0, 0, 1);
      }
      
      .channel-desc {
        height: 17px;
        line-height: 17px;
        font-size: 12px;
        color: #666;
      }
    }
    
    .channel-check {
      position: absolute;
      top: 8px;
      right: 8px;
      width: 16px;
      height: 16px;
      
      img {
        width: 100%;
        height: 100%;
      }
    }
  }
}

// 日期范围选择器样式
.date-range-container {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  
  .date-item {
    flex: 1;
    display: flex;
    flex-direction: column;
    
    .date-label {
      font-size: 12px;
      color: rgba(0, 0, 0, 0.5);
      margin-bottom: 4px;
      font-weight: 500;
      line-height: 17px;
    }
    
    .date-picker-item {
      width: 100%;
      ::v-deep .ant-input{
        color: rgba(0, 0, 0, 1);
      }
      
      ::v-deep .ant-calendar-picker {
        width: 100% !important;
      }
      
      .calendar-icon {
        width: 12px;
        height: 13px;
      }
      
      .dropdown-icon {
        width: 11px;
        height: 6px;
        opacity: 0.6;
      }
    }
  }
  
  .date-separator {
    color: #666;
    font-size: 14px;
    white-space: nowrap;
  }
}

// 按钮图标样式
.pdfIcon {
  width: 16px;
  height: 16px;
  margin-right: 4px;
  margin-bottom: 2px;
}

.plant {
  width: 15px;
  height: 15px;
  margin-right: 4px;
  margin-bottom: 2px;
}

// 发布按钮样式
/deep/ .ant-btn-primary {
  &:has(.plant) {
    background: rgba(14, 47, 86, 1) !important;
    border-color: rgba(14, 47, 86, 1) !important;
    
    &:hover {
      background: rgba(14, 47, 86, 0.8) !important;
      border-color: rgba(14, 47, 86, 0.8) !important;
    }
    
    &:active {
      background: rgba(14, 47, 86, 0.9) !important;
      border-color: rgba(14, 47, 86, 0.9) !important;
    }
  }
}

// 表单验证错误样式
/deep/ .ant-form-item-has-error {
  .ant-input,
  .ant-select-selector {
    border-color: #ff4d4f !important;
  }
  
  .warning-level-cards {
    .warning-card {
      border-color: #ff4d4f;
    }
  }
  
  .channel-cards {
    border: 1px solid #ff4d4f;
    border-radius: 6px;
  }
}

/deep/ .ant-form-item-explain {
  font-size: 12px;
  color: #ff4d4f;
  margin-top: 4px;
}
</style>