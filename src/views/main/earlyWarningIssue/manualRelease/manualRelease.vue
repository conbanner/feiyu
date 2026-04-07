<template>
    <div class="marsfa">
        <a-tabs v-model="active" >
            <a-tab-pane key="1" tab="发布入口">
                <div class="tableDiv" v-if="active == 1">
                    <grade-prediction></grade-prediction>
                </div>
            </a-tab-pane>
            <a-tab-pane key="2" tab="历史发布">
                <div class="tableDiv" v-if="active == 2">
                    <historical-release ref="historical"></historical-release>
                </div>
            </a-tab-pane>
        </a-tabs>
    </div>
</template>

<script>
    import gradePrediction from './gradePrediction'
    import historicalRelease from './historicalRelease'
  export default {
    name: 'thresholdWarning',
    components:{
      gradePrediction,
      historicalRelease
    },
    data() {
      return {
        active:'1',
      };
    },
     watch:{
      $route: {
      immediate: true,
      handler(a, b) {
        if (a.params.childRoute) {
        this.active = '2'
        }
      },
    },
    },
    methods: {
      
    }
  }
</script>

<style scoped lang='less'>
    .marsfa {
        height: calc(100vh - 59px);
        .ant-tabs{
            height: 100%;
            width: 100%;
            .tableDiv{
                width: 100%;
                height: 100%;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            /*background: #fff;*/
            /deep/.ant-tabs-bar{
                margin: 0;
                background: #fff;
            }
            /deep/.ant-tabs-nav {
                margin-left: 20px;
                .ant-tabs-tab{
                    margin-right: 12px;
                    padding:12px 6px;
                    color: #191919;
                    font-size: 15px;
                }
                .ant-tabs-tab-active{
                    font-weight: bold;
                    text-shadow:inherit;
                }
                .ant-tabs-tab:hover{
                    color: #2575e6;
                }
            }
            /deep/.ant-tabs-content{
                height: calc(100% - 50px);
                background: #F3F4F7;
            }
        }

    }
</style>
