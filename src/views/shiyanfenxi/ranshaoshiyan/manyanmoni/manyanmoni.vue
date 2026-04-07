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
        <div v-if="showFirePopup" class="fire-popup" :style="{ top: 40 + 'px', right: 750 + 'px' }">
            <div class="fire-popup-content">
                <div class="fire-info-item">
                    <div class="icon">
                        <img src="./img/wd.svg" alt="温度图标">
                    </div>
                    <div class="text">温度</div>
                    <div class="num">{{ xianshi.temperature.toFixed(0) }}°C</div>
                </div>
                <div class="fire-info-item">
                    <div class="icon"><img src="./img/sd.svg" alt="湿度图标"></div>
                    <div class="text">湿度</div>
                    <div class="num">{{ xianshi.humidity.toFixed(0) }}％</div>
                </div>
                <div class="fire-info-item">
                    <div class="icon"><img src="./img/yl.svg" alt="雨量图标"></div>
                    <div class="text">雨量</div>
                    <div class="num">{{ xianshi.rainfall }}mm</div>
                </div>
                <div class="fire-info-item">
                    <div class="icon"><img src="./img/fx.svg" alt="风速图标"></div>
                    <div class="text">风速</div>
                    <div class="num">{{ xianshi.windSpeed }}m/s</div>
                </div>
                <div class="fire-info-item">
                    <div class="icon"><img src="./img/fs.svg" alt="风向标图标"></div>
                    <div class="text">风向</div>
                    <div class="num">{{ xianshi.windDirection }}</div>
                </div>
            </div>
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
                        <img src="./img/conzhi.svg" style="margin-right: 4px;" alt="重置图标">
                        恢复初始
                    </div>
                    <div class="btn2" @click="moni">模拟应用</div>
                </div>

            </div>
            <div class="pzcontent">
                <!-- 温度滑块 -->
                <div class="contend">
                    <div class="textup">
                        <div class="fanwei">温度(-10~60℃)</div>
                        <div class="shuju">{{ currentTemp.toFixed(1) }}°C</div>
                    </div>
                    <div class="lan" @mousedown="startTempDrag" @touchstart="startTempDrag" @mouseleave="endTempDrag">
                        <div class="sanjiao" :style="{ left: tempWdu + '%' }"></div>
                    </div>
                    <div class="textdown">
                        <div class="ganshou">寒冷</div>
                        <div class="ganshou">温和</div>
                        <div class="ganshou">炎热</div>
                    </div>
                </div>

                <!-- 风速滑块 -->
                <div class="contend">
                    <div class="textup">
                        <div class="fanwei">风速(0~20m/s)</div>
                        <div class="shuju">{{ currentWind.toFixed(1) }}m/s</div>
                    </div>
                    <div class="lan wind-progress-bar" @mousedown="startWindDrag" @touchstart="startWindDrag"
                        @mouseleave="endWindDrag">
                        <div class="wind-bar-bg">
                            <div class="wind-bar-progress" :style="{ width: windWdu + '%' }"></div>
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
                            transformOrigin: '0 0'
                        }">
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 火势接口请求遮罩 -->
        <div v-if="isLoadingFire" class="fire-loading-mask">
            <div class="loading-text">{{ loadingText }}</div>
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
let fireImageLayers = []; // 存储火势图片图层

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
            showFirePopup: false, // 初始状态设为false
            popupLeft: 0,
            popupTop: 0,
            xianshi: {
                temperature: 0,
                humidity: 0,
                rainfall: 0,
                windSpeed: 0,
                windDirection: '东风',
                dataTime: ''
            },
            // 存储接口返回的PNG数据（包含地址和坐标范围）
            firePngData: [],
            currentFireData: [{
                time: '2025-10-10 12:00:00',
                area: 0,
                perimeter: 0,
                temperature: 0,
                humidity: 0,
                rainfall: 0,
                windSpeed: 0,
                windDirection: '东风',
                dataTime: ''
            },
            {
                time: '2025-10-10 13:00:00',
                area: 0,
                perimeter: 0,
                temperature: 0,
                humidity: 0,
                rainfall: 0,
                windSpeed: 0,
                windDirection: '东风',
                dataTime: ''
            },
            {
                time: '2025-10-10 14:00:00',
                area: 0,
                perimeter: 0,
                temperature: 0,
                humidity: 0,
                rainfall: 0,
                windSpeed: 0,
                windDirection: '东风',
                dataTime: ''
            },
            {
                time: '2025-10-10 15:00:00',
                area: 0,
                perimeter: 0,
                temperature: 0,
                humidity: 0,
                rainfall: 0,
                windSpeed: 0,
                windDirection: '东风',
                dataTime: ''
            }],
            // 时间点配置：动态匹配接口返回的PNG数据
            fireDataMap: [
                { time: 0, progress: 0, index: -1, label: "现在" },
                { time: 0.5, progress: 16.67, index: 0, label: "0.5小时后" },
                { time: 1, progress: 33.33, index: 1, label: "1小时后" },
                { time: 1.5, progress: 50.00, index: 2, label: "1.5小时后" },
                { time: 2, progress: 66.67, index: 3, label: "2小时后" },
                { time: 2.5, progress: 83.33, index: 4, label: "2.5小时后" },
                { time: 3, progress: 100, index: 5, label: "3小时后" }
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
            ],
            // 新增：遮罩控制
            isLoadingFire: false, // 火势接口请求状态（控制遮罩显示/隐藏）
            loadingText: "正在根据当前位置气象情况进行计算..." // 遮罩提示文本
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
        // 清除所有火势图片图层
        this.clearAllFireImageLayers();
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

            // 4. 清除所有火势图片图层
            this.clearAllFireImageLayers();

            // 5. 轻提示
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

            this.postdata(pares).then((fireData) => {
                if (fireData && fireData.length > 0) {
                    if (this.configEnabled) {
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
                const response = await Axios.get('http://58.144.147.215:90/wxapi/fgfws-factor-module/system/Meteorological/getMeteorological', {
                    params: params,
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                        'x-access-token': Vue.ls.get(ACCESS_TOKEN)
                    }
                });

                // 检查响应是否成功
                if (response.data && response.data.success) {
                    // 存储气象数据
                    this.meteorologicalData = response.data.result;
                    this.currentFireData = this.meteorologicalData;
                    return response.data.result;
                } else {
                    // 处理接口返回的错误
                    const errorMessage = response.data.message || '获取气象数据失败';
                    this.meteorologicalError = errorMessage;
                    throw new Error(errorMessage);
                }
            } catch (error) {
                let errorMsg = '获取气象数据时发生错误';

                if (error.response) {
                    errorMsg = `服务器错误: ${error.response.status} ${error.response.statusText}`;
                } else if (error.request) {
                    errorMsg = '网络错误: 无法连接到服务器';
                } else {
                    errorMsg = error.message;
                }

                this.meteorologicalError = errorMsg;
                console.error('获取气象数据失败:', error);
                throw new Error(errorMsg);
            } finally {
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
                // 新增：请求开始前显示遮罩
                this.isLoadingFire = true;

                const response = await Axios.get('http://58.144.147.215:90/hctsfire/api/fire-spread/calculate/spread-state/v1', {
                    params: pares
                });

                // 校验接口返回格式
                if (!response.data || !response.data.success || !response.data.data) {
                    throw new Error("接口返回数据格式错误");
                }
                if (response) {
                    this.$message.success("生成火势蔓图请选择时间");
                }
                const apiData = response.data.data;

                // 解析每个时间点的PNG地址和坐标范围
                this.firePngData = apiData.map(item => ({
                    elapsed: item.elapsed,
                    pngUrl: 'http://58.144.147.215:90/hsmytiff' + item.layer_png.substring(27),
                    minLng: item.min_lng,
                    maxLng: item.max_lng,
                    minLat: item.min_lat,
                    maxLat: item.max_lat
                })).sort((a, b) => a.elapsed - b.elapsed);

                console.log('解析后的PNG数据：', this.firePngData);
                this.huoshi = this.firePngData;
                return this.firePngData;

            } catch (error) {
                this.$message.error("模拟请求失败：" + error.message);
                console.error("接口错误：", error);
                throw error;
            } finally {
                // 新增：请求结束后（成功/失败）都隐藏遮罩
                this.isLoadingFire = false;
            }
        },
        // 清除所有火势图形
        clearFireGraphics() {
            if (!graphicLayer || this.currentFireGraphics.length === 0) return;
            this.currentFireGraphics.forEach(graphic => {
                graphicLayer.removeGraphic(graphic);
            });
            this.currentFireGraphics = [];
        },

        // 清除所有火势图片图层
        clearAllFireImageLayers() {
            if (!mapsqx) return;

            fireImageLayers.forEach(layer => {
                if (layer && mapsqx.hasLayer(layer)) {
                    mapsqx.removeLayer(layer);
                }
            });
            fireImageLayers = [];
        },

        // 显示指定索引的火势PNG图层
        showFireImageByIndex(dataIndex) {
            // 0小时无图层
            if (dataIndex === -1) {
                this.clearAllFireImageLayers();
                return;
            }

            // 容错处理
            if (!this.firePngData || dataIndex < 0 || dataIndex >= this.firePngData.length) {
                console.warn(`无对应时间点的图层数据（索引：${dataIndex}）`);
                this.$message.warning(`当前时间点无火势数据，请检查接口返回`);
                return;
            }

            // 清除所有已加载的火势图层
            this.clearAllFireImageLayers();

            try {
                const currentPng = this.firePngData[dataIndex];
                const { pngUrl, minLng, maxLng, minLat, maxLat } = currentPng;
                console.log(pngUrl, minLng, maxLng, minLat, maxLat);

                // 校验坐标范围
                if (!minLng || !maxLng || !minLat || !maxLat) {
                    throw new Error("坐标范围参数缺失");
                }
                // 创建PNG图层
                const pngLayer = new mars3d.layer.ImageLayer({
                    id: 'wdawdawd',
                    name: `火势PNG_${currentPng.elapsed}ms`,
                    url: pngUrl,
                    rectangle: {
                        xmin: minLng,
                        xmax: maxLng,
                        ymin: minLat,
                        ymax: maxLat
                    },
                    zIndex: 1000,
                    flyTo: false
                });

                // 添加到地图
                mapsqx.addLayer(pngLayer);
                fireImageLayers.push(pngLayer);
                console.log("已添加PNG图层：", pngLayer);

                // 图层交互事件
                pngLayer.on(mars3d.EventType.click, (event) => {
                    console.log(event)
                    this.showFireInfo(event, {
                        attr: {
                            time: `${currentPng.elapsed}ms 后`,
                            temperature: this.currentTemp.toFixed(1),
                            humidity: 'N/A',
                            rainfall: 'N/A',
                            windSpeed: this.currentWind.toFixed(1),
                            windDirection: this.fangx[this.fenxindex].name + "风",
                            dataTime: new Date().toLocaleString()
                        }
                    });
                });

            } catch (error) {
                console.error("加载PNG图层失败:", error);
                this.$message.error("火势图层加载失败，请检查PNG文件格式");
            }
        },

        // 显示火势信息弹窗
        showFireInfo(event, graphic) {
            if (!graphic || !graphic.attr) return;

            this.popupLeft = event.windowPosition.x + 10;
            this.popupTop = event.windowPosition.y + 10;

            this.showFirePopup = true;
            this.xianshi = {
                temperature: graphic.attr.temperature || 0,
                humidity: graphic.attr.humidity || 0,
                rainfall: graphic.attr.rainfall || 0,
                windSpeed: graphic.attr.windSpeed || 0,
                windDirection: graphic.attr.windDirection || '',
                dataTime: graphic.attr.time || ''
            };

            this.$nextTick(() => {
                console.log('弹窗DOM已更新');
            });
        },

        // 隐藏火势信息弹窗
        hideFireInfo() {
            this.showFirePopup = false;
        },

        // 关闭弹窗
        closePopup() {
            this.showFirePopup = false;
        },

        // 计算多边形面积（简化版）
        calculatePolygonArea(coordinates) {
            if (!coordinates || coordinates.length < 3) return 0;

            let area = 0;
            const n = coordinates.length;

            for (let i = 0; i < n; i++) {
                const j = (i + 1) % n;
                area += coordinates[i][0] * coordinates[j][1];
                area -= coordinates[j][0] * coordinates[i][1];
            }

            area = Math.abs(area) / 2;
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

            return perimeter * 100000;
        },

        getFireIndexByProgress(progress) {
            for (let i = 0; i < this.fireDataMap.length; i++) {
                const current = this.fireDataMap[i];
                const next = this.fireDataMap[i + 1];
                if (progress <= current.progress) {
                    return current.index;
                }
                if (next && progress > current.progress && progress < next.progress) {
                    return current.index;
                }
            }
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
            this.clearAllFireImageLayers();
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
            const compassControl = new mars3d.control.Compass({
                className: "mars3d-compass-custom",
                rotation: false, // 是否启用调整俯仰角（按中间区域往四周拖拽）
                outerSvg:
                    '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="120" height="120" viewBox="0 0 120 120"><defs><clipPath id="b"><rect width="120" height="120"/></clipPath></defs><g id="a" clip-path="url(#b)"><g transform="translate(-216 -938)"><path d="M60,120a59.721,59.721,0,0,1-33.547-10.247,60.174,60.174,0,0,1-21.738-26.4,59.921,59.921,0,0,1,5.532-56.9,60.176,60.176,0,0,1,26.4-21.738,59.92,59.92,0,0,1,56.9,5.532,60.175,60.175,0,0,1,21.738,26.4,59.921,59.921,0,0,1-5.532,56.9,60.174,60.174,0,0,1-26.4,21.738A59.625,59.625,0,0,1,60,120ZM60,2a57.73,57.73,0,0,0-32.429,9.906A58.17,58.17,0,0,0,6.558,37.424a57.923,57.923,0,0,0,5.348,55,58.17,58.17,0,0,0,25.519,21.014,57.923,57.923,0,0,0,55-5.348,58.17,58.17,0,0,0,21.014-25.518,57.924,57.924,0,0,0-5.348-55A58.169,58.169,0,0,0,82.576,6.558,57.635,57.635,0,0,0,60,2Z" transform="translate(216 938)" fill="#696e84"/><path d="M42,84A42.011,42.011,0,0,1,25.652,3.3a42.011,42.011,0,0,1,32.7,77.4A41.737,41.737,0,0,1,42,84ZM42,2A40.011,40.011,0,0,0,26.43,78.857,40.01,40.01,0,0,0,57.57,5.143,39.748,39.748,0,0,0,42,2Z" transform="translate(234 956)" opacity="0.899"/><path d="M42-4c.363,0,.731,0,1.094.013L43,.012Q42.578,0,42.153,0H42ZM53.91-2.442c.351.094.706.193,1.055.3L53.84,1.692h0c-.318-.093-.64-.183-.961-.269Zm11.1,4.6c.314.182.631.37.941.56L63.868,6.135l0,0-.005,0-.009-.005,0,0-.009-.006,0,0-.01-.006,0,0L63.807,6.1l0,0-.012-.007h0l-.012-.007h0q-.311-.189-.625-.372h0L63.14,5.7h0l-.011-.006,0,0-.01-.006,0,0L63.1,5.677l-.006,0-.007,0-.007,0-.005,0-.008,0-.005,0-.009-.005,0,0-.011-.006h0l-.012-.007h0l-.013-.008ZM74.534,9.48c.257.257.514.52.765.783l-2.9,2.76-.164-.171,0,0-.008-.008-.006-.006,0,0-.009-.009,0,0c-.1-.1-.2-.208-.3-.312l0,0-.009-.009,0,0-.008-.008,0,0-.007-.007,0,0-.005-.005-.007-.007,0,0-.008-.008,0,0-.01-.01h0l-.126-.127Zm7.314,9.525c.182.315.363.636.537.955l-3.51,1.919q-.11-.2-.221-.4h0l-.015-.027h0l-.007-.013h0l-.007-.012,0,0-.006-.011,0,0-.006-.011,0,0-.006-.011,0,0-.006-.01,0-.005,0-.009,0-.005,0-.008,0-.006,0-.008,0-.007,0-.006,0-.008,0-.006,0-.008,0-.005,0-.009,0,0-.005-.009,0,0-.006-.01,0,0-.006-.011v0l-.006-.011v0l-.007-.012h0l-.117-.2Zm4.6,11.1c.094.351.185.709.27,1.062l-3.888.938c-.037-.152-.074-.3-.113-.455h0l0-.015h0l0-.015h0l0-.014h0l0-.014h0l0-.014h0l0-.014h0l-.017-.067,0-.009v0l0-.011v0l0-.013h0l0-.014h0q-.039-.149-.078-.3ZM84,42.019l4,0c0,.363,0,.731-.013,1.093l-4-.1q.005-.212.008-.425V42.47c0-.024,0-.049,0-.073v-.143Q84,42.137,84,42.019ZM82.573,52.895l3.864,1.035c-.094.351-.194.706-.3,1.055L82.3,53.858q.141-.479.27-.963Zm-4.206,10.13,3.461,2.005c-.182.314-.371.631-.56.941l-3.412-2.087Q78.116,63.458,78.367,63.025Zm-6.688,8.694,2.827,2.83c-.257.257-.521.514-.784.764l-2.759-2.9.088-.084,0,0,.007-.006.005-.005,0,0,.009-.008h0Q71.382,72.014,71.678,71.718Zm-8.7,6.677,2,3.464c-.315.182-.636.362-.955.536L62.1,78.885l.249-.137h0l.012-.006,0,0,.01-.006.005,0,.008,0,.007,0,.007,0,.008,0,.006,0,.008,0,.005,0,.01-.005,0,0,.011-.006h0l.013-.007h0l.013-.007h0l.013-.007h0q.239-.134.475-.27ZM52.84,82.588l1.03,3.865c-.351.094-.709.184-1.062.269l-.937-3.889.213-.052.012,0,.013,0,.014,0,.011,0h0l.013,0h0Q52.5,82.679,52.84,82.588Zm-11.878,1.4c.265.006.528.01.794.012h.206l0,4c-.363,0-.731,0-1.093-.014l.1-4ZM30.124,82.3c.22.065.439.127.661.188h0l.013,0h0l.014,0h0l.012,0,.257.07L30.05,86.432c-.351-.094-.706-.194-1.055-.3ZM20.1,77.845q.317.194.638.383h0l.012.007,0,0,.009.005.005,0,.007,0,.008,0,0,0,.01.006,0,0,.16.093-2.007,3.46c-.314-.182-.631-.371-.941-.561Zm-8.53-6.9.19.2h0l.009.009,0,0,.008.008,0,0,.007.007,0,0,.006.006.005.006,0,0,.007.007,0,0,.007.007,0,0,.008.009h0c.142.146.283.29.427.434L9.437,74.49c-.257-.257-.514-.521-.764-.784ZM5.106,62.087c.06.11.12.219.181.328h0l.007.013h0l.007.012v0l.006.011v0l.006.01,0,0,0,.008,0,.006,0,.007,0,.008,0,.005,0,.009,0,0,.006.01,0,0,.006.011,0,0,.007.012v0l.007.012v0l.007.013h0q.089.159.18.317l0,0,.006.01,0,.007,0,.007.006.01,0,0,.007.013h0l-3.465,2c-.182-.315-.362-.636-.536-.955l3.511-1.916ZM1.162,51.853l.024.1,0,.009v0q.059.244.122.487h0l0,.015v0l0,.012v0l0,.01,0,.006,0,.009,0,.007,0,.008,0,.008,0,.007,0,.009,0,.006,0,.01v0l0,.01v0l0,.012v0l0,.014h0l.056.211L-2.458,53.85c-.093-.351-.184-.709-.269-1.062ZM-3.986,40.845l4,.1v.006h0v.073C0,41.33,0,41.635,0,41.943l-4-.005C-4,41.575-3.995,41.207-3.986,40.845Zm1.857-11.869,3.837,1.131q-.086.291-.167.583h0l0,.015h0l0,.01,0,.007v0c-.032.114-.063.23-.094.345L-2.426,30.03C-2.332,29.679-2.232,29.324-2.129,28.975ZM2.754,17.994l3.41,2.09c-.131.214-.259.426-.386.643v0l-.007.011,0,0-.006.01,0,.006,0,.007-.1.177L2.193,18.934C2.375,18.62,2.564,18.3,2.754,17.994Zm7.555-9.335,2.756,2.9q-.243.231-.481.464l-.006.006-.23.227L9.524,9.422C9.781,9.166,10.045,8.909,10.309,8.658Zm9.706-7.074L21.929,5.1q-.439.239-.872.489l-2-3.466C19.374,1.939,19.7,1.759,20.015,1.585ZM31.232-2.732l.933,3.89-.3.074h0l-.014,0h0l-.014,0-.015,0-.015,0-.015,0-.471.121-.015,0-.015,0-.015,0-.012,0h0l-.013,0h0l-.014,0h0L31.2,1.4,30.17-2.464C30.521-2.557,30.879-2.647,31.232-2.732Z" transform="translate(234 956)" fill="#696e84"/><circle cx="2.5" cy="2.5" r="2.5" transform="translate(274 943.5)" fill="#fcbb40"/></g></g></svg>',
                innerSvg:
                    '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="120" height="120" viewBox="0 0 120 120"><defs><clipPath id="b"><rect width="120" height="120"/></clipPath></defs><g id="a" clip-path="url(#b)"><g transform="translate(-216 -938)"><g transform="translate(0 0)"><circle cx="35" cy="35" r="35" transform="translate(241 963)" opacity="0.901"/><path d="M19-1c.35,0,.7.009,1.051.027L20,.026Q19.612.006,19.22,0H19Zm3.144.246c.345.055.694.119,1.035.192l-.208.978q-.487-.1-.983-.182Zm3.068.738c.332.108.666.227.992.353l-.36.933q-.407-.157-.823-.3l-.007,0-.007,0L25,.967l-.006,0L24.9.934ZM28.125,1.2c.311.16.621.33.923.505l-.5.864-.034-.019-.006,0-.006,0-.006,0-.006,0,0,0h0q-.354-.2-.717-.393l-.1-.05Zm2.684,1.658c.282.206.562.423.832.644l-.632.775-.036-.029h0l-.005,0h0l0,0h0l0,0,0,0q-.359-.291-.733-.565ZM33.2,4.914c.246.248.489.506.721.766l-.746.666q-.224-.25-.456-.493h0l-.009-.01,0,0L32.7,5.832l0,0-.008-.009,0,0-.008-.008,0,0L32.665,5.8l0,0-.006-.006,0,0-.006-.006-.007-.007,0,0-.008-.008,0,0-.009-.009h0l-.126-.128Zm2.039,2.406c.2.283.4.576.593.87l-.841.541v0h0l0-.005h0l0-.005h0l0-.006h0l-.015-.023h0l0-.006h0l0-.005h0l0-.005h0l0,0v0l0,0h0l-.027-.041h0l0-.006h0l0-.006h0L34.9,8.591h0q-.228-.348-.472-.686Zm1.637,2.7c.157.312.308.633.448.953l-.916.4q-.2-.459-.426-.9Zm1.191,2.922c.106.333.2.673.292,1.012l-.968.252c-.032-.121-.064-.242-.1-.362V13.8l0-.006h0l0-.007h0q-.078-.273-.163-.542Zm.713,3.074c.052.345.095.7.128,1.045l-1,.1q-.048-.5-.122-.992ZM38,19.152l1,.008c0,.35-.015.7-.035,1.051l-1-.06Q38,19.655,38,19.152Zm-.257,2.986.986.164c-.057.345-.125.693-.2,1.034l-.976-.216c.025-.111.048-.223.071-.335h0v-.007h0v-.055h0v-.006h0Q37.694,22.426,37.742,22.138Zm-.724,2.908.948.318c-.111.331-.233.664-.361.989l-.93-.368.011-.029h0l0-.006h0l0-.006h0l0-.006v0l0,0v0l0-.006v0l0,0,0,0v0l0-.005h0l0-.006h0l0-.006h0l0-.006h0l0-.006h0l.005-.013h0Q36.88,25.456,37.018,25.046ZM35.842,27.8l.886.464c-.162.309-.335.619-.513.919l-.86-.51Q35.61,28.246,35.842,27.8Zm-1.6,2.537.8.6c-.209.28-.427.558-.651.827l-.77-.639.166-.2,0,0,0-.005,0,0h0l0-.005h0l0-.006h0Q34.037,30.621,34.247,30.339Zm-1.973,2.256.7.715c-.25.244-.51.485-.772.715l-.66-.751q.132-.116.261-.234h0l.009-.009,0,0,.008-.008.006-.005.006-.005.006-.005L31.846,33l.005,0,.006-.005.006-.006,0,0,.008-.007,0,0,.008-.007,0,0,.008-.008,0,0,.009-.008,0,0,.01-.009h0l.01-.009h0l.01-.009h0l.01-.01h0l.034-.032h0l.011-.01h0C32.094,32.768,32.184,32.682,32.274,32.595Zm-2.3,1.919.578.816c-.285.2-.579.4-.874.586l-.534-.845q.286-.181.565-.371h0l.012-.008h0l.034-.023.005,0,.006,0,.006,0,.006,0,.006,0,0,0h0l.006,0h0ZM27.4,36.048l.443.9c-.313.155-.635.3-.956.441l-.395-.919q.229-.1.454-.2h0l.007,0,.007,0,.007,0,.007,0h0l.005,0h0c.14-.065.277-.131.415-.2Zm-2.784,1.109.3.955c-.334.1-.675.2-1.014.284l-.244-.97q.4-.1.8-.219h0l.008,0,.007,0,.008,0,.008,0,.008,0,.008,0h0l.119-.036Zm-2.925.654.14.99c-.345.049-.7.089-1.045.12l-.088-1c.281-.025.561-.056.839-.093h.042Zm-3.991.145q.215.015.43.024h.1l.093,0h0q.188.007.376.01l-.016,1c-.35-.005-.7-.02-1.051-.044Zm-2.965-.437c.132.03.263.059.4.086l.007,0,.007,0h.014l.007,0h.021q.262.053.527.1l-.172.985c-.344-.06-.692-.13-1.032-.208l.224-.975Zm-2.858-.9q.462.187.936.35l-.326.946c-.33-.114-.662-.238-.986-.369Zm-2.68-1.341q.145.088.292.173h0l.006,0h0l.005,0,.006,0,.006,0,.006,0,.007,0,.006,0,.006,0h0l.006,0h0l.006,0h0l.006,0h0l.006,0h0l.006,0h0l.272.153h0l.006,0,.006,0,.006,0,.006,0,.006,0,.006,0,.006,0,.006,0,.169.091-.471.882c-.308-.164-.616-.339-.915-.52ZM6.759,33.532l.192.16h0l.011.009h0l.012.01.006,0,0,0h0l0,0h0l0,0H7l.005,0H7q.265.216.537.422l-.6.8c-.278-.211-.555-.432-.822-.657l.645-.764ZM4.626,31.426l.062.071h0l.031.035h0l.009.011h0l.009.01h0l.009.01h0l.009.011h0l.009.01,0,0,.008.01,0,0,.008.009,0,0,.008.009,0,0,.008.009,0,0,.009.01,0,0,.008.009,0,0,.008.008,0,0,.008.009,0,0,.008.009,0,0,.007.008,0,0,.007.008,0,0,.007.008,0,0,.007.008,0,0,.008.008,0,0,.007.008,0,0,.008.008,0,0,.007.008,0,0,.007.008,0,0,.007.008,0,0,.007.008,0,0,.008.008,0,0L5,31.844l0,0,.007.008,0,0,.008.008,0,0,.008.008,0,0,.008.008,0,0,.007.008,0,0,.008.008,0,0,.008.008,0,0,.008.009,0,0,.009.009,0,0,.008.009,0,0,.008.009,0,0,.008.008,0,0,.008.009,0,0,.009.01,0,0,.008.009,0,0,.008.009,0,0,.008.009,0,0,.009.009,0,0,.009.01,0,0,.009.009,0,0,.008.009,0,0,.009.009,0,0,.009.01h0l.01.01,0,0,.009.009,0,0,.009.009,0,0,.009.009,0,0,.009.009h0l-.721.693c-.242-.252-.481-.513-.709-.777l.756-.654ZM2.849,29.013l.05.079h0l0,.006h0l0,0,0,0,0,0,0,0h0q.235.372.486.733l-.821.572c-.2-.287-.394-.582-.579-.879l.849-.528ZM1.474,26.35q.08.189.163.377h0l0,.006v0l0,0v0l0,0v0l0,0,0,0v0q.113.253.234.5l-.9.435c-.152-.315-.3-.638-.433-.96ZM.537,23.5q.086.354.185.7h0l0,.007h0l0,.005v.01h0q.034.119.07.238l-.958.287c-.1-.335-.193-.677-.276-1.016L.537,23.5ZM.062,20.544q.012.143.025.286h0v.007h0v.05c.013.132.027.264.043.4h0v.007h0V21.3h0v.024h0q.013.108.027.215l-.991.132c-.046-.346-.084-.7-.112-1.046Zm-1-3.073,1,.075q-.038.5-.049,1l-1-.023C-.986,18.173-.969,17.819-.942,17.472Zm.485-3.118.973.231q-.077.323-.143.65h0l-.009.045v.006h0v.006h0V15.3h0v.007h0v.007h0c-.016.082-.032.164-.047.246l-.984-.18C-.611,15.041-.538,14.694-.457,14.354Zm.972-3,.924.383q-.11.265-.212.535h0l0,.005v0l0,0v0l0,.005v0l0,0v0l0,0v0l0,0v0l0,.005v0l0,0v0l0,.005h0l-.009.025v0l0,.005h0l0,.005h0l0,.005h0l0,.005v0l0,.005h0l0,.006h0l0,.006h0l0,.006h0q-.047.127-.092.255l-.943-.333C.254,12.006.381,11.675.515,11.352Zm1.434-2.81.852.524-.08.131h0l0,.006h0l0,.005h0l0,.005h0l0,0v0l0,0v0l0,0v0l0,0,0,0,0,0,0,0,0,0,0,0v0l0,0,0,0,0,0v0l0,0,0,0,0,0v0l0,.005h0l0,.006h0l0,.006h0q-.184.309-.356.625l-.878-.478C1.589,9.146,1.766,8.839,1.949,8.542ZM3.807,5.993l.759.651-.041.047h0l-.01.011h0l-.009.011h0l-.009.01h0l-.009.011h0l-.009.011h0l-.009.01,0,0-.008.01,0,0-.008.01,0,0-.008.01,0,0-.009.01,0,0-.008.01,0,0-.008.01,0,0-.008.01v0l-.009.01h0l-.01.011h0l-.01.012h0l-.009.011h0l-.009.011h0q-.159.192-.313.389h0l-.009.012h0l-.009.011,0,0L4,7.332l0,0-.007.008,0,0-.006.007,0,.006,0,0-.008.01h0l-.033.043-.792-.61C3.357,6.533,3.58,6.258,3.807,5.993ZM6.041,3.766l.648.761-.2.176-.006.005-.006,0-.006.006,0,0-.008.007,0,0-.009.008,0,0-.01.009h0l-.011.009h0q-.24.212-.472.432l-.687-.726C5.511,4.229,5.775,3.993,6.041,3.766ZM8.6,1.916l.521.854-.236.146h0l-.006,0h0l-.005,0h0l-.005,0-.006,0h0l-.02.013-.006,0-.006,0-.006,0-.006,0-.006,0-.006,0-.006,0-.006,0h0q-.257.164-.508.336l-.565-.825C8,2.291,8.3,2.1,8.6,1.916ZM11.41.491l.38.925q-.186.077-.371.157h0l-.006,0h0l-.007,0-.007,0-.007,0-.007,0-.009,0h0l-.014.006-.007,0-.007,0-.007,0-.007,0-.007,0h0q-.207.092-.412.188h0l-.006,0-.007,0-.006,0-.006,0-.006,0,0,0-.428-.9C10.763.767,11.087.623,11.41.491Zm3.005-.963L14.644.5q-.489.115-.967.254L13.4-.2C13.733-.3,14.075-.392,14.415-.472Zm3.119-.475.072,1q-.5.036-1,.1l-.124-.992C16.833-.887,17.186-.922,17.534-.947Z" transform="translate(257 979)" fill="#696e84"/><text transform="translate(276 975)" fill="#fcbb40" font-size="12" font-family=""><tspan x="-4.506" y="0">N</tspan></text><text transform="translate(276 1021) rotate(180)" fill="#fff" font-size="12" font-family=""><tspan x="-3.444" y="0">S</tspan></text><text transform="translate(299 998) rotate(90)" fill="#fff" font-size="12" font-family=""><tspan x="-3.36" y="0">E</tspan></text><text transform="translate(253 998) rotate(-90)" fill="#fff" font-size="12" font-family=""><tspan x="-5.592" y="0">W</tspan></text><path d="M3.5,0,7,28,3.5,23.818,0,28Z" transform="translate(273 984)" fill="#fcbb40"/><g transform="translate(701.825 11.94) rotate(45)"><text transform="translate(396.5 973.5)" fill="#696e84" font-size="8" font-family=""><tspan x="-5.172" y="0">NE</tspan></text><text transform="translate(396.5 1022.5) rotate(180)" fill="#696e84" font-size="8" font-family=""><tspan x="-5.816" y="0">SW</tspan></text><text transform="translate(421 998) rotate(90)" fill="#696e84" font-size="8" font-family=""><tspan x="-4.488" y="0">SE</tspan></text><text transform="translate(372 998) rotate(-90)" fill="#696e84" font-size="8" font-family=""><tspan x="-6.54" y="0">NW</tspan></text></g></g></g></g></svg>'

            });
            // 2. 将导航球添加到地图
            mapsqx.addControl(compassControl);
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
            console.log('调到时间：', time);

            const matched = this.fireDataMap.find(item => item.time == time);
            console.log(matched);

            if (matched) {

                this.progressWidth = matched.progress;
                this.showFireImageByIndex(matched.index); // 显示对应的PNG图层
                console.log('调佣');

            }
            if (time == 0 || time == 0.5) {
                this.xianshi = this.currentFireData[0] || { temperature: 'N/A', humidity: 'N/A', rainfall: 'N/A', windSpeed: 'N/A', windDirection: 'N/A', dataTime: '' }
            }
            else if (time == 1 || time == 1.5) {
                this.xianshi = this.currentFireData[1] || { temperature: 'N/A', humidity: 'N/A', rainfall: 'N/A', windSpeed: 'N/A', windDirection: 'N/A', dataTime: '' }
            }
            else if (time == 2 || time == 2.5) {
                this.xianshi = this.currentFireData[2] || { temperature: 'N/A', humidity: 'N/A', rainfall: 'N/A', windSpeed: 'N/A', windDirection: 'N/A', dataTime: '' }
            }
            else if (time == 3) {
                this.xianshi = this.currentFireData[3] || { temperature: 'N/A', humidity: 'N/A', rainfall: 'N/A', windSpeed: 'N/A', windDirection: 'N/A', dataTime: '' }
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

                    // 更新进度条并显示对应图片
                    this.progressWidth = nextConfig.progress;
                    this.showFireImageByIndex(nextConfig.index);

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
            this.clearAllFireImageLayers();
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
            this.fetchMeteorologicalData(position.lng, position.lat); // 获取气象数据

            // 选点完成后显示火势弹窗
            this.showFirePopup = true;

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

    // 给火势图形添加自定义类
    :deep(.fire-polygon) {
        animation: firePulse 2s infinite alternate;
        cursor: pointer;
    }

    // 呼吸动画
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
        background: #181818bb;
        border-radius: 8px;
        padding: 12px;
        width: 440px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
        backdrop-filter: blur(10px);


        .fire-popup-content {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: left;

            .fire-info-item {
                width: 80px;
                height: 70px;
                display: flex;
                flex-direction: column;
                align-items: center;

                .icon {
                    img {
                        width: 20px;
                        height: 20px;
                    }

                    margin-bottom: 5px;
                }

                .text {
                    color: #ffffff5e;
                    font-size: 12px;
                    margin-bottom: 5px;
                }

                .num {
                    color: #ffffff;
                    font-size: 16px;
                }
            }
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
                    background: transparent;
                    padding: 0;

                    .wind-bar-bg {
                        width: 100%;
                        height: 4px;
                        background: #666;
                        border-radius: 2px;
                        position: relative;
                    }

                    .wind-bar-progress {
                        height: 100%;
                        background: #2D5BFF;
                        border-radius: 2px;
                        transition: width 0.3s ease;
                        cursor: pointer;
                    }

                    .wind-bar-indicator {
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
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    grid-template-rows: repeat(3, 1fr);
                    gap: 8px;
                    width: 300px;
                    height: 300px;
                }

                .fengxitem {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background-color: rgba(255, 255, 255, 0.1);
                    border-radius: 4px;
                    font-size: 14px;
                    color: #fff;
                    transition: all 0.2s ease;
                    cursor: pointer;
                }

                .fengxitem:hover {
                    background-color: #2d5bff;
                    border-color: #2d5bff;
                }

                .fengxitem:nth-child(5) {
                    visibility: hidden;
                }

                .fenx {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    grid-template-rows: repeat(3, 1fr);
                    gap: 8px;
                    width: 300px;
                    height: 300px;
                }

                .fenxitem {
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

    // 火势接口请求遮罩样式
    .fire-loading-mask {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5); // 黑色50%透明度
        z-index: 99999; // 最高层级，覆盖所有内容
        display: flex;
        align-items: center;
        justify-content: center;

        .loading-text {
            color: #ffffff; // 白色字体
            font-size: 16px;
            padding: 12px 24px;
            background: rgba(0, 0, 0, 0.7); // 文字背景加深，提升可读性
            border-radius: 8px;
        }
    }

    ::v-deep .mars3d-compass-custom {
        position: absolute;
        top: 10px;
        right: 10px;
        user-select: none;
        width: 120px;
        height: 120px;
    }

    ::v-deep.mars3d-compass-custom .mars3d-compass-outer {
        position: absolute;
        top: 0;
        left: 0;
        height: 120px;
        width: 120px;
        background: rgba(62, 65, 65, 0);
        border-radius: 50%;
    }

    ::v-deep .mars3d-compass-custom .mars3d-compass-inner {
        position: relative;
        top: 50%;
        transform: translateY(-50%);
        height: 120px;
        width: 120px;
        box-sizing: border-box;
        background-repeat: no-repeat;
        background-size: contain;
    }

    ::v-deep .mars3d-compass-custom .mars3d-compass-rotation-arc {
        position: absolute;
        top: 0;
        left: 0;
        height: 120px;
        width: 120px;
        border-radius: 50%;
        background-repeat: no-repeat;
        background-size: contain;
    }
}
</style>
