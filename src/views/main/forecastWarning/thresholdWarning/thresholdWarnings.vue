<template>
    <div class="marsfa">
        <a-tabs default-active-key="1" >
            <a-tab-pane key="1" tab="阈值通知">

                <!-- <threshold-notification></threshold-notification> -->
            </a-tab-pane>
            <a-tab-pane key="2" tab="阈值设置">
                <div class="tableDiv">
                    <threshold-setting></threshold-setting>
                </div>

            </a-tab-pane>
            <a-tab-pane key="3" tab="历史记录">
                <div class="tableDiv">
                    <threshold-history></threshold-history>
                </div>
            </a-tab-pane>
        </a-tabs>
    </div>
</template>

<script>
    // import thresholdNotification from './thresholdNotification'
    import thresholdSetting from './thresholdSetting'
    import thresholdHistory from './thresholdHistory'
  export default {
    name: 'thresholdWarning',
    components:{
    //   thresholdNotification,
      thresholdSetting,
      thresholdHistory
    },
    data() {
      return {};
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
