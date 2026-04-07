<template>
    <div class="historiRelaese">
        <div class="historiRelaese-l">
            <div class="historiRelaese-l-header">
                <a-select  style="width: 207px" @change="handleSelectChange" allowClear placeholder="发布类型">
                    <a-select-option value="等级预报">
                        等级预报
                    </a-select-option>
                    <a-select-option value="趋势预测">
                        趋势预测
                    </a-select-option>
                    <a-select-option value="预警信号">
                        预警信号
                    </a-select-option>
                </a-select>
                <a-date-picker style="width: 207px" valueFormat="YYYY-MM-DD" @change="handleDateChange" />
            </div>
            <div class="historiRelaese-l-content">
                <div class="historiRelaese-l-content-h3">历史发布列表</div>
                <div class="historiRelaese-l-content-box" v-for="(item,index) in dataList" :key="index"
                     :class="dataListIndex == index ?'historiRelaese-l-content-box-active':''"
                     @click="dataListBtn(item,index)"
                >
                    <div class="historiRelaese-l-content-box-name">{{item.tittle}}</div>
                    <div class="historiRelaese-l-content-box-time">{{item.createTime}}</div>
                    <div class="historiRelaese-l-content-box-xian"></div>
                    <div class="historiRelaese-l-content-box-typePart">
                        <div class="historiRelaese-l-content-box-typePart-l">{{item.theme}}</div>
                        <div class="historiRelaese-l-content-box-typePart-r">{{item.deparatName}}</div>
                    </div>
                </div>
            </div>
        </div>
        <div class="historiRelaese-r" v-if="detailsData.theme == '等级预报'">
            <div class="historiRelaese-r-header">
                <div class="historiRelaese-r-header-tltle">
                    {{detailsData.tittle}}
                </div>
                <div class="historiRelaese-r-header-footer">
                    <div class="historiRelaese-r-header-footer-time">发布日期：{{detailsData.createTime}}</div>
                    <div class="historiRelaese-r-header-footer-source">发布来源：{{detailsData.deparatName}}</div>
                </div>
            </div>
            <div class="historiRelaese-r-content">
                <div class="historiRelaese-r-content-des" v-html="detailsData.tedFireNotice.digest"></div>
                <div class="historiRelaese-r-content-xycs" v-if="detailsData.tedFireNotice.defenseGuidelines">
                    <img src="./img/xycs_icon.svg" />
                </div>
                <div class="historiRelaese-r-content-xycs-des" v-html="detailsData.tedFireNotice.defenseGuidelines">

                </div>
            </div>
            <div v-has="'lsfbDelete'" class="historiRelaese-r-footer">
                <span @click="deleteBtn"  class="djyb-submit">删除</span>
            </div>
        </div>
        <div class="historiRelaese-r" v-if="detailsData.theme == '趋势预测'">
            <div class="historiRelaese-r-header">
                <div class="historiRelaese-r-header-tltle">
                    {{detailsData.tittle}}
                </div>
                <div class="historiRelaese-r-header-footer">
                    <div class="historiRelaese-r-header-footer-time">发布日期：{{detailsData.createTime}}</div>
                    <div class="historiRelaese-r-header-footer-source">发布来源：{{detailsData.deparatName}}</div>
                </div>
            </div>
            <div class="historiRelaese-r-content">
                <div class="historiRelaese-r-content-des" v-html="detailsData.tedTrendPrediction.digest"></div>
            </div>
            <div v-has="'lsfbDelete'" class="historiRelaese-r-footer">
                <span @click="deleteBtn"  class="djyb-submit">删除</span>
            </div>
        </div>
        <div class="historiRelaese-r" v-if="detailsData.theme == '预警信号'">
            <div class="historiRelaese-r-header">
                <div class="historiRelaese-r-header-tltle">
                    {{detailsData.tittle}}
                </div>
                <div class="historiRelaese-r-header-footer">
                    <div class="historiRelaese-r-header-footer-time">发布日期：{{detailsData.createTime}}</div>
                    <div class="historiRelaese-r-header-footer-source">发布来源：{{detailsData.warningSignal.departName}}</div>
                </div>
            </div>
            <div class="historiRelaese-r-content">
                <div class="historiRelaese-r-content-des" v-html="detailsData.warningSignal.warningDes"></div>
                <div class="historiRelaese-r-content-xycs">
                    <img src="./img/xycs_icon.svg" />
                </div>
                <div class="historiRelaese-r-content-des">
                    <img :src="detailsData.warningSignal.url" class="historiRelaese-r-content-des-img"/>
                    <div v-html="detailsData.warningSignal.defenseGuidelines" class="historiRelaese-r-content-des-xycs"></div>
                </div>
            </div>
            <div v-has="'lsfbDelete'" class="historiRelaese-r-footer">
                <span @click="deleteBtn()"  class="djyb-submit">删除</span>
            </div>
        </div>
    </div>
</template>

<script>
  import { getAction, getFileAccessHttpUrl,postAction,deleteAction } from '@api/manage'
  import { DataFilterSelf } from '@/utils/util'
  import { DEPART, USER_CODE, ORGCODE,USER_INFO } from '@/store/mutation-types'
  import Vue from 'vue'
  export default {
    name: 'historicalRelease',
    data() {
      return {
        lsfbDelete:false,
        dataList:[],
        dataListIndex:0,
        par:{
          createTime:null,
          theme: undefined,
          orgCode: Vue.ls.get(USER_INFO).orgCode,
          wayss: "火险官网",
          isDiyao: false,
        },
        detailsData: { theme:'' },

      }
    },
    created() {
        let allAuthList = JSON.parse(sessionStorage.getItem('LOGIN_USER_BUTTON_AUTH') || "[]");
    allAuthList.map(item=>{
      if(item.action=='lsfbDelete'){
        this.lsfbDelete = true
      }
      
    })
      this.getDataList()
    },
    methods: {
      //删除数据
      deleteBtn(){
        let that = this;
        let url = '';
        if(this.detailsData.theme == '等级预报'){
          url = '/fgfws-factor-module/tedFireNotice/tedFireNotice/delete'
        }else if(this.detailsData.theme == '趋势预测'){
          url = '/fgfws-factor-module/tedTrendPrediction/tedTrendPrediction/delete'
        }else if(this.detailsData.theme == '预警信号'){
          url = '/fgfws-factor-module/warningSignal/warningSignal/delete'
        }
        deleteAction(url, { id:  that.detailsData.id.toString() }).then((res) => {
          if (res.success) {
            that.$message.success(res.message);
            that.getDataList()
          } else {
            that.$message.warning(res.message);
          }
        })
      },
      //根据时间筛选
      handleDateChange(e){
        this.par.createTime = e;
        this.getDataList()
      },
      //根据类型筛选
      handleSelectChange(e){
        this.par.theme = e;
        this.getDataList()
      },
      //历史数据查询
      getDataList() {
        let that = this
        getAction('/fgfws-factor-module/ewThreshold/ewThreshold/yjhistory', that.par).then((res) => {
            if(res.success){
              if(res.result.length > 0){
                this.dataListIndex = 0;
                this.dataList = res.result;
                this.detailsData = this.dataList[0]
              }else{
                this.dataList = [];
                this.detailsData = { theme:'' }
              }

            }else{
              that.$message.error(res.message)
            }
        })
      },
      dataListBtn(item,index){
        this.dataListIndex = index;
        this.detailsData = this.dataList[index]
      },
    }
  }
</script>

<style scoped lang="less">
    .historiRelaese{
        height: 100%;
        width: 100%;
        padding: 10px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        .historiRelaese-l{
            height: 100%;
            width: 423px;
            .historiRelaese-l-header{
                height: 30px;
                width: 100%;
                display: flex;
                align-items: center;
                justify-content: space-between;
                margin-bottom: 7px;
            }
            .historiRelaese-l-content{
                width: 100%;
                height: calc(100% - 30px - 7px);
                box-shadow: 0px 4px 8px 0px rgba(24, 24, 24, 0.2);
                background: rgb(255, 255, 255);
                padding-top: 13px;
                overflow-y: auto;
                padding-bottom: 20px;
                .historiRelaese-l-content-h3{
                    color: rgb(25, 25, 25);
                    font-size: 14px;
                    font-weight: 600;
                    line-height: 20px;
                    margin-left: 19px;

                }
                .historiRelaese-l-content-box{
                    width: 401px;
                    height: 100px;
                    padding: 13px 15px 10px;
                    box-sizing: border-box;
                    border: 1px solid rgb(208, 212, 221);
                    background: rgb(255, 255, 255);
                    margin-left: 14px;
                    margin-top: 10px;
                    cursor: pointer;

                }
                .historiRelaese-l-content-box-active{
                    border: 1px solid rgb(45, 91, 255);
                }
                .historiRelaese-l-content-box-name{
                    color: rgb(25, 25, 25);
                    width: 100%;
                    white-space: nowrap; /* 防止文本换行 */
                    overflow: hidden; /* 隐藏超出容器的内容 */
                    text-overflow: ellipsis; /* 使用省略号表示被截断的文本 */
                    font-size: 14px;
                    font-weight: 400;
                    line-height: 20px;
                    text-align: left;
                }
                .historiRelaese-l-content-box-time{
                    color: rgb(96, 96, 96);
                    font-size: 13px;
                    font-weight: 400;
                    line-height: 18px;
                    text-align: left;
                }
                .historiRelaese-l-content-box-xian{
                    height: 1px;
                    width: 100%;
                    background: rgb(208, 212, 221);
                    margin: 10px 0px 8px;
                }
                .historiRelaese-l-content-box-typePart{
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    width: 100%;
                    .historiRelaese-l-content-box-typePart_l{
                        color: rgb(96, 96, 96);
                        font-size: 13px;
                        font-weight: 400;
                        line-height: 18px;
                        text-align: left;
                    }
                    .historiRelaese-l-content-box-typePart_r{
                        color: rgb(96, 96, 96);
                        font-size: 13px;
                        font-weight: 400;
                        line-height: 18px;
                        text-align: left;
                    }
                }
            }
            /* 改变滚动条宽度 */
            /* 滚动条整体样式 */
            .historiRelaese-l-content::-webkit-scrollbar {
                width: 4px;
            }

            /* 滚动条轨道样式 */
            .historiRelaese-l-content::-webkit-scrollbar-track {
                background: #f5f5f5;
                border-radius: 10px;
            }

            /* 滚动条手柄样式 */
            .historiRelaese-l-content::-webkit-scrollbar-thumb {
                background: #888;
                border-radius: 10px;
                transition: background 0.3s;
            }

            /* 鼠标悬停时滚动条手柄样式 */
            .historiRelaese-l-content::-webkit-scrollbar-thumb:hover {
                background: #555;
            }

            /* 滚动条手柄的活动部分（当拖动时） */
            .historiRelaese-l-content::-webkit-scrollbar-thumb:active {
                background: #222;
            }

            /* 滚动条角落的按钮样式（可选） */
            .historiRelaese-l-content::-webkit-scrollbar-button {
                display: none;
            }
        }
        .historiRelaese-r{
            height: 100%;
            width: calc(100% - 433px);
            box-shadow: 0px 4px 8px 0px rgba(24, 24, 24, 0.2);
            background: rgb(255, 255, 255);
            padding: 0px 109px;
            .historiRelaese-r-header{
                width: 100%;
                height: 114px;
                display: flex;
                align-items: center;
                justify-content: center;
                flex-direction: column;
                border-bottom: 1px solid rgb(208, 212, 221);
                .historiRelaese-r-header-tltle{
                    color: rgb(25, 25, 25);
                    font-size: 22px;
                    font-weight: 600;
                    line-height: 31px;
                    margin-bottom: 9px;
                }
                .historiRelaese-r-header-footer{
                    display: flex;
                    justify-content: flex-start;
                    .historiRelaese-r-header-footer-time{
                        color: rgb(96, 96, 96);
                        font-size: 14px;
                        font-weight: 400;
                        line-height: 20px;
                        margin-right: 34px;
                    }
                    .historiRelaese-r-header-footer-source{
                        color: rgb(96, 96, 96);
                        font-size: 14px;
                        font-weight: 400;
                        line-height: 20px;
                    }
                }
            }
            .historiRelaese-r-content{
                width: 100%;
                height: calc(100% - 120px - 35px);
                overflow-y: auto;
                /* 针对IE和Edge隐藏滚动条 */
                -ms-overflow-style: none;

                .historiRelaese-r-content-des{
                    color: rgb(96, 96, 96);
                    font-size: 14px;
                    font-weight: 400;
                    margin-bottom: 30px;
                    margin-top: 15px;
                    .historiRelaese-r-content-des-img{
                        width: 94px;
                        height: 45px;
                        margin-bottom: 20px;
                    }

                }
                .historiRelaese-r-content-img{
                    width: calc(100% - 127px - 127px);
                    height: 580px;
                    margin: 0 auto;
                    display: block;

                }
                .historiRelaese-r-content-xycs{
                    width: 100%;
                    height: 21px;
                    margin: 20px 0px;
                    >img{
                        width: 100%;
                        height: 21px;
                    }
                }
                .historiRelaese-r-content-xycs-des{
                    color: rgb(96, 96, 96);
                    font-size: 14px;
                    font-weight: 400;
                    line-height: 20px;
                    text-align: left;
                }
            }
            .historiRelaese-r-content::-webkit-scrollbar {
                display: none;
            }
            .historiRelaese-r-footer{
                width: 100%;
                height: 35px;
                display: flex;
                align-items: center;
                justify-content: center;
                .djyb-submit{
                    width: 70px;
                    height: 30px;
                    border-radius: 4px;
                    background: rgb(0, 82, 217);
                    color: rgb(255, 255, 255);
                    font-size: 13px;
                    font-weight: 400;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
            }
        }
    }
</style>
