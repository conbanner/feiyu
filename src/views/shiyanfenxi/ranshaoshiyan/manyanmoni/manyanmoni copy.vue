<template>
    <div class="marsfas">
        <!-- 工具栏 -->
        <div class="marsfas-toolbar">
            <div class="marsfas-toolbar-item" v-if="item.title != '全屏' && item.title != '地形'" @click="leftMenu(item)"
                v-for="item in toolbar" :key="item.id" :class="{ 'active': activeToolId === item.id }">
                <img :src="item.img" :title="item.title" />
                <span>{{ item.title }}</span>
                <div v-if="item.title != '全屏' && item.title != '专业' && item.title != '工具'"
                    class="marsfas-toolbar-item-line"></div>
            </div>
        </div>
        <!-- 全屏工具栏 -->
        <div class="marsfas-toolbar fullsceens">
            <div class="marsfas-toolbar-item" v-if="item.title == '全屏'" @click="leftMenu(item)" v-for="item in toolbar"
                :key="item.id">
                <img :src="item.img" :title="item.title" />
                <span>{{ item.title }}</span>
            </div>
        </div>
        <!-- 3D地图组件 -->
        <Mars3d @onMapload="onMapload" :terrain="true" ref="mars3d"></Mars3d>

        <!-- 火势信息弹窗 -->
        <div v-if="showFirePopup" class="fire-popup" :style="{top:popupTop+'px',right:popupLeft+'px'}">
            <div class="fire-popup-header">
                <span>火势信息</span>
                <button class="close-btn" @click="closePopup">×</button>
            </div>
            <div class="fire-popup-content">
                <div class="fire-info-item">
                    <div class="icon">
                        <img src="./img/wd.svg" alt="">
                    </div>
                    <div class="text">温度</div>
                    <div class="num">{{ xianshi.temperature }}</div>
                </div>
                <div class="fire-info-item">
                    <div class="icon"><img src="./img/sd.svg" alt=""></div>
                    <div class="text">湿度</div>
                    <div class="num">{{ xianshi.perimeter }}</div>
                </div>
                <div class="fire-info-item">
                    <div class="icon"><img src="./img/yl.svg" alt=""></div>
                    <div class="text">雨量</div>
                    <div class="num">{{ xianshi.area }}</div>
                </div>
                <div class="fire-info-item">
                    <div class="icon"><img src="./img/fx.svg" alt=""></div>
                    <div class="text">风速</div>
                    <div class="num">{{ xianshi.windSpeed }}</div>
                </div>
               <div class="fire-info-item">
                    <div class="icon"><img src="./img/fs.svg" alt=""></div>
                    <div class="text">风向</div>
                    <div class="num">{{ xianshi.windDirection }}</div>
                </div>
            </div>
            <div class="time">数据时间：{{ xianshi.time }}</div>
        </div>

        <!-- 选点提示 -->
        <div v-if="isMarking" class="marking-tooltip">
            点击地图添加标记点，按ESC取消
        </div>

        <!-- 推演控制栏（tuiyan）-->
        <div class="fire-spread-model" v-if="markerCount" :style="{ bottom: configEnabled ? '260px' : '50px' }">
            <div class="fire-spread-model-header">
                <div class="fire-spread-model-header-left">
                    <div class="fire-spread-model-header-item-title">火势蔓延模型推演</div>
                </div>
                <div class="fire-spread-model-header-right">
                    <div class="config-toggle">
                        <span class="config-text">参数配置</span>
                        <div class="toggle-switch" :class="{ active: configEnabled }" @click="handleSwitchChange">
                            <div class="toggle-handle"></div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="fire-spread-model-content">
                <div class="timeline-control">
                    <div class="play-button" :class="{ playing: isPlaying }" @click="togglePlay">
                        <div class="play-icon"></div>
                    </div>
                    <div class="timeline-container">
                        <div class="timeline-bar">
                            <div class="timeline-progress" :style="{ width: progressWidth + '%' }"></div>
                            <div class="timeline-indicator" :style="{ left: progressWidth + '%' }"></div>
                        </div>
                        <div class="timeline-labels">
                            <div class="timeline-label" :class="{ current: isCurrentTimeLabel(0) }"
                                @click="jumpToTime(0)">现在</div>
                            <div class="timeline-label" :class="{ current: isCurrentTimeLabel(0.5) }"
                                @click="jumpToTime(0.5)">0.5小时后</div>
                            <div class="timeline-label" :class="{ current: isCurrentTimeLabel(1) }"
                                @click="jumpToTime(1)">1小时后</div>
                            <div class="timeline-label" :class="{ current: isCurrentTimeLabel(1.5) }"
                                @click="jumpToTime(1.5)">1.5小时后</div>
                            <div class="timeline-label" :class="{ current: isCurrentTimeLabel(2) }"
                                @click="jumpToTime(2)">2小时后</div>
                            <div class="timeline-label" :class="{ current: isCurrentTimeLabel(2.5) }"
                                @click="jumpToTime(2.5)">2.5小时后</div>
                            <div class="timeline-label" :class="{ current: isCurrentTimeLabel(3) }"
                                @click="jumpToTime(3)">3小时后</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="peizhi" v-if="configEnabled">
            <div class="pztop">
                <div class="text">参数配置</div>
                <div class="buttons">
                    <div class="btn1" @click="fuyuan">
                        <img src="./img/conzhi.svg" style="margin-right: 4px;" alt="">
                        恢复初始
                    </div>
                    <div class="btn2" @click="moni">模拟应用</div>
                </div>

            </div>
            <div class="pzcontent">
                <!-- 温度滑块：绑定 temp 相关事件和变量 -->
                <div class="contend">
                    <div class="textup">
                        <div class="fanwei">温度(-10~60℃)</div>
                        <div class="shuju">{{ currentTemp.toFixed(1) }}°C</div>
                    </div>
                    <!-- 温度滑块容器：绑定温度专属拖拽事件 -->
                    <div class="lan" @mousedown="startTempDrag" @touchstart="startTempDrag" @mouseleave="endTempDrag">
                        <!-- 温度三角形：绑定 tempWdu 位置 -->
                        <div class="sanjiao" :style="{ left: tempWdu + '%' }"></div>
                    </div>
                    <div class="textdown">
                        <div class="ganshou">寒冷</div>
                        <div class="ganshou">温和</div>
                        <div class="ganshou">炎热</div>
                    </div>
                </div>

                <!-- 风速滑块：绑定 wind 相关事件和变量 -->
                <div class="contend">
                    <div class="textup">
                        <div class="fanwei">风速(0~20m/s)</div>
                        <div class="shuju">{{ currentWind.toFixed(1) }}m/s</div>
                    </div>
                    <!-- 风速滑块容器：修改为 背景条 + 进度条 + 三角形 结构 -->
                    <div class="lan wind-progress-bar" @mousedown="startWindDrag" @touchstart="startWindDrag"
                        @mouseleave="endWindDrag">
                        <!-- 1. 背景条（对应推演的 .timeline-bar） -->
                        <div class="wind-bar-bg">
                            <!-- 2. 进度条（对应推演的 .timeline-progress，宽度随 windWdu 变化） -->
                            <div class="wind-bar-progress" :style="{ width: windWdu + '%' }"></div>
                            <!-- 3. 三角形指示器（对应推演的 .timeline-indicator，位置随 windWdu 变化） -->
                            <div class="wind-bar-indicator" :style="{ left: windWdu + '%' }"></div>
                        </div>
                    </div>
                    <div class="textdown">
                        <div class="ganshou">无风</div>
                        <div class="ganshou">微风</div>
                        <div class="ganshou">强风</div>
                        <div class="ganshou">暴风</div>
                    </div>
                </div>

                <div class="contend">
                    <div class="textup">
                        <div class="fanwei">风向</div>
                        <div class="shuju">{{ fangx[fenxindex].name }}风</div>
                    </div>
                    <div class="fengx">
                        <div class="fengxitem" :class="fenxindex == index ? 'active' : ''"
                            v-for="(item, index) in fangx" :key="index" @click="fenxindex = index">{{ item.name }}风
                        </div>
                    </div>
                </div>
                <div class="contend">
                    <div class="textup">
                        <div class="fanwei">坡向(自动提取)</div>
                        <div class="shuju">{{ fangx[poxindex].name }}</div>
                    </div>
                    <div class="fenx">
                        <div class="fenxitem" :class="poxindex == index ? 'active2' : ''" v-for="(item, index) in fangx"
                            :key="index">{{ item.name }}</div>
                    </div>
                </div>
                <div class="contend">
                    <div class="textup">
                        <div class="fanwei">坡度(自动提取)</div>
                        <div class="shuju">{{ podu }}°</div>
                    </div>
                    <div class="box">
                        <div class="poimg"></div>
                        <div class="box1" :style="{
                            transform: 'rotate(' + (-podu) + 'deg)',
                            transformOrigin: '0 0'  /* 设置旋转原点为左上角 */
                        }">
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
var mapsqx; // 地图实例
import Mars3d from '@/components/mars-map/index.vue';
import { Switch, Slider } from 'ant-design-vue';
import Axios from 'axios';
import * as mars3d from "mars3d" // 引入mars3d库
import { ACCESS_TOKEN } from '@/store/mutation-types'
import Vue from 'vue';
var graphicLayer = null;
var clickHandler = null;
var simulationTimer = null;
let slopeAnalysis; // 坡度坡向分析对象

export default {
    name: 'manyanmoni',
    components: { Mars3d, ASwitch: Switch, ASlider: Slider },
    data() {
        return {
            // 工具栏数据
            toolbar: [
                { id: 2, img: require('./img/xuandian.svg'), selimg: null, title: '选点' },
                { id: 1, img: require('./img/tc.svg'), selimg: null, title: '图层' },
                { id: 3, img: require('./img/ls.svg'), selimg: null, title: '工具' },
                { id: 4, img: require('./img/qp.svg'), selimg: null, title: '全屏' },
            ],
            tuping: { bofan: require('./img/bofan.svg'), zanting: require('./img/zanting.svg') },
            thresholdData: [],
            detailmodel: { triggerParam: '', weatherJson: {} },
            isMarking: false,
            activeToolId: null,
            simSwitch: false,
            configEnabled: false,
            isPlaying: false,
            totalDuration: 3,
            markerCount: false,
            progressWidth: 0,
            huoshi: [],
            // 火势弹窗相关数据
            showFirePopup: false,
            popupLeft: 0,
            popupTop: 0,
            xianshi:{
                time: '2025-10-10 12:00:00',
                area: 0,
                perimeter: 0,
                temperature: 0,
                windSpeed: 0,
                windDirection: '东风'
            },
            currentFireData: [{
                time: '2025-10-10 12:00:00',
                area: 0,
                perimeter: 0,
                temperature: 0,
                windSpeed: 0,
                windDirection: '东风'
            },
            {
                time: '2025-10-10 13:00:00',
                area: 0,
                perimeter: 0,
                temperature: 0,
                windSpeed: 0,
                windDirection: '东风'
            },
            {
                time: '2025-10-10 14:00:00',
                area: 0,
                perimeter: 0,
                temperature: 0,
                windSpeed: 0,
                windDirection: '东风'
            },
            {
                time: '2025-10-10 15:00:00',
                area: 0,
                perimeter: 0,
                temperature: 0,
                windSpeed: 0,
                windDirection: '东风'
            }
        ],
            // 时间点配置：0小时无图层，从0.5小时开始，3小时为最后一个
            fireDataMap: [
                { time: 0, progress: 0, index: -1, label: "现在" },       // 0小时无图层
                { time: 0.5, progress: 16.67, index: 0, label: "0.5小时后" }, // 0.5小时 → huoshi[0]
                { time: 1, progress: 33.33, index: 1, label: "1小时后" },    // 1小时 → huoshi[1]
                { time: 1.5, progress: 50.00, index: 2, label: "1.5小时后" },// 1.5小时 → huoshi[2]
                { time: 2, progress: 66.67, index: 3, label: "2小时后" },    // 2小时 → huoshi[3]
                { time: 2.5, progress: 83.33, index: 4, label: "2.5小时后" },// 2.5小时 → huoshi[4]
                { time: 3, progress: 100, index: 5, label: "3小时后" }       // 3小时 → huoshi[5]（最后一个图层）
            ],
            currentFireGraphics: [],
            // 温度相关
            tempWdu: 30,
            isTempDragging: false,
            minTemp: -10,
            maxTemp: 60,
            // 风速相关
            windWdu: 20,
            isWindDragging: false,
            minWind: 0,
            maxWind: 20,
            //风向相关
            fangx: [
                { id: 1, name: '西北', angle: 315 },
                { id: 2, name: '北', angle: 0 },
                { id: 3, name: '东北', angle: 45 },
                { id: 4, name: '西', angle: 270 },
                { id: 5, name: '', angle: -1 },
                { id: 6, name: '东', angle: 90 },
                { id: 7, name: '西南', angle: 225 },
                { id: 8, name: '南', angle: 180 },
                { id: 9, name: '东南', angle: 135 }
            ],
            fenxindex: 7,
            poxindex: 7,//初始坡向位置
            podu: 45,//初始坡度值
            poduimg: [
                { id: 45, img: require('./img/podu1.svg') },
            ]
        };
    },
    computed: {
        currentTemp() {
            const tempRange = this.maxTemp - this.minTemp;
            return this.minTemp + (this.tempWdu / 100) * tempRange;
        },
        currentWind() {
            const windRange = this.maxWind - this.minWind;
            return this.minWind + (this.windWdu / 100) * windRange;
        },
    },
    created() {
        document.addEventListener('keydown', this.handleKeyDown);
        document.addEventListener('mousemove', this.handleDrag);
        document.addEventListener('mouseup', this.endAllDrag);
        document.addEventListener('touchmove', this.handleDrag, { passive: false });
        document.addEventListener('touchend', this.endAllDrag);
    },
    beforeUnmount() {
        document.removeEventListener('mousemove', this.handleDrag);
        document.removeEventListener('mouseup', this.endAllDrag);
        document.removeEventListener('touchmove', this.handleDrag);
        document.removeEventListener('touchend', this.endAllDrag);
    },
    beforeDestroy() {
        document.removeEventListener('keydown', this.handleKeyDown);
        this.clearMarkingMode();
        this.stopSimulation();
        // 清理坡度分析对象
        if (mapsqx) {
            mapsqx.removeThing(slopeAnalysis);
        }
    },
    methods: {
        // 清除上一个点的所有历史数据
        clearPreviousMarkerData() {
            // 1. 清除历史标记点
            if (graphicLayer) {
                graphicLayer.clear();
                this.currentFireGraphics = [];
            }

            // 2. 清除坡度分析结果
            if (slopeAnalysis) {
                slopeAnalysis.clear();
            }

            // 3. 重置推演状态
            this.progressWidth = 0;
            this.isPlaying = false;
            this.stopSimulation();
            this.markerCount = false;
            
            // 4. 轻提示
            if (this.markerCount) {
                this.$message.info("已切换到新标记点，正在重新分析坡度并推演火势");
            }
        },

        // 模拟应用
        moni() {
            if (!graphicLayer || graphicLayer.graphics.length === 0) {
                this.$message.warning("请先在地图上通过「选点」工具添加标记点，再进行模拟！");
                return;
            }
            // 重置到初始位置（0%进度）
            const initConfig = this.fireDataMap.find(item => item.time === 0);
            this.progressWidth = initConfig ? initConfig.progress : 0;
            this.isPlaying = false;
            this.stopSimulation();

            // 获取当前选中的坡向数据（名称和角度）
            const selectedSlopeDir = this.fangx[this.fenxindex];
            const baseConfig = {
                temperature: this.currentTemp.toFixed(1),
                windDirection: this.fangx[this.fenxindex].name + "风",
                windDirectionIndex: this.fenxindex,
                slope: this.podu,
                slopeDirection: selectedSlopeDir.name,  // 动态坡向名称
                slopeDirectionAngle: selectedSlopeDir.angle,  // 动态坡向角度
                windSpeed: this.currentWind.toFixed(1),
            };
            const firstMarker = graphicLayer.graphics[0];
            const markerPosition = firstMarker.position;
            const cartographic = mars3d.Cesium.Cartographic.fromCartesian(markerPosition);
            const markerGeoInfo = {
                longitude: mars3d.Cesium.Math.toDegrees(cartographic.longitude).toFixed(6),
                latitude: mars3d.Cesium.Math.toDegrees(cartographic.latitude).toFixed(6),
                altitude: (cartographic.height).toFixed(2),
            };

            const simulationParams = {
                ...baseConfig,
                ...markerGeoInfo,
            };
            const pares = {
                p_lng: this.parseToNumber(simulationParams.longitude, '经度'),
                p_lat: this.parseToNumber(simulationParams.latitude, '纬度'),
                T: parseFloat(simulationParams.temperature) || 20,
                V: parseFloat(simulationParams.windSpeed) || 2,
                h: this.parseToNumber(simulationParams.altitude, '高度'),
                L: 5,
                banjing: 500,
                perstep: 10,
                theta: selectedSlopeDir.angle,
                shpnum: 6,
                cbrt: 1,
            }
            console.log("index",this.fenxindex);
            
            console.log(selectedSlopeDir);
            
            console.log("=== 火势蔓延模拟参数（含动态坡向）===", pares);
            this.postdata(pares).then(() => {
                if (this.huoshi && this.huoshi.length > 0) {
                    if(this.configEnabled){
                        this.$message.success("模拟应用成功！已生成火势蔓延数据");
                    }
                    this.clearFireGraphics();
                }
            });
        },
        parseToNumber(value, paramName) {
            const trimmedValue = (value || '').trim();
            if (!trimmedValue) {
                this.$message.warning(`${paramName}不能为空，请重新选点！`);
                return 0;
            }

            const numValue = Number(trimmedValue);

            if (isNaN(numValue) || !isFinite(numValue)) {
                this.$message.error(`${paramName}格式错误（${trimmedValue}），请重新选点！`);
                return 0;
            }

            if (paramName === '经度' && (numValue < 73 || numValue > 135)) {
                this.$message.warning(`经度${numValue}超出合理范围（73~135°），已自动调整！`);
                return Math.max(73, Math.min(135, numValue));
            }
            if (paramName === '纬度' && (numValue < 18 || numValue > 53)) {
                this.$message.warning(`纬度${numValue}超出合理范围（18~53°），已自动调整！`);
                return Math.max(18, Math.min(53, numValue));
            }

            return numValue;
        },
          async fetchMeteorologicalData(lng, lat) {
    // 验证参数
    if (typeof lng !== 'number' || typeof lat !== 'number') {
      const error = new Error('经度和纬度必须是数字类型');
      this.meteorologicalError = error.message;
      throw error;
    }

    // 设置加载状态
    this.isLoadingMeteorological = true;
    this.meteorologicalError = null;

    try {
      // 构建请求参数
      const params = {
        lng: lng,
        lat: lat
      };

      // 调用接口
      const response = await Axios.get('http://36.133.116.100:25025/system/Meteorological/getMeteorological', {
        params: params,
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'x-access-token':Vue.ls.get(ACCESS_TOKEN)
        }
      });

      // 检查响应是否成功
      if (response.data && response.data.success) {
        // 存储气象数据
        this.meteorologicalData = response.data.result;
        
        // 可选：在控制台输出数据以便调试
        console.log('气象数据获取成功:', this.meteorologicalData);
        
        return response.data.result;
      } else {
        // 处理接口返回的错误
        const errorMessage = response.data.message || '获取气象数据失败';
        this.meteorologicalError = errorMessage;
        throw new Error(errorMessage);
      }
    } catch (error) {
      // 处理请求错误
      let errorMsg = '获取气象数据时发生错误';
      
      if (error.response) {
        // 服务器返回了错误状态码
        errorMsg = `服务器错误: ${error.response.status} ${error.response.statusText}`;
      } else if (error.request) {
        // 请求已发出但没有收到响应
        errorMsg = '网络错误: 无法连接到服务器';
      } else {
        // 其他错误
        errorMsg = error.message;
      }
      
      this.meteorologicalError = errorMsg;
      console.error('获取气象数据失败:', error);
      throw new Error(errorMsg);
    } finally {
      // 无论成功与否，都取消加载状态
      this.isLoadingMeteorological = false;
    }
  },



  /**
   * 清空气象数据
   */
  clearMeteorologicalData() {
    this.meteorologicalData = null;
    this.meteorologicalError = null;
  },
        async postdata(pares) {
            try {
                const response = await Axios.get('http://58.144.147.215:90/wxhctsfire', { params: pares })
                this.huoshi = response.data.map(item => {
                    const parsed = JSON.parse(item);
                    return parsed.features[0].geometry.coordinates[0];
                });

                console.log('火势蔓延数据：', this.huoshi);
                return this.huoshi;
            } catch (error) {
                this.$message.error("模拟请求失败：" + error.message);
                console.error("接口错误：", error);
                throw error;
            }
        },
        clearFireGraphics() {
            if (!graphicLayer || this.currentFireGraphics.length === 0) return;
            this.currentFireGraphics.forEach(graphic => {
                graphicLayer.removeGraphic(graphic);
            });
            this.currentFireGraphics = [];
        },

        renderFireByIndex(dataIndex) {
      // 0小时无图层（index=-1）
      if (dataIndex === -1) {
        this.clearFireGraphics();
        return;
      }
      
      // 容错处理
      if (!this.huoshi || dataIndex < 0 || dataIndex >= this.huoshi.length) {
        console.warn(`无对应时间点的图层数据（索引：${dataIndex}）`);
        this.$message.warning(`当前时间点无火势数据，请检查接口返回`);
        return;
      }

      this.clearFireGraphics();

      const fireCoordinates = this.huoshi[dataIndex];
      if (!Array.isArray(fireCoordinates) || fireCoordinates.length < 3) {
        console.warn(`第${dataIndex + 1}组火势数据格式错误，无法渲染`);
        return;
      }

      const polygonPositions = fireCoordinates.map(([lng, lat]) => {
        const cartesian = mars3d.Cesium.Cartesian3.fromDegrees(lng, lat);
        const cartographic = mars3d.Cesium.Cartographic.fromCartesian(cartesian);
        const alt = cartographic.height || 0;
        return [lng, lat, alt + 1];
      });

      // 计算火势面积和周长
      const area = this.calculatePolygonArea(fireCoordinates);
      const perimeter = this.calculatePolygonPerimeter(fireCoordinates);
      
      const fireGraphic = new mars3d.graphic.PolygonEntity({
        positions: polygonPositions,
        style: {
          color: "rgba(255, 69, 0, 0.4)",
          outline: true,
          outlineColor: "rgba(255, 0, 0, 0.8)",
          outlineWidth: 2,
          clampToGround: true,
          customClass: "fire-polygon",
          classificationType: mars3d.Cesium.ClassificationType.TERRAIN
        },
        attr: {
          name: `火势范围_${(dataIndex * 0.5 + 0.5).toFixed(1)}h后`,
          time: `${(dataIndex * 0.5 + 0.5).toFixed(1)}小时后`,
          area: area,
          perimeter: perimeter,
          temperature: this.currentTemp.toFixed(1),
          windSpeed: this.currentWind.toFixed(1),
          windDirection: this.fangx[this.fenxindex].name + "风"
        }
      });

      // 添加鼠标事件 - 使用箭头函数确保正确的this指向
      fireGraphic.on(mars3d.EventType.mouseOver, (event) => {
        this.showFireInfo(event, fireGraphic);
      });
      
      fireGraphic.on(mars3d.EventType.mouseOut, (event) => {
        this.hideFireInfo();
      });

      graphicLayer.addGraphic(fireGraphic);
      this.currentFireGraphics.push(fireGraphic);

      this.focusFireCenter(fireCoordinates);
    },

    // 显示火势信息弹窗
    showFireInfo(event, graphic) {
      if (!graphic || !graphic.attr) return;
      
      // 使用Vue.set或直接赋值确保响应式更新
      this.popupLeft = event.windowPosition.x + 10;
      this.popupTop = event.windowPosition.y + 10;
      console.log(this.popupLeft, this.popupTop,event);
      
      // 确保响应式更新
      this.showFirePopup = true;
      
      
      // 强制更新DOM（如果必要）
      this.$nextTick(() => {
        console.log('DOM已更新，弹窗应该显示');
      });
    },

    // 隐藏火势信息弹窗
    hideFireInfo() {
      this.showFirePopup = false;
      console.log('隐藏火势信息弹窗');
    },

    // 关闭弹窗
    closePopup() {
      this.showFirePopup = false;
    },

        // 计算多边形面积（简化版）
        calculatePolygonArea(coordinates) {
            if (!coordinates || coordinates.length < 3) return 0;
            
            // 简化计算 - 实际应用中可能需要更复杂的算法
            let area = 0;
            const n = coordinates.length;
            
            for (let i = 0; i < n; i++) {
                const j = (i + 1) % n;
                area += coordinates[i][0] * coordinates[j][1];
                area -= coordinates[j][0] * coordinates[i][1];
            }
            
            area = Math.abs(area) / 2;
            
            // 转换为平方米（简化估算）
            return area * 100000000;
        },

        // 计算多边形周长
        calculatePolygonPerimeter(coordinates) {
            if (!coordinates || coordinates.length < 2) return 0;
            
            let perimeter = 0;
            const n = coordinates.length;
            
            for (let i = 0; i < n; i++) {
                const j = (i + 1) % n;
                const dx = coordinates[j][0] - coordinates[i][0];
                const dy = coordinates[j][1] - coordinates[i][1];
                perimeter += Math.sqrt(dx * dx + dy * dy);
            }
            
            // 转换为米（简化估算）
            return perimeter * 100000;
        },

        getFireIndexByProgress(progress) {
            // 从小到大遍历，找到正确的区间匹配
            for (let i = 0; i < this.fireDataMap.length; i++) {
                const current = this.fireDataMap[i];
                const next = this.fireDataMap[i + 1];
                // 进度≤第一个时间点（0%）→ 索引-1（无图层）
                if (progress <= current.progress) {
                    return current.index;
                }
                // 进度在当前与下一个时间点之间 → 索引i
                if (next && progress > current.progress && progress < next.progress) {
                    return current.index;
                }
            }
            // 进度≥最后一个时间点（100%）→ 最后一个索引
            return this.fireDataMap[this.fireDataMap.length - 1].index;
        },

        focusFireCenter(coordinates) {
            if (!mapsqx || coordinates.length === 0) return;
            const lngSum = coordinates.reduce((sum, [lng]) => sum + lng, 0);
            const latSum = coordinates.reduce((sum, [, lat]) => sum + lat, 0);
            const centerLng = lngSum / coordinates.length;
            const centerLat = latSum / coordinates.length;
            mapsqx.flyTo({
                lng: centerLng,
                lat: centerLat,
                alt: 1000,
                heading: 0,
                pitch: -60
            });
        },

        handleKeyDown(e) {
            if (e.key === 'Escape' && this.isMarking) {
                this.clearMarkingMode();
            }
        },
        fuyuan() {
            this.fenxindex = 7;
            this.windWdu = 20;
            this.tempWdu = 20;
            this.progressWidth = 0;
            this.isPlaying = false;
            if (simulationTimer) {
                clearInterval(simulationTimer);
                simulationTimer = null;
            }
            this.clearFireGraphics();
        },
        startTempDrag(e) {
            e.preventDefault();
            this.isTempDragging = true;
            this.updateTempPosition(e);
        },
        endTempDrag() {
            this.isTempDragging = false;
            console.log('最终温度:', this.currentTemp.toFixed(1), '°C');
        },
        updateTempPosition(e) {
            const tempBar = e.currentTarget;
            const rect = tempBar.getBoundingClientRect();
            const barWidth = rect.width;

            const clientX = e.type.includes('mouse') ? e.clientX : e.touches[0].clientX;

            let position = ((clientX - rect.left) / barWidth) * 100;
            position = Math.max(0, Math.min(100, position));

            this.tempWdu = position;
        },

        startWindDrag(e) {
            e.preventDefault();
            this.isWindDragging = true;
            this.updateWindPosition(e);
        },
        endWindDrag() {
            this.isWindDragging = false;
            console.log('最终风速:', this.currentWind.toFixed(1), 'm/s');
        },
        updateWindPosition(e) {
            const windBar = e.currentTarget;
            const rect = windBar.getBoundingClientRect();
            const barWidth = rect.width;

            const clientX = e.type.includes('mouse') ? e.clientX : e.touches[0].clientX;

            let position = ((clientX - rect.left) / barWidth) * 100;
            position = Math.max(0, Math.min(100, position));

            this.windWdu = position;
        },

        handleDrag(e) {
            if (this.isTempDragging) {
                e.preventDefault();
                this.updateTempPosition(e);
            } else if (this.isWindDragging) {
                e.preventDefault();
                this.updateWindPosition(e);
            }
        },
        endAllDrag() {
            this.isTempDragging = false;
            this.isWindDragging = false;
        },

        clearMarkingMode() {
            if (this.isMarking && mapsqx && clickHandler) {
                mapsqx.off(mars3d.EventType.click, clickHandler);
                clickHandler = null;
            }
            this.isMarking = false;
            this.activeToolId = null;
        },
        onMapload(map) {
            const that = this;
            mapsqx = map;
            graphicLayer = new mars3d.layer.GraphicLayer();
            graphicLayer.on(mars3d.EventType.click, function (event) {
                if (event.graphic) {
                    that.opdetail(event.graphic.attr.data);
                }
            });
            mapsqx.addLayer(graphicLayer);

            // 初始化坡度坡向分析工具
            this.initSlopeAnalysis();
        },

        // 初始化坡度坡向分析对象
        initSlopeAnalysis() {
            slopeAnalysis = new mars3d.thing.Slope({
                arrow: {
                    scale: 0.3,
                    color: mars3d.Cesium.Color.YELLOW,
                    width: 15,
                    show: true
                }
            });
            mapsqx.addThing(slopeAnalysis);

            // 监听坡度分析完成事件
            slopeAnalysis.on(mars3d.EventType.end, (event) => {
                this.handleSlopeResult(event.data[0]);
            });
        },

        // 处理坡度坡向分析结果
        handleSlopeResult(result) {
            if (!result) return;

            // 更新坡度值
            this.podu = Math.round(result.slope);

            // 根据坡向角度计算对应的方向索引
            const directionAngle = result.direction;
            const closestDir = this.getClosestDirection(directionAngle);
            this.poxindex = closestDir.index;
        },

        // 根据角度找到最接近的方向
        getClosestDirection(angle) {
            let minDiff = 360;
            let closestIndex = 0;

            this.fangx.forEach((dir, index) => {
                if (dir.angle === -1) return;

                const diff = Math.min(
                    Math.abs(angle - dir.angle),
                    360 - Math.abs(angle - dir.angle)
                );

                if (diff < minDiff) {
                    minDiff = diff;
                    closestIndex = index;
                }
            });

            return { index: closestIndex, direction: this.fangx[closestIndex] };
        },

        jumpToTime(time) {
            const matched = this.fireDataMap.find(item => item.time === time);
            if (matched) {
                this.progressWidth = matched.progress;
                this.renderFireByIndex(matched.index);
            }
            if(time==0||time==0.5){
                this.xianshi=this.currentFireData[0]
                console.log(this.xianshi,this.currentFireData[0]);
            }
            else if(time==1||time==1.5){
                this.xianshi=this.currentFireData[1]
                console.log(this.xianshi,this.currentFireData[1]);
            }
            else if(time==2||time==2.5){
                this.xianshi=this.currentFireData[2]
                console.log(this.xianshi,this.currentFireData[2]);
            }
            else if(time==3){
                this.xianshi=this.currentFireData[3]
                console.log(this.xianshi,this.currentFireData[3]);
            }
            
            
        },
        isCurrentTimeLabel(time) {
            const matched = this.fireDataMap.find(item => item.time === time);
            return matched ? Math.abs(this.progressWidth - matched.progress) < 0.01 : false;
        },
        opdetail(obj) {
            this.detailmodel = obj;
            layer.open({
                id: `jczdetail123`,
                title: '详情',
                skin: 'layer_styleback',
                type: 1,
                offset: 'c',
                shade: false,
                resize: false,
                content: $(`#jczdetailid`),
                end: () => { }
            });
        },
        togglePlay() {
            this.isPlaying = !this.isPlaying;
            if (this.isPlaying) {
                // 每1秒切换到下一个时间点
                simulationTimer = setInterval(() => {
                    // 找到当前进度对应的配置
                    const currentConfig = this.fireDataMap.find(item => 
                        Math.abs(item.progress - this.progressWidth) < 0.01
                    );
                    if (!currentConfig) return;

                    // 计算下一个配置的索引
                    const currentIndex = this.fireDataMap.indexOf(currentConfig);
                    const nextIndex = Math.min(currentIndex + 1, this.fireDataMap.length - 1);
                    const nextConfig = this.fireDataMap[nextIndex];

                    // 更新进度条并渲染对应图层
                    this.progressWidth = nextConfig.progress;
                    this.renderFireByIndex(nextConfig.index);

                    // 播放到3小时后自动停止
                    if (nextConfig.time === 3) {
                        this.isPlaying = false;
                        clearInterval(simulationTimer);
                    }
                }, 1000);
            } else {
                clearInterval(simulationTimer);
            }
        },
        leftMenu(obj) {
            this.clearMarkingMode();
            switch (obj.id) {
                case 1:
                    mars3d.widget.activate({
                        name: '图层',
                        icon: 'fa fa-tasks',
                        uri: 'widgets/manageLayers/widget.js'
                    });
                    break;
                case 2:
                    this.startMarkingMode();
                    break;
                case 3:
                    mars3d.widget.activate({
                        name: '图上量算',
                        icon: 'fa fa-calculator',
                        uri: 'widgets/measure/widget.js'
                    });
                    break;
                case 4:
                    const element = document.documentElement;
                    document.fullscreenElement ? document.exitFullscreen() : element.webkitRequestFullscreen();
                    break;
            }
        },
        startMarkingMode() {
            this.isMarking = true;
            this.activeToolId = 2;
            if (!mapsqx) return;

            // 清除上一个点的所有历史数据
            this.clearPreviousMarkerData();
            this.clearMeteorologicalData();//清除上一个点的气象数据
            clickHandler = (event) => {
                this.addMarker(event);
                this.clearMarkingMode();
            };
            mapsqx.on(mars3d.EventType.click, clickHandler);
        },
        addMarker(event) {
            if (!graphicLayer || !mapsqx) return;
            
            // 清除上一个点的火势图形
            this.clearFireGraphics();
            this.clearMeteorologicalData();//清除上一个点的气象数据
            let position;
            if (event.cartesian) {
                const cartographic = mars3d.Cesium.Cartographic.fromCartesian(event.cartesian);
                position = {
                    lng: mars3d.Cesium.Math.toDegrees(cartographic.longitude),
                    lat: mars3d.Cesium.Math.toDegrees(cartographic.latitude),
                    alt: cartographic.height
                };
            } else if (event.position) {
                const cartesian = mapsqx.camera.pickEllipsoid(
                    event.position,
                    mapsqx.scene.globe.ellipsoid
                );
                if (cartesian) {
                    const cartographic = mars3d.Cesium.Cartographic.fromCartesian(cartesian);
                    position = {
                        lng: mars3d.Cesium.Math.toDegrees(cartographic.longitude),
                        lat: mars3d.Cesium.Math.toDegrees(cartographic.latitude),
                        alt: cartographic.height
                    };
                }
            }
            if (!position) return;

            // 创建标记点
            const pointGraphic = new mars3d.graphic.PointEntity({
                position: [position.lng, position.lat, position.alt],
                style: {
                    color: '#ff0000',
                    pixelSize: 10,
                    outlineColor: '#ffffff',
                    outlineWidth: 2,
                    clampToGround: true
                },
                attr: {
                    data: {
                        name: '标记点',
                        coordinates: `${position.lng.toFixed(6)}, ${position.lat.toFixed(6)}`,
                        description: '通过选点工具添加的标记'
                    }
                }
            });
            graphicLayer.addGraphic(pointGraphic);
            this.markerCount = true;
            this.opdetail(pointGraphic.attr.data);

            // 选点后进行坡度坡向分析
            this.analyzeSlopeAtPoint([position.lng, position.lat, position.alt]);
            this.fetchMeteorologicalData(108.245027,30.916832); // 获取气象数据
            // 打点完成后自动调用模拟接口
            setTimeout(() => {
                this.moni();
            }, 500);
        },

        // 分析指定点的坡度坡向
        async analyzeSlopeAtPoint(position) {
            if (!slopeAnalysis || !mapsqx) return;

            // 清除之前的分析结果
            slopeAnalysis.clear();

            // 对选中的点进行坡度坡向分析
            await slopeAnalysis.add([position], {
                splitNum: 1,
                radius: 1,
                count: 4
            });
        },

        handleSwitchChange() {
            this.configEnabled = !this.configEnabled;
        },
        handlePlay() {
            this.isPlaying = !this.isPlaying;
            this.isPlaying ? this.startSimulation() : this.stopSimulation();
        },
        stopSimulation() {
            if (simulationTimer) {
                clearInterval(simulationTimer);
                simulationTimer = null;
            }
        },
    }
}
</script>

<style scoped lang='less'>
.marsfas {
    height: calc(100vh - 64px);
    width: 100%;
    position: relative;

    // 给火势图形添加自定义类（需在创建PolygonEntity时指定customClass）
    :deep(.fire-polygon) {
        animation: firePulse 2s infinite alternate;
        cursor: pointer;
    }

    // 呼吸动画：透明度和边框宽度交替变化
    @keyframes firePulse {
        0% {
            opacity: 0.4;
            outline-width: 2px;
        }

        100% {
            opacity: 0.7;
            outline-width: 3px;
        }
    }

    // 火势信息弹窗样式
    .fire-popup {
        position: absolute;
        z-index: 9999;
        background:#181818bb;
        border-radius: 8px;
        padding: 12px;
        width: 280px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
        backdrop-filter: blur(10px);
        
        .fire-popup-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 10px;
            padding-bottom: 8px;
            
            span {
                color: #fff;
                font-weight: bold;
                font-size: 16px;
            }
            
            .close-btn {
                background: none;
                border: none;
                color: #fff;
                font-size: 18px;
                cursor: pointer;
                padding: 0;
                width: 24px;
                height: 24px;
                display: flex;
                align-items: center;
                justify-content: center;
                
                &:hover {
                    background: rgba(255, 0, 111, 0.3);
                    border-radius: 50%;
                }
            }
        }
        
        .fire-popup-content {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: left;
            border-bottom:1px solid #ffffff1e ;
            .fire-info-item {
                width: 80px;
                height: 80px;
               display: flex;
               flex-direction: column;
               align-items: center;
               .icon{
                img{
                    width: 20px;
                height: 20px;
                }
                margin-bottom: 5px;
               }
               .text{
                color: #ffffff5e;
                font-size: 12px;
                margin-bottom: 5px;
               }
               .num{
                color: #ffffff;
                font-size: 16px;
               }
            }
        }
        .time{
                width: 100%;
                height: 30px;
                line-height: 30px;
                text-align: center;
                    color: #ffffffb3;
                    font-size: 14px;
            }
    }

    &-toolbar {
        position: absolute;
        z-index: 2;
        top: calc(5% + 208px + 10px);
        right: 26px;
        background: rgba(24, 24, 24, 0.75);
        border: 1px solid rgba(255, 255, 255, 0.2);
        backdrop-filter: blur(15px);
        border-radius: 8px;
        overflow: hidden;
        display: flex;
        width: 48px;
        flex-direction: column;

        &-item {
            width: 100%;
            height: 65px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            color: white;
            position: relative;
            font-size: 14px;
            transition: all 0.3s;

            >img {
                width: 22px;
                height: 22px;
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

        >.active {
            background: rgb(45, 91, 255);
            color: rgb(255, 255, 255);
        }
    }

    .fullsceens {
        top: calc(5% + 144px + 208px + 110px);
    }

    .peizhi {
        width: 100%;
        height: 200px;
        position: absolute;
        bottom: 0;
        z-index: 999;
        background: rgba(0, 0, 0);

        .pztop {
            width: 100%;
            height: calc(60px - 10px);
            padding: 5px 10px;
            border-bottom: 1px solid rgba(255, 255, 255, 0.2);
            display: flex;
            justify-content: space-between;
            align-items: center;

            .text {
                color: #fff;
                font-size: 16px;
            }

            .buttons {
                display: flex;

                .btn1 {
                    height: 30px;
                    border-radius: 4px;
                    border: #2D5BFF 1px solid;
                    padding: 2px 5px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    color: #fff;
                    font-size: 14px;
                    cursor: pointer;
                    margin-left: 10px;
                }

                .btn2 {
                    height: 30px;
                    border-radius: 4px;
                    background: #2D5BFF;
                    padding: 2px 14px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    color: #fff;
                    font-size: 14px;
                    cursor: pointer;
                    margin-left: 10px;
                }
            }
        }

        .pzcontent {
            width: 100%;
            height: calc(100% - 50px);
            display: flex;

            .contend {
                flex: 1;
                display: flex;
                flex-direction: column;
                justify-content: center;
                align-items: center;
                border-right: 1px solid rgba(255, 255, 255, 0.2);
                padding: 15px 25px;

                .box {
                    width: 100px;
                    height: 100px;
                    overflow: hidden;
                    .poimg {
                        width: 100px;
                        height: 100px;
                        border-bottom: #2D5BFF 1px solid;
                    }

                    .box1 {
                        width: 150px;
                        height: 140px;
                        background-color: #4e4f5073;
                    }
                }

                .wind-progress-bar {
                    // 清除原风速滑块的渐变背景（改为背景条+进度条结构）
                    background: transparent;
                    padding: 0; // 清除原有内边距，避免影响进度条位置

                    // 风速背景条（对应推演的 .timeline-bar）
                    .wind-bar-bg {
                        width: 100%;
                        height: 4px;
                        background: #666; // 与推演进度条背景色一致
                        border-radius: 2px; // 与推演进度条圆角一致
                        position: relative;
                    }

                    // 风速进度条（对应推演的 .timeline-progress）
                    .wind-bar-progress {
                        height: 100%;
                        background: #2D5BFF; // 与推演进度条颜色一致（蓝色）
                        border-radius: 2px; // 与推演进度条圆角一致
                        transition: width 0.3s ease; // 进度变化过渡动画，与推演一致
                        cursor: pointer;
                    }

                    // 风速三角形指示器（对应推演的 .timeline-indicator）
                    .wind-bar-indicator {
                        width: 0;
                        height: 0;
                        border-left: 6px solid transparent;
                        border-right: 6px solid transparent;
                        border-top: 8px solid #ffffff; // 与推演指示器颜色一致（白色）
                        position: absolute;
                        top: -6px; // 与推演指示器位置一致（向上偏移）
                        transform: translateX(-50%); // 水平居中对齐进度条
                        transition: left 0.3s ease; // 位置变化过渡动画，与推演一致
                    }
                }

                .lan {
                    width: 100%;
                    height: 4px;
                    background: linear-gradient(90deg, #3A83F3 0%, #2DA5A5 21%, #34B95B 50%, #AB6E4C 73%, #E94744 100%);
                    border-radius: 2px;
                    position: relative;
                    cursor: pointer;

                    .sanjiao {
                        width: 0;
                        height: 0;
                        border-left: 6px solid transparent;
                        border-right: 6px solid transparent;
                        border-top: 8px solid #ffffff;
                        position: absolute;
                        top: -4px;
                        transform: translateX(-50%);
                        transition: left 0.3s ease;
                    }

                }

                .fengx {
                    /* 九宫格容器设置为网格布局 */
                    display: grid;
                    /* 3x3网格，每个格子大小相等 */
                    grid-template-columns: repeat(3, 1fr);
                    grid-template-rows: repeat(3, 1fr);
                    /* 格子之间的间距 */
                    gap: 8px;
                    /* 根据需要设置容器大小 */
                    width: 300px;
                    height: 300px;
                }

                .fengxitem {
                    /* 每个格子的样式 */
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background-color: rgba(255, 255, 255, 0.1);
                    border-radius: 4px;
                    font-size: 14px;
                    color: #fff;
                    /* 可选：添加hover效果 */
                    transition: all 0.2s ease;
                    cursor: pointer;
                }

                .fengxitem:hover {
                    background-color: #2d5bff;
                    border-color: #2d5bff;
                }

                /* 隐藏中心格子（第5个元素，索引为4） */
                .fengxitem:nth-child(5) {
                    visibility: hidden;
                }

                .fenx {
                    /* 九宫格容器设置为网格布局 */
                    display: grid;
                    /* 3x3网格，每个格子大小相等 */
                    grid-template-columns: repeat(3, 1fr);
                    grid-template-rows: repeat(3, 1fr);
                    /* 格子之间的间距 */
                    gap: 8px;
                    /* 根据需要设置容器大小 */
                    width: 300px;
                    height: 300px;
                }

                .fenxitem {
                    /* 每个格子的样式 */
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background-color: rgba(81, 77, 77, 0.3);
                    border-radius: 4px;
                    font-size: 14px;
                    color: #fff;
                }

                .fenxitem:nth-child(5) {
                    visibility: hidden;
                }

                .active {
                    background-color: #2d5bff;
                    border-color: #2d5bff;
                }

                .active2 {
                    background-color: #2d5aff84;
                }

                .textup {
                    width: 100%;
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 10px;

                    .fanwei {
                        color: #fff;
                        font-size: 14px;
                    }

                    .shuju {
                        color: #fff;
                        font-size: 14px;
                    }
                }

                .textdown {
                    margin-top: 10px;
                    width: 100%;
                    display: flex;
                    justify-content: space-between;

                    .ganshou {
                        color: #fff;
                        font-size: 14px;
                    }
                }
            }

            .contend:last-child {
                border-right: none;
            }
        }
    }

    // 选点提示样式
    .marking-tooltip {
        position: absolute;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 100;
        background: rgba(0, 0, 0, 0.7);
        color: white;
        padding: 8px 16px;
        border-radius: 4px;
        font-size: 14px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
        backdrop-filter: blur(4px);
    }

    // 火势蔓延模型推演样式
    .fire-spread-model {

        position: absolute;
        left: 30px;

        width: 600px;

        background: rgba(24, 24, 24, 0.8);

        border-radius: 8px;

        padding: 14px 16px;

        z-index: 2000;

        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);



        .tuli-icon {

            display: flex;

            align-items: center;

            justify-content: center;

            gap: 10px;



            .tuli-icon-item {

                display: flex;

                align-items: center;

                justify-content: center;

                gap: 4px;

                background: rgba(255, 255, 255, 0.1);

                border-radius: 4px;

                padding: 8px;

            }



            .tuli-icon-round {

                width: 10px;

                height: 10px;

                border-radius: 50%;

            }



            .tuli-icon-text {

                color: #ffffff;

                font-size: 14px;

                font-family: Source Han Sans;

            }

        }

    }



    .fire-spread-model-header {

        display: flex;
        margin-bottom: 10px;
        justify-content: space-between;

        align-items: center;



        .fire-spread-model-header-item-title {

            color: #ffffff;

            font-size: 16px;

            font-weight: 500;

            font-family: Source Han Sans;

        }



        .fire-spread-model-header-right {

            display: flex;

            align-items: center;

            gap: 8px;



            .config-toggle {

                display: flex;

                align-items: center;

                gap: 8px;



                .config-text {

                    color: #ffffff;

                    font-size: 14px;

                    font-family: Source Han Sans;

                }



                .toggle-switch {

                    width: 40px;

                    height: 20px;

                    background: #666;

                    border-radius: 10px;

                    position: relative;

                    cursor: pointer;

                    transition: all 0.3s ease;



                    &.active {

                        background: #2cadff;

                    }



                    .toggle-handle {

                        width: 16px;

                        height: 16px;

                        background: #ffffff;

                        border-radius: 50%;

                        position: absolute;

                        top: 2px;

                        left: 2px;

                        transition: all 0.3s ease;

                    }



                    &.active .toggle-handle {

                        left: 22px;

                    }

                }

            }

        }

    }



    .fire-spread-model-content {

        .timeline-control {

            display: flex;

            align-items: center;

            gap: 16px;



            .play-button {

                width: 40px;

                height: 40px;

                background: #2cadff;

                border: 2px solid #2cadff;

                border-radius: 50%;

                display: flex;

                align-items: center;

                justify-content: center;

                cursor: pointer;

                transition: all 0.3s ease;



                &:hover {

                    background: #1a8fd8;

                    border-color: #1a8fd8;

                }



                &.playing {

                    background: #ff4d4f;

                    border-color: #ff4d4f;



                    &:hover {

                        background: #d9363e;

                        border-color: #d9363e;

                    }

                }



                .play-icon {

                    width: 0;

                    height: 0;

                    border-left: 8px solid #ffffff;

                    border-top: 6px solid transparent;

                    border-bottom: 6px solid transparent;

                    margin-left: 2px;

                    transition: all 0.3s ease;

                }



                &.playing .play-icon {

                    width: 8px;

                    height: 8px;

                    border: none;

                    background: #ffffff;

                    margin-left: 0;

                }

            }



            .timeline-container {

                flex: 1;



                .timeline-bar {

                    height: 4px;

                    background: #666;

                    border-radius: 2px;

                    position: relative;

                    margin-bottom: 8px;

                    margin-left: 40px;

                    margin-right: 40px;



                    .timeline-progress {

                        height: 100%;

                        background: #2D5BFF;

                        border-radius: 2px;

                        transition: width 0.3s ease;

                    }


                    .timeline-indicator {
                        width: 0;
                        height: 0;
                        border-left: 6px solid transparent;
                        border-right: 6px solid transparent;
                        border-top: 8px solid #ffffff;
                        position: absolute;
                        top: -6px;
                        transform: translateX(-50%);
                        transition: left 0.3s ease;
                    }
                }

                .timeline-labels {
                    display: flex;
                    justify-content: space-between;

                    .timeline-label {
                        color: #ffffff;
                        font-size: 12px;
                        font-family: Source Han Sans;
                        text-align: center;
                        flex: 1;
                        cursor: pointer;
                        transition: all 0.3s ease;
                        padding: 4px 2px;
                        border-radius: 2px;

                        &:hover {
                            background: rgba(44, 173, 255, 0.1);

                            color: #2cadff;

                        }



                        &.current {

                            color: #2cadff;

                            font-weight: 500;

                            background: rgba(44, 173, 255, 0.2);

                        }

                    }

                }

            }

        }

    }
}
</style>