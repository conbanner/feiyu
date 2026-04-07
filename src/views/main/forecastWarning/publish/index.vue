<template>
<div class="mainwall">
  <!-- 顶部返回按钮 -->
  <div class="header-with">
    <span class="header-with-back" @click="handleBack">
      < 返回</span>
      <div class="hintBox" @click="handleHint">
        <img src="./img/hint.svg" alt="">
        <span>制作流程使用引导</span>
      </div>
  </div>
  <div class="divall">
    <!--      <h2 class="title">流程展示</h2>-->
    <div class="fbsteps">
      <!-- 步骤条 -->
      <a-steps :current="currentStep" direction="horizontal">
        <a-step title="模型计算与推演" description="第一步" />
        <a-step title="人工修正与比对" description="第二步" />
        <a-step title="预警制作与发布" description="第三步" />
      </a-steps>
    </div>

    <div class="step-all">
      <div class="step-map">
        <div v-show="isVisible && currentStep < 2" ref="draggableContainer" class="draggable-container"
          @mousedown="startDrag">
          <!--          图片1-->
          <a class="close-btn" @click="isVisible = false"> ×</a>
          <!--            <div style="background: rgba(255,255,255,0.3);width: 100%;height: 20px"/>-->
          <img id="changedImg" :src="this.imgBlob" style="width: 90%; height: 90%" />
        </div>
        <Map v-if="currentStep < 2" ref="childMap" :propParams="model" id="setpMap" />
        <div v-if="currentStep === 2" ref="tinydiv" style="display:flex;justify-content:center;width: 100%;height: 100%;
            background: rgba(255, 255, 255);border-radius:5px;padding: 20px">
          <zdfb-tinymce ref="childTinymce" :propmode="this.model.s2a" />
        </div>
      </div>

      <!-- 步骤内容 -->
      <div class="step-content">
        <div v-if="currentStep === 0" class="step-panel">
          <div class="formtitle1"><span>分析配置</span></div>
          <a-form-model ref="form" :model="model">
            <div class="formtitle"><span>构建模型</span></div>
            <div class="modelSelection">
              <div class="modelItem" v-for="item in modelList" :key="item.id" @click="modelchange(item)"
                :class="{ 'active': item.id === model.modelid }">
                <div class="modelItem-logo">
                  <img :src="item.logo" alt="">
                </div>
                <div class="modelItem-name">
                  {{ item.modelName }}
                </div>
                <div class="modelItem-status">
                  {{ item.detail }}
                </div>
              </div>
            </div>
            <div class="formtitle"><span>预报时间</span></div>
            <div class="timeSelection">
              <div class="timeItem" v-for="item in timeList" :key="item.id" @click="timechange(item)"
                :class="{ 'active': item.id === model.timeline }">
                <div class="timeItem-logo">
                  <img src="./img/clock.svg" alt="">
                </div>
                <div timeItem-content>
                  <div class="timeItem-content-name">
                    {{ item.name }}
                  </div>
                  <div class="timeItem-content-detail">
                    {{ item.detail }}
                  </div>
                </div>
              </div>
            </div>
            <div class="formtitle "><span>数据来源</span></div>

            <div class="dataSourceSelection">
              <div class="dataSourceItem" v-for="item in dataSourceList" :key="item.id"
                @click="datasouceChange(item.id)" :class="{ 'active': item.id === model.dataSource }">
                <div class="dataSourceItem-radio">
                  <div class="radio-circle" :class="{ 'selected': item.id === model.dataSource }"></div>
                </div>
                <div class="dataSourceItem-content">
                  <div class="dataSourceItem-name">
                    {{ item.name }}
                  </div>
                  <div class="dataSourceItem-detail">
                    {{ item.detail }}
                  </div>
                </div>
              </div>
            </div>

          </a-form-model>
        </div>

        <div v-if="currentStep === 1" class="step-panel">
          <div class="formtitle1"><span>参数修正</span></div>
          <a-form-model ref="form" :model="model">
            <div class="formtitle"><span>偏移调整</span>
              <a-switch size="small" v-model="model.s1a1.status" @change="s1aChange(1)" />
            </div>
            <div class="formtitle-detail">对不同等级的图层结果进行单独调整</div>
            <div class="firegroup" v-if="model.s1a1.status">
              <div class="fire" v-for="item in fireLevel" :key="item.id">
                <div class="fire-left-box">
                  <div class="fire-left-box-color" :style="{ background: item.color }"></div>
                  <span>{{ item.name }}</span>
                </div>
                <div class="fire-right-box">
                  <div class="fire-right-box-minus" :class="{ 'disabled': model.s1a1.levelList[item.id] + item.id <= 0 }"
                    @click="fireMinus(item.id)">-1</div>
                  <div class="fire-right-box-number">{{ model.s1a1.levelList[item.id] }}</div>
                  <div class="fire-right-box-plus" :class="{ 'disabled': model.s1a1.levelList[item.id] + item.id >= 4 }"
                    @click="firePlus(item.id)">+1</div>
                </div>
              </div>
            </div>
            <div class="formtitle"><span>全量调整</span>
              <a-switch size="small" v-model="model.s1a2.status" @change="s1aChange(2)" />
            </div>
            <div class="formtitle-detail">对所有站点等级进行统一调整</div>
            <div class="form-level-box" v-if="model.s1a2.status">
              <div class="form-level-box-left" :class="{ 'disabled': model.s1a2.level <= -4 }" @click="fireAllMinus"><img
                  src="./img/reduce.svg" alt="">降低1级</div>
              <div class="form-level-box-center">{{ model.s1a2.level }}</div>
              <div class="form-level-box-right" :class="{ 'disabled': model.s1a2.level >= 4 }" @click="fireAllPlus"><img
                  src="./img/add.svg" alt="">升高1级</div>
            </div>
            <div class="formtitle"><span>区域调整</span>
              <a-switch size="small" v-model="model.s1a3.status" @change="s1aChange(3)" />
            </div>
            <div class="formtitle-detail">选择区域进行批量调整</div>
            <div v-if="model.s1a3.status">
              <station-level ref="childstationlevel" />
            </div>
          </a-form-model>
        </div>

        <div v-if="currentStep === 2" class="step-panel">
          <div class="formtitle1"><span>发布信息</span></div>
          
          <a-form-model ref="publishForm" :model="model.s2a" :rules="publishRules">
            <!-- 标题名称 -->
            <div class="publish-section">
              <div class="publish-label">标题名称<span class="red-star">*</span></div>
              <a-form-model-item prop="tittle">
                <a-input 
                  v-model="model.s2a.tittle" 
                  placeholder="例如:森林火险等级预报(1.1日1时24小时发布信息时预报)"
                  class="publish-input"
                  @change="changeSubTitle"
                />
              </a-form-model-item>
            </div>

            <!-- 发布区域 -->
            <div class="publish-section">
              <div class="publish-label">发布区域<span class="red-star">*</span></div>
              <a-form-model-item prop="sysOrgCode">
                <j-select-depart
                    :allowClear='true'
                    customReturnField="orgCode"
                    placeholder="请选择区县（可多选）"
                    v-model="model.s2a.sysOrgCode"
                    :multi="true"
                  />
              </a-form-model-item>
            </div>

            <!-- 发布等级 -->
            <div class="publish-section">
              <div class="publish-label">发布等级<span class="red-star">*</span></div>
              <a-form-model-item prop="level">
                <div class="level-cards">
                  <div 
                    v-for="level in 5" 
                    :key="level"
                    class="level-card"
                    :class="{ 'active': model.s2a.level === level.toString() }"
                    @click="selectLevel(level.toString())"
                  >
                    <div class="level-indicator" :class="`level-${level}`"></div>
                    <div class="level-number">{{ level }}级</div>
                    <div class="level-desc">{{ getLevelDesc(level) }}</div>
                  </div>
                </div>
              </a-form-model-item>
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
                    :class="{ 'active': model.s2a.wayss.includes(channel.value) }"
                    @click="toggleChannel(channel.value)"
                  >
                    <div class="channel-icon">
                      <img :src="channel.icon" alt="" />
                    </div>
                    <div class="channel-content">
                      <div class="channel-name">{{ channel.name }}</div>
                      <div class="channel-desc">{{ channel.desc }}</div>
                    </div>
                    <div class="channel-check" v-if="model.s2a.wayss.includes(channel.value)">
                      <img src="./img/check.svg" alt="" />
                    </div>
                  </div>
                </div>
              </a-form-model-item>
            </div>
            <div class="publish-section-box">
              <!-- 选择审核人 -->
              <div class="publish-section">
                <div class="publish-label">选择审核人<span class="red-star">*</span></div>
                <a-form-model-item prop="checker">
                  <a-select
                    v-model="model.s2a.checker"
                    placeholder="选择审核人"
                    class="publish-select"
                    @change="checkerChange"
                    allowClear
                    showArrow
                  >
                    <a-select-option 
                      v-for="item in checkerList" 
                      :key="item.id" 
                      :value="item.username"
                    >
                      {{ item.realname }}
                    </a-select-option>
                  </a-select>
                </a-form-model-item>
              </div>

              <!-- 生效时间 -->
              <div class="publish-section">
                <div class="publish-label">生效时间</div>
                <a-form-model-item prop="timeRange">
                  <a-range-picker 
                    :default-value="[model.s2a.timestart,model.s2a.timeend]"
                    size="small" 
                    @change="rangeDPchange"
                    class="publish-date-picker"
                  />
                </a-form-model-item>
              </div>
            </div>
          </a-form-model>
        </div>
                  <div class="step-actions">
            <div class="step-actions-left">
              <a-button v-if="currentStep === 0" type="primary" @click="handleMenuChange">
                <a-spin :spinning="loading" class="custom-loading">
                  <template slot="indicator">
                    <img src="./img/loadingIcon.svg" class="custom-loading-icon" />
                  </template>
                </a-spin>
                生成结果
              </a-button>
              <a-button v-if="currentStep === 1" type="primary" @click="handleGetResult">
                <a-spin :spinning="loading" class="custom-loading">
                  <template slot="indicator">
                    <img src="./img/loadingIcon.svg" class="custom-loading-icon" />
                  </template>
                </a-spin>
                生成结果
              </a-button>
            </div>
            <div class="step-actions-right">
              <a-button v-if="currentStep === 0" type="primary" @click="handleSaveConfig">
                保存配置
              </a-button>
              <a-button v-if="currentStep === 1" type="primary" @click="handleReset">
                重新调整
              </a-button>
              <a-button v-if="currentStep > 0" @click="prev">
                ← 上一步
              </a-button>
              <!--        v-if="(currentStep === 0 && step1over)"-->
              <a-button v-if="(currentStep === 0 && step1over)" type="primary" @click="next">
                下一步 →
              </a-button>
              <!--          v-if="(currentStep === 1 && step2over)"-->
              <a-button v-if="(currentStep === 1 && step2over)" type="primary" @click="next">
                下一步 →
              </a-button>
              <a-button v-if="currentStep === 2 && step2over && model.s2a.img.length > 1" type="primary"
                @click="handleFinish">
                <img src="./img/pdfIcon.svg" alt="" class="pdfIcon">
                生成PDF
              </a-button>
              <a-button
                v-if="(currentStep === 2 && model.s2a.pdf.length > 1 && (model.s2a.checkStatus === 0 || model.s2a.checkStatus === 3))"
                type="primary" @click="handleOk">
                <img src="./img/plant.svg" alt="" class="plant">
                发布
              </a-button>
              <a-button v-if="(currentStep === 2 && model.s2a.pdf.length > 1 && model.s2a.checkStatus === 2)"
                type="primary" @click="handlefbEdit">
                修改
              </a-button>
            </div>
          </div>
      </div>
    </div>

    <!-- 步骤操作按钮 -->

  </div>
  <div class="hintMask" v-if="isMask" @click="handleMask">
    <div class="hintMaskContent" @click.stop>
      <div class="beginMake" @click="handleMask" v-show="isMask === 3">
        开始发布制作 →
      </div>
      <img src="./img/hintClose.svg" alt="" class="hintClose" @click="handleMask">
      <img src="./img/hintTitle.svg" alt="" class="hintTitle">
      <img src="./img/hint1.svg" alt="" class="hintImg" v-show="isMask === 1">
      <img src="./img/hint2.svg" alt="" class="hintImg" v-show="isMask === 2">
      <img src="./img/hint3.svg" alt="" class="hintImg" v-show="isMask === 3">
      <img src="./img/hint1content.svg" alt="" class="hintcontent" v-show="isMask === 1">
      <img src="./img/hint2content.svg" alt="" class="hintcontent" v-show="isMask === 2">
      <img src="./img/hint3content.svg" alt="" class="hintcontent" v-show="isMask === 3">
      <!-- 左箭头按钮：当前页面不是第一页时显示 -->
      <img 
        src="./img/hintLeftActive.svg" 
        alt="" 
        class="hintLeft" 
        @click="handleMaskLeft" 
        v-show="isMask > 1"
        :class="{ 'disabled': isMask <= 1 }"
      >
      <img 
        src="./img/hintLeft.svg" 
        alt="" 
        class="hintLeft" 
        v-show="isMask <= 1"
      >
      <!-- 右箭头按钮：当前页面不是最后一页时显示 -->
      <img 
        src="./img/hintRightActive.svg" 
        alt="" 
        class="hintRight" 
        @click="handleMaskRight" 
        v-show="isMask < 3"
        :class="{ 'disabled': isMask >= 3 }"
      >
      <img 
        src="./img/hintRight.svg" 
        alt="" 
        class="hintRight" 
        v-show="isMask >= 3"
      >
    </div>
  </div>
</div>
</template>

<script>
import Map from './component/map.vue'
import Mars3d from '@comp/mars-map/index.vue'
import stationLevel from './component/stationLevel.vue'
import moment from 'moment'
import zdfbTinymce from './component/zdfbTinymce.vue'
import { getAction, getbufAction, httpAction } from '@api/manage'
import Vue from 'vue'
import { USER_INFO } from '@/store/mutation-types'
export default {
  components: { Mars3d, Map, stationLevel, zdfbTinymce },
  data() {
    return {
      isMask: 0,
      loading: false,
      indicator: false,
      departName: '',
      isDragging: false,
      startX: 0,
      startY: 0,
      initialLeft: 0,
      initialTop: 0,
      isVisible: false,//控制图片图层显示
      upImgFinish: false,//图片上传完成,用来控制显示生成pdf按钮显示
      currentStep: 0,
      changedImg: '', //修改后的等级预报图片
      blob: Object,
      imgBlob: '', //bole的图片
      imgBase64: '',
      // today:moment().startOf('day'),
      // tomorrow:moment( moment().startOf('day') ).add(1, 'days'),
      //用id关联levelList
      fireLevel: [
        { id: 0, name: '1级火险站点', color: '#FFFFFF' },
        { id: 1, name: '2级火险站点', color: '#72DFFF' },
        { id: 2, name: '3级火险站点', color: '#FFFF00' },
        { id: 3, name: '4级火险站点', color: '#FFAD0A' },
        { id: 4, name: '5级火险站点', color: '#FF0000' },
      ],
      step1over: false,
      step2over: false,
      step3over: false,
      checkerList: [],
      modelList: [],
      dataSourceList: [
        { id: '-1', name: '全部', detail: '综合所有可用数据源' },
        { id: '0', name: '国家站点', detail: '国家气象观测站点数据' },
        { id: '1', name: '实体站点', detail: '实地森林监测站点数据' },
        { id: '2', name: '虚拟站点', detail: '模型模拟与插值数据' }
      ],
      activeModel: Object,

      model: {
        hasCqData: [],    //当前市级数据
        activeModel: Object,
        mxxzparams: '',
        modelid: 0,
        stationDeed: '1',
        dataSource: '-1',
        timeline: '24h',
        //第二步的调整参数
        s1a1: {
          status: true,   //第二步,互斥的开关
          levelList: [0, 0, 0, 0, 0],
        },
        s1a2: {
          status: false,
          level: 0,
          levelList: [0, 0, 0, 0, 0],
        },
        s1a3: {
          status: false,
        },
        s2a: {
          pointHour: '',//请求时间
          timeRange: '',//请求区间
          createBy: Vue.ls.get(USER_INFO).username,
          realname: Vue.ls.get(USER_INFO).realname,
          sysOrgCode: Vue.ls.get(USER_INFO).orgCode,
          digest: '',
          tinytxt: '',
          tittle: '',
          levels: ['1', '2', '3', '4', '5'],
          level: '1',
          timestart: moment().startOf('day').format('YYYY-MM-DD HH:mm'),
          timeend: moment(moment().startOf('day')).add(1, 'days').format('YYYY-MM-DD  HH:mm'),
          wayss: ['火险官网', '小程序'],
          ways: '',
          checker: undefined,//审核人
          img: '',
          base64: '',
          pdf: '',
          checkername: '',
          checktime: '',
          createTime: '',
          checkStatus: 0,
        },

      },
      fbtxt: {
        title: '',
        title1: '',
        danwei: this.departName + '林业局',
        time: moment().format('YYYY年MM月DD日'),//'2025年6月30日 8时'
        timelineCN: '',
        txt: '', //'据重庆市气象台 3月14日8时预报，未来24小时，全市森林火险气象等级为1级（低度危险）。',
      },
      stationList: [],
      timeList: [
        { id: '24h', name: '未来24小时', detail: '短期预报' },
        { id: '48h', name: '未来48小时', detail: '中期预报' },
        { id: '72h', name: '未来72小时', detail: '中长期预报' },
      ],
      channelList: [
        { 
          value: '火险官网', 
          name: '官网', 
          desc: '发布至火险预警官方网站首页',
          icon: '/svg/gw.svg'
        },
        { 
          value: '小程序', 
          name: '小程序', 
          desc: '发布至微信小程序首页',
          icon: '/svg/xcx.svg'
        },
        { 
          value: '智能发布终端', 
          name: '智能发布终端', 
          desc: '发布至林区户外显示终端',
          icon: '/svg/znfbzd.svg'
        },
        { 
          value: '门户网站', 
          name: '门户网站', 
          desc: '发布至政府门户网站',
          icon: '/svg/mhwz.svg'
        }
      ],
      // 发布表单验证规则
      publishRules: {
        tittle: [
          { required: true, message: '请输入标题名称', trigger: 'blur' },
          { min: 3, max: 50, message: '标题长度在 5 到 100 个字符', trigger: 'blur' }
        ],
        sysOrgCode: [
          { required: true, message: '请选择发布区域', trigger: 'change' }
        ],
        level: [
          { required: true, message: '请选择发布等级', trigger: 'change' }
        ],
        wayss: [
          { 
            required: true, 
            type: 'array', 
            message: '请选择发布渠道', 
            trigger: 'change' 
          },
          { 
            validator: (rule, value, callback) => {
              if (!value || value.length === 0) {
                callback(new Error('请至少选择一个发布渠道'))
              } else {
                callback()
              }
            }, 
            trigger: 'change' 
          }
        ],
        checker: [
          { required: true, message: '请选择审核人', trigger: 'change' }
        ]
      }
    }
  },
  created() {
    this.getmodellist()
    this.getcheckerlist()
    this.getdepartName();
  },
  beforeUnmount() {
    // 移除监听，避免内存泄漏
    document.removeEventListener('mousemove', this.onMouseMove)
    document.removeEventListener('mouseup', this.stopDrag)
    document.removeEventListener('keydown', this.handleKeydown)

    // 3. 组件销毁时释放内存
    if (this.imgBlob) {
      URL.revokeObjectURL(this.imgBlob)
    }
    if (this.imgBase64) {
      URL.revokeObjectURL(this.imgBase64)
    }
    if (this.blob) {
      URL.revokeObjectURL(this.blob)
    }
  },
  mounted() {
    let childTich = sessionStorage.getItem('childTich')
    if (!childTich) {
      this.isMask = 1
    }
    // 读取分析配置模块的配置
    let analysisConfig = localStorage.getItem('analysisConfig')
    if (analysisConfig) {
      const savedConfig = JSON.parse(analysisConfig)
      // 只恢复分析配置模块的配置
      this.model.modelid = savedConfig.modelid || 0
      this.model.timeline = savedConfig.timeline || '24h'
      this.model.dataSource = savedConfig.dataSource || '-1'
      this.model.mxxzparams = savedConfig.mxxzparams || ''
    }
    
    // 处理Mars3D重复注册问题
    this.handleMars3DErrors()
    
    // 全局监听鼠标移动和释放
    document.addEventListener('mousemove', this.onMouseMove)
    document.addEventListener('mouseup', this.stopDrag)
    // 添加键盘事件监听
    document.addEventListener('keydown', this.handleKeydown)
    
    let par = this.$route.query
    if (par.model && par.model.checker && par.model.checker.length > 1) {
      this.currentStep = 2
      this.model.s2a = par.model

    }
  },
  methods: {
    getCurrentData() {
      return new Date().toLocaleDateString();
    },
    // 处理Mars3D相关错误和警告
    handleMars3DErrors() {
      // 抑制重复注册警告
      const originalWarn = console.warn
      console.warn = function(...args) {
        const message = args[0]
        if (typeof message === 'string' && 
            (message.includes('wind类型已存在') || 
             message.includes('canvasWind类型已存在'))) {
          return // 忽略重复注册警告
        }
        originalWarn.apply(console, args)
      }
      
      // 处理PbfLayer错误
      window.addEventListener('error', (event) => {
        if (event.filename && event.filename.includes('PbfLayer.js')) {
          event.preventDefault()
        }
      })
    },
    
    handleHint() {
      this.isMask = 1
    },
    handleMaskLeft() {
      if (this.isMask > 1) {
        this.isMask -= 1
      }
    },
    handleMaskRight() {
      if (this.isMask < 3) {
        this.isMask += 1
      }
    },
    handleMask() {
      sessionStorage.setItem('childTich', JSON.stringify(true))
      this.isMask = 0
    },
    goToPage(page) {
      this.isMask = page
    },
    fireMinus(id) {
      const index = parseInt(id)
      const currentValue = this.model.s1a1.levelList[index]

      // 检查最小值边界（与a-input-number保持一致）
      if (currentValue + id > 0) {
        const newValue = currentValue - 1
        this.$set(this.model.s1a1.levelList, index, newValue)
      } else {
        this.$message.warning('已达到最小值 0')
      }
    },
    firePlus(id) {
      const index = parseInt(id)
      const currentValue = this.model.s1a1.levelList[index]

      // 检查最大值边界（与a-input-number保持一致）
      if (currentValue + id < 4) {
        const newValue = currentValue + 1
        this.$set(this.model.s1a1.levelList, index, newValue)
      } else {
        this.$message.warning('已达到最大值 5')
      }
    },
    fireAllMinus() {
      if (this.model.s1a2.level > -4) {
        this.model.s1a2.level--
      } else {
        this.$message.warning('已达到最小值 -4')
      }
    },
    fireAllPlus() {
      if (this.model.s1a2.level < 4) {
        this.model.s1a2.level++
      } else {
        this.$message.warning('已达到最大值 4')
      }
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
    startDrag(e) {
      // 只有点击容器本身（而非子元素）时才触发拖拽
      // 方法1：使用 closest() 检查点击目标是否在容器内
      this.isDragging = true
      const container = this.$refs.draggableContainer
      const rect = container.getBoundingClientRect()

      // 记录初始鼠标位置和元素位置
      this.startX = e.clientX
      this.startY = e.clientY
      this.initialLeft = rect.left
      this.initialTop = rect.top
    },
    onMouseMove(e) {
      if (this.isDragging) {
        const container = this.$refs.draggableContainer

        // 计算鼠标移动的偏移量（不改变宽度/高度）
        const deltaX = e.clientX - this.startX
        const deltaY = e.clientY - this.startY

        // 只更新位置，不修改尺寸
        container.style.left = `${this.initialLeft + deltaX}px`
        container.style.top = `${this.initialTop + deltaY}px`
      }
    },
    stopDrag() {
      if (!this.$refs.draggableContainer) return  // 关键检查
      this.isDragging = false
      this.$refs.draggableContainer.style.cursor = 'move'
    },

    //已弃用,图片不上传到服务器,直接从本地转成base64存到编辑器
    async uploadImage() {
      if (!this.imgBlob) {
        this.$message.info('图片下载失败,返回上一级菜单')
        return
      }
      try {
        // 2. 转换为File对象
        const fileName = 'downloaded-image.png'
        const file = this.blobToFile(this.blob, fileName)

        // 3. 上传到服务器
        this.$message.info('正在上传图片...')
        const fileUpload = window._CONFIG['domianURL'] + '/fgfws-file/sys/file/upload'
        const result = await this.uploadFile(file)  //修改参数什么的.
        // this.$message.info(`上传成功: ${result}`);
      } catch (error) {
        if (error.response) {
          // 请求已发出，服务器响应状态码不在2xx范围
          console.error('服务器响应错误:', error.response.status, error.response.data)
        } else if (error.request) {
          // 请求已发出但没有收到响应
          console.error('无响应:', error.request)
        } else {
          // 请求设置出错
          console.error('请求错误:', error.message)
        }
        throw error
      }
    },
    //图片转成base64,就不用上传图片了.
    imgToBase64(imgElement, format = 'image/png', quality = 0.92) {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      // 设置Canvas尺寸与图片相同
      canvas.width = imgElement.naturalWidth;
      canvas.height = imgElement.naturalHeight;
      // 绘制图片到Canvas
      ctx.drawImage(imgElement, 0, 0);
      // 转为Base64
      return canvas.toDataURL(format, quality);
    },

    // 使用示例：确保图片已加载
    // const img = document.getElementById('myImg');
    // img.onload = function() {
    //   const base64 = imgToBase64(img);
    //   console.log(base64);
    // }
    //从代理请求图片
    async fetchImage(url) {
      try {
        // 1. 请求图片二进制流
        const response = await getbufAction(url)

        // 2. 创建 Blob 对象
        const blob = new Blob([response], {})

        return blob

      } catch (error) {
        console.error('加载图片失败:', error)
        throw error
      }
    },
    // async downloadImage(imageUrl) {
    //   const response = await fetch(imageUrl);
    //   if (!response.ok) {
    //     throw new Error(`HTTP error! status: ${response.status}`);
    //   }
    //   return await response.blob();
    // },

    blobToBase64(blob) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onloadend = () => resolve(reader.result)
        reader.onerror = reject
        reader.readAsDataURL(blob)
      })
    },

    blobToFile(blob, fileName) {
      return new File([blob], fileName, { type: blob.type })
    },
    async uploadFile(file) {
      const formData = new FormData()
      formData.append('file', file) // 必须使用'file'作为字段名，与后端@RequestParam("file")一致
      formData.append('perpetual', true) // 添加是否永久保存参数
      const httpurl = window._CONFIG['domianURL'] + '/fgfws-file/sys/file/upload'
      httpAction(httpurl, formData, 'post')
        .then((res) => {
          if (res.success) {
            this.$message.info('文件上传成功')
            //设置img位置
            // this.model.s2a.img = res.result.replace('http://', 'https://')
            this.model.s2a.img = res.result
            this.setTinymce()
          } else {
            this.$message.warning(res.message)
          }
        })
    },
    checkerChange(val) {
      if (val) {
        let item = this.checkerList.filter(item => item.username === val) // 查找id为2的元素
        if (item.length > 0) {
          this.model.s2a.checkername = item[0].realname
          this.model.s2a.checker = val
        }
      } else {
        // 清空选择时
        this.model.s2a.checkername = ''
        this.model.s2a.checker = undefined
      }
    },
    rangeDPchange(dates, dateStrings) {
      // dates: [moment, moment] 对象（Ant Design 的 moment 格式）
      // dateStrings: ["YYYY-MM-DD", "YYYY-MM-DD"] 字符串格式
      const [timeStart, timeEnd] = dateStrings
      //console.log("开始时间:", timeStart); // 如 "2023-01-01"
      //console.log("结束时间:", timeEnd);   // 如 "2023-01-31"
      // 可以存储到 data 里
      this.model.s2a.timestart = timeStart
      this.model.s2a.timeend = timeEnd
    },
    updateLevelText(newlevel, findclass) {
      try {
        const parser = new DOMParser();
        const doc = parser.parseFromString(
          this.model.s2a.digest,
          'text/html'
        );
        // 查找并更新
        const levelSpan = doc.querySelector(findclass);
        if (levelSpan) {
          levelSpan.textContent = newlevel
          // 将修改后的Document转换回HTML字符串
          this.model.s2a.digest = doc.documentElement.innerHTML;
          this.modifiedHtml = this.model.s2a.digest;
        } else {
          this.$message.error('未找到等级文本元素');
        }
      } catch (error) {
        this.$message.error('更新等级文本失败:' + error);
      }
    },
    changeLevel(val) {
      // 处理不同的参数格式：直接传递值或事件对象
      const levelValue = val && val.target ? val.target.value : val
      
      const newlevel = this.getwarnLevel(levelValue) + "。"
      this.updateLevelText(newlevel, '.dynamic-level')

      if (levelValue >= 3) {//3级以上需要审批
        this.model.s2a.checkStatus = 0;
        this.model.s2a.checktime = ""
      } else {
        this.model.s2a.checktime = moment().format('YYYY-MM-DD HH:mm:SS')
        this.model.s2a.checkStatus = 3;
      }
    },
    changeSubTitle() {
      this.updateLevelText(this.model.s2a.tittle, '.dynamic-subtitle')
    },
    changeFbqd(val) {
      // 正确方式2: 使用$set(确保响应式)
      this.$set(this.model.s2a, 'wayss', val)
      //this.model.s2a.wayss = val
    },
    getmodellist() { //从后台获得哪些模型显示
      const url = '/fgfws-factor-module/modelGodown/pageList'
      getAction(url).then(res => {
        if (res.success) {
          if (res.result.records.length > 0) {
            this.modelList = res.result.records.filter(item => item.status === 1)
            this.modelList.forEach(item => {
              if (item.id === 179) {
                item.detail = '基于多维数据的火险评估'
                item.logo = '/svg/zhfx.svg'
              } else if (item.id === 203) {
                item.detail = '多因子加权综合评估'
                item.logo = '/svg/yzqz.svg'
              } else if (item.id === 205) {
                item.detail = '采用加拿大火险模型'
                item.logo = '/svg/jndhx.svg'
              }
            })
            this.model.modelid = this.modelList[0].id
            //this.model.mxxzparams = this.modelList[0].modelName
            switch (this.model.modelid) {
              case 205: {
                this.$message.warning('功能开发中')
                this.model.mxxzparams = '火险模型'
                break
              }
              case 179: {
                this.model.mxxzparams = '火险模型'
                break
              }
              case 203: {
                this.model.mxxzparams = '因子权重'
                break
              }
              default:
                this.model.mxxzparams = '火险模型'
            }
          } else {
            this.modelList = []
          }
        } else {
          that.$message.error(res.message)
        }
      })
    },
    getcheckerlist() {   //获得有审核权限的人
      let orgCode = Vue.ls.get(USER_INFO).orgCode
      let roleId = '1907670328241065985' //市级管理员-审核
      if (orgCode.length > 3) {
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
        // console.log('checkerList{}',JSON.stringify(this.checkerList))
      })
    },
    s1aChange(val) {
      switch (val) {
        case 1: {
          this.model.s1a2.status = false
          this.model.s1a3.status = false
          break
        }
        case 2: {
          this.model.s1a1.status = false
          this.model.s1a3.status = false
          break
        }
        case 3: {
          this.model.s1a1.status = false
          this.model.s1a2.status = false
          break
        }
      }
    },
    datasouceChange(val) {
      this.model.dataSource = val
    },
    setTime() {
      this.$refs.childMap.querParam.type = this.model.timeline
      this.model.currentTime = this.$refs.childMap.getcurtimebytimeline(this.model.timeline)
    },
    modelchange(val) {
      // 179,203,205
      const id = val.id
      switch (id) {
        case 205: {
          this.$message.warning('功能开发中')
          this.model.mxxzparams = '火险模型'
          break
        }
        case 179: {
          this.model.mxxzparams = '火险模型'
          break
        }
        case 203: {
          this.model.mxxzparams = '因子权重'
          break
        }
        default:
          this.model.mxxzparams = '火险模型'
      }
      this.model.modelid = val.id
    },
    timechange(val) {
      this.model.timeline = val.id
      // 根据timeline值更新timeend字段
      let days = 0
      if (val.id === '24h') {
        days = 1
      } else if (val.id === '48h') {
        days = 2
      } else if (val.id === '72h') {
        days = 3
      }
      // 更新timeend为当前时间加上对应的天数
      this.model.s2a.timeend = moment().add(days, 'days').format('YYYY-MM-DD HH:mm')
    },
    changeTimes(val) {
      this.this.model.s2a.query_datetime = val
    },
    async getCqStatus() {
      let par = {
        time: moment().format('YYYY-MM-DD'),
        timeRange: this.model.s2a.timeRange,
        code: 'A01'
      }
      const res = await getAction('/fgfws-factor-module/tedFireNotice/tedFireNotice/getHistoryTimeRange', par)
      //console.log('aa:'+res)
      this.model.hasCqData = res.result ? res.result[0] : {}
      let hasTrue = Object.values(this.model.hasCqData).some(value => value === true);
      if (hasTrue) {
        // console.log('市级数据已发布')
      } else {
        // console.log('市级数据未发布')
        this.$message.error('还没有市级数据,请在市级数据的基础上修改')
      }
      return false
    },
    //第一步分析模型
    async handleMenuChange() {
      this.loading = true
      try {
        await this.$refs.childMap.mxxzSearch()
        if (this.model.s2a.pointHour.length === 0) {
          this.model.s2a.pointHour = '08';
        }
        this.model.s2a.timeRange = this.model.timeline.replace('h', '')
        let orgCode = Vue.ls.get(USER_INFO).orgCode
        if (orgCode.length === 3)//市级账号不限制
        {
          this.step1over = true
        } else {
          await this.getCqStatus()
        }
      } catch (error) {
        console.error('生成结果失败:', error)
      } finally {
        this.loading = false
      }
    },

    //第二步提交结果,生成调整后的图片
    async handleGetResult() {
      this.loading = true
      let changelist = ''
      let geturl = 'GetMap'
      if (this.model.s1a1.status) {
        changelist = this.model.s1a1.levelList
      }
      if (this.model.s1a2.status) {
        this.model.s1a2.levelList.forEach((value, index) => {
          this.model.s1a2.levelList[index] = value + this.model.s1a2.level
        })
        changelist = this.model.s1a2.levelList
      }
      if (this.model.s1a3.status) {
        let list1 = this.$refs.childstationlevel.leftItems.filter(item => item.level !== 0)        
        var jsondata = {}
        geturl = 'GetTownDesignatedMap'
        const transformedList = list1.map(item => {
          jsondata[item.sysOrgCode] = item.level
          return { [item.sysOrgCode]: item.level }
        })
        changelist = encodeURI(JSON.stringify(jsondata)).toString()
      }
      //请求数据
      this.model.s1a2.levelList.join(',')
      let querytype = ''
      if (this.model.mxxzparams === '火险模型' || this.model.modelid === '179') {
        querytype = 'fire'
      }
      if (this.model.mxxzparams === '因子权重' || this.model.modelid === '203') {
        querytype = 'factorFire'
      }
      let querytime = this.$refs.childMap.currentTime
      // 添加安全检查，避免substring错误
      if (querytime && typeof querytime === 'string') {
        const colonIndex = querytime.indexOf(':')
        if (colonIndex !== -1) {
          querytime = querytime.substring(0, colonIndex) + ':00:00'
        }
      }

      let dateType = this.model.dataSource == -1 ? 2 : this.model.dataSource

      let wmsurl = '/fgfws-factor-module/gis/'
      wmsurl = wmsurl + geturl

      // 添加安全检查，避免substring错误
      let timelineStr = ''
      if (this.model.timeline && typeof this.model.timeline === 'string' && this.model.timeline.length > 0) {
        timelineStr = this.model.timeline.substring(0, this.model.timeline.length - 1)
      }

      wmsurl = wmsurl + '?type=' + querytype + '&levelTime=' + querytime + '&dataType=' + dateType
        + '&model=' + timelineStr
        + '&increment=' + changelist + '&bbox=105.28806298518072%2C28.16350353113062%2C110.1956422753128%2C32.204168050232944'
        + '&width=762&height=638' + '&sysOrgCode=' + Vue.ls.get(USER_INFO).orgCode
      let par = {
        type: querytype,
        levelTime: querytime,
        dataType: dateType,
        increment: changelist
      }
      try {
        // 调用接口获取图片
        this.blob = await this.fetchImage(wmsurl)
        this.imgBlob = URL.createObjectURL(this.blob)
        this.model.s2a.img = this.imgBlob

        // this.imgBase64 = JSON.stringify(this.blobToBase64(this.blob));
        // console.info('222'+this.imgBase64);
        // //this.$refs.childTinymce.imgBase64 =  this.blobToBase64(this.blob);
        // console.info('333');
        // console.info('blobToBase64:', this.imgBase64);
        // console.info('444');
      } catch (error) {
        console.error('图片加载失败:', error)
      } finally {
        this.model.s1a2.levelList = [0, 0, 0, 0, 0] //图片加载完成list设置为0
        this.isVisible = true//显示图像
        this.$refs.childMap.addWmsLayer('fph:gis_fire_level_change') //调用新的图层
        this.setTinymce()//设置编辑器内容
        this.step2over = true
        this.loading = false
      }
    },
    //第三步根据修改内容生成pdf
    async handleFinish() {
      try {
        // 验证表单
        const valid = await this.$refs.publishForm.validate()
        if (!valid) {
          this.$message.error('请完善必填信息')
          return
        }
        
        this.model.s2a.createTime = moment().format('YYYY-MM-DD HH:mm:SS')
        if (this.model.s2a.level >= 3) {//3级以上需要审批
          this.model.s2a.checktime = ""
        } else {
          this.model.s2a.checktime = moment().format('YYYY-MM-DD HH:mm:SS')
        }
        // this.setTinymce()
        this.$refs.childTinymce.generateAndUploadPdf()
        //this.$message.success('流程已完成!')
      } catch (error) {
        console.error('表单验证失败:', error)
        this.$message.error('请完善必填信息')
      }
    },
    //发布
    async handleOk() {
      try {
        // 验证表单
        const valid = await this.$refs.publishForm.validate()
        if (!valid) {
          this.$message.error('请完善必填信息')
          return
        }
        
        this.$refs.childTinymce.handleOk()
      } catch (error) {
        console.error('表单验证失败:', error)
        this.$message.error('请完善必填信息')
      }
    },
    //发布修改
    async handlefbEdit() {
      try {
        // 验证表单
        const valid = await this.$refs.publishForm.validate()
        if (!valid) {
          this.$message.error('请完善必填信息')
          return
        }
        
        this.$refs.childTinymce.handleOk()
      } catch (error) {
        console.error('表单验证失败:', error)
        this.$message.error('请完善必填信息')
      }
    },
    getwarnLevel(le) {
      switch (le) {
        case '1':
          return le + '级（低度危险）'
          break
        case '2':
          return le + '级（较低危险）'
          break
        case '3':
          return le + '级（较高危险）'
          break
        case '4':
          return le + '级（高度危险）'
          break
        case '5':
          return le + '级（极高危险）'
          break
      }
    },
    //保存配置
    handleSaveConfig() {
      // 只保存分析配置模块的配置（第一步的配置）
      const analysisConfig = {
        modelid: this.model.modelid,
        timeline: this.model.timeline,
        dataSource: this.model.dataSource,
        mxxzparams: this.model.mxxzparams
      }
      
      localStorage.setItem('analysisConfig', JSON.stringify(analysisConfig))
      this.$message.success('分析配置已保存')
    },
    handleReset() {
      this.model.s1a1.status = true
      this.model.s1a1.levelList = [0, 0, 0, 0, 0]
      this.model.s1a2.status = false
      this.model.s1a2.levelList = [0, 0, 0, 0, 0]
      this.model.s1a3.status = false
      this.model.s1a2.level = 0
    },
    setTinymce() {
      this.fbtxt.title = '森林'+this.model.mxxzparams.replace('模型', '等级预报')
      // 获取当前时间的小时
      // let currentHour = moment().format('HH时')
      let currentHour = this.model.s2a.pointHour +'时'
      // 获取当前时间的月日
      let currentDate = moment().format('M月D日')
      let idays = 1
      // 获取timeline的小时数（去掉h后缀）
      let timelineHours = this.model.timeline ? this.model.timeline.replace('h', '') : '24'
      switch (timelineHours){
        case '24':{idays=1;break;}
        case '48':{idays=2;break;}
        case '72':{idays=3;break;}
      }
      let nextDate = moment().add(idays,'days').format('M月D日')
      this.fbtxt.title1 = this.fbtxt.title + '(' + currentDate +'-'+nextDate  +currentHour+ timelineHours + '小时发布信息时预报)'
      if (this.model.s2a.tittle.length < 1) {
        // console.log(1111111);
        console.log(this.fbtxt.title1);
        
        this.model.s2a.tittle = this.fbtxt.title1
        
      } else {
        this.fbtxt.title1 = this.model.s2a.tittle
      }
      // 添加安全检查，避免substring错误
      if (this.model.timeline && typeof this.model.timeline === 'string' && this.model.timeline.length > 0) {
        this.fbtxt.timelineCN = this.model.timeline.substring(0, this.model.timeline.length - 1)
      } else {
        this.fbtxt.timelineCN = ''
      }
      let fb = this.fbtxt
      let time1 = moment().format('MM月DD日 HH时')
      let leveltxt = ''
      leveltxt += this.getwarnLevel(this.model.s2a.level) + '。'
      // this.model.s2a.levels.forEach(n => {
      //   leveltxt += this.getwarnLevel(n) + '、';
      // });
      // 移除最后一个顿号并添加句号
      // leveltxt = leveltxt.slice(0, -1) + '。';

      //把数据植入tinymce
      this.model.s2a.digest = '<div style=\"text-align: center;\"><span class=\"dynamic-title\" style=\"color: #e03e2d;font-size: 24pt;\">'
        + fb.title + '</span></div>\n\n' +
        '<p style=\"text-align: center;\"><span class=\"dynamic-subtitle\" style=\"color: #000000;\">' + fb.title1 + '</span></p>\n\n' +
        ' <div style="overflow: hidden;">\n' +
        '    <span style="float: left;">' + this.departName + '林业局 </span>\n' +
        '    <span style="float: right;">' + fb.time + ' ' + this.model.s2a.pointHour + '时</span>\n' +
        '  </div>\n' +
        '<hr style="border: 1px solid red; height: 1px; background: red;">' +
        '<p>据' + this.departName + '森林草原火灾预防预警监测中心' + this.model.s2a.pointHour + '时预报，未来' + fb.timelineCN + '小时，'+ this.departName+'森林火险等级为'
        + '<span class=\"dynamic-level\">' + leveltxt + '</span>' + '</p>\n<p>' +
        '<img id=\"pdf-image\"  style=\"display: block; margin-left: auto; margin-right: auto;\" src=\"' +
        this.model.s2a.img + ' \" alt=\"\" width=\"500\" height=\"400\" crossorigin=\"anonymous\"/></p>'
    },
    next() {
      this.currentStep++
      if (this.currentStep === 2) {
        this.uploadImage()//下载图片并上传
        //图片转换成base64之后保存到编辑器
        // const img = document.getElementById('changedImg');
        // this.model.s2a.base64 = this.imgToBase64(img);
        // console.log('base64+' + this.model.s2a.base64);
        // this.setTinymce()
      }
    },
    prev() {
      this.currentStep--
    },
    handleBack() {
      // 这里实现返回逻辑，可以是路由返回或关闭当前页面
      this.$router.go(-1) // 返回上一页
      // 或者 this.$emit('close') 如果是弹窗形式
    },
    
    // 获取等级描述
    getLevelDesc(level) {
      const descMap = {
        1: '低度危险',
        2: '较低危险',
        3: '较高危险',
        4: '高度危险',
        5: '极高危险'
      }
      return descMap[level] || ''
    },
    
    // 选择等级
    selectLevel(level) {
      this.model.s2a.level = level
      this.changeLevel(level)
      
      // 触发表单验证
      this.$nextTick(() => {
        this.$refs.publishForm.validateField('level')
      })
    },
    
    // 切换发布渠道
    toggleChannel(channelValue) {
      const index = this.model.s2a.wayss.indexOf(channelValue)
      if (index > -1) {
        this.model.s2a.wayss.splice(index, 1)
      } else {
        this.model.s2a.wayss.push(channelValue)
      }
      this.changeFbqd(this.model.s2a.wayss)
      
      // 触发表单验证
      this.$nextTick(() => {
        this.$refs.publishForm.validateField('wayss')
      })
    },
    
    // 键盘事件处理
    handleKeydown(event) {
      // 检查是否在输入框中，如果是则不处理键盘事件
      const activeElement = document.activeElement
      const isInputElement = activeElement.tagName === 'INPUT' || 
                           activeElement.tagName === 'TEXTAREA' || 
                           activeElement.contentEditable === 'true'
      
      if (isInputElement) {
        return
      }
      
      // 如果提示信息遮罩层显示，优先处理提示信息的键盘事件
      if (this.isMask > 0) {
        switch (event.key) {
          case 'ArrowLeft':
            // 左箭头 - 上一页提示
            event.preventDefault()
            this.handleMaskLeft()
            break
          case 'ArrowRight':
            // 右箭头 - 下一页提示
            event.preventDefault()
            this.handleMaskRight()
            break
          case 'Escape':
            // ESC键 - 关闭提示
            event.preventDefault()
            this.handleMask()
            break
        }
        return
      }
      
      // 处理步骤切换的键盘事件
      switch (event.key) {
        case 'ArrowLeft':
          // 左箭头 - 上一步
          event.preventDefault()
          this.handlePrevStep()
          break
        case 'ArrowRight':
          // 右箭头 - 下一步
          event.preventDefault()
          this.handleNextStep()
          break
      }
    },
    
    // 处理上一步
    handlePrevStep() {
      if (this.currentStep > 0) {
        this.prev()
      }
    },
    
    // 验证发布表单
    async validatePublishForm() {
      try {
        const valid = await this.$refs.publishForm.validate()
        return valid
      } catch (error) {
        console.error('表单验证失败:', error)
        return false
      }
    },
    
    // 处理下一步
    handleNextStep() {
      // 检查当前步骤是否可以进入下一步
      if (this.currentStep === 0 && this.step1over) {
        this.next()
      } else if (this.currentStep === 1 && this.step2over) {
        this.next()
      } else {
        this.$message.error('当前步骤未完成，无法进入下一步')
      }
    }
  }
}
</script>

<style lang="less"
       scoped>
       /deep/ .ant-input::placeholder{
        color: #000 !important;
       }
       /deep/ .ant-select-selection__placeholder,
       /deep/ .ant-select-selection-selected-value,
       /deep/ .ant-select-arrow{
        color: #000 !important;
       }
       /deep/ .ant-calendar-picker-input{
        height: 32px !important;
       }
       .pdfIcon{
        width: 16px;
        height: 16px;
        margin-right: 4px;
        margin-bottom: 2px;
       }
      .plant{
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
       .hintMask{
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.5);
        z-index: 1000;
        .hintMaskContent{
          width: 1342px;
          height: 797px;
          background-color: #fff;
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          .beginMake{
            width: 133px;
            height: 35px;
            position: absolute;
            background-color: rgba(0, 82, 217, 1);
            bottom: 28px;
            left: 50%;
            transform: translateX(-50%);
            border-radius: 4px;
            text-align: center;
            line-height: 35px;
            color: #fff;
            font-size: 14px;
            font-weight: 500;
            cursor: pointer;
            &:hover{
              background-color: rgba(0, 82, 217, 0.8);
            }
          }
          .hintClose{
            width: 22px;
            height: 22px;
            position: absolute;
            top: 24px;
            right: 22px;
            cursor: pointer;
          }
          .hintTitle{
            width: 802px;
            height: 64px;
            position: absolute;
            top: 90px;
            left: 50%;
            transform: translateX(-50%);
          }
          .hintImg{
            width: 958px;
            height: 55px;
            position: absolute;
            top: 180px;
            left: 50%;
            transform: translateX(-50%);
          }
          .hintcontent{
            width: 1003px;
            height: 438px;
            position: absolute;
            top: 250px;
            left: 50%;
            transform: translateX(-50%);
          }
          .hintLeft{
            width: 53px;
            height: 53px;
            position: absolute;
            top: 428px;
            left: 100px;
            cursor: pointer;
            transition: opacity 0.3s ease;
            
            &.disabled {
              opacity: 0.3;
              cursor: not-allowed;
            }
          }
          .hintRight{
            width: 53px;
            height: 53px;
            position: absolute;
            top: 428px;
            right: 100px;
            cursor: pointer;
            transition: opacity 0.3s ease;
            
            &.disabled {
              opacity: 0.3;
              cursor: not-allowed;
            }
          }
          
          .hint-pagination {
            position: absolute;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%);
            display: flex;
            gap: 8px;
            
            .page-dot {
              width: 8px;
              height: 8px;
              border-radius: 50%;
              background-color: #d9d9d9;
              cursor: pointer;
              transition: all 0.3s ease;
              
              &:hover {
                background-color: #1890ff;
                transform: scale(1.2);
              }
              
              &.active {
                background-color: #1890ff;
                transform: scale(1.2);
              }
            }
          }
        }
       }
       .red-star{
        color: red;
        margin-left: 3px;
       }
      .modelSelection {
        display: flex;
        justify-content: start;
        align-items: center;
        gap: 10px;

        .modelItem {
          width: 32%;
          height: 110px;
          padding-bottom: 10px;
          border: 1px solid rgba(229, 231, 235, 1);
          background-color: #fff;
          border-radius: 4px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          cursor: pointer;

          &.active {
            border: 1px solid rgba(45, 91, 255, 1);
            background-color: #fff;
            border-radius: 4px;
          }

          &-logo {
            margin: 10px 0;
          }

          &-name {
            height: 20px;
            line-height: 20px;
            font-weight: 550;
            font-size: 14px;
            color: #000;
          }

          &-status {
            height: 17px;
            line-height: 17px;
            font-size: 12px;
            color: rgba(0, 0, 0, 0.5);
          }
        }
      }

      .dataSourceSelection {
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding: 10px 0;

        .dataSourceItem {
          width: 100%;
          min-height: 60px;
          border: 1px solid rgba(229, 231, 235, 1);
          background-color: #fff;
          border-radius: 8px;
          display: flex;
          align-items: center;
          padding: 12px 16px;
          cursor: pointer;
          transition: all 0.3s ease;

          &:hover {
            border-color: rgba(45, 91, 255, 0.5);
            box-shadow: 0 2px 8px rgba(45, 91, 255, 0.1);
          }

          &.active {
            border: 1px solid rgba(45, 91, 255, 1);
            background-color: rgba(45, 91, 255, 0.05);
          }

          .dataSourceItem-radio {
            margin-right: 12px;
            display: flex;
            align-items: center;

            .radio-circle {
              width: 16px;
              height: 16px;
              border: 2px solid #d9d9d9;
              border-radius: 50%;
              position: relative;
              transition: all 0.3s ease;

              &.selected {
                border-color: rgba(45, 91, 255, 1);

                &::after {
                  content: '';
                  position: absolute;
                  top: 50%;
                  left: 50%;
                  transform: translate(-50%, -50%);
                  width: 8px;
                  height: 8px;
                  background-color: rgba(45, 91, 255, 1);
                  border-radius: 50%;
                }
              }
            }
          }

          .dataSourceItem-content {
            flex: 1;

            .dataSourceItem-name {
              font-size: 14px;
              font-weight: 550;
              color: #000;
              margin-bottom: 4px;
            }

            .dataSourceItem-detail {
              font-size: 12px;
              color: #666;
              line-height: 1.4;
            }
          }
        }
      }

      .timeSelection {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 10px;

        .timeItem {
          width: 32%;
          height: 58px;
          padding: 10px;
          border: 1px solid rgba(229, 231, 235, 1);
          background-color: #fff;
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: start;
          cursor: pointer;

          &.active {
            border: 1px solid rgba(45, 91, 255, 1);
            background-color: #fff;
            border-radius: 4px;
          }

          &-logo {
            width: 20px;
            height: 20px;
            margin-right: 10px;
          }

          &-content {
            display: flex;
            flex-direction: column;

            &-name {
              font-size: 14px;
              font-weight: 550;
              color: #000;
            }

            &-detail {
              font-size: 12px;
              color: rgba(0, 0, 0, 0.5);
            }
          }
        }
      }

      .hiddend {
        display: none;
      }

      .draggable-container {
        overflow: visible;
        /* 默认值，确保不裁剪子元素 */
        position: fixed;
        bottom: 470px;
        right: 600px;
        width: 350px;
        /* 固定宽度 */
        height: 350px;
        cursor: move;
        /* 鼠标悬停时显示可拖动图标 */
        user-select: none;
        /* 防止拖动时选中文字 */
        z-index: 2;

        .close-btn {
          position: absolute;
          top: 5px;
          right: 5px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding-bottom: 2px;
          background: #0052D9;
          color: white;
          border: none;
          border-radius: 50%;
          width: 20px;
          height: 20px;
          cursor: pointer;
          z-index: 100000;
        }
      }


      .divradiogroupfb {
        /deep/ .ant-radio-group {
          width: 100%;
          align-items: start;
          justify-items: start;
          justify-content: space-around;
          //display: flex;

          .ant-radio-button-wrapper {
            border-radius: 0;
            background-color: rgb(245, 249, 250);
            text-align: center;
          }

          .ant-radio-wrapper {
            margin-right: 8px;
            /* 根据需要调整 */
          }

          .ant-radio {
            border-radius: 2px !important;
            /* 设置边框圆角为方形 */
          }

          .ant-radio-inner {
            width: 14px !important;
            /* 设置内部圆点的大小 */
            height: 14px !important;
            border-radius: 2px !important;
            /* 设置内部圆点的圆角为方形 */
          }

          .ant-radio-checked .ant-radio-inner::after {
            margin-left: -3px;
            margin-top: -3px;
            width: 12px !important;
            /* 设置选中时内部圆点的大小 */
            height: 12px !important;
            border-radius: 2px !important;
            /* 设置选中时内部圆点的圆角为方形 */
          }
        }
      }

      .radio-grid3 {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        grid-row-gap: 10px;
        align-items: center;
        /* 垂直居中（可选） */
        justify-items: stretch;
        /* 水平拉伸填充（默认值，可省略） */
      }

      .radio-grid4 {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        grid-row-gap: 10px;
        align-items: center;
        /* 垂直居中（可选） */
        justify-items: stretch;
        /* 水平拉伸填充（默认值，可省略） */
      }

      .firegroup {
        width: 100%;
        height: 225px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-between;
        background: #fff;
      }

      .fire {
        width: 100%;
        height: 41px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        background: #fff;
        border-radius: 5px;
        border: 1px solid rgba(229, 231, 235, 1);

        &-left-box {
          display: flex;
          align-items: center;
          justify-content: center;

          >span {
            height: 20px;
            line-height: 20px;
            font-weight: 550;
            font-size: 14px;
            color: #000;
          }
        }

        &-left-box-color {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          margin: 0px 6px 0px 14px;
        }

        &-right-box {
          display: flex;
          align-items: center;
          justify-content: center;

          &-number {
            width: 30px;
            height: 30px;
            line-height: 30px;
            text-align: center;
            border: 1px solid rgba(229, 231, 235, 1);
            border-radius: 4px;
            color: #000;
            font-size: 14px;
            font-weight: 550;
            cursor: pointer;
          }

          &-minus,
          &-plus {
            width: 30px;
            height: 30px;
            line-height: 30px;
            text-align: center;
            border: 1px solid rgba(229, 231, 235, 1);
            border-radius: 4px;
            color: #000;
            font-size: 14px;
            font-weight: 550;
            cursor: pointer;
            user-select: none;
            /* 防止文本被选中 */
            -webkit-user-select: none;
            /* Safari 支持 */
            -moz-user-select: none;
            /* Firefox 支持 */
            -ms-user-select: none;
            /* IE/Edge 支持 */
            transition: all 0.3s ease;

            &:hover:not(.disabled) {
              background-color: #f0f0f0;
              border-color: #d9d9d9;
            }

            &:active:not(.disabled) {
              background-color: #e6e6e6;
              transform: scale(0.95);
            }

            &.disabled {
              opacity: 0.5;
              cursor: not-allowed;
              border-color: #d9d9d9;
            }
          }

          &-minus {
            margin-right: 10px;
          }

          &-plus {
            margin-left: 10px;
          }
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
        height: 100%;

        //background: #f0f2f5;
        .divall {
          display: flex;
          align-items: center;
          flex-direction: column;
          padding-top: 10px;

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
        display: flex;
        align-items: center;
        justify-content: space-between;
        background: #fff;
        .hintBox{
          width: 200px;
          display: flex;
          align-items: center;
          cursor: pointer;
          font-size: 15px;
          font-weight: 550;
          color: rgba(25, 25, 25, 1);
          img{
            width: 18px;
            height: 18px;
            margin-right: 4px;
          }
        }
        &-back {
          width: 100%;
          height: 40px;
          background: white;
          display: flex;
          padding-left: 26px;
          align-items: center;
          cursor: pointer;

          >span {
            cursor: pointer;
          }
        }
      }

      .step-all {
        display: flex;
        direction-flex: 'column';
        width: 100%;
        padding: 10px;

        .step-map {
          width: 70%;
          height: calc(100vh - 230px);
          border-radius: 10px;
        }
      }

      /* 原有样式保持不变 */
      .step-content {
        //margin-top: 24px;
        //padding: 20px;
        width: 30%;
        height: calc(100vh - 260px);
        margin-left: 10px;
        background-color: #fff;
        border: none;
        border-radius: 5px;
      }

      .step-panel {
        padding: 10px;
        min-height: 200px;
        height: calc(100vh - 280px);
      }

      .step-actions {
        text-align: center;
        bottom: 0;
        width: 100%;
        border-top: 1px solid #e8e8e8;
        padding: 10px 16px;
        left: 0;
        background: #fff;
        border-radius: 0 0 2px 2px;
        display: flex;
        justify-content: space-between;
        align-items: center;

        .step-actions-left {
          display: flex;
          align-items: center;

          button {
            margin-right: 8px;
          }
        }

        .step-actions-right {
          display: flex;
          align-items: center;

          button {
            margin-right: 8px;
          }
        }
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
        background: #fff;
        color: #000;
        display: flex;
        padding: 10px 10px 14px 0px;
        margin: 15px 0px 4px;
        align-items: center;
        justify-content: space-between;

        >span {
          font-size: 15px;
          line-height: 15px;
          font-weight: 550;
        }
      }

      .formtitle-detail {
        height: 17px;
        font-size: 12px;
        line-height: 17px;
        color: rgba(0, 0, 0, 0.5);
        font-family: Alibaba PuHuiTi 2.0;
        margin-bottom: 10px;
      }

      .formtitle1 {
        height: 25px;
        padding: 10px 10px 14px 0px;
        background: #fff;
        font-family: Alibaba PuHuiTi 2.0;
        line-height: 25px;
        font-size: 18px;
        font-weight: 600;
        color: #000;
        display: flex;
        align-items: center;
        justify-content: space-between;

        >span {
          font-size: 18px;
          line-height: 15px;
        }
      }

      .form-level-box {
        display: flex;
        align-items: center;
        justify-content: space-between;

        &-left,
        &-right {
          width: 220px;
          height: 35px;
          display: flex;
          align-items: center;
          justify-content: center;
          line-height: 35px;
          text-align: center;
          border: 1px solid rgba(229, 231, 235, 1);
          border-radius: 4px;
          color: #000;
          font-size: 14px;
          cursor: pointer;
          user-select: none;
          /* 防止文本被选中 */
          -webkit-user-select: none;
          /* Safari 支持 */
          -moz-user-select: none;
          /* Firefox 支持 */
          -ms-user-select: none;

          /* IE/Edge 支持 */
          &:hover:not(.disabled) {
            background-color: #f0f0f0;
            border-color: #d9d9d9;
          }

          &:active:not(.disabled) {
            background-color: #e6e6e6;
            transform: scale(0.95);
          }

          &.disabled {
            opacity: 0.5;
            cursor: not-allowed;
            border-color: #d9d9d9;
          }
        }

        &-left {
          img {
            width: 19px;
            height: 19px;
            margin-right: 4px;
          }
        }

        &-right {
          img {
            width: 12px;
            height: 12px;
            margin-right: 4px;
          }
        }

        &-center {
          width: 87px;
          height: 35px;
          line-height: 35px;
          text-align: center;
          border: 1px solid rgba(229, 231, 235, 1);
          border-radius: 4px;
          color: #000;
          font-size: 14px;
        }
      }

      .space-beween {
        display: flex;
        padding-left: 20px;
        padding-right: 20px;
        align-items: center;
        justify-content: space-between;
      }

      .formvalue {
        //margin: 5px 0px;
        height: 40px;
        padding: 20px 0px;
        background: rgb(245, 249, 250);
        color: rgba(3, 10, 34, 0.8);
        display: flex;
        align-items: center;
        justify-content: space-around;
      }

      .formtiline {
        height: 80px;
        margin-top: 10px;
        //padding: 20px 0px;
        background: rgb(245, 249, 250);
        color: rgba(3, 10, 34, 0.8);
        display: flex;
        //padding-left: 10px;
        //padding-right: 10px;
        align-items: center;
        justify-content: space-around;
      }

      .custom-loading {
        display: inline-block;
        margin-top: -8px;
        margin-right: 4px;
      }

      // 自定义loading图标样式
      .custom-loading-icon {
        width: 16px;
        height: 16px;
        animation: spin 1s linear infinite;
      }

      @keyframes spin {
        from {
          transform: rotate(0deg);
        }

        to {
          transform: rotate(360deg);
        }
      }
      .publish-section-box{
        display: flex;
        align-items: center;
        justify-content: space-between;
        .publish-section{
          width: 49%;
        }
      }
      // 发布界面样式
      .publish-section {
        margin-bottom: 20px;
        
        .publish-label {
          font-size: 14px;
          font-weight: 550;
          color: #000000;
          margin-bottom: 8px;
        }
        
        .publish-input,
        .publish-select {
          width: 100%;
        }
        
        .publish-date-picker {
          width: 100%;
        }
        
        // 表单验证错误样式
        /deep/ .ant-form-item-has-error {
          .ant-input,
          .ant-select-selector {
            border-color: #ff4d4f !important;
          }
          
          .level-cards {
            .level-card {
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
      }
      
      // 等级卡片样式
      .level-cards {
        display: flex;
        gap: 12px;
        
        .level-card {
          flex: 1;
          height: 70px;
          border: 1px solid #d9d9d9;
          border-radius: 8px;
          background: white;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
          .level-1{
            border: 1px solid rgba(229, 231, 235, 1);
            background: rgba(255, 255, 255, 1);
          }
          .level-2{
            background: rgba(114, 223, 255, 1);
          }
          .level-3{
            background: rgba(255, 255, 0, 1);
          }
          .level-4{
            background: rgba(255, 173, 10, 1);
          }
          .level-5{
            background: rgba(255, 0, 0, 1);
          }
          
          .level-indicator{
            width: 12px;
            height: 12px;
            border-radius: 50%;
            margin-right: 4px;
            margin-bottom: 7px;
          }
          
          &:hover {
            border-color: #1890ff;
            box-shadow: 0 2px 8px rgba(24, 144, 255, 0.1);
          }
          
          &.active {
            border: 2px solid #1890ff;
            background-color: #f0f8ff;
            box-shadow: 0 2px 8px rgba(24, 144, 255, 0.15);
          }
          
          .level-number {
            font-size: 16px;
            font-weight: 600;
            color: #333;
            margin-bottom: 4px;
            line-height: 1.2;
          }
          
          .level-desc {
            font-size: 12px;
            color: #666;
            line-height: 1.2;
            text-align: center;
          }
        }
      }
      
      // 发布渠道卡片样式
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
      
      .keyboard-tip {
        position: absolute;
        bottom: 10px;
        left: 50%;
        transform: translateX(-50%);
        font-size: 12px;
        color: #666;
        background-color: rgba(255, 255, 255, 0.8);
        padding: 4px 8px;
        border-radius: 4px;
        
        span {
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }
      }

    </style>