<template>
  <div class="botttime">
    <div
      @mousedown.stop="mousedown"
      @mouseleave="mouseleave"
      @mousemove="mousemove"
      @mouseup="mouseup"
      ref="slide"
      id="slidfa"
      class="botttime-content"
    >
      <div class="latschild" style="display: flex; width: 100%; height: 100%">
        <template v-if="!dayStatus">
          <div v-for="(item, index) in hourlyData" :key="index" class="botttime-content-item">
            <div class="botttime-content-item-top">
              <div
                @click.stop="selectTime({ date: item.date, items })"
                v-for="(items, index) in item.hours"
                :key="index"
                :class="selectTimes.date == item.date && selectTimes.items == items ? 'yellowdiv' : ''"
              >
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
    selmenu:Number
  },
  watch: {
    '$parent.currentTime': {
      immediate: true,
      deep: true,
      handler(a,b){
        // if(a === this.selectDateTimestr){
        //   console.log('选择时间相同:'+a)
        //   return
        // }
        console.log('父页面map ,currentTime:'+a)
        // console.log('this.selectTimes:{}',a)
        let  selHourMin = moment(a).format('HH:mm')
        const targetTimes = new Set(['08:00', '12:00', '16:00','20:00']);
        let newSelectTime;
        if(targetTimes.has(selHourMin)){
          console.log('在范围内')
          newSelectTime = {
            date:moment(a).format('MM/DD'),
            items:moment(a).format('HH:mm'),
          }
        }else{
          console.log('不在范围内')
          newSelectTime = {
            date:moment(a).format('MM/DD'),
            items:moment(a).format('08:00'),
          }
        }
        this.selectTime(newSelectTime)
      }
    },
    '$parent.querParam': {
      immediate: true,
      deep: true,
      handler(news, olds) {
        // console.log('parent.querParam', news)
        this.hourlyData = []
        this.selectTimes = {
          date: moment().format('MM/DD'),
          items: moment().format('HH:00'),
        }
        this.getHourlyData()
        // switch (news.type) {
        //   case '1h':{
        //     this.getHourlyData(0);break;}
        //   case '3h':{
        //     this.getHourlyData(3,[0, 3, 6, 9, 12, 15, 18,21, 23]);break;}
        //   case '6h':{
        //     this.getHourlyData(3,[0, 6, 12, 18, 23]);break;}
        //   case '12h':{
        //     this.getHourlyData(3,[8, 20]);break;}
        //   case '24h':{
        //     this.getHourlyData(24, [8]);break;}
        //   case '48h':{
        //     this.getHourlyData(24, [8]);break;}
        //   case '72h':{
        //     this.getHourlyData(24, [8]);break;}
        //   default : {
        //     this.getHourlyData(0);}
        // }
      },
    },
  },
  data() {
    return {
      dayStatus: false,
      selectTimes: {},
      selectDateTimestr: '',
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
  mounted() {},
  created() {
    this.getHourlyData()
  },
  methods: {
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
      console.log('selectTime:'+JSON.stringify(obj))
      this.selectTimes = obj

      let year = moment().format('YYYY')
      let month = obj.date.replace(/\//g, '-')
      if(!this.dayStatus){
        console.log('111')
        this.selectDateTimestr = year + '-' + month + ' ' + obj.items + ':00'
       this.$parent.changeTimes(this.selectDateTimestr)
      }else{
        console.log('222')
        this.$parent.changeTimes(year + '-' + month )
      }
    },
    getHourlyData(num, steparr) {
      // console.log('getHourlyData:'+num+',步长:'+steparr)
      this.hourlyData = []
      const today = moment().startOf('day')
      let arr = [today]
      let arr1 = []
      arr.map((item) => {
        arr1.push({ date: moment(item).format('MM/DD'), hours: this.getHours(item) })
      })
      this.hourlyData = arr1
      return
      const yesterday = moment(today).add(-1, 'days')
      if (num == 1) {
        const tomorrow = moment(today).add(1, 'days')
        const tomorrows = moment(today).add(2, 'days')
        let arr = [yesterday, today, tomorrow,tomorrows]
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
          if (index == 0) {
            arr1.push({ date: moment(item).format('MM/DD'), hours: this.getHours(item) })
          } else if (index == 1) {
            let currentHours = moment().format('H')
            let hours = this.getHours(item)
            let start = hours.slice(0, currentHours * 1 + 1) //当前事件前面的按小时
            var result
            if (num == 24) {
              result = start
            } else {
              const index = steparr.findIndex((num) => num > currentHours) //找到比当前时间大的下标
              let arrmax = steparr.slice(index)
              result = [...start]
              arrmax.map((item) => {
                if (item <= 9) {
                  result.push('0' + item + ':00')
                } else {
                  result.push(item + ':00')
                }
              })
            }
            arr1.push({ date: moment(item).format('MM/DD'), hours: result })
          } else {
            arr1.push({ date: moment(item).format('MM/DD'), hours: this.getHours(item, steparr) })
          }
        })
        this.hourlyData = arr1
      }
      this.$nextTick(() => {
        let dom = this.$refs.slide
        let nowHour =  moment().format('HH')
      })
    },
    getHours(day, steparr) {
      const hours = ['08:00','12:00',"16:00","20:00"]
      // const hours = []
      // if (steparr) {
      //   steparr.map((item) => {
      //     if (item <= 9) {
      //       hours.push('0' + item + ':00')
      //     } else {
      //       hours.push(item + ':00')
      //     }
      //   })
      //   return hours
      // }
      // for (let i = 0; i < 24; i++) {
      //   const hour = moment(day).add(i, 'hours')
      //   hours.push(hour.format('HH:mm'))
      // }
      return hours
    },
  },
}
</script>
<style scoped lang='less'>
.botttime {
  height: 77px;
  padding: 5px 10px;
  width: 375px;
  position: absolute;
  z-index: 2;
  left: 1%;
  // transform: translateX(-50%);
  bottom: 50px;
  background: rgba(24, 24, 24, 0.75);
  &-content {
    width: 100%;
    height: 100%;
    white-space: nowrap; /* 防止文本换行 */
    overflow-x: auto; /* 横向滚动 */
    cursor: grab; /* 鼠标样式为抓取手型 */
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
        > div {
          height: 100%;
          padding: 0 28px;
          display: flex;
          border-radius: 5px;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          color: white;
          font-size: 14px;
          line-height: 14px;
          cursor: pointer;
          > div {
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
        > div {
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
          > div {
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
  > div {
    background: rgb(100, 182, 79) !important;
  }
}
</style>