<template>
    <div class="mytab">
        <div class="tab-data" 
            v-for="(item, index) in mytabData"
            :key="index"
            :class="{'active': item === currentTab}"
            @click="handleTabClick(item)"
        >{{ item }}</div>
    </div>
</template>

<script>
 export default {
    // data() {
    //     return {
    //         // mytabData: ['历史数据', '实时数据'],
    //     }
    // },
    props: {
      currentTab: {
        type: String,
        default: ''
      },
      mytabData: {
        type: Array,
        default: () => []
      }
    },
    methods: {
      handleTabClick(item) {
        this.$emit('mytabClick', item)
      }
    },
 }
</script>

<style scoped lang='less'>
    @import '~@assets/less/common.less';
    .mytab {
      display: flex;
      color: #fff;
      margin-bottom: 20px;
      .tab-data {
        padding: 4px 8px;
        background: #BEDAFF;
        cursor: pointer;
        &.active {
            background: #0052D9;
        }
      }
  
    }
</style>