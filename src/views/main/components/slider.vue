<template>
  <div class="sliderSty">
    <a-slider id="test" :min="0" :max="72"  :marks="marks" :default-value="24"  />
  </div>
</template>

<script>
export default {
  data(){
    return {
      marks:{
        '0':{
          style: {
            marginLeft: '13px',
          },
          label: '当前',
        },
        '24':'未来24小时',
        '48':'未来48小时',
        '72':{
          style: {
            marginLeft: '-34px',
          },
          label: '未来72小时',
        },
      }
    }
  }
}
</script>

<style lang="less" scoped>
  .sliderSty{
    position: fixed;
    bottom: 74px;
    left: 50%;
    padding: 0 20px 0 20px;
    transform: translateX(-50%);
    z-index: 3;
    width: 511px;
    height: 60px;
    background: rgba(38, 47, 62, 0.8);
    backdrop-filter: blur(20px);
    border-radius:5px;
    ::v-deep{
      .ant-slider-dot{
        display: none;
      }
      .ant-slider-track{
        background: white;
      }
      .ant-slider-rail{
        background: rgba(255, 255, 255, 0.2);
      }
      .ant-slider-mark-text{
        color: rgba(255, 255, 255, .35);
      }
      .ant-slider-mark-text-active{
        color: white;
      }
    }
  }
</style>