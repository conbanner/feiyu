<template>
  <div class="botttime">
    <div @mousedown.stop="mousedown" @mouseleave="mouseleave" @mousemove="mousemove" @mouseup="mouseup" ref="slide"
      id="slidfa" class="botttime-content">
      <div class="latschild" style="display: flex; width: 100%; height: 100%">
        <template v-if="!dayStatus">
          <div v-for="(item, index) in hourlyData" :key="index" class="botttime-content-item">
            <div class="botttime-content-item-top">
              <div @click.stop="selectTime({ date: item.date, items })" v-for="(items, index) in item.hours" :key="index"
                :class="selectTimes.date == item.date && selectTimes.items == items ? 'yellowdiv' : ''">
                <span>{{ items }}</span>
                <div :class="{ date: item.date, items } | oldDays"></div>
              </div>
            </div>
            <div class="botttime-content-item-bot">
              {{ item.date }}
            </div>
          </div>
        </template>

        <template v-else>
          <div v-for="(item, index) in hourlyData" :key="index" class="botttime-content-item bbs">
            <div class="botttime-content-item-tops">
              <div @click.stop="selectTime({ date: item })" :class="selectTimes.date == item ? 'yellowdiv' : ''">
                <span>{{ item }}</span>
                <div class="graydiv"></div>
              </div>
            </div>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<script>
import moment from 'moment'

export default {
  props: {
    querParam: Object,
    currentTime: String,
    selMenu: Object
  },
  watch: {
    '$parent.currentTime': {
      immediate: true,
      deep: true,
      handler(a, b) {
        console.log(a)
        if (this.querParam.timeType == '最高' || this.querParam.timeType == '最低') {
          this.selectTimes = {
            date: moment(a).format('MM/DD'),
          }
        } else {
          this.selectTimes = {
            date: moment(a).format('MM/DD'),
            items: moment(a).format('HH:00'),
          }
        }
      }
    },
    '$parent.querParam': {
      immediate: true,
      deep: true,
      handler(news, olds) {
        console.log(news, olds)
        this.hourlyData = []
        
          this.selectTimes = {
          date: moment(this.currentTime).format('MM/DD'),
          items: moment(this.currentTime).format('HH:00'),
        }
        

        this.dayStatus = false
        let arr = ['日最高', '日最低', '最高', '最低', '日最大风速', '最大风速']
        if (arr.includes(news.timeType)) {
          this.dayStatus = true
        }
        if (news.timeType == '最高' || news.timeType == '最低') {
          // 获取当前日期
          const currentDate = moment()

          // 获取当前日期的前一天、前两天和前三天
          const oneDayAgo = currentDate.clone().subtract(1, 'days').format('MM/DD')
          const twoDaysAgo = currentDate.clone().subtract(2, 'days').format('MM/DD')
          const threeDaysAgo = currentDate.clone().subtract(3, 'days').format('MM/DD')

          // 获取当前日期的后三天
          const oneDayLater = currentDate.clone().add(1, 'days').format('MM/DD')
          const twoDaysLater = currentDate.clone().add(2, 'days').format('MM/DD')
          const threeDaysLater = currentDate.clone().add(3, 'days').format('MM/DD')
          this.hourlyData = [
            threeDaysAgo,
            twoDaysAgo,
            oneDayAgo,
            currentDate.format('MM/DD'),
            oneDayLater,
            twoDaysLater,
            threeDaysLater,
          ]
        }
        if (this.selMenu.name == '降水' || this.selMenu.name == '辐射') {
          if (news.timeType == '1') {
            this.getHourlyData(1)
          }
          if (news.timeType == '3') {
            this.getHourlyData(3, [2, 5, 8, 11, 14, 17, 20, 23])
          }
          if (news.timeType == '6') {
            this.getHourlyData(6, [0, 6, 12, 18, 23])
          }
          if (news.timeType == '12') {
            this.getHourlyData(12, [8, 20])
          }
          if (news.timeType == '24') {
            this.getHourlyData(24, [8])
          }
          if (news.timeType == '48') {
            this.getHourlyData(24, [8])
          }
          if (news.timeType == '72') {
            this.getHourlyData(24, [8])
          }

        } else if (this.selMenu.name == '无雨日' || this.selMenu.name == '可燃物(MC)' || this.selMenu.name == '等级预报' || this.selMenu.name == '预警信号' || this.selMenu.name == '风力') {
          this.getHourlyData(1)
        } else {
          if (this.querParam.timeType == 1) {
            this.getHourlyData(1)
          }
        }

        // if(news.type=='最高'||news.type=='最低'||news.type=='最大风速'){
        //   let start = news.date[0]
        //   let end = news.date[1]
        //   let currentDate = moment(start);
        //   let datearr = []
        //   while (currentDate <= moment(end)) {
        //     datearr.push(currentDate.format('MM/DD'));
        //     currentDate = currentDate.add(1, 'day');
        //   }
        //   this.selectTimes = {}
        //   this.hourlyData = datearr
        // }
      },
    },
  },
  data() {
    return {
      dayStatus: false,
      selectTimes: {
        date: null,
        item: null
      },
      hourlyData: [],
      isDown: false,
      startX: 0,
      scrollLeft: 1500,
    }
  },
  filters: {
    oldDays(obj) {
      const date1 = new Date(obj.date + ' ' + obj.items).format('MM/dd HH') + ':00'
      const date2 = new Date().format('MM/dd HH') + ':00'
      if (date1 < date2) {
        // console.log('给定的日期和时间是过去的时间')
        return 'bluediv'
      } else if (date1 > date2) {
        // console.log('给定的日期和时间是未来的时间')
        return 'graydiv'
      } else {
        return 'bluediv'
        // console.log('给定的日期和时间是当前时间')
      }
    },
  },
  mounted() { },
  created() {
    // this.getHourlyData(1)
  },
  methods: {
    setDate() {
      this.selectTimes = {
        date: moment().format('MM/DD'),
        items: moment().format('HH:00'),
      }
    },
    mousedown(e) {
      let dom = this.$refs.slide
      this.isDown = true
      this.startX = e.pageX - dom.offsetLeft
      this.scrollLeft = dom.scrollLeft
      dom.style.cursor = 'grabbing' // 鼠标样式为抓取中
    },
    mouseleave(e) {
      let dom = this.$refs.slide
      this.isDown = false
      dom.style.cursor = 'grab' // 恢复鼠标样式为抓取手型
    },
    mouseup(e) {
      let dom = this.$refs.slide
      this.isDown = false

      dom.style.cursor = 'grab' // 恢复鼠标样式为抓取手型
    },
    mousemove(e) {
      let dom = this.$refs.slide
      if (!this.isDown) return
      e.preventDefault()
      const x = e.pageX - dom.offsetLeft
      const walk = (x - this.startX) * 2 // 控制拖动速度
      dom.scrollLeft = this.scrollLeft - walk
    },
    selectTime(obj) {
      if (obj) {
        this.selectTimes = obj
      }
      console.log(this.selectTimes, '点击')
      let year = moment().format('YYYY')
      let month = this.selectTimes.date.replace(/\//g, '-')
      if (!this.dayStatus) {
        this.$parent.changeTimes(year + '-' + month + ' ' + this.selectTimes.items + ':00')
      } else {
        this.$parent.changeTimes(year + '-' + month)
      }
    },
    getHourlyData(num, steparr) {
      this.hourlyData = []
      const today = moment().startOf('day')
      const yesterday = moment(today).add(-1, 'days')
      if (num == 1) {
        const tomorrow = moment(today).add(1, 'days')
        let arr = []
        if(this.selMenu.id==11){
          arr = [today]
        }else{
          arr = [yesterday, today, tomorrow]
        }
         
        let arr1 = []
        arr.map((item) => {
          arr1.push({ date: moment(item).format('MM/DD'), hours: this.getHours(item) })
        })
        this.hourlyData = arr1
      }
      if (num != 1) {
        let arr = [yesterday, today]
        let arr1 = []
        for (var i = 1; i < 5; i++) {
          arr.push(moment(today).add(i, 'days'))
        }
        arr.map((item, index) => {
          if (index == 0 || index == 1) {
            arr1.push({ date: moment(item).format('MM/DD'), hours: this.getHours(item) })
            //今天及明天之前按着每小时显示
            // } else if (index == 1) {
            //   let currentHours = moment().format('H')
            //   let hours = this.getHours(item)
            //   let start = hours.slice(0, currentHours * 1 + 1) //当前事件前面的按小时
            //   var result
            //   if (num == 24) {
            //     result = start
            //   } else {
            //     const index = steparr.findIndex((num) => num > currentHours) //找到比当前时间大的下标
            //     let arrmax = steparr.slice(index)
            //     result = [...start]
            //     arrmax.map((item) => {
            //       if (item <= 9) {
            //         result.push('0' + item + ':00')
            //       } else {
            //         result.push(item + ':00')
            //       }
            //     })
            //   }
            //   arr1.push({ date: moment(item).format('MM/DD'), hours: Array.from(new Set(result)) })//去重
          } else {
            arr1.push({ date: moment(item).format('MM/DD'), hours: this.getHours(item, steparr) })
          }
        })
        this.hourlyData = arr1
      }
      this.$nextTick(() => {
        let dom = this.$refs.slide
        dom.scrollLeft = 24 * 65
      })
    },
    getHours(day, steparr) {
      const hours = []
      if (steparr) {
        steparr.map((item) => {
          if (item <= 9) {
            hours.push('0' + item + ':00')
          } else {
            hours.push(item + ':00')
          }
        })
        return hours
      }
      for (let i = 0; i < 24; i++) {
        if (this.selMenu.id == 11) {
          const hour = moment(day).add(i, 'hours')
          if (hour.format('YYYY/MM/DD') == moment().format('YYYY/MM/DD')) {
            const targetTime = moment(hour.format('YYYY/MM/DD HH') + ':00');
            const now = moment(moment().format('YYYY/MM/DD HH') + ':00');

            if (targetTime.isAfter(now)) {
              console.log('当前时间之后（未来）');
            } else if (targetTime.isBefore(now)) {
              hours.push(hour.format('HH:mm'))
            } else {
              if(this.selMenu.id==11){
              hours.push(hour.format('HH:mm'))

              }
            }
          }

        } else {
          const hour = moment(day).add(i, 'hours')
          hours.push(hour.format('HH:mm'))
        }

      }
      return hours
    },
  },
}
</script>
<style scoped lang='less'>
.botttime {
  height: 77px;
  padding: 5px 10px;
  max-width: 85%;
  position: absolute;
  z-index: 2;
  left: 4.5%;
  ;
  // transform: translateX(-50%);
  bottom: 172px;
  background: rgba(24, 24, 24, 0.75);
  backdrop-filter: blur(15px);

  &-content {
    width: 100%;
    height: 100%;
    white-space: nowrap;
    /* 防止文本换行 */
    overflow-x: auto;
    /* 横向滚动 */
    cursor: grab;
    /* 鼠标样式为抓取手型 */
    user-select: none;

    &::-webkit-scrollbar {
      display: none;
    }

    &-item {
      height: 100%;
      border-right: 2px solid rgba(255, 255, 255, 0.2);

      &-top {
        display: flex;
        height: 37px;
        align-items: center;

        >div {
          height: 100%;
          padding: 0 16px;
          display: flex;
          border-radius: 5px;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          color: white;
          font-size: 14px;
          line-height: 14px;
          cursor: pointer;

          >div {
            width: 33px;
            margin-top: 4px;
            height: 5px;
            border-radius: 100px;
          }

          &:hover {
            background: rgba(255, 255, 255, 0.1);
          }
        }
      }

      &-tops {
        width: 87px;
        display: flex;
        height: 100%;
        margin: 0 64px;
        align-items: center;

        >div {
          height: 100%;
          padding: 0 16px;
          display: flex;
          border-radius: 5px;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          color: white;
          font-size: 14px;
          line-height: 14px;
          cursor: pointer;

          >div {
            width: 33px;
            margin-top: 10px;
            height: 5px;
            border-radius: 100px;
          }

          &:hover {
            background: rgba(255, 255, 255, 0.1);
          }
        }
      }

      &-bot {
        height: 30px;
        display: flex;
        justify-content: center;
        align-items: center;
        color: white;
      }
    }

    .bbs {
      border-right: none;
    }
  }
}

.latschild {
  > :last-child {
    border-right: none;
  }
}

.bluediv {
  background: rgb(35, 114, 176);
}

.graydiv {
  background: rgba(255, 255, 255, 0.2);
}

.yellowdiv {
  >div {
    background: rgb(100, 182, 79) !important;
  }
}
</style>