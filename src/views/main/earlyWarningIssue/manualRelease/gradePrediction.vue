<template>
    <div class="tableBoxStyle">
        <a-card :bordered="false">
            <a-tabs v-model="activeKey" @change="callback">
                <a-tab-pane key="1" tab="等级预报">
                    <djyb v-if="activeKey==1"></djyb>
                </a-tab-pane>
                <a-tab-pane key="2" tab="趋势预测">
                    <qsyc v-if="activeKey==2"></qsyc>
                </a-tab-pane>
                <a-tab-pane key="3" tab="预警信号">
                    <yjxh v-if="activeKey==3"></yjxh>
                </a-tab-pane>
            </a-tabs>
        </a-card>
    </div>
</template>

<script>
    import djyb from './djyb'
    import qsyc from './qsyc'
    import yjxh from './yjxh'
  export default {
    name: 'gradePrediction',
    components:{
      djyb,
      qsyc,
      yjxh
    },
    data() {
      return {
        activeKey:"1"
      }
    },
   
    methods: {
      callback(key) {
        console.log(key)
      },
    },
  }
</script>

<style scoped lang="less">
    @import '~@assets/less/common.less';
    .tableBoxStyle{
        height: calc(100% - 56px - 47px);
        width: calc(100% - 237px - 237px);
        box-shadow: 0px 4px 8px 0px rgba(24, 24, 24, 0.2);
        background: rgb(255, 255, 255);
        overflow: auto;
        .ant-card{
            height: 100%;
            width: 100%;
            /deep/.ant-card-body{
                height: 100%;
                width: 100%;
                padding: 0;
                .ant-tabs {
                    height: 100%;
                    width: 100%;
                }
            }
        }
        /deep/.ant-tabs-content{
            height: calc(100% - 50px);
            background: #fff!important;
        }

    }
</style>
