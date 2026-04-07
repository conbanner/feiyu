<template>
  <div class="firefactor-forecast-map">
    <!-- 地图/列表切换 -->
    <div class="map-switch-bar">
      <a-radio-group v-model="$parent.modelType" button-style="solid">
        <a-radio-button value="地图"> 地图 </a-radio-button>
        <a-radio-button value="列表"> 列表 </a-radio-button>
      </a-radio-group>
    </div>
    
    <!-- 地图容器 -->
    <Mars3d @onMapload="onMapload" :terrain="true" :mode="true" ref="mars3d"></Mars3d>
    
    <!-- 详情弹窗组件-->
    <Detail 
      ref="detailk" 
      class="detail-modal"
      v-if="detailVisible" 
      @close="closeeDetailMoudle" 
    ></Detail>
    
    <!-- 图例说明 -->
    <div class="legend-panel">
      <div class="legend-top">
        <span>干湿程度</span>
      </div>
      <div class="color-strip">
        <div v-for="item in legendItems" :key="item.level" class="color-item" :style="{ backgroundColor: item.color }"></div>
      </div>
      <div class="legend-labels">
        <div v-for="item in legendItems" :key="item.level" class="label-item">
          {{ item.label }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Mars3d from '@/components/mars-map/index.vue'
import Detail from './compoent/details.vue'
import { getFileAccessHttpUrl } from '@api/manage'
import dayjs from 'dayjs'

export default {
  name: 'FireFactorForecastMap',
  components: { Mars3d, Detail },
  props: {
    mapData: {
      type: Array,
      default: () => []
    },
    // 新增：接收父组件的查询条件
    queryParams: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      map: null,
      graphicLayer: null,
      detailVisible: false,
      selectedRecord: null,
      legendItems: [
        { level: '很干', label: '很干', color: '#DB0000' },
        { level: '干', label: '干', color: '#E9A226' },
        { level: '一般', label: '一般', color: '#2D5BFF' },
        { level: '湿', label: '湿', color: '#60A6A6' },
        { level: '很湿', label: '很湿', color: '#6CA7FC' }
      ]
    }
  },
  watch: {
    // 增加对查询条件的监听
    queryParams: {
      handler(newVal) {
        if (this.map && this.graphicLayer) {
          this.processAndAddData(this.mapData);
        }
      },
      deep: true // 深度监听对象变化
    },
    mapData(newVal) {
      if (this.map && this.graphicLayer) {
        this.processAndAddData(newVal);
      }
    }
  },
  methods: {
    // 处理并添加数据到地图
    processAndAddData(dataList) {
      // 检查是否有时间筛选条件
      const hasDateFilter = this.queryParams.createTime_begin || this.queryParams.createTime_end;
      
      // 如果没有时间筛选条件，则只显示今天的数据
      if (!hasDateFilter) {
         const today = dayjs().startOf('day');
        const todayData = dataList.filter(item => {
          return dayjs(item.createTime).isSame(today, 'day');
        });
        
        this.addDataToMap(todayData);
      } else {
        this.addDataToMap(dataList);
      }
    },
    
    // 获取干湿程度对应的颜色
    getWetLevelColor(level) {
      const colors = {
        '很干': '#DB0000',
        '干': '#E9A226',
        '一般': '#2D5BFF',
        '湿': '#60A6A6',
        '很湿': '#6CA7FC'
      };
      return colors[level] || '#2D5BFF';
    },
    
    // 获取图片访问路径
    getImgView(avatar) {
      return getFileAccessHttpUrl(avatar)
    },
    
    // 图片预览
    imgshow(t) {
      const newWindow = window.open()
      newWindow.document.write(`<img src="${this.getImgView(t)}" style="max-width:100%;">`)
    },
    
    // 地图加载完成回调
    onMapload(map) {
      this.map = map
      this.map.scene.morphTo2D()
      
      // 创建图层并添加到地图
      this.graphicLayer = new mars3d.layer.GraphicLayer({})
      this.map.addLayer(this.graphicLayer)
      
      // 监听点位点击事件
      this.graphicLayer.on(mars3d.EventType.click, (event) => {
        this.showDetail(event.graphic.attr.data)
      })

      // 初始加载父组件的数据
      this.processAndAddData(this.mapData)
    },
    
   // 显示弹窗（点击点位时调用）
    showDetail(record) {
      this.selectedRecord = record
      this.detailVisible = true
      this.$nextTick(() => {
        this.$refs.detailk.setData(record)
      })
    },
    
    // 关闭弹窗
    closeeDetailMoudle(){
      this.detailVisible = false
    },
    
    // 添加数据到地图
    addDataToMap(dataList) {
      if (!this.map || !this.graphicLayer || !Array.isArray(dataList)) {
        return
      }

      // 清除现有点位
      this.graphicLayer.clear()
      
      // 添加新点位
      dataList.forEach((item, index) => {
        // 验证必要的经纬度信息
        if (!item.lng || !item.lat) {
          console.warn(`第 ${index} 条数据缺少经纬度，跳过渲染`, item)
          return
        }
        if (!item.wetDryLevel) {
          console.warn(`第 ${index} 条数据缺少干湿程度，跳过渲染`, item)
          return
        }

        // 创建点位
        const graphic = new mars3d.graphic.BillboardEntity({
          id: item.id || `point-${index}`,
          position: [item.lng, item.lat],
          style: {
            image: this.getIconByWetLevel(item.wetDryLevel),
            horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
            verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          },
          attr: { data: item }
        })
        this.graphicLayer.addGraphic(graphic)
      })
    },
    
    // 根据干湿程度获取对应的图标
    getIconByWetLevel(level) {
      const icons = {
        '很干': require('./krwimg/hgan.svg'),
        '干': require('./krwimg/gan.svg'),
        '一般': require('./krwimg/yb.svg'),
        '湿': require('./krwimg/shi.svg'),
        '很湿': require('./krwimg/hshi.svg')
      }
      return icons[level] || require('./krwimg/yb.svg')
    }
  }
}
</script>

<style scoped>
.firefactor-forecast-map {
  width: 100%;
  height: calc(100vh - 64.1px);
  padding: auto;
  margin: auto;
  position: relative;
  overflow: hidden;
}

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

.map-switch-bar {
  position: absolute;
  top: 16px;
  right: 32px;
  z-index: 100;
  border-radius: 6px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
  padding: 4px 12px;
}

/* 详情弹窗位置调整 */
::v-deep .detail-modal {
  z-index: 1000 !important;
  width: 92%;
}
</style>