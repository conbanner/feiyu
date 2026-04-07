<template>
    <div class="fire-history-map">
        <!-- 地图/列表切换 -->
        <div class="map-switch-bar">
            <a-radio-group v-model="$parent.modelType" button-style="solid">
                <a-radio-button value="地图"> 地图 </a-radio-button>
                <a-radio-button value="列表"> 列表 </a-radio-button>
            </a-radio-group>
        </div>

        <!-- 地图容器 -->
        <Mars3d @onMapload="onMapload" :terrain="true" :mode="true" ref="mars3d"></Mars3d>
    </div>
</template>

<script>
import Mars3d from '@/components/mars-map/index.vue'

export default {
    name: 'FireHistoryMap',
    components: { Mars3d },
    props: {
        // 接收父组件传递的火灾历史数据（全部数据）
        mapData: {
            type: Array,
            default: () => []
        },
    },
    data() {
        return {
            map: null,
            graphicLayer: null // 地图图层实例
        }
    },
    watch: {
        // 监听数据变化，重新渲染点位
        mapData(newVal) {
            if (this.map && this.graphicLayer) {
                this.addDataToMap(newVal);
            }
        }
    },
    methods: {
        onMapload(map) {
            this.map = map
            // 创建图层
            this.graphicLayer = new mars3d.layer.GraphicLayer()
            this.map.addLayer(this.graphicLayer)

            // 初始渲染点位
            this.addDataToMap(this.mapData)
        },

        // 添加数据到地图
        addDataToMap(dataList) {
            if (!this.map || !this.graphicLayer || !Array.isArray(dataList)) {
                return;
            }

            // 清除现有图层点位
            this.graphicLayer.clear();

            // 遍历所有列表数据添加点位
            dataList.forEach((item, index) => {
                // 验证经纬度是否存在
                if (!item.lng || !item.lat) {
                    console.warn(`第 ${index} 条数据缺少经纬度，跳过渲染`, item);
                    return;
                }

                // 创建点位（使用自定义图标）
                const graphic = new mars3d.graphic.BillboardEntity({
                    id: item.id || `fire-point-${index}`,
                    position: [item.lng, item.lat], // 经纬度位置
                    style: {
                        image: require('./img/latlng.png'), // 使用指定图标
                        scale: 0.8,
                        horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
                        verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
                    }
                });

                // 添加到图层
                this.graphicLayer.addGraphic(graphic);
            });
        }
    }
}
</script>

<style scoped>
.fire-history-map {
    width: 100%;
    height: calc(100vh - 64.1px);
    position: relative;
    overflow: hidden;
}

/* 图例样式 */
.legend-panel {
    position: absolute;
    bottom: 140px;
    left: 3%;
    z-index: 100;
    width: 400px;
    min-height: 90px;
    border-radius: 4px;
    background: rgba(24, 24, 24, 0.75);
    border: 1px solid rgba(255, 255, 255, 0.2);
    padding: 0 15px;
    color: white;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
}

.legend-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 43px;
}

.legend-top span {
    font-size: 14px;
    color: white;
}

.color-strip {
    display: flex;
    height: 12px;
    border-radius: 2px;
    overflow: hidden;
}

.color-item {
    flex: 1;
    height: 100%;
}

.legend-labels {
    display: flex;
    justify-content: space-between;
    margin-top: 5px;
}

.label-item {
    flex: 1;
    text-align: center;
    font-size: 12px;
    color: white;
}

/* 地图/列表切换按钮 */
.map-switch-bar {
    position: absolute;
    top: 16px;
    right: 32px;
    z-index: 100;
    border-radius: 6px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
    padding: 4px 12px;
}
</style>