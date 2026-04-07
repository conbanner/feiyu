<template>
<div class="meDetail">
  <button class="back-to-top" @click="listspage()">返回</button>
  <div class="meDetail-tit" @click="listspage()">＜返回</div>
  <div class="meDetail-tits">
    <div class="infole">
      <span>监测站点名称</span>
      <span> {{ detailData.stationData.stationName }}</span>
    </div>
    <div class="infole">
      <span>编 号</span>
      <span>{{ detailData.stationData.stationId }}</span>
    </div>
    <div class="infole">
      <span>监测区域</span>
      <span>{{ detailData.stationData.county }}</span>
    </div>
    <div class="infole">
      <span>运行状态</span>
      <span>{{ detailData.stationData.state == 1 ? '运行中' : '停用' }}</span>
    </div>
    <div class="infole">
      <span>站点位置</span>
      <span>{{ detailData.stationData.nearbyPosition }}</span>
    </div>
    <div class="infole">
      <span>地图位置</span>
      <span @click="showLocation">
        <img src="./img/ditu.svg" alt="" />
      </span>
    </div>
    <div class="infole">
      <span>更新时间</span>
      <span>{{ selectObj.dataTime }}</span>
    </div>
  </div>
  <div class="meDetail-info">
    <div class="meDetail-info-l">
      <div v-if="detailData.weatherData.dataFire" :class="'level' + detailData.weatherData.dataFire">
        <span>{{ detailData.weatherData.dataFire }}级</span>
        <span>火险等级</span>
      </div>
      <!--
        <div class="meDetail-info-l-map">
          <div style="z-index: 1; position: relative; height: 100%; border-radius: 8px" id="mapsme"></div>
        </div> -->
    </div>
    <div class="meDetail-info-r">
      <div>
        <img src="./img/wd.svg" alt="" />
        <span>温度</span>
        <span>{{ detailData.weatherData.dataTemperature }}<span>℃</span> </span>
      </div>
      <div>
        <img src="./img/sd.svg" alt="" />
        <span>湿度</span>
        <span>{{ detailData.weatherData.dataHumidity }}<span>%RH</span> </span>
      </div>
      <div>
        <img src="./img/fx.svg" alt="" />
        <span>风向</span>
        <span>{{ detailData.weatherData.dataWindirect }}<span></span> </span>
      </div>
      <div>
        <img src="./img/fs.svg" alt="" />
        <span>风速</span>
        <span>{{ detailData.weatherData.dataWindspeed }}<span>m/s</span> </span>
      </div>
      <div>
        <img src="./img/wyr.svg" alt="" />
        <span>连续无雨日</span>
        <span>{{ detailData.weatherData.dataNoraindays }}<span>天</span> </span>
      </div>
      <div>
        <img src="./img/jyl.svg" alt="" />
        <span>日降雨量</span>
        <span>{{ detailData.weatherData.dataRain }}<span>mm</span> </span>
      </div>
      <div>
        <img src="./img/qy.svg" alt="" />
        <span>气压</span>
        <span>{{ detailData.weatherData.dataPressure }}<span>hPa</span> </span>
      </div>
      <div>
        <img src="./img/fshe.svg" alt="" />
        <span>辐射</span>
        <span>{{ detailData.weatherData.dataZfs }}<span>w/m2</span> </span>
      </div>
      <div>
        <img src="./img/hsl.svg" alt="" />
        <span>土壤含水率</span>
        <span>{{ detailData.weatherData.dataHsl }}<span>%</span> </span>
      </div>
      <div>
        <img src="./img/krwhsl.svg" alt="" />
        <span>可燃物含水率</span>
        <span>{{ detailData.weatherData.dataFzz }}<span>%</span> </span>
      </div>
    </div>
    <div class="meDetail-info-r2">
      <div class="cirle">
        <div class="sun" :style="{ left: sunPosition.left + 'px', bottom: sunPosition.bottom + 'px' }">
          <img src="./richu/sun.svg" alt="" />
        </div>
        <div class="line"></div>
        <div class="quyu"><span>{{ detailData.stationData.county }}</span><span>{{
          detailData.weatherData.dataTemperature }}℃</span></div>
        <div class="richu">
          <img src="./richu/rc.svg" alt="" />
          <span>日出</span>
          <span>{{ richuriluoData.sunset }}</span>
        </div>
        <div class="riluo">
          <img src="./richu/rl.svg" alt="" />
          <span>日落</span>
          <span>{{ richuriluoData.sunrise }}</span>
        </div>
      </div>
    </div>
  </div>
  <div class="meDetail-hist">
    <div class="meDetail-hist-top">
      <span>历史/预报数据</span>
      <div>
        <a-radio-group @change="timeChange" v-model="charParams.dayNum">
          <a-radio-button value="7"> 7日 </a-radio-button>
          <a-radio-button value="1"> 24H </a-radio-button>
        </a-radio-group>
      </div>
    </div>
    <div class="meDetail-hist-con">
      <Hweather :datasbar="datasbar" idnum="hwea"></Hweather>
    </div>
  </div>
  <div class="meDetail-weather">
    <div class="meDetail-weather-l">
      <div class="qxbot-tenWeather">
        <div class="qxbot-tenWeather-header">
          <div class="left-box">
            <div :class="item.day == selecWeath.day ? 'actidiv' : ''" @click="changeWea(item)"
              v-for="(item, index) in detailData.predictionList" :key="index">
              <span>周{{ item.week | weekfilter }}</span>
              <span>{{ item.day | datefilterMon }}</span>
            </div>
          </div>
          <div class="right-box" @click="locateCurrentTime" :class="{ 'locating': isLocating }">
            <img src="./img/positioning.svg" alt="">
            {{ isLocating ? '定位中...' : '定位当前时间' }}
          </div>
        </div>
        <div class="qxbot-tenWeather-content">
          <div class="leftBtn" @click="leftBtn" :class="{ 'disabled': !canGoLeft }">
            <img src="./weathericon/leftBtn.svg" alt="">
          </div>
          <div class="qxbot-tenWeather-content-items" ref="weatherContainer" @mousedown="startDrag" @mousemove="onDrag"
            @mouseup="stopDrag" @mouseleave="stopDrag">
            <div class="qxbot-tenWeather-content-items-item" v-for="(items, index) in selecWeath.hourList" :key="index"
              :class="chooseIndex === index ? 'qxbot-tenWeather-content-items-item-active' : ''" :data-index="index">
              <div class="time">{{ items.dataTime | datefilter }}</div>
              <div class="wd">
                <img v-if="items.weather" :src="getWeatherIcon(items.weather)" alt="">
                <span v-else class="no-data">\</span>
                {{ items.dataTemperature }}℃
              </div>
              <div class="zt" :class="getTimeStatusClass(items, index)">{{ getTimeStatus(items, index) }}</div>
              <div class="sd">
                <img src="./weathericon/waterDrop.svg" alt="">
                {{ items.dataHumidity }}%
              </div>
              <div class="fs">
                <img src="./weathericon/windSpeed.svg" alt="">
                {{ items.dataWindspeed }}m/s
              </div>
              <div class="yl">
                <img src="./weathericon/dataRain.svg" alt="">
                {{ items.dataRain }}mm
              </div>
            </div>
          </div>
          <div class="rightBtn" @click="rightBtn" :class="{ 'disabled': !canGoRight }">
            <img src="./weathericon/rightBtn.svg" alt="">
          </div>
        </div>
      </div>
    </div>
    <div class="meDetail-weather-r">
      <div class="meDetail-weather-r-right">
        <Leida :leiData="leiData" idnum="leidaw"></Leida>
      </div>
    </div>
  </div>

  <div class="meDetail-histab">
    <Histab :dataName="detailData.stationData.stationName" :dataStation="selectObj.dataStation"></Histab>
  </div>
  <Map v-if="mapVisible" @changeMap="changeMap" :edit="true" :centerLatLng="centers" @mapHandleCancel="mapHandleCancel"
    :mapVisible="mapVisible" :special="3"></Map>
</div>
</template>

<script>
import Vue from 'vue'
import moment from 'moment'
import { USER_FIRELABEL, ACCESS_TOKEN, USER_INFO, ROLELIST, USER_ID, USER_CODE, LAT_LNG } from '@/store/mutation-types'
import { getAction } from '../../../api/manage'
import Leida from './chart/leida'
import Hweather from './chart/hiswea.vue'
import Histab from './hisList.vue'
import Map from '@comp/mars-map/map.vue'
export default {
  components: {
    Map,
    Leida,
    Hweather,
    Histab,
  },
  data() {
    return {
      chooseIndex: 0,
      isDragging: false,
      startX: 0,
      scrollLeft: 0,
      isLocating: false, // 定位状态，防止重复点击
      mapVisible: false,
      centers: [],
      leiData: [],
      datasbar: {
        label: [],
        maxwendu: [],
        minwendu: [],
        yuliang: [],
        level: [],
        temp: [],
        day: '7',
      },
      detailData: {
        predictionList: [],
        stationData: {},
        weatherData: {},
        windirectCount: [],
      },
      richuriluoData: {
        sunset: '06:30',
        sunrise: '18:30',
      },
      sunPosition: {
        left: 0,
        bottom: 0,
      },
      typeNum: {},
      tenData: [],
      selectObj: {
        lng: '107.396401',
        lat: '29.970807',
      },
      map: null,
      marker: null,
      charParams: {
        dayNum: '7',
      },
      selecWeath: {},
    }
  },
  computed: {
    canGoLeft() {
      // 始终允许向左滚动，因为只是滚动查看
      return true
    },
    canGoRight() {
      // 始终允许向右滚动，因为只是滚动查看
      return true
    }
  },
  filters: {
    weekfilter(num) {
      switch (num) {
        case '1':
          return '一'
          break
        case '2':
          return '二'
          break
        case '3':
          return '三'
          break
        case '4':
          return '四'
          break
        case '5':
          return '五'
          break
        case '6':
          return '六'
          break
        case '0':
          return '日'
          break
        default:
          break
      }
    },
    datefilter(dateString) {
      const date = new Date(dateString)
      if (isNaN(date.getTime())) {
        throw new Error('Invalid date string')
      }
      if (date.getHours() <= 9) {
        return '0' + date.getHours() + ':00'
      } else {
        return date.getHours() + ':00'
      } // 返回小时数（0-23）
    },
    datefilterMon(dateString) {
      const date = moment(dateString).format('MM/DD')
      return date
    },
  },
  created() {
    // this.getTenData()
  },
  watch: {
    selecWeath: {
      handler() {
        this.$nextTick(() => {
          // 当切换日期时，检查是否需要选中当前时间
          this.checkAndSelectCurrentTime()
          this.ensureAllDataVisible()
        })
      },
      deep: true
    }
  },
  methods: {
    getWeatherIcon(weather) {
      return require(`./weathericon/${weather}.svg`)
    },
    // 定位当前时间
    locateCurrentTime() {
      if (this.isLocating) return // 防止重复点击

      this.isLocating = true
      this.locateCurrentTimeAcrossAllDays()

      // 1秒后重置状态
      setTimeout(() => {
        this.isLocating = false
      }, 1000)
    },
    // 在所有日期中定位当前时间
    locateCurrentTimeAcrossAllDays() {
      if (!this.detailData.predictionList || this.detailData.predictionList.length === 0) {
        this.$message.warning('暂无天气数据')
        return
      }

      const currentTime = new Date()
      const currentDate = currentTime.toDateString()

      // 首先检查当前日期是否在预测列表中
      let targetDayIndex = -1
      let targetHourIndex = -1
      let minTimeDiff = Infinity
      let foundExactMatch = false

      // 遍历所有预测日期
      this.detailData.predictionList.forEach((dayData, dayIndex) => {
        if (!dayData.hourList || dayData.hourList.length === 0) return

        // 遍历该日期的所有小时数据
        dayData.hourList.forEach((hourData, hourIndex) => {
          const itemTime = new Date(hourData.dataTime)
          const timeDiff = Math.abs(itemTime.getTime() - currentTime.getTime())

          // 优先找到完全匹配的当前小时
          if (itemTime.getHours() === currentTime.getHours() &&
              itemTime.toDateString() === currentDate) {
            if (!foundExactMatch) {
              foundExactMatch = true
              targetDayIndex = dayIndex
              targetHourIndex = hourIndex
              minTimeDiff = timeDiff
            }
          } else if (!foundExactMatch && timeDiff < minTimeDiff) {
            // 如果没有找到完全匹配，找最接近的
            minTimeDiff = timeDiff
            targetDayIndex = dayIndex
            targetHourIndex = hourIndex
          }
        })
      })

      // 如果找到了目标日期和小时
      if (targetDayIndex !== -1 && targetHourIndex !== -1) {
        // 如果目标日期不是当前显示的日期，先切换日期
        if (this.selecWeath.day !== this.detailData.predictionList[targetDayIndex].day) {
          this.selecWeath = this.detailData.predictionList[targetDayIndex]
        }

        // 设置选中的小时索引
        this.chooseIndex = targetHourIndex

        // 滚动到目标位置并居中显示
        this.$nextTick(() => {
          this.scrollToCenter(this.chooseIndex)
          this.ensureAllDataVisible()
        })

        // 显示定位成功的提示
        this.showLocateSuccess()

        // 显示定位结果
        const targetTime = new Date(this.detailData.predictionList[targetDayIndex].hourList[targetHourIndex].dataTime)
        const timeStr = targetTime.toLocaleString('zh-CN', {
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit'
        })
        this.$message.success(`已定位到 ${timeStr} 的天气数据`)
      } else {
        this.$message.warning('未找到当前时间的天气数据')
      }
    },
    // 显示定位成功提示
    showLocateSuccess() {
      // 可以添加一个简单的提示，比如高亮显示当前选中的项
      const currentItem = this.$refs.weatherContainer && this.$refs.weatherContainer.querySelector('.qxbot-tenWeather-content-items-item-active')
      if (currentItem) {
        // 添加一个临时的闪烁效果
        currentItem.style.animation = 'locateSuccess 0.6s ease-in-out'
        setTimeout(() => {
          currentItem.style.animation = ''
        }, 600)
      }
    },
    // 鼠标拖动相关方法
    startDrag(e) {
      this.isDragging = true
      this.startX = e.pageX - this.$refs.weatherContainer.offsetLeft
      this.scrollLeft = this.$refs.weatherContainer.scrollLeft
      this.$refs.weatherContainer.style.cursor = 'grabbing'
    },
    onDrag(e) {
      if (!this.isDragging) return
      e.preventDefault()
      const x = e.pageX - this.$refs.weatherContainer.offsetLeft
      const walk = (x - this.startX) * 2
      this.$refs.weatherContainer.scrollLeft = this.scrollLeft - walk
    },
    stopDrag() {
      this.isDragging = false
      if (this.$refs.weatherContainer) {
        this.$refs.weatherContainer.style.cursor = 'grab'
      }
    },
    // 点击选择天气项 - 已禁用，选中项固定为当前时间
    selectWeatherItem(e) {
      // 点击不再改变选中状态，保持当前时间对应的选中项
      // 可以添加提示信息
      this.$message.info('选中项已固定为当前时间，点击无效')
    },
    // 左右按钮切换 - 已禁用，仅用于滚动查看
    leftBtn() {
      // 向左滚动一个项目宽度，保持平滑滚动
      const container = this.$refs.weatherContainer
      if (container) {
        const items = container.querySelectorAll('.qxbot-tenWeather-content-items-item')
        if (items.length > 0) {
          const itemWidth = items[0].offsetWidth + 14 // 项目宽度 + 右边距
          container.scrollBy({
            left: -itemWidth*5,
            behavior: 'smooth'
          })
        }
      }
    },
    rightBtn() {
      // 向右滚动一个项目宽度，保持平滑滚动
      const container = this.$refs.weatherContainer
      if (container) {
        const items = container.querySelectorAll('.qxbot-tenWeather-content-items-item')
        if (items.length > 0) {
          const itemWidth = items[0].offsetWidth + 14 // 项目宽度 + 右边距
          container.scrollBy({
            left: itemWidth*5,
            behavior: 'smooth'
          })
        }
      }
    },
    // 滚动到指定项目
    scrollToItem(index) {
      this.$nextTick(() => {
        const container = this.$refs.weatherContainer
        const items = container.querySelectorAll('.qxbot-tenWeather-content-items-item')
        if (items[index]) {
          const item = items[index]
          const containerWidth = container.offsetWidth
          const itemWidth = item.offsetWidth
          const itemLeft = item.offsetLeft
          const scrollLeft = itemLeft - (containerWidth / 2) + (itemWidth / 2)

          // 确保滚动位置不会超出边界
          const maxScrollLeft = container.scrollWidth - containerWidth
          const finalScrollLeft = Math.max(0, Math.min(scrollLeft, maxScrollLeft))

          container.scrollTo({
            left: finalScrollLeft,
            behavior: 'smooth'
          })
        }
      })
    },
    // 将选中的天气项定位到展示框中间
    scrollToCenter(index) {
      this.$nextTick(() => {
        const container = this.$refs.weatherContainer
        const items = container.querySelectorAll('.qxbot-tenWeather-content-items-item')
        if (items[index]) {
          const item = items[index]
          const containerWidth = container.offsetWidth
          const itemWidth = item.offsetWidth
          const itemLeft = item.offsetLeft

          // 计算将项目居中所需的滚动位置
          const scrollLeft = itemLeft - (containerWidth / 2) + (itemWidth / 2)

          // 确保滚动位置不会超出边界
          const maxScrollLeft = container.scrollWidth - containerWidth
          const finalScrollLeft = Math.max(0, Math.min(scrollLeft, maxScrollLeft))

          container.scrollTo({
            left: finalScrollLeft,
            behavior: 'smooth'
          })
        }
      })
    },
    timeChange(e) {
      this.charParams.dayNum = e.target.value
      this.getQuYu()
    },
    getQuYu() {
      this.charParams.id = this.selectObj.id
      getAction('/fgfws-factor-module/weather/weather/predictingTrends', this.charParams).then((res) => {
        let obj = {
          label: [],
          maxwendu: [],
          minwendu: [],
          yuliang: [],
          level: [],
          temp: [],
          day: this.charParams.dayNum,
        }
        res.result.map((item) => {
          obj.label.push(item.date)
          obj.maxwendu.push(item.maxTemperature)
          obj.minwendu.push(item.minTemperature)
          obj.yuliang.push(item.dataRain)
          obj.temp.push(item.dataTemperature)
          obj.level.push(this.dayForma(item.dataFire))
        })
        this.datasbar = obj
      })
    },
    dayForma(day) {
      switch (day) {
        case '一':
          return 1
          break
        case '二':
          return 2
          break
        case '三':
          return 3
          break
        case '四':
          return 4
          break
        case '五':
          return 5
          break
        default:
          return 0
          break
      }
    },
    moment,
    changeWea(obj) {
      this.selecWeath = obj
      // 切换日期后检查是否需要选中当前时间
      this.$nextTick(() => {
        this.checkAndSelectCurrentTime()
      })
    },
    // 检查当前日期并决定是否选中当前时间
    checkAndSelectCurrentTime() {
      if (!this.selecWeath.hourList || this.selecWeath.hourList.length === 0) return

      const currentTime = new Date()
      const currentDate = currentTime.toDateString()

      // 检查当前选中的日期是否为今天
      const firstItemTime = new Date(this.selecWeath.hourList[0].dataTime)
      const isCurrentDay = firstItemTime.toDateString() === currentDate


      if (isCurrentDay) {
        // 如果是今天，选中当前时间对应的天气项
        this.autoSelectCurrentTime()
      } else {
        // 如果不是今天，不选中任何项
        this.chooseIndex = -1
        this.ensureAllDataVisible()
      }
    },
    // 根据当前时间自动选中对应的天气项
    autoSelectCurrentTime() {
      if (!this.selecWeath.hourList || this.selecWeath.hourList.length === 0) return

      const currentTime = new Date()
      const currentHour = currentTime.getHours()

      // 优先找到当前小时对应的天气项
      let targetIndex = -1

      this.selecWeath.hourList.forEach((item, index) => {
        const itemTime = new Date(item.dataTime)
        const itemHour = itemTime.getHours()

        // 检查是否为同一天
        const isSameDay = currentTime.toDateString() === itemTime.toDateString()

        // 优先选择当前小时且同一天的天气项
        if (isSameDay && itemHour === currentHour) {
          targetIndex = index
          return // 找到当前小时就停止搜索
        }
      })

      // 如果没有找到当前小时，选择最接近当前时间的
      if (targetIndex === -1) {
        let minDiff = Infinity
        this.selecWeath.hourList.forEach((item, index) => {
          const itemTime = new Date(item.dataTime)
          const diff = Math.abs(itemTime.getTime() - currentTime.getTime())
          if (diff < minDiff) {
            minDiff = diff
            targetIndex = index
          }
        })
      }

      this.chooseIndex = targetIndex

      // 将选中的天气项定位到展示框中间
      this.$nextTick(() => {
        this.scrollToCenter(targetIndex)
        this.ensureAllDataVisible()
      })
    },
    // 确保所有数据都能显示
    ensureAllDataVisible() {
      const container = this.$refs.weatherContainer
      if (!container) return

      // 检查是否需要显示滚动条
      const hasOverflow = container.scrollWidth > container.clientWidth

      if (hasOverflow && this.chooseIndex === -1) {
        // 只有在没有选中项且有溢出时，才确保第一个项目可见
        container.scrollLeft = 0
      }
    },
    getSundata() {
      let nowH = moment().format('HH')
      var [startHour, minute] = this.richuriluoData.sunset.split(':')
      var [endHour, minute] = this.richuriluoData.sunrise.split(':')
      let angle = (180 / (endHour - startHour)) * (nowH - startHour)

      let y = 161 * Math.sin(angle * (Math.PI / 180))
      let x = 161 * Math.cos(angle * (Math.PI / 180))
      if (nowH >= endHour) {
        this.sunPosition.left = 161 * 2 - 21
        this.sunPosition.bottom = -21
      } else if (nowH <= startHour) {
        this.sunPosition.left = -21
        this.sunPosition.bottom = -21
      } else {
        this.sunPosition.left = 161 - x - 21
        this.sunPosition.bottom = y - 21
      }
    },
    getDetail() {
      getAction(`/fgfws-factor-module/weather/weather/qxStartionDetail`, { id: this.selectObj.id })
        .then((res) => {
          this.detailData = res.result
          this.selecWeath = res.result.predictionList[0]
          this.leiData = res.result.windirectCount
          this.richuriluoData.sunset = res.result.stationData.sunrise
          this.richuriluoData.sunrise = res.result.stationData.sunset
          this.getSundata()
          // 只有在当前日期时才选中当前时间对应的天气项
          this.$nextTick(() => {
            this.checkAndSelectCurrentTime()
          })
        })
    },
    setData(obj) {
      this.selectObj = JSON.parse(JSON.stringify(obj))
      if (!this.selectObj.dataLng) {
        this.selectObj.lng = '107.396401'
      } else {
        this.selectObj.lng = this.selectObj.dataLng
      }
      if (!this.selectObj.dataLat) {
        this.selectObj.lat = '29.970807'
      } else {
        this.selectObj.lat = this.selectObj.dataLat
      }
      this.getDetail()
      // this.initMap()
      // this.getTenData()
      this.getQuYu()
    },
    showLocation(record) {
      this.centers = [this.selectObj.lat, this.selectObj.lng]
      this.mapVisible = true
    },
    mapHandleCancel() {
      this.mapVisible = false
    },
    changeMap() {
      this.mapVisible = false
    },
    getTenData() {
      let par = {
        stationid: '1497',
        flag: '1',
      }
      getAction('/fgfws-factor-module/weather/weather/tendaydatabyid', par)
        .then((Res) => {
          this.tenData = Res.result ? Res.result : []
        })
        .catch((a) => {
          this.tenData = []
        })
    },
    listspage() {
      this.$parent.hideDEtail()
    },
    // 计算时间状态
    getTimeStatus(item, index) {
      const currentTime = new Date()
      const itemTime = new Date(item.dataTime)

      // 获取当前小时和天气项的小时
      const currentHour = currentTime.getHours()
      const itemHour = itemTime.getHours()

      // 检查是否为同一天
      const isSameDay = currentTime.toDateString() === itemTime.toDateString()

      // 如果是同一天且是当前小时，显示"现在"
      if (isSameDay && itemHour === currentHour) {
        return '现在'
      }
      // 如果显示时间在当前时间之前，显示"实况"
      else if (itemTime.getTime() < currentTime.getTime()) {
        return '实况'
      }
      // 如果显示时间在当前时间之后，显示"预报"
      else {
        return '预报'
      }
    },
    // 获取时间状态对应的CSS类
    getTimeStatusClass(item, index) {
      const status = this.getTimeStatus(item, index)
      switch (status) {
        case '实况':
          return 'status-actual'
        case '现在':
          return 'status-current'
        case '预报':
          return 'status-forecast'
        default:
          return ''
      }
    },
    initMap() {
      var customIcon = L.icon({
        iconUrl: require('./billboard.svg'),
        iconSize: [50, 50], // 图标尺寸
        iconAnchor: [16, 32], // 图标锚点
      })
      let that = this
      if (this.map) {
        this.map.removeLayer(this.marker)
        that.marker = L.marker([this.selectObj.lat, this.selectObj.lng], { icon: customIcon }).addTo(this.map)
        this.map.setView([this.selectObj.lat, this.selectObj.lng], 12)
        return
      }
      this.map = L.map('mapsme', {
        center: [this.selectObj.lat, this.selectObj.lng],
        zoom: 12,
        zoomControl: false,
        attributionControl: false,
      })
      // img_w img
      L.tileLayer(
        'http://t{s}.tianditu.gov.cn/vec_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=vec&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILECOL={x}&TILEROW={y}&TILEMATRIX={z}&tk=88f43917129aff96f871ac3fed279d7d',
        { subdomains: ['0', '1', '2', '3', '4', '5', '6', '7'] }
      ).addTo(this.map)
      L.tileLayer(
        'http://t{s}.tianditu.gov.cn/cia_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=cia&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILECOL={x}&TILEROW={y}&TILEMATRIX={z}&tk=88f43917129aff96f871ac3fed279d7d',
        { subdomains: ['0', '1', '2', '3', '4', '5', '6', '7'] }
      ).addTo(this.map)
      that.marker = L.marker([this.selectObj.lat, this.selectObj.lng], { icon: customIcon }).addTo(this.map)
      this.map.setView([this.selectObj.lat, this.selectObj.lng], 12)
    },
  },
}
</script>

<style scoped lang='less'>

.back-to-top {
  //display: none;
  position: fixed;
  bottom: 20px;
  right: 20px;
  background-color: #3498db;
  color: #fff;
  width: 50px;
  height: 50px;
  text-align: center;
  line-height: 50px;
  border-radius: 50%;
  box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2);
  cursor: pointer;
  transition: background-color 0.3s;
  z-index: 1000;
  cursor: pointer;
}

.back-to-top:hover {
  background-color: #2980b9;
}


.meDetail {
  padding: 13px 16px;

  &-hist {
    margin-top: 12px;
    width: 100%;
    height: 376px;
    padding: 10px 0;
    background: white;

    &-con {
      width: 100%;
      height: calc(100% - 45px);
    }

    &-top {
      height: 45px;
      padding: 0 23px;
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;

      > span:nth-child(1) {
        font-size: 20px;
        font-weight: 700;
      }
    }
  }

  &-weather {
    display: flex;
    justify-content: space-between;
    margin-top: 14px;

    &-r {
      width: 25%;
      height: 362px;
      display: flex;
      overflow: hidden;
      border-radius: 5px;
      justify-content: space-between;

      &-right {
        border-radius: 5px;
        background: white;
        width: 100%;
        height: 100%;
      }
    }

    &-l {
      width: calc(75% - 14px);
      height: 362px;

      .qxbot-tenWeather {
        border-radius: 5px;
        overflow: hidden;
        width: 100%;
        height: 362px;
        background-size: cover;
        position: relative;

        &-header {
          height: 47px;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: #fff;
          padding: 0 10px;
          margin-bottom: 13px;

          .left-box {

            display: flex;

            > div {
              cursor: pointer;
              display: flex;
              flex-direction: column;
              justify-content: center;
              align-items: center;
              width: 67px;
              height: 41px;
              color: rgba(0, 0, 0, 0.5);
              font-family: Microsoft YaHei;
              border-radius: 4px;
              font-size: 14px;
              line-height: 18px;
              padding: 2px 0px;
            }

            .actidiv {
              background: rgba(0, 82, 217, 1) !important;
              color: #fff;
            }
          }

          .right-box {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 123px;
            height: 35px;
            border-radius: 4px;
            background: rgba(0, 82, 217, 1);
            font-size: 14px;
            color: #fff;
            cursor: pointer;
            margin-left: 10px;
            transition: all 0.3s ease;

            &:hover {
              background: rgba(0, 82, 217, 0.7);
            }

            &.locating {
              background: rgba(0, 82, 217, 0.7);
              cursor: not-allowed;

              img {
                animation: rotate 1s linear infinite;
              }
            }

            img {
              width: 17px;
              height: 17px;
              margin-right: 2px;
            }
          }
        }

        &-content {
          width: 100%;
          height: 312px;
          overflow: hidden;
          display: flex;
          font-size: 15px;
          color: white;

          &-items {
            width: 100%;
            height: 312px;
            display: flex;
            justify-content: flex-start;
            overflow-x: auto;
            overflow-y: hidden;
            cursor: grab;
            user-select: none;
            scroll-behavior: smooth;
            padding: 0 60px;

            &:active {
              cursor: grabbing;
            }

            // 隐藏滚动条
            &::-webkit-scrollbar {
              width: 0;
              display: none;
            }

            &::-webkit-scrollbar-track {
              display: none;
            }

            &::-webkit-scrollbar-thumb {
              display: none;
            }

            // 兼容Firefox
            scrollbar-width: none;
            -ms-overflow-style: none;

            &-item {
              flex: 0 0 90px;
              height: 302px;
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: flex-start;
              background: #fff;
              border-radius: 5px;
              margin-right: 14px;

              .time {
                width: 100%;
                height: 20px;
                text-align: center;
                color: rgba(37, 37, 37, 0.5);
                font-family: Microsoft YaHei;
                font-size: 15px;
                font-weight: 400;
                line-height: 20px;
                margin-top: 12px;
              }

              .wd {
                line-height: 24px;
                font-family: Microsoft YaHei;
                font-size: 18px;
                color: rgba(37, 37, 37, 1);
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                margin-top: 24px;

                > img {
                  width: 24px;
                  height: 24px;
                  margin-bottom: 5px;
                }
              }

              .zt {
                width: 53px;
                height: 21px;
                line-height: 21px;
                font-size: 14px;
                color: #252525;
                text-align: center;
                border-radius: 3px;
                font-family: Microsoft YaHei;
                font-weight: 500;
                margin-top: 24px;

                // 根据状态显示不同颜色
                &.status-actual {
                  background: rgba(34, 197, 94, 0.2);
                  color: rgba(34, 197, 94, 1);
                }

                &.status-current {
                  background: rgba(45, 91, 255, 0.2);
                  color: rgba(45, 91, 255, 1);
                }

                &.status-forecast {
                  background: rgba(255, 135, 7, 0.2);
                  color: rgba(255, 135, 7, 1);
                }
              }

              .sd {
                width: 49px;
                height: 20px;
                font-family: Microsoft YaHei;
                font-size: 15px;
                font-weight: 400;
                line-height: 20px;
                color: rgba(37, 37, 37, 0.5);
                margin-top: 24px;
                display: flex;
                align-items: center;
                justify-content: center;

                > img {
                  width: 12px;
                  height: 16px;
                  margin-right: 6px;
                }
              }

              .fs {
                width: 49px;
                height: 20px;
                font-family: Microsoft YaHei;
                font-size: 15px;
                font-weight: 400;
                line-height: 20px;
                color: rgba(37, 37, 37, 0.5);
                margin-top: 24px;
                display: flex;
                align-items: center;
                justify-content: center;

                > img {
                  width: 14px;
                  height: 16.34px;
                  margin-right: 5px;
                }
              }

              .yl {
                width: 64px;
                height: 20px;
                font-family: Microsoft YaHei;
                font-size: 15px;
                font-weight: 400;
                line-height: 20px;
                color: rgba(37, 37, 37, 0.5);
                margin-top: 24px;
                display: flex;
                align-items: center;
                justify-content: center;

                > img {
                  width: 15px;
                  height: 19px;
                  margin-right: 4px;
                }
              }

            }

            &-item:last-child {
              margin-right: 0;
            }

            &-item-active {
              background: rgba(255, 255, 255, 0.9);
              border: 2px solid rgba(0, 82, 217, 1);
              transition: all 0.3s ease;
              position: relative;
            }
          }

          .leftBtn {
            width: 47px;
            height: 47px;
            position: absolute;
            left: 10px;
            top: 55%;
            transform: translateY(-50%);
            border-radius: 50%;
            cursor: pointer;
            transition: all 0.3s ease;

            &.disabled {
              opacity: 0.5;
              cursor: not-allowed;
            }

            img {
              width: 100%;
              height: 100%;
            }
          }

          .rightBtn {
            width: 47px;
            height: 47px;
            position: absolute;
            right: 10px;
            top: 55%;
            transform: translateY(-50%);
            cursor: pointer;
            transition: all 0.3s ease;
            border-radius: 50%;

            &.disabled {
              opacity: 0.5;
              cursor: not-allowed;
            }

            img {
              width: 100%;
              height: 100%;
            }
          }


          // &::-webkit-scrollbar {
          //   width: 0px;
          // }
          // &::-webkit-scrollbar-track {
          //   background: transparent;
          // }
          // &::-webkit-scrollbar-thumb {
          //   background: transparent;
          // }
        }
      }
    }
  }

  &-info {
    display: flex;
    height: 302px;
    justify-content: space-between;

    &-r2 {
      width: 27%;
      background: white;
      display: flex;
      justify-content: center;
      align-items: center;

      > .cirle {
        margin-top: -60px;
        width: 322px;
        height: 161px;
        background: url(./richu/cirle.svg);
        position: relative;

        > .quyu {
          position: absolute;
          left: 50%;
          font-size: 24px;
          font-weight: bold;
          display: flex;
          flex-direction: column;
          top: 50%;
          transform: translate(-50%, -50% + 10px);
        }

        > .sun {
          position: absolute;
        }

        > .richu {
          position: absolute;
          bottom: -70px;
          width: 40px;
          left: -20px;
          height: 70px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          font-size: 12px;
          color: #252525;

          > img {
            width: 28px;
          }
        }

        > .riluo {
          position: absolute;
          bottom: -70px;
          width: 40px;
          right: -20px;
          height: 70px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          font-size: 12px;
          color: #252525;

          > img {
            width: 28px;
          }
        }

        > .line {
          position: absolute;
          width: 120%;
          height: 2px;
          background: url(./richu/line.svg);
          left: -10%;
          bottom: 0px;
        }
      }
    }

    &-r {
      width: calc(46% - 28px);
      border-radius: 5px;
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;

      > div {
        width: calc(20% - 8px);
        height: calc(50% - 5px);
        background: white;
        border-radius: 5px;
        display: flex;
        padding-left: 15px;
        flex-direction: column;
        justify-content: center;

        > img {
          width: 28px;
          height: 28px;
        }

        > span:nth-child(2) {
          color: #949494;
          margin-top: 5px;
          font-size: 16px;
        }

        > span:nth-child(3) {
          color: #252525;
          font-weight: bold;
          font-size: 26px;
          line-height: 26px;

          > span {
            font-size: 20px;
          }
        }
      }

      > div:nth-child(n + 6) {
        margin-top: 10px;
      }
    }

    &-l {
      width: 27%;

      background: white;
      display: flex;
      justify-content: space-between;

      > div {
        border-radius: 5px;
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;

        > span:nth-child(1) {
          color: rgb(37, 37, 37);
          font-size: 36px;
          font-weight: bold;
        }

        > span:nth-child(2) {
          color: rgb(148, 148, 148);
          font-size: 20px;
        }
      }

      .level一 {
        background: rgb(255, 255, 255);
      }

      .level二 {
        background: rgb(92, 174, 249);

        > span:nth-child(1) {
          color: white;
          font-size: 36px;
          font-weight: bold;
        }

        > span:nth-child(2) {
          color: white;
          font-size: 20px;
        }
      }

      .level三 {
        background: rgb(249, 199, 79);

        > span:nth-child(1) {
          color: white;
          font-size: 36px;
          font-weight: bold;
        }

        > span:nth-child(2) {
          color: white;
          font-size: 20px;
        }
      }

      .level四 {
        background: rgb(243, 114, 44);

        > span:nth-child(1) {
          color: white;
          font-size: 36px;
          font-weight: bold;
        }

        > span:nth-child(2) {
          color: white;
          font-size: 20px;
        }
      }

      .level五 {
        background: rgb(254, 0, 0);

        > span:nth-child(1) {
          color: white;
          font-size: 36px;
          font-weight: bold;
        }

        > span:nth-child(2) {
          color: white;
          font-size: 20px;
        }
      }
    }
  }

  &-tit {
    margin-bottom: 12px;
    padding-left: 21px;
    border-radius: 5px;
    display: flex;
    cursor: pointer;
    color: #252525;
    font-size: 14px;
    font-weight: 500;
    align-items: center;
    height: 50px;
    background: white;
  }

  &-tits {
    margin-bottom: 12px;
    padding-left: 21px;
    border-radius: 5px;
    display: flex;
    color: #252525;
    font-size: 14px;
    font-weight: 500;
    align-items: center;
    height: 50px;
    background: white;

    > .infole {
      margin-right: 30px;
      line-height: 32px;

      > span:nth-child(1) {
        display: inline-block;
        color: #a6a6a6;
        font-size: 15px;
      }

      > span:nth-child(2) {
        margin-left: 10px;
        font-weight: 500;
        color: #252525;
        font-size: 15px;

        > img {
          cursor: pointer;
        }
      }
    }
  }
}

// 定位成功动画
@keyframes locateSuccess {
  0% {
    transform: scale(1);
    box-shadow: 0 0 0 0 rgba(45, 91, 255, 0.7);
  }
  50% {
    transform: scale(1.05);
    box-shadow: 0 0 0 10px rgba(45, 91, 255, 0.3);
  }
  100% {
    transform: scale(1);
    box-shadow: 0 0 0 0 rgba(45, 91, 255, 0);
  }
}

// 旋转动画
@keyframes rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>