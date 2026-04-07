<template>
  <div class="stats-container">
    <div class="header">业务监控统计</div>
    <div class="bar-charts-container">
      <div v-for="item in stats" :key="item.label" class="bar-item">
        <div class="label">{{ item.label }}</div>
        <div class="bar-background">
          <div class="bar-foreground" :style="{ width: item.value + '%' }"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'BusinessMonitoringStats',
  data() {
    return {
      stats: [
        { label: '液体仪设备总数', value: 80 },
        { label: '雷电设备总数', value: 65 },
        { label: '火险云网站总数', value: 90 },
        { label: '模型预报准确率', value: 75 },
        { label: '当前预报等级', value: 50 }
      ]
    }
  }
}
</script>

<style scoped>
.stats-container {
  background: linear-gradient(to top left, rgba(9, 56, 174, 1), rgba(20, 45, 88, 0.7) 50%);
  border: 1px solid #0a1749;
  color: white;
  padding: 15px;
  height: 100%;
  display: flex;
  flex-direction: column;
  margin-bottom: 15px;
}

.header {
  font-size: 20px;
  font-weight: bold;
  /*margin-bottom: 20px;*/
  color: #4ae3ff;
}

.bar-charts-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
}

.bar-item {
  display: flex;
  align-items: center;
  margin-bottom: 5px;
}

.label {
  width: 120px;
  font-size: 14px;
  text-align: right;
  margin-right: 10px;
}

.bar-background {
  flex: 1;
  background-color: #0d2a72;
  height: 10px;
  border-radius: 5px;
}

.bar-foreground {
  background-color: #2a9d8f;
  height: 100%;
  border-radius: 5px;
}
</style>
