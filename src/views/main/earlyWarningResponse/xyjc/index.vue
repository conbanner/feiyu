<template>
    <div class="marsfa">
        <div class="marsfa-toolbar">
            <div
                    class="marsfa-toolbar-item"
                    v-if="item.title != '全屏' && item.title != '专业' && item.title != '地形'"
                    @click="leftMenu(item)"
                    v-for="item in toolbar"
                    :key="item.id"
            >
                <img :src="item.img" :title="item.title" />
                <span>{{ item.title }}</span>
                <div v-if="item.title != '全屏' && item.title != '专业'&& item.title != '工具'" class="marsfa-toolbar-item-line"></div>
            </div>
        </div>
        <div class="marsfa-toolbar fullsceens">
            <div
                    class="marsfa-toolbar-item"
                    v-if="item.title == '全屏'"
                    @click="leftMenu(item)"
                    v-for="item in toolbar"
                    :key="item.id"
            >
                <img :src="item.img" :title="item.title" />
                <span>{{ item.title }}</span>
            </div>
        </div>
        <div class="marsfa-tl">
            <div class="marsfa-tl-top">
                <span>{{ colorDiv[selectTuli].name }}</span>
                <div>
                    <a-checkbox v-model="isShow.color" @change="onChangeColor"> 填色 </a-checkbox>
                </div>
            </div>
            <div class="marsfa-tl-center">
                <div
                        v-for="item in colorDiv[selectTuli].colors"
                        :style="{ background: item.color, width: itemWidth }"
                        :key="item.color"
                >
                    <span>{{ item.num }}</span>
                </div>
            </div>
        </div>
        <Mars3d @onMapload="onMapload" :terrain="true" :mode="true" ref="mars3d"></Mars3d>
        <div id="yjxhDetail" class="yjxhDetail">
            <div class="yjxhDetail-top">
                <div :class="'top' + detailData.grade"></div>
                <span>{{ detailData.name }}</span>
            </div>
            <div class="yjxhDetail-content">
                <div class="yjxhDetail-content-top">
                    <div>发布时间：{{ detailData.createTime }}</div>
                    <div>发布来源：{{ detailData.departName }}</div>
                </div>
                <div class="yjxhDetail-contentsd">
                    <div class="yjxhDetail-content-content">
                        <div v-html="detailData.warningDes"></div>
                    </div>
                    <div v-if="detailData.grade == '极度危险' || detailData.grade == '高度危险'">
                        <div class="yjxhDetail-content-cs">
                            <img src="./img/cs.svg" alt="" />
                        </div>
                        <div class="yjxhDetail-content-contents">
                            <div v-html="detailData.defenseGuidelines"></div>
                        </div>
                    </div>
                </div>
                <div class="yjxhDetail-content-bot">
                    <div @click="changeRouter()">查看详情</div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
  var mapsyjxh
  var graphicLayerYjxh
  import Mars3d from '@/components/mars-map/index.vue'
  import { getAction, postAction } from '@/api/manage'
  import moment from 'moment'
  import { DEPART, USER_CODE, ORGCODE, USER_INFO } from '@/store/mutation-types'
  import Vue from 'vue'
  export default {
    components: { Mars3d },
    data() {
      return {
        detailData: {},
        currentTime: new Date(moment().format('YYYY-MM-DD HH:mm:ss')),
        toolbar: [
          { id: 1, img: require('./img/tc.svg'), selimg: null, title: '图层' },
          { id: 3, img: require('./img/ls.svg'), selimg: null, title: '工具' },
          { id: 4, img: require('./img/qp.svg'), selimg: null, title: '全屏' },
          { id: 5, img: require('./img/zy.svg'), selimg: null, title: '专业' },
        ],
        isShow: {
          color: true,
        },
        selectTuli: '响应程度',
        colorDiv: {
          响应程度: {
            name: '响应程度',
            colors: [
              { color: '#FF4E4E', num: '未响应' },
              { color: '#FFA400', num: '较差' },
              { color: '#FFFF97', num: '一般' },
              { color: '#BAE637', num: '较好' },
              { color: '#52C41A', num: '完全响应' },
            ],
          },
        },
      }
    },
    created() {},
    computed: {
      itemWidth() {
        return 100 / this.colorDiv[this.selectTuli].colors.length + '%' // 计算每个项的宽度
      },
    },
    destroyed() {
      layer.closeAll()
      if(graphicLayerYjxh){
        graphicLayerYjxh.clear()
      }
    },
    methods: {
      changeRouter() {
        this.$router.push({ name: 'rgfb', params: { childRoute: true } })
      },
      leftMenu(obj) {
        if (obj.id == 6) {
          let opt = {
            name: '态势分析',
            icon: 'fa fa-object-group',
            uri: 'widgets/denggaoxian/widget.js',
          }
          mars3d.widget.activate(opt)
        }
        if (obj.id == 4) {
          let element = document.documentElement // 获取整个文档
          if (document.fullscreenElement) {
            document.exitFullscreen()
          } else {
            element.webkitRequestFullscreen()
          }
        }
        if (obj.id == 1) {
          let opt = {
            name: '图层',
            icon: 'fa fa-tasks',
            uri: 'widgets/manageLayers/widget.js',
          }
          mars3d.widget.activate(opt)
        }
        if (obj.id == 3) {
          let opt = {
            name: '图上量算',
            icon: 'fa fa-calculator',
            uri: 'widgets/measure/widget.js',
          }
          mars3d.widget.activate(opt)
        }
        console.log(obj)
      },
      onMapload(map) {
        let that = this
        mapsyjxh = map
        mapsyjxh.scene.morphTo2D()
        that.showRegion()
      },
      openDetail(obj) {
        this.detailData = obj
        layer.open({
          id: `yjxhDetail123`,
          title: '详情',
          skin: 'layer_styleback',
          type: 1,
          offset: 'c',
          shade: false,
          resize: false,
          content: $(`#yjxhDetail`),
          end: function (a, b) {},
        })
      },
      onChangeColor(e) {
        if (this.isShow.color) {
            this.showRegion()
        } else {
            if(graphicLayerYjxh){
              graphicLayerYjxh.clear()
            }
        }
      },
      showRegion() {
        graphicLayerYjxh = new mars3d.layer.GeoJsonLayer({
          url: "http://58.144.147.215:90/geoservers/geoserver/fph/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=fph%3Aresponse_statistics&maxFeatures=50&outputFormat=application%2Fjson",
          symbol: {
            styleOptions: {
              fill: true,
              randomColor: false, // 随机色
              opacity: 0.7,
              outline: true,
              outlineStyle: {
                color: "#FED976",
                width: 3,
                opacity: 1
              },
              // 高亮时的样式
              highlight: {
                opacity: 1,
                outlineStyle: {
                  width: 6,
                  color: "#ff0000",
                  addHeight: 100
                },
                label: { show: true }
              },
              label: {
                show: true,
                // 面中心点，显示文字的配置
                text: "{区县名称}", // 对应的属性名称
                opacity: 1,
                font_size: 20,
                color: "#ffffff",
                font_family: "微软雅黑",
                font_weight:'bold',
                outline: true,
                outlineColor: "#000000",
                outlineWidth: 3,
                background: false,
                backgroundColor: "#000000",
                backgroundOpacity: 0.1,
                scaleByDistance: true,
                scaleByDistance_far: 20000000,
                scaleByDistance_farValue: 0.1,
                scaleByDistance_near: 1000,
                scaleByDistance_nearValue: 1,

                distanceDisplayCondition: false,
                distanceDisplayCondition_far: 10000,
                distanceDisplayCondition_near: 0,
                visibleDepth: false
              }
            },
            styleField: "响应程度",
            styleFieldOptions: {
              未响应: { color: "#FF4E4E" },
              较差: { color: "#FFA400" },
              一般: { color: "#FFFF97" },
              较好: { color: "#BAE637" },
              完全响应: { color: "#52C41A" }
            }
          },
          popup: "all",
        })
        mapsyjxh.addLayer(graphicLayerYjxh)
        // 绑定事件
        graphicLayerYjxh.on(mars3d.EventType.load, function (event) {
          console.log("数据加载完成", event)
        })
        graphicLayerYjxh.on(mars3d.EventType.click, function (event) {
          console.log("单击了图层", event)
        })
      }
    }
  }
</script>

<style scoped lang='less'>
    .yjxhDetail {
        display: none;
        width: 683px;
        background: rgba(24, 24, 24, 0.6);
        max-height: 750px;
        overflow: auto;
        &-contentsd {
            display: flex;
        }
        &-content {
            &-bot {
                height: 60px;
                display: flex;
                justify-content: center;
                align-items: center;
                > div {
                    cursor: pointer;
                    width: 74px;
                    height: 32px;
                    border: 1px solid rgb(35, 114, 176);
                    color: white;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                }
            }
            &-top {
                display: flex;
                // justify-content: center;
                align-items: center;
                height: 49px;
                font-size: 13px;
                color: white;
                padding-left: 15px;
                > div:nth-child(1) {
                    margin-right: 20px;
                }
            }
            &-content {
                border-radius: 4px;
                margin: 0 15px;
                background: rgba(255, 255, 255, 0.1);
                color: white;
                min-height: 130px;
                padding: 14px 17px;
            }
            &-contents {
                border-radius: 4px;
                margin: 0 15px;
                // background: rgba(255, 255, 255, 0.1);
                color: white;
                min-height: 130px;
                // padding: 14px 17px;
            }
            &-cs {
                padding: 0 15px;
                img {
                    width: 100%;
                }
            }
        }
        &-top {
            height: 44px;
            padding: 0 15px;
            border-bottom: 1px solid rgb(35, 114, 176);
            display: flex;
            align-items: center;
            font-size: 15px;
            color: white;
            > span {
                margin-left: 11px;
            }
            .top中度危险 {
                width: 45px;
                height: 23px;
                background: url(./img/titzdwx.svg) no-repeat;
            }
            .top极度危险 {
                width: 45px;
                height: 23px;
                background: url(./img/titjdwx.svg) no-repeat;
            }
            .top高度危险 {
                width: 45px;
                height: 23px;
                background: url(./img/titgdwx.svg) no-repeat;
            }
            .top较高危险 {
                width: 45px;
                height: 23px;
                background: url(./img/titjgwx.svg) no-repeat;
            }
        }
    }
    .marsfa {
        width: 100%;
        position: relative;
        height: calc(100vh - 64px);
        &-tl {
            position: absolute;
            z-index: 2;
            width: 376px;
            min-height: 82px;
            border-radius: 4px;
            background: rgba(24, 24, 24, 0.75);
            bottom: 150px;
            left: 3%;
            padding: 0 15px;
            &-top {
                color: white;
                display: flex;
                height: 43px;
                justify-content: space-between;
                align-items: center;
                > div {
                    ::v-deep {
                        .ant-checkbox-wrapper {
                            color: white;
                        }
                    }
                }
            }
            &-center {
                display: flex;
                align-items: center;
                justify-content: space-between;
                > div {
                    position: relative;
                    height: 12px;
                    display: flex;
                    justify-content: center;
                    > span {
                        position: absolute;
                        bottom: -20px;
                        color: white;
                    }
                }
            }
            &-centers {
                display: flex;
                justify-content: space-between;
                align-items: center;
                color: white;
                padding-bottom: 10px;
                > div {
                    display: flex;
                    flex-direction: column;
                    > img {
                        height: 22px;
                    }
                }
            }
        }
        &-menu {
            position: absolute;
            z-index: 2;
            top: 5%;
            right: 26px;
            overflow: hidden;
            background: rgba(24, 24, 24, 0.75);
    border: 1px solid rgba(255, 255, 255, 0.2);
    backdrop-filter: blur(15px);
            border-radius: 8px;
            display: flex;
            width: 48px;
            flex-direction: column;
            &-item {
                // border-radius: 100px;
                width: 100%;
                height: 68px;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                color: white;
                position: relative;
                // border-bottom: 1px dashed #D6D6D6;
                > span {
                    text-align: center;
                }
                &-line {
                    position: absolute;
                    bottom: 0;
                    width: 24px;
                    height: 1px;
                    border-bottom: 1px dashed rgba(255, 255, 255, 0.35);
                }
                &:hover {
        opacity: 0.5;
      }
            }
            > .active {
                background: rgb(45, 91, 255);
                color: rgb(255, 255, 255);
            }
        }
        &-toolbar {
            position: absolute;
            z-index: 2;
            top: calc(5%);
            right: 26px;
            background: rgba(24, 24, 24, 0.75);
    border: 1px solid rgba(255, 255, 255, 0.2);
    backdrop-filter: blur(15px);
            border-radius: 8px;
            overflow: hidden;
            display: flex;
            width: 48px;
            // height: 39px;
            flex-direction: column;
            &-item {
                // border-radius: 100px;
                width: 100%;
                height: 65px;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                color: white;
                position: relative;
                // border-bottom: 1px dashed #D6D6D6;
                &-line {
                    position: absolute;
                    bottom: 0;
                    width: 24px;
                    height: 1px;
                    border-bottom: 1px dashed rgba(255, 255, 255, 0.35);
                }

                &:hover {
                    opacity: 0.5;
                }
            }
            > .active {
                background: rgb(45, 91, 255);
                color: rgb(255, 255, 255);
            }
        }

        .dx {
            top: calc(5% + 334px);
        }
        .fullsceens {
            top: calc(5% + 144px);
        }
    }
</style>
