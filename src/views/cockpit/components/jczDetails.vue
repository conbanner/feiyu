<template>
<div class="jczStyle" :style="{left:pos.x+'px',top:pos.y+'px'}">
  <div class="jczStyle-header">
    <span>{{pos.name}} </span>
    <div :class="'level-'+jczDetail.dataFire">
      {{jczDetail.dataFire}}级
    </div>
  </div>
  <div class="jczStyle-tabs">
    <div>
      <img src="./deimg/wd.svg" alt="">
      <div class="jczname">温度</div>
      <div class="jcznum">{{ jczDetail.dataTemperature }}℃</div>
    </div>
    <div>
      <img src="./deimg/sd.svg" alt="">
      <div class="jczname">湿度</div>
      <div class="jcznum">{{ jczDetail.dataHumidity }}%</div>
    </div>
    <div>
      <img src="./deimg/yl.svg" alt="">
      <div class="jczname">雨量</div>
      <div class="jcznum">{{ jczDetail.dataRain }}</div>
    </div>
    <div>
      <img src="./deimg/fs.svg" alt="">
      <div class="jczname">风速</div>
      <div class="jcznum">{{ jczDetail.dataWindspeed }}m/s</div>
    </div>
    <div>
      <img src="./deimg/fx.svg" alt="">
      <div class="jczname">风向</div>
      <div class="jcznum">{{ jczDetail.dataWindirect }}</div>
    </div>
    <div>
      <img src="./deimg/qy.svg" alt="">
      <div class="jczname">气压</div>
      <div class="jcznum">{{ jczDetail.dataPressure }}</div>
    </div>
    <div>
      <img src="./deimg/wyr.svg" alt="">
      <div class="jczname">无雨日</div>
      <div class="jcznum">{{ jczDetail.dataNoraindays }}</div>
    </div>
    <div>
      <img src="./deimg/krw.svg" alt="">
      <div class="jczname">可燃物MC</div>
      <div class="jcznum">{{ jczDetail.dataFzz }}%</div>
    </div>
    
  </div>
  <div class="jczStyle-bot">
    <span>更新时间：{{jczDetail.Time}}</span>
  </div>
</div>
</template>
<script>
export default {
  data(){
    return{
      jczDetail:{},
      pos:{
        x:0,
        y:0,
        name:null,
      }
    }
  },
  methods:{
    init(obj,pos){
      this.jczDetail = obj
      this.pos = pos
    }
  }
}
</script>
<style scoped lang="less">
.jczStyle{
  position: fixed;
  z-index: 5;
  top: 50%;
  left: 50%;;
  width: 248px;
  height: 342px;
  border: 1px solid rgba(255, 255, 255, 0.1);
border-radius: 8px;
backdrop-filter: blur(15px);
background: rgba(25, 63, 140, 0.5);
padding: 10px 10px 0 10px;
&-bot{
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  width: 100%;
  height: 42px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, .5);
}
&-tabs{
  display: grid;
  grid-template-columns: 1fr 1fr 1fr; /* 两列平均分配可用空间 */
  grid-template-rows: 1fr 1fr 1fr;    /* 两行平均分配可用空间 */
  gap: 10px;
  height: calc(100% - 62px);
  >div{
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    >img{
      width: 20px;
    }
    >.jczname{
      font-size: 13px;
      color: rgba(255, 255, 255, 0.5);
    }
    >.jcznum{
      font-size: 14px;
      color: rgba(255, 255, 255, 1);
    }
  }
}
&-header{
  height: 20px;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: white;
  >div{
    width: 52px;
    height: 20px;
    border-radius: 100px;
    
    display: flex;
    justify-content: center;
    align-items: center;
    
  }
  >.level-一{
    background: white;
    color: black;
  }
  >.level-二{
    background: rgba(92, 210, 244, 1);
    color: black;
  }
  >.level-三{
    background: rgba(255, 234, 96, 1);
    color: black;
  }
  >.level-四{
    background: rgba(255, 173, 10, 1);
    color: white;
  }
  >.level-五{
    background: rgba(255, 53, 74, 1);
    color: white;
  }
}
}
</style>