<template>
  <div class="right-station">
    <div class="my-title">
      <div class="text">{{ rightStationData ? rightStationData.stationName1 : '' }}</div>
      <div class="img-wrapper">
        <img src="../img/circles.svg" alt="">
      </div>
    </div>
    <div class="my-content">
      <div class="title">
        <div class="text">温度</div>
        <div class="data">{{ rightStationContentData ? rightStationContentData.dataTemperature : '' }}℃</div>
      </div>
      <div class="title">
        <div class="text">湿度</div>
        <div class="data">{{ rightStationContentData ? rightStationContentData.dataHumidity : '' }}%</div>
      </div>
      <div class="title">
        <div class="text">风速</div>
        <div class="data">{{ rightStationContentData ? rightStationContentData.dataWindspeed : '' }}km/h</div>
      </div>
      <div class="title">
        <div class="text">风向</div>
        <div class="data">{{ rightStationContentData ? rightStationContentData.dataWindirect : '' }}</div>
      </div>
      <div class="title">
        <div class="text">气压</div>
        <div class="data">{{ rightStationContentData ? rightStationContentData.dataPressure : ''}}hpa</div>
      </div>
      <div class="update-time">
        <div class="text">更新时间</div>
        <div class="data">{{ rightStationContentData ? rightStationContentData.dataTime : ''}}</div>
      </div>
    </div>

    
  </div>
</template>
<script>
export default {
  name: 'rightstation',
  data() {
    return {
    }
  },
  props: {
    rightStationData: {
      type: Object,
      default: null,
    },
    rightStationContentData: {
      type: Object,
      default: () => {
        return {}
      }
    }
  },
  methods: {
  }
}
</script>

<style lang="less" scoped>
.right-station {
  display: flex;
  flex-direction: column;
  color: #fff;
  width: 225px;
  font-size: 12px;
  height: calc(100vh - 60px);
  position: fixed;
  top: 59px;
  right: 0px;
  z-index: 99;
  .my-title {
    display: flex;
    justify-content: space-between;
    background-color: #262F3E;
    font-size: 16px;
    padding: 16px;
  }
  .my-content {
    position: relative;
    padding: 32px 16px;
    flex: 1;
    background-image: 
      linear-gradient(to top, rgba(0, 82, 217, 0) 0%,rgb(0, 82, 217) 120.592%),
      url(../img/circle.svg);
    background-repeat: no-repeat;
    backdrop-filter: blur(42px);
    .title {
      margin-bottom: 32px;
      .text {
        font-size: 14px;
      }
      .data {
        font-size: 17px;
      }
    }
    .update-time {
      position: absolute;
      bottom: 64px;
      .data {
        font-size: 16px;
      }
    }
  }
}
</style>