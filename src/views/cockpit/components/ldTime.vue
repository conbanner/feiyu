<template>
  <div class="botttime">
    <div class="botttime-left">
      <img @click="setInterval(true)" v-if="!interval" src="../img/open.svg" alt="">
      <img @click="setInterval(false)" v-else src="../img/pause.svg" alt="">
    </div>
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
                @click.stop="selectTime(index1)"
                v-for="(items, index1) in item.hours"
                :key="index1"
                :class="selectTimesIndex == index1 ? 'yellowdiv' : ''"
              >
                <span>{{ items.time }}</span>
                <div :class="{ index:index1,selectTimesIndex } | oldDays"></div>
              </div>
            </div>
            <div class="botttime-content-item-bot">
              {{ item.date }}
            </div>
          </div>
        </template>

        <!-- <template v-else>
          <div v-for="(item, index) in hourlyData" :key="index" class="botttime-content-item bbs">
            <div class="botttime-content-item-tops">
              <div @click.stop="selectTime({ date: item })" :class="selectTimes.date == item ? 'yellowdiv' : ''">
                <span>{{ item }}</span>
                <div class="graydiv"></div>
              </div>
            </div>
          </div>
        </template> -->
      </div>
    </div>
  </div>
</template>

<script>
import moment from 'moment'

export default {
  props: {
    querParam: Object,
    currentTime:String
  },
  watch: {
  },
  data() {
    return {
      dataArr:[],
      selectTimesIndex:-1,
      setIntervals:null,
      interval:false,
      dayStatus: false,
      selectTimes: {
        date:null,
        time:null
      },
      hourlyData: [],
      isDown: false,
      startX: 0,
      scrollLeft: 1500,
    }
  },
  filters: {
    oldDays(obj) {
      if(obj.index==obj.selectTimesIndex){
        return 'greendiv'
      }
      return 'bluediv'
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
    // this.getHourlyData(1)
  },
  destroyed(){
    if(this.setIntervals){
      clearTimeout(this.setIntervals)
        this.interval = null
    }
    
  },
  methods: {
    initStatus(){
      this.$nextTick(() => {
        let dom = this.$refs.slide
        dom.scrollLeft = 0
      })
      this.interval = false
      if(this.setIntervals){
        clearTimeout(this.setIntervals)
          this.interval = null
      }
      this.selectTimesIndex = -1
    },
    setInterval(flag){
      this.interval = flag
      if(flag){
       this.setIntervals = setInterval(()=>{
           if (this.selectTimesIndex > this.dataArr.length) {
              this.selectTimesIndex = 0
              let dom = this.$refs.slide
              dom.scrollLeft = 0
            }
            this.selectTimesIndex=this.selectTimesIndex+1
            if(this.selectTimesIndex>=14){
              let dom = this.$refs.slide
              dom.scrollLeft = (this.selectTimesIndex-13)*65
            }
          this.$parent.chengLdTU(this.selectTimesIndex-1,this.selectTimesIndex)
        },1500)
      }else{
        clearTimeout(this.setIntervals)
        this.interval = null
      }
    },
    setDate(){
      this.selectTimes = {
            date:moment().format('MM/DD'),
            items:moment().format('HH:00'),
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
      
      this.$parent.chengLdTU(this.selectTimesIndex,obj)
      this.selectTimesIndex = obj
      //   let year = moment().format('YYYY')
      //   let month = this.selectTimes.date.replace(/\//g, '-')
      //   if(!this.dayStatus){
      //   this.$parent.changeTimes(year + '-' + month + ' ' + this.selectTimes.items + ':00')
      //   }else{
      //     this.$parent.changeTimes(year + '-' + month )
      //   }
    },
    getHourlyData(arr) {
      this.hourlyData = arr
      this.dataArr = arr[0].hours
      return
      const today = moment().startOf('day')
      const yesterday = moment(today).add(-1, 'days')
      if (num == 1) {
        const tomorrow = moment(today).add(1, 'days')
        let arr = [yesterday, today, tomorrow]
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
            arr1.push({ date: moment(item).format('MM/DD'), hours: Array.from(new Set(result)) })//去重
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
        const hour = moment(day).add(i, 'hours')
        hours.push(hour.format('HH:mm'))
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
  width: 85%;
  position: absolute;
  z-index: 2;
  left: 4.5%;;
  // transform: translateX(-50%);
  bottom: 172px;
  background: rgba(24, 24, 24, 0.75);
  backdrop-filter: blur(15px);
  display: flex;
  &-left{
    width: 70px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
  }
  &-content {
    width: calc(100% - 70px);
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
.greendiv {
  background: rgb(100, 182, 79);
}
.yellowdiv {
  > div {
    background: rgb(100, 182, 79) !important;
  }
}
</style>