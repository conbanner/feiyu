<template>
    <div class="meteorological">
        <div class="filterDiv">
            <a-radio-group v-model="$parent.currentView" button-style="solid">
                <a-radio-button value="forest">林区监测统计</a-radio-button>
                <a-radio-button value="water"> 含水率统计 </a-radio-button>
            </a-radio-group>
            <div class="textl">
                <span>实时监测重庆市各区域可燃物含水率分布情况</span>
            </div>
            <div class="buttonaa">
                <a-radio-group @change="hslchange" v-model="charParams.fzzType">
                    <a-radio-button value="1"> 1H含水率 </a-radio-button>
                    <a-radio-button value="10"> 10H含水率 </a-radio-button>
                </a-radio-group>
                <div class="imgdb" @click="contrast" >
                    <img  src="./img/sjdb.svg" />
                </div>
            </div>
        </div>
        <div class="titleImg">
            <img style="margin: 10px;" src="./img/jrtjgl.svg" />
            <span>更新于：{{ moment().format('MM-DD HH') }}:00</span>
        </div>
        <div class="itemStyle">
            <div :class="'itemstyle' + item.val" v-for="(item, index) in todayTotal" :key="index" class="itemStyle-item">
                <div class="itemStyle-item-top">
                    <span>{{ enumsArea[item.group] }}</span>
                    <div><span>{{ gscd[item.val] }}</span></div>
                </div>
                <div class="itemStyle-item-bot">
                    <span>主要含水率区间</span>
                    <span>{{ enums[item.val] }}</span>
                </div>
            </div>
        </div>
        <div class="tongjichart">
            <div class="hanshuichart">
                <div class="hanshuichart-top">
                    <span>各区域含水率区间占比统计</span>
                    <a-radio-group @change="duidiechange" v-model="charParams1.dateType">
                        <a-radio-button value="12"> 过去12小时 </a-radio-button>
                        <a-radio-button value="24"> 过去24小时 </a-radio-button>
                    </a-radio-group>
                </div>
                <div class="chartcontent">
                    <!-- 导入图表组件 -->
                    <Duidie :duidieData="duidieData" idnum="hsldd"></Duidie>
                </div>
            </div>
            <div class="fenbuchart">
                <div class="fenbutop">
                    <span>全市含水率分布统计</span>
                </div>
                <div class="fenbucontent">
                    <!-- 导入图表组件 -->
                    <HslTotal :huanData="huanData" idnum="hsltotal"></HslTotal>
                </div>
            </div>
        </div>
        <div class="qushichart">
            <div class="qushi">
                <div class="qushitop">
                    <span>含水率趋势统计</span>
                    <a-radio-group @change="hslqschange" v-model="charParams2.dateType">
                        <a-radio-button value="12"> 过去12小时 </a-radio-button>
                        <a-radio-button value="24"> 过去24小时 </a-radio-button>
                    </a-radio-group>
                </div>
                <div class="qushicontent">
                    <Muiqxian :quxainData="quxainData" idnum="hslqxmui"></Muiqxian>
                </div>
            </div>
        </div>
        <div class="liebiao">
            <div class="liebiao-top">
                <span>逐小时统计详细数据</span>
            </div>
            <div class="liebiao-content">
                <Tabshsl></Tabshsl>
            </div>
        </div>

        <!-- 弹窗遮罩层 -->
        <div v-if="showContrastModal" class="modal-mask" @click="closeModal"></div>

        <!-- 弹窗主体 -->
        <div v-if="showContrastModal" class="contrast-modal">
            <!-- 弹窗头部 -->
            <div class="modal-header">
                <div class="title">人工上报与监测站数据对比</div>
                <div class="modal-close" @click="closeModal">×</div>
            </div>

            <!-- 弹窗内容区域（留空供你自己写内容） -->
            <div class="modal-content">
                <Barchart :dbData="dbData" idnum="hslbar"></Barchart>
                <!-- 你的内容将在这里添加 -->
            </div>
        </div>
    </div>
</template>

<script>
import Vue from 'vue'
import { DEPART, USER_CODE, USER_INFO, ORGCODE, ROLELIST } from '@/store/mutation-types'
import Duidie from './hsl/duidie.vue'
import HslTotal from './hsl/wend.vue'
import Muiqxian from './hsl/muiQuxian.vue'
import Tabshsl from './hsl/tab.vue'
import Barchart from './hsl/bar-chart.vue'
import { getAction } from '../../../api/manage';
import moment from 'moment'
let enumsArea = {
    1: '中心城区',
    2: '渝西地区',
    3: '渝东新城',
    4: '渝东北',
    5: '渝东南'

}
let gscd = {
    1: '很干',
    2: '干',
    3: '一般',
    4: '湿',
    5: '很湿'
}
let enums = {
    1: '0~10%',
    2: '11~20%',
    3: '21~30%',
    4: '31~40%',
    5: '>40%'
}
export default {
    name: 'WaterContentStatistics',
    components: {
        Duidie,
        HslTotal,
        Muiqxian,
        Tabshsl,
        Barchart
    },
    data() {
        return {
            dbData: {
                arr1: [],
                arr2: []
            },
            quxainData: {},
            huanData: [],
            duidieData: {},
            gscd,
            enumsArea,
            enums,
            todayTotal: [], // 含水数据
            loading: false,
            charParams: {
                fzzType: '1', //时间
            },
            charParams1: {
                dateType: '12', //时间
            },
            charParams2: {
                dateType: '12', //时间
            },
            showContrastModal: false // 控制弹窗显示/隐藏
        };
    },
    created() {
        this.getTotal()
        this.getDuidie()
        this.getHunan()
        this.getMuiquxian()
    },
    methods: {
        moment,
        hslqschange() {
            this.getMuiquxian()
        },
        duidiechange() {
            this.getDuidie()
        },
        hslchange() {
            this.getTotal()
            this.getDuidie()
            this.getHunan()
            this.getMuiquxian()
        },
        getMuiquxian() {
            let par = {
                sysOrgCode: Vue.ls.get(USER_INFO).orgCode,
                fzzType: this.charParams.fzzType,
                dateType: this.charParams2.dateType,
            }
            getAction('/fgfws-factor-module/weather/weather/statTrendFzzGroupRegion', par).then(res => {
                let arr = res.result ? res.result : []
                let date = []
                if (arr.length >= 1) {
                    arr[0].val.map(items => {
                        date.push(items.date)
                    })
                    let arr1 = (arr.find(item => item.group == 1)).val
                    let arr2 = (arr.find(item => item.group == 2)).val
                    let arr3 = (arr.find(item => item.group == 3)).val
                    let arr4 = (arr.find(item => item.group == 4)).val
                    let arr5 = (arr.find(item => item.group == 5)).val
                    let obj = {
                        '中心城区': arr1.map(item => item.value),
                        '渝西地区': arr2.map(item => item.value),
                        '渝东新城': arr3.map(item => item.value),
                        '渝东北': arr4.map(item => item.value),
                        '渝东南': arr5.map(item => item.value),
                    }
                    this.quxainData = {
                        date: date,
                        ...obj
                    }
                }
                this.quxainData.date = date

            })
        },
        getHunan() {
            let par = {
                sysOrgCode: Vue.ls.get(USER_INFO).orgCode,
                fzzType: this.charParams.fzzType,
            }
            getAction('/fgfws-factor-module/weather/weather/statRatioFzzAll', par).then(res => {
                let obj = res.result ? res.result : []
                if (obj.length >= 1) {
                    this.huanData = [
                        { name: this.enums[obj[0].intervalVal], y: obj[0].val, color: 'rgba(219, 0, 0, 1)' },
                        { name: this.enums[obj[1].intervalVal], y: obj[1].val, color: 'rgba(233, 162, 38, 1)' },
                        { name: this.enums[obj[2].intervalVal], y: obj[2].val, color: 'rgba(45, 91, 255, 1)' },
                        { name: this.enums[obj[3].intervalVal], y: obj[3].val, color: 'rgba(96, 166, 166, 1)' },
                        { name: this.enums[obj[4].intervalVal], y: obj[4].val, color: 'rgba(108, 167, 252, 1)' },
                    ]
                }

            })
        },
        getDuidie() {
            let par = {
                sysOrgCode: Vue.ls.get(USER_INFO).orgCode,
                fzzType: this.charParams.fzzType,
                dateType: this.charParams1.dateType,
            }
            getAction('/fgfws-factor-module/weather/weather/statRatioFzzGroupRegion', par).then(res => {
                let arr = res.result ? res.result : []
                if (arr.length >= 1) {
                    let obj = {
                        1: [arr[0].val[0].val, arr[1].val[0].val, arr[2].val[0].val, arr[3].val[0].val, arr[4].val[0].val],
                        2: [arr[0].val[1].val, arr[1].val[1].val, arr[2].val[1].val, arr[3].val[1].val, arr[4].val[1].val],
                        3: [arr[0].val[2].val, arr[1].val[2].val, arr[2].val[2].val, arr[3].val[2].val, arr[4].val[2].val],
                        4: [arr[0].val[3].val, arr[1].val[3].val, arr[2].val[3].val, arr[3].val[3].val, arr[4].val[3].val],
                        5: [arr[0].val[4].val, arr[1].val[4].val, arr[2].val[4].val, arr[3].val[4].val, arr[4].val[4].val]
                    }
                    this.duidieData = obj
                }

            })
        },
        getTotal() {
            let par = {
                sysOrgCode: Vue.ls.get(USER_INFO).orgCode,
                fzzType: this.charParams.fzzType
            }
            getAction('/fgfws-factor-module/weather/weather/statFzzGroupCore', par).then(res => {
                this.todayTotal = res.result ? res.result : []
            })
        },
        // 点击显示弹窗
        contrast() {
            let par = {
                sysOrgCode: Vue.ls.get(USER_INFO).orgCode,
            }
            getAction('/fgfws-factor-module/weather/weather/statFzzGroupCompare', par).then(res => {
                let arr = res.result
                let arr1 = []
                let arr2 = []
                let obj = {
                    0: 0,
                    干: 2,
                    很干: 1,
                    一般: 3,
                    湿: 4,
                    很湿: 5,
                }
                arr.map(item => {
                    arr1.push(obj[item.wetDryLevel] ? obj[item.wetDryLevel] : 0)
                    arr2.push(obj[item.fzz] ? obj[item.fzz] : 0)
                })
                this.dbData = {
                    arr1: arr1,
                    arr2: arr2
                }
                this.showContrastModal = true;
            })

        },
        // 关闭弹窗
        closeModal() {
            this.showContrastModal = false;
        }
    }
};
</script>

<style scoped lang="less">
.imgdb{
    margin-left: 8px;
    img{
        width: 80px;
    }
}
.modal-mask {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.5);
    z-index: 1000;
    /* 确保遮罩在最上层 */
}

/* 弹窗主体样式 */
.contrast-modal {
    position: fixed;
    width: 898px;
    height: 687px;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    /* 居中定位 */
    background-color: #fff;
    border-radius: 8px;
    z-index: 1001;
    /* 确保弹窗在遮罩上方 */
    overflow: hidden;
    /* 防止内容溢出 */
    box-shadow: none;
    /* 关键：移除阴影 */
}

/* 弹窗头部样式 */
.modal-header {
    height: 56px;
    padding: 0 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #f0f0f0;
    background-color: #ffffff;
}

.modal-header .title {
    font-size: 18px;
    /* 匹配设计图标题大小 */
    font-weight: 600;
    /* 适度加粗，提升层级 */
    color: #333333;
    /* 深灰文字，更清晰 */
}

/* 关闭按钮样式 */
.modal-close {
    width: 24px;
    height: 24px;
    font-size: 20px;
    color: #999;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: color 0.2s;
}

.modal-close:hover {
    color: #f5222d;
}

/* 弹窗内容区域样式（留空区域） */
.modal-content {
    width: 100%;
    height: calc(100% - 56px);
    /* 减去头部高度 */
    padding: 24px;
    overflow-y: auto;
    /* 内容超出时可滚动 */
    box-sizing: border-box;
    box-shadow: none !important;
    /* 确保padding不影响整体尺寸 */
}

/* 修复点击区域指针样式 */
.buttonaa>div {
    cursor: pointer;
    /* 点击图标时显示指针 */
}

.filterDiv {
    width: 100%;
    padding: 0 24px;
    height: 50px;
    background: white;
    margin-bottom: 7px;
    display: flex;
    /* justify-content: space-between; */
    align-items: center;
    gap: 16px;
}

.meteorological {
    padding: 13px 13px;
}

.textl {
    color: #7B7B7B;
    white-space: nowrap;

}

.buttonaa {
    display: flex;
    /* flex-wrap: wrap; */
    /* justify-content: center; */
    align-items: center;
    margin-left: auto;
}

.itemStyle {
    width: 100%;
    height: 140px;
    display: flex;
    justify-content: space-around;
    align-items: center;

    &-item {
        width: calc(20% - 8px);
        height: 100%;
        background: rgba(255, 255, 255, 1);
        box-shadow: 0px 2px 10px 0px rgba(0, 0, 0, 0.1);
        border-left: 5px solid;

        padding: 14px 0;
        padding-left: 20px;
        padding-right: 13px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;

        &-bot {
            display: flex;
            flex-direction: column;

            >:first-child {
                color: var(--Gray, rgba(79, 79, 79, 1));
                font-family: Inter;
                font-size: 13px;
                font-weight: 400;
            }

            >:last-child {

                font-family: Inter;
                font-size: 30px;
                font-weight: 900;
                line-height: 36px;
            }
        }

        &-top {
            display: flex;
            justify-content: space-between;

            >span {
                font-size: 20px;
                font-weight: 600;
                color: var(--Black, rgba(0, 0, 0, 1));
            }

            >div {
                width: 55px;
                height: 27px;
                border-radius: 100px;
                font-size: 15px;

                font-weight: 600;
                display: flex;
                justify-content: center;
                align-items: center;
            }
        }

    }

    >.itemstyle1 {
        border-color: red;

        >:first-child {
            >div {
                color: rgba(219, 0, 0, 1);
                background: rgba(219, 0, 0, 0.2);
            }
        }

        >:last-child {
            >:last-child {
                color: rgba(219, 0, 0, 1);
            }
        }
    }

    >.itemstyle2 {
        border-color: rgba(233, 162, 38, 1);

        >:first-child {
            >div {
                color: rgba(233, 162, 38, 1);
                background: rgba(233, 162, 38, 0.2);
            }
        }

        >:last-child {
            >:last-child {
                color: rgba(233, 162, 38, 1);
            }
        }
    }

    >.itemstyle3 {
        border-color: rgba(45, 91, 255, 1);

        >:first-child {
            >div {
                color: rgba(45, 91, 255, 1);
                background: rgba(45, 91, 255, 0.2);
            }
        }

        >:last-child {
            >:last-child {
                color: rgba(45, 91, 255, 1);
            }
        }
    }

    >.itemstyle4 {
        border-color: rgba(96, 166, 166, 1);

        >:first-child {
            >div {
                color: rgba(96, 166, 166, 1);
                background: rgba(96, 166, 166, 0.2);
            }
        }

        >:last-child {
            >:last-child {
                color: rgba(96, 166, 166, 1);
            }
        }
    }

    >.itemstyle5 {
        border-color: rgba(108, 167, 252, 1);

        >:first-child {
            >div {
                color: rgba(108, 167, 252, 1);
                background: rgba(108, 167, 252, 0.2);
            }
        }

        >:last-child {
            >:last-child {
                color: rgba(108, 167, 252, 1);
            }
        }
    }
}


.leftcolor {
    width: 5px;
    height: 100%;
    background-color: orange;
}


.ganshi {
    width: 30px;
    height: 20px;
    background-color: orange;
    border-radius: 30px;
    margin-right: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.tongjichart {
    width: 100%;
    height: 425px;
    padding: 15px 15px 0 15px;
    display: flex;
    justify-content: space-between;
}

.qushichart {
    width: 99.7%;
    padding: 15px 0;
    margin-left: 5px;
}

.hanshuichart {
    width: 60.62%;
    height: 100%;
    margin-left: -10px;
    background-color: white;
    box-shadow: 0px 2px 10px 0px rgba(0, 0, 0, 0.1);
}

.qushi {
    width: 100%;
    height: 449px;
    background-color: white;
    box-shadow: 0px 2px 10px 0px rgba(0, 0, 0, 0.1);
}

.hanshuichart-top {
    width: 100%;
    height: 50px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 15px;
    color: var(--Black, rgba(0, 0, 0, 1));
    font-family: Inter;
    font-size: 20px;
    font-weight: 600;
}

.qushitop {
    width: 100%;
    height: 50px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 15px;
    color: var(--Black, rgba(0, 0, 0, 1));
    font-family: Inter;
    font-size: 20px;
    font-weight: 600;
}

.fenbutop {
    width: 100%;
    height: 50px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 15px;
    color: var(--Black, rgba(0, 0, 0, 1));
    font-family: Inter;
    font-size: 20px;
    font-weight: 600;
}

.chartcontent {
    width: 982px;
    height: 329px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.fenbuchart {
    width: 40.4%;
    margin-right: -15px;
    height: 100%;
    /* height: 425PX; */
    background-color: white;
    box-shadow: 0px 2px 10px 0px rgba(0, 0, 0, 0.1);
}

.fenbucontent {
    width: 100%;
    height: calc(100% - 50px);
    display: flex;
    justify-content: center;
    align-items: center;
}

.titleImg {
    display: flex;
    align-items: center;
    img {
        width: 134px;
    }
    >span{
        color: rgba(123, 123, 123, 1);
font-family: Inter;
font-size: 14px;
font-weight: 400;
line-height: 16px;
        color: rgba(123, 123, 123, 1);
    }
}

.qushicontent {
    width: 100%;
    height: calc(100% - 50px);
    display: flex;
    justify-content: center;
    align-items: center;
}

.liebiao {
    width: 99.7%;
    height: 438px;
    background-color: white;
    padding: 15px;
    padding-top: 5px;
    margin-left: 5px;
    position: relative;

    &-top {
        position: absolute;
        top: 5px;
        left: 0;
        width: 100%;
        height: 50px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0 15px;
        color: var(--Black, rgba(0, 0, 0, 1));
        font-family: Inter;
        font-size: 20px;
        font-weight: 600;
    }
}</style>