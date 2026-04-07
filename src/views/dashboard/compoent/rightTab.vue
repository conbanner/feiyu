<template>
  <a-card :bordered="false">
    <div class="" style="height: 100%;padding: 20px;">

      <div style="background-color: #fff !important;z-index: 999;" class="tetxclass">可燃物载量调查列表</div>
      <div style="border-top: 1px solid #006AFF;border-bottom: 1px solid #006AFF;padding: 4px 0;margin-top: 15px;">
        <a-row style="z-index: 999;background-color: #fff;">
          <a-col :span="2">样地名称</a-col>
          <a-col :span="2">区划</a-col>
          <a-col :span="2">海拔</a-col>
          <a-col :span="1">坡度</a-col>
          <a-col :span="1">坡向</a-col>
          <a-col :span="2">树种组成</a-col>
          <a-col :span="2">优势树种</a-col>
          <a-col :span="2">郁闭度</a-col>
          <a-col :span="2">平均树高</a-col>
          <a-col :span="2">平均胸径</a-col>
          <a-col :span="2">土壤类型</a-col>
          <a-col :span="2">土壤厚度</a-col>
          <a-col :span="2">土壤质地</a-col>
        </a-row>
      </div>
      <div style="height: 500px;overflow-y: hidden;margin-top: 15px;">
        <!-- //滚动运用的vue-seamless-scrol插件 -->
        <vue-seamless-scroll :data="datearr" :class-option="defaultOption" class="seamless-warp">
          <a-row v-for="(item, index) in datearr" :key="index">
            <a-col :span="2" style="padding: 0 2px;text-overflow: ellipsis;white-space: nowrap; overflow: hidden;">{{
              item.samplePlotNo }}</a-col>
            <a-col :span="2">{{ item.county }}</a-col>
            <a-col :span="2">{{ item.elevation }}</a-col>
            <a-col :span="1">{{ item.aspect }}</a-col>
            <a-col :span="1">{{ item.stationX }}</a-col>
            <a-col :span="2">{{ item.treeSpeciesComposition }}</a-col>
            <a-col :span="2">{{ item.dominantTreeSpecies }}</a-col>
            <a-col :span="2">{{ item.canopyDensity }}</a-col>
            <a-col :span="2">{{ item.averageTreeHeight }}</a-col>
            <a-col :span="2">{{ item.meanDbh }}</a-col>
            <a-col :span="2">{{ item.agrotype }}</a-col>
            <a-col :span="2">{{ item.thicknessOfSoil }}</a-col>
            <a-col :span="2">{{ item.soilTexture }}</a-col>
          </a-row>
        </vue-seamless-scroll>
      </div>
    </div>
  </a-card>
</template>

<script>

import { JeecgListMixin } from '@/mixins/JeecgListMixin'
import JDictSelectTag from '@/components/dict/JDictSelectTag'
import { getAction } from '@/api/manage'
export default {
  name: 'SysPositionList',
  mixins: [JeecgListMixin],
  components: {
    JDictSelectTag
  },
  data() {
    return {
      datearr: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,],
      description: '职务表管理页面',
      // 表头

      url: {
        list: '/fgfws-factor-module/testCombustibleMsg/testCombustibleMsg/list',
      },
      goodsType: '样地',

    }
  },
  mounted() {
    this.echarlis()
  },
  // 监听属性 类似于data概念
  computed: {
    defaultOption() {
      return {
        step: 0.3, // 数值越大速度滚动越快
        limitMoveNum: 2, // 开始无缝滚动的数据量 this.dataList.length
        hoverStop: true, // 是否开启鼠标悬停stop
        direction: 1, // 0向下 1向上 2向左 3向右
        openWatch: true, // 开启数据实时监控刷新dom
        singleHeight: 0, // 单步运动停止的高度(默认值0是无缝不停止的滚动) direction => 0/1
        singleWidth: 0, // 单步运动停止的宽度(默认值0是无缝不停止的滚动) direction => 2/3
        waitTime: 1000 // 单步运动停止的时间(默认值1000ms)
      }
    }

  },

  methods: {
    echarlis() {
      getAction(this.url.list).then(res => {
        this.datearr = res.result.records
      })
    }

  },
}
</script>
<style scoped>
.ant-card>>>.ant-card-body {
  /* border: 1px solid red; */
  padding: 0px
}

.tables ::v-deep .ant-table .ant-table-body.ant-table-thead {
  border: 1px solid red;
}

.tetxclass {
  color: rgb(38, 47, 62);
  font-family: PingFang SC;
  font-size: 18px;
  font-weight: 700;
  line-height: 28px;
  letter-spacing: 0px;
  text-align: left;
}

@import '~@assets/less/common.less'
</style>