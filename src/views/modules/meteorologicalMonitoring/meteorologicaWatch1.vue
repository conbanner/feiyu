<template>
    <div class="marsfa">
        <a-tabs default-active-key="1" @change="callback">
            <a-tab-pane key="1" tab="监测站点">
                <div class="tableDiv" v-if="active == 1">
                    <currentdata></currentdata>
                </div>
            </a-tab-pane>
            <a-tab-pane key="2" tab="气象观测点">
                <div class="tableDiv" v-if="active == 2">
                    <meteorologicalObservationPoint></meteorologicalObservationPoint>
                </div>
            </a-tab-pane>
        </a-tabs>
    </div>
</template>

<script>
    import currentdata from './compoent/currentdata'
    import meteorologicalObservationPoint from './compoent/meteorologicalObservationPoint'
    import { getAction, getFileAccessHttpUrl } from '@api/manage'
    import { DataFilterSelf } from '@/utils/util'
    import { DEPART, USER_CODE, ORGCODE } from '@/store/mutation-types'
    import Vue from 'vue'
  export default {
    name: 'meteorologicaWatch',
    components:{
      currentdata,
      meteorologicalObservationPoint
    },
    data() {
      return {
        active:1,
      };
    },
    created() {

    },
    methods: {
      callback(key) {
        this.active = key;
      },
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
                padding: 0px 18px 20px 10px;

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
