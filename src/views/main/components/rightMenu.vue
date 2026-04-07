<template>
  <div>
    <div v-if="activeId == 11 || activeId == 12 || activeId == 13">
      <div v-if="false" class="rightMenu">
        <div
          class="rightMenu-item"
          @click="changeLftnav(item)"
          :class="activeId == item.id ? 'itemacive' : ''"
          v-for="item in menu"
          :key="item.id"
        >
          <img :src="item.icon" :key="item.id" :title="item.name" />
        </div>
      </div>
      <div class="fxboard">
        <div class="lqqx" v-if="activeId == 11">
          <div class="lqqx-title">林区气象分析</div>
          <div class="lqqx-itemstitle1">气象因子</div>
          <div class="lqqx-content1">
            <span
              @click="qxyzChange(item)"
              :class="queryParams.qxyz.indexOf(item) >= 0 ? 'spanactive' : ''"
              v-for="(item, index) in qxyz"
              :key="index"
              >{{ item }}</span
            >
          </div>
          <div class="lqqx-itemstitle1">历史查询</div>
          <div class="lqqx-content1">
            <span
              @click="lscxChange(item)"
              :class="queryParams.lscx == item ? 'spanactive' : ''"
              v-for="(item, index) in lscx"
              :key="index"
              >{{ item }}</span
            >
            <div>
              <a-range-picker
                class="rangePicker"
                :allowClear="false"
                v-model="queryParams.lscxRange"
                valueFormat="YYYY-MM-DD"
                @change="onChange"
              />
            </div>
          </div>

          <div class="lqqx-itemstitle1">未来预测</div>
          <div class="lqqx-content1">
            <span
              @click="wlycChange(item)"
              :class="queryParams.wlyc == item ? 'spanactive' : ''"
              v-for="(item, index) in wlyc"
              :key="index"
              >{{ item }}</span
            >
            <div>
              <a-range-picker
                class="rangePicker"
                :allowClear="false"
                v-model="queryParams.wlycRange"
                valueFormat="YYYY-MM-DD"
                @change="onChanges"
              />
            </div>
          </div>
          <div  class="lqqx-btn">
            <div @click="qxSubmit()">查询</div>
            <div @click="qxSubmit(1)">重置</div>
          </div>
        </div>
        <div class="lqwh" v-if="activeId == 12">
          <div class="lqqx-title">林区物侯分析</div>
          <div class="lqqx-itemstitle1">物侯因子</div>
          <div class="lqqx-content1">
            <span
              class="wuhouspan"
              @click="wuhouqxyzChange(item)"
              :class="querywuHouParams.whyz.indexOf(item) >= 0 ? 'spanactive' : ''"
              v-for="(item, index) in whyz"
              :key="index"
              >{{ item }}</span
            >
          </div>
          <div class="lqqx-itemstitle1">历史查询</div>
          <div class="lqqx-content1">
            <span
              @click="lscxChangewuhou(item)"
              :class="querywuHouParams.lscx == item ? 'spanactive' : ''"
              v-for="(item, index) in whlscx"
              :key="index"
              >{{ item }}</span
            >
          </div>

          <div class="lqqx-itemstitle1">未来预测</div>
          <div class="lqqx-content1">
            <span
              @click="wlycChangewuhao(item)"
              :class="querywuHouParams.wlyc == item ? 'spanactive' : ''"
              v-for="(item, index) in wlyc"
              :key="index"
              >{{ item }}</span
            >
            <div>
              <a-range-picker
                class="rangePicker"
                :allowClear="false"
                v-model="querywuHouParams.wlycRange"
                valueFormat="YYYY-MM-DD"
                @change="onChangewuhou"
              />
            </div>
          </div>
          <div  class="lqqx-btn">
            <div @click="wuhouSubmit()">查询</div>
            <div @click="wuhouSubmit(1)">重置</div>
          </div>
        </div>
        <div class="rwyz" v-if="activeId == 13">
          <div class="lqqx-title">人为因子分析</div>
          <div class="lqqx-itemstitle1">用火行为分析</div>
          <div class="lqqx-content1">
            <span
              class="wuhouspan"
              @click="renweiqxyzChange(item)"
              :class="queryParamsrenwei.xwfx.indexOf(item) >= 0 ? 'spanactive' : ''"
              v-for="(item, index) in xwfx"
              :key="index"
              >{{ item }}</span
            >
          </div>
          <div class="lqqx-itemstitle1">人为活动分析</div>
          <div class="lqqx-content1">
            <span
              class="wuhouspan"
              @click="renweihdChange(item)"
              :class="queryParamsrenwei.hdfx.indexOf(item) >= 0 ? 'spanactive' : ''"
              v-for="(item, index) in hdfx"
              :key="index"
              >{{ item }}</span
            >
          </div>
          <div  class="lqqx-btn">
            <div @click="renweiSubmit()">查询</div>
            <div @click="renweiSubmit(1)">重置</div>
          </div>
        </div>
      </div>
    </div>
    <div v-if="activeId == 21 || activeId == 22 || activeId == 23 || activeId == 24">
       <div v-if="false" class="rightMenu">
        <div
          class="rightMenu-item"
          @click="changeLftnav(item)"
          :class="activeId == item.id ? 'itemacive' : ''"
          v-for="item in menuybyj"
          :key="item.id"
        >
          <img :src="item.icon" :key="item.id" :title="item.name" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getAction,postAction } from '../../../api/manage'
export default {
  data() {
    return {
      queryParamsrenwei: {
        //林区人为因子分析
        xwfx: [],
        hdfx: [],
      },
      querywuHouParams: {
        //林区武侯分析
        whyz: [],
        lscx: null,
        wlyc: null,
        wlycRange: [],
      },
      queryParams: {
        //林区气象分析
        qxyz: [],
        lscx: null,
        lscxRange: [],
        wlyc: null,
        wlycRange: [],
      },
      activeId: null,
      menu: [
        { id: 11, name: '林区气象分析', icon: require('../img/lqqx.svg') },
        { id: 12, name: '林区物侯分析', icon: require('../img/lqwh.svg') },
        { id: 13, name: '人为因子分析', icon: require('../img/rwyz.svg') },
      ],
      menuybyj: [
        { id: 21, name: '阈值预警', icon: require('../img/fzyj.svg') },
        { id: 22, name: '趋势预测', icon: require('../img/qsyc.svg') },
        { id: 23, name: '等级预报 ', icon: require('../img/djyb.svg') },
        { id: 24, name: '预警信号', icon: require('../img/yjxh.svg') },
      ],
      whlscx: ['2023年', '2022年', '2021年'],
      lscx: ['1小时', '2小时', '3小时'],
      wlyc: ['1小时', '2小时', '3小时'],
      qxyz: ['温度', '湿度', '风速', '风向', '雨量', '气压'],
      whyz: ['土壤', '可燃物含水率', '可燃物载量'],
      xwfx: ['天然火源', '生产性用火', '非生产性用火', '设备设施起火', '故意放火纵火 ', '其他原因'],
      hdfx: ['春耕', '秋收', '其他', '重大活动'],
    }
  },
  created(){
  },
  methods: {
    qxSubmit(num) {
      if(num==1){
        this.queryParams = {
        //林区气象分析
          qxyz: [],
          lscx: null,
          lscxRange: [],
          wlyc: null,
          wlycRange: [],
        }
        this.$parent.resetGraph('气象')
        return
      }
      let par = JSON.parse(JSON.stringify(this.queryParams))
      if(par.lscxRange){
        par.lscxStart = par.lscxRange[0]
        par.lscxEnd = par.lscxRange[1]
      }
      if(par.wlycRange){
        par.wlycStart = par.wlycRange[0]
        par.wlycEnd = par.wlycRange[1]
      }
      if(par.qxyz){
        par.qxyz = String(par.qxyz)
      }
      delete par.lscxRange
      delete par.wlycRange
      getAction('/fgfws-factor-module/txDataHourCq/txDataHourCq/qxfx',par).then(res=>{
        console.log(res)
        this.$parent.addqixiang(res.result)
      })
      console.log(this.queryParams)
    },
    wuhouSubmit(num) {
      if(num==1){
        this.querywuHouParams = {
          //林区武侯分析
          whyz: [],
          lscx: null,
          wlyc: null,
          wlycRange: [],
        }
        this.$parent.resetGraph('物候')
        return
      }
      console.log(this.querywuHouParams)
    },
    renweiSubmit(num) {
      if(num==1){
        this.queryParamsrenwei= {
          //林区人为因子分析
          xwfx: [],
          hdfx: [],
        }
        this.$parent.resetGraph('人为')
        return
      }
      postAction('/fgfws-factor-module/pa/fireAlarm/fireAlarm/list',this.queryParamsrenwei).then(res=>{
        this.$parent.datamap('人为因子分析',res.result)
      })
      console.log(this.queryParamsrenwei)
    },
    onChangewuhou() {
      this.querywuHouParams.wlyc = null
    },
    onChange(a, b, c) {
      this.queryParams.lscx = null
    },
    onChanges(a, b, c) {
      this.queryParams.wlyc = null
    },
    qxyzChange(item) {
      let flag = this.queryParams.qxyz.indexOf(item)
      if (flag >= 0) {
        this.queryParams.qxyz.splice(flag, 1)
      } else {
        this.queryParams.qxyz.push(item)
      }
    },
    renweiqxyzChange(item) {
      let flag = this.queryParamsrenwei.xwfx.indexOf(item)
      if (flag >= 0) {
        this.queryParamsrenwei.xwfx.splice(flag, 1)
      } else {
        this.queryParamsrenwei.xwfx.push(item)
      }
    },
    renweihdChange(item) {
      let flag = this.queryParamsrenwei.hdfx.indexOf(item)
      if (flag >= 0) {
        this.queryParamsrenwei.hdfx.splice(flag, 1)
      } else {
        this.queryParamsrenwei.hdfx.push(item)
      }
    },
    wuhouqxyzChange(item) {
      let flag = this.querywuHouParams.whyz.indexOf(item)
      if (flag >= 0) {
        this.querywuHouParams.whyz.splice(flag, 1)
      } else {
        this.querywuHouParams.whyz.push(item)
      }
    },
    lscxChangewuhou(item) {
      if (this.querywuHouParams.lscx == item) {
        this.querywuHouParams.lscx = null
        return
      }
      this.querywuHouParams.lscx = item
    },
    lscxChange(item) {
      this.queryParams.lscxRange = null
      if (this.queryParams.lscx == item) {
        this.queryParams.lscx = null
        return
      }
      this.queryParams.lscx = item
    },
    wlycChangewuhao(item) {
      this.querywuHouParams.wlycRange = null
      if (this.querywuHouParams.wlyc == item) {
        this.querywuHouParams.wlyc = null
        return
      }
      this.querywuHouParams.wlyc = item
    },
    wlycChange(item) {
      this.queryParams.wlycRange = null
      if (this.queryParams.wlyc == item) {
        this.queryParams.wlyc = null
        return
      }
      this.queryParams.wlyc = item
    },

    chengeMenu(id) {
      this.activeId = id
    },
    changeLftnav(item) {
      if (item.id == this.activeId) {
        this.activeId = null
        this.$emit('changRnav', { id: null }, 2)
      } else {
        this.activeId = item.id
        this.$emit('changRnav', item, 2)
      }
    },
  },
}
</script>

<style scoped lang='less'>
.rightMenu {
  position: fixed;
  top: 59px;
  right: 0;
  z-index: 2;
  background: rgb(38, 47, 62);
  width: 55px;
  height: calc(100vw - 59px);
  .itemacive {
    background: rgb(0, 82, 217);
    border: 1px solid rgb(0, 82, 217);
  }
  &-item {
    cursor: pointer;
    width: 55px;
    height: 55px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}
.fxboard {
  position: fixed;
  right: 0px;
  top: 59px;
  z-index: 4;
  background: rgba(38, 47, 62, 0.95);
  height: calc(100vw - 59px);
  .lqqx {
    width: 240px;
    &-title {
      height: 55px;
      display: flex;
      align-items: center;
      padding-left: 10px;
      border-left: 4px solid #0052d9;
      color: rgb(255, 255, 255);
      font-size: 16px;
      font-weight: bold;
    }
    &-itemstitle1 {
      height: 40px;
      display: flex;
      align-items: center;
      padding-left: 14px;
      font-size: 14px;
      color: white;
      background: linear-gradient(180deg, rgb(52, 66, 88), rgba(52, 66, 88, 0) 100%);
    }
    &-content1 {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      padding: 4px 12px 24px 12px;
      > span {
        cursor: pointer;
        margin: 10px 0;
        color: rgb(134, 144, 156);
        display: flex;
        width: 64px;
        // padding: 0 18px;
        height: 32px;
        justify-content: center;
        align-items: center;
        background: rgba(78, 89, 105, 0.1);
        border: 1px solid rgb(78, 89, 105);
        border-radius: 3px;
      }
      .wuhouspan {
        width: auto;
        padding: 0 10px;
      }
      > .spanactive {
        color: white;
        background: rgb(0, 82, 217);
        border: 1px solid rgb(0, 82, 217);
      }
    }
    &-btn {
      margin: 0 auto;
      cursor: pointer;
      display: flex;
      justify-content: center;
      align-items: center;
      >div{
        display: flex;
        justify-content: center;
        align-items: center;
        color: white;
        font-size: 13px;
        background: rgb(0, 82, 217);
        height: 35px;
        width: 66px;
        margin: 0 10px;
        width: 66px;
      }
    }
  }
  .lqwh {
    width: 240px;
  }
  .rwyz {
    width: 240px;
  }
}
</style>