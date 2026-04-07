<template>
  <div class="mydashboard">
    <div class="conten">
      <div style="width: 100%;height: 98%;padding: 1%;">
        <div style="display: flex;justify-content: space-between; height: 100%;width: 100%;">
          <div style="width: 29%; height: 100%;">
            <eharsds></eharsds>
          </div>
          <div style="width: 70%; height: 100%;justify-content: space-between;
				align-items: flex-start;
				flex-direction: column;
				display: flex;">
            <div style="height: 32%;background: #fff;width: 100%;overflow-y: hidden;">
              <rightTab></rightTab>
            </div>
            <div style="height: 32%;background: #fff; width: 100%;">
              <eHistogram></eHistogram>
            </div>
            <div style="height: 32%;background: #fff;width: 100%;display: flex;justify-content: space-between;">
              <div style="width: 49%;height: 100%;">
                <Illumination></Illumination>
              </div>
              <div style="width: 49%;height: 100%;">
                <Slope></Slope>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
// import Map from ''
import { getAction } from '@api/manage'
import eharsds from './compoent/eharsds.vue'
import rightTab from './compoent/rightTab.vue'
import eHistogram from './compoent/e-Histogram.vue'
import Illumination from './compoent/Illumination_experiment.vue'
import Slope from './compoent/Slope_experiment.vue'

export default {
  components: {
    eharsds,
    rightTab,
    eHistogram,
    Illumination,
    Slope
  },
  data() {
    return {
      visible: false,
    }
  },
  created() {
  },
  methods: {

  }
}
</script>
<style scoped lang="less"> .conten {
   width: 100%;
   height: calc(100vh - 59px);
   //  height: 100%;
   background-color: #E9F2FF;
   //  padding: 17px;
   //  padding-top: 87px;
 }


 .fl-sb {
   display: flex;
   justify-content: space-between;
 }



 @import '~@assets/less/common.less';

 .u-pic {
   width: 40px;
 }

 .table-page-search-wrapper {
   margin-top: 16px;
 }

 .chart-wrapper {
   height: 240px;
 }

 .fire-factor {
   padding: 13px 13px;
 }

 .btn-gray {
   background-color: #262F3E;
   border-color: #262F3E;
   color: #fff;
 }

 .btn-primary {
   background-color: #0052D9;
   border-color: #0052D9;
   color: #fff;
 }

 .ovefo {
   overflow: hidden;
   text-overflow: ellipsis;
   white-space: nowrap;
 }
</style>