<template>
    <div class="fire">
        <div class="fire-header">
            <a-range-picker
                    format="YYYY-MM"
                    v-model="valuess"
                    :placeholder="['开始年份月份', '结束年份月份']"
                    @change="dateChange"
            />
            <span style="float: left; overflow: hidden;margin-left: 11px;" class="table-page-search-submitButtons">
                <a-button type="primary"  icon="search" @click="searchBtn()">查询</a-button>
                <a-button style="margin-left:10px;background: rgb(24, 24, 24);color: rgb(255, 255, 255);border: 0" type="primary"  @click="rerlut()">重置</a-button>
            </span>
        </div>
        <div class="fire-box">
            <div class="fire-box-l">
                <div class="fire-box-header">
                    <div class="fire-box-header-name">区域响应总数</div>
                    <div class="fire-box-header-time">2024年度</div>
                </div>
                <div class="fire-box-l-body">
                    <div class="fire-box-l-body-box">
                        <img src="../img/qyxyzs_icon.svg" class="fire-box-l-body-box-img"/>
                        <div class="fire-box-l-body-box-num">{{statisticsTotalNum}}</div>
                        <div class="fire-box-l-body-box-name">件</div>
                    </div>
                </div>
            </div>
            <div class="fire-box-r">
                <div class="fire-box-r-l">
                    <div class="fire-box-header">
                        <div class="fire-box-header-name">区域响应统计TOP5</div>
                        <div class="fire-box-header-time">单位：条</div>
                    </div>
                    <div class="fire-box-r-body">
                        <qyxytjtop5 :qyxyTop5Data="statisticsTopData" idnum="qyxyTop5"></qyxytjtop5>
                    </div>
                </div>
                <div class="fire-box-r-r">
                    <div class="fire-box-header">
                        <div class="fire-box-header-name">响应类型统计</div>
                        <div class="fire-box-header-time">单位：条</div>
                    </div>
                    <div class="fire-box-r-body">
                        <xylxtj :xylxtjData="xylxtjData" idnum="xylxtj"></xylxtj>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
  import { getAction } from '@/api/manage'
  import Vue from 'vue'
  import { USER_FIRELABEL, ACCESS_TOKEN, USER_INFO, ROLELIST, USER_ID, USER_CODE, LAT_LNG } from '@/store/mutation-types'
  import moment from 'moment';
  import qyxytjtop5 from './qyxytjtop5'
  import xylxtj from './xylxtj'
  export default {
    components: {
      qyxytjtop5,
      xylxtj
    },
    data() {
      return {
        moment,
        dateFormat: 'YYYY-MM',
        sysOrgCode: Vue.ls.get(USER_INFO).orgCode,
        params:{
          endTime:null,
          startTime:null
        },
        statisticsTotalNum:0,
        statisticsTopData:[],
        xylxtjData:[],
        valuess:[]
      }
    },
    created() {
        this.getStatisticsTotal()
        this.getStatisticsTop()
        this.getStatisticsType()
    },
    methods: {
      searchBtn(){
        this.getStatisticsTotal()
        this.getStatisticsTop()
        this.getStatisticsType()
      },
      rerlut(){
        this.params = {
          endTime:null,
          startTime:null
        };
        this.valuess = [];
        this.searchBtn()
      },
      getStatisticsTotal() {
        getAction('/fgfws-factor-module/responseReport/statisticsTotal', this.params).then((res) => {
          this.statisticsTotalNum = res.result ? res.result : 0
        })
      },
      dateChange(value){
        this.params.startTime = moment(value[0]._d).format("YYYY-MM");
        this.params.endTime = moment(value[1]._d).format("YYYY-MM")
      },
      getStatisticsType() {
        getAction('/fgfws-factor-module/responseReport/statisticsType', this.params).then((res) => {
          let obj = {
            label: [],
            value: [],
          }
          res.result.map((item) => {
            obj.label.push(item.responseType)
            obj.value.push(item.responseNum)
          })
          this.xylxtjData = obj
        })
      },
      getStatisticsTop() {
        getAction('/fgfws-factor-module/responseReport/statisticsTop', this.params).then((res) => {
          let obj = {
            label: [],
            value: [],
          }
          res.result.map((item) => {
            obj.label.push(item.departName)
            obj.value.push(item.reportNum)
          })
          this.statisticsTopData = obj
        })
      },
    },
  }
</script>

<style scoped lang='less'>
    .fire {
        height: 485px;
        margin-bottom: 9px;
        width: 100%;
        .fire-header{
            padding: 0px 17px;
            height: 50px;
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: flex-start;
            margin-bottom: 10px;
            background: #fff;
        }
        .fire-box{
            height: 425px;
            width: 100%;
            display: flex;
            .fire-box-header{
                height: 85px;
                width: 100%;
                border-bottom: 2px solid rgb(240, 240, 240);
                padding-left: 33px;
                padding-top: 28px;
                .fire-box-header-name{
                    color: rgb(0, 0, 0);
                    font-size: 20px;
                    font-weight: 600;
                    line-height: 24px;
                    letter-spacing: 0%;
                    text-align: left;
                }
                .fire-box-header-time{
                    color: rgb(79, 79, 79);
                    font-size: 12px;
                    font-weight: 400;
                    line-height: 15px;
                    letter-spacing: 0%;
                    text-align: left;
                    margin-top: 7px;
                }
            }
            &-r {
                margin-left: 8px;
                height: 100%;
                width: calc(100% - 430px - 8px);
                display: flex;
                justify-content: space-between;
                .fire-box-r-body{
                    height: 358px;
                    width: 100%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 10px;
                }
                &-l,&-r {
                    background: white;
                    width: calc(50% - 4px);
                    height: 100%;
                }
                &-l {

                }
                &-r {

                }
            }
            &-l {
                height: 100%;
                width: 430px;
                box-shadow: 0px 2px 10px 0px rgba(0, 0, 0, 0.1);
                background: rgb(255, 255, 255);
                display: flex;
                align-items: center;
                justify-content: center;
                flex-direction: column;
                .fire-box-l-body{
                    height: 358px;
                    width: 100%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    .fire-box-l-body-box{
                        width: 171px;
                        height: 171px;
                        box-sizing: border-box;
                        border: 1px solid rgb(0, 57, 255);
                        border-radius: 25px;
                        box-shadow: 0px 0px 20px 0px rgba(215, 222, 227, 0.39),0px 26px 90px 0px rgba(51, 59, 69, 0.1);
                        background: rgb(249, 250, 251);
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        flex-direction: column;
                        .fire-box-l-body-box-img{
                            width: 56px;
                            height: 46.39px;
                            margin-bottom: 5px;
                        }
                        .fire-box-l-body-box-num{
                            color: rgb(0, 57, 255);
                            font-size: 30px;
                            font-weight: 600;
                            letter-spacing: 0px;
                            text-align: center;
                        }
                        .fire-box-l-body-box-name{
                            color: rgb(166, 166, 166);
                            font-size: 16px;
                            font-weight: 400;
                            line-height: 22px;
                            letter-spacing: 0px;
                        }
                    }
                }

            }
        }

    }
</style>
