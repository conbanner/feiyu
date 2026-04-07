<template>
  <div class="details_sty">
    <div class="details_stytitle">{{ alldata.name }}</div>
    <div class="detailcontent">
      <div>
        <img :src="alldata.url" alt="">
      </div>
      <div class="textwenben">
        <div v-html="alldata.warningDes" style="color:white">

        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      alldata: {}
    }
  },
  methods: {
    init(obj) {
      this.alldata = obj
    }
  }
}
</script>

<style scoped lang='less'>
.details_sty {
  position: fixed;
  right: 0;
  top: 60px;
  height: calc(100vh - 60px);
  width: 240px;
  background: rgba(38, 47, 62, .95);

  .textwenben {
    color: white;
    margin: 20px 0;
    height: calc(100vh - 266px);
    overflow: hidden;
    overflow-y: scroll;

    &::-webkit-scrollbar {
      width: 2px;
    }

    &::-webkit-scrollbar-track {
      background: transparent;
    }

    &::-webkit-scrollbar-thumb {
      background: #0052D9;
    }
  }

  .details_stytitle {
    background: linear-gradient(180.00deg, rgb(52, 66, 88), rgba(52, 66, 88, 0) 100%);
    height: 40px;
    font-size: 14px;
    color: white;
    display: flex;
    align-items: center;
    padding-left: 14px;
  }

  .detailcontent {
    padding: 0 20px;
  }
}</style>