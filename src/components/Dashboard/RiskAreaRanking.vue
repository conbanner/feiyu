<template>
  <div class="ranking-container">
    <div class="header">风险区域排名统计</div>
    <div class="filters">
      <a-input placeholder="重庆市" disabled />
      <a-input placeholder="站点名称" />
      <a-input placeholder="站点编号" />
      <a-date-picker placeholder="请选择日期" />
      <a-select placeholder="数据来源">
        <a-select-option value="1">来源一</a-select-option>
        <a-select-option value="2">来源二</a-select-option>
      </a-select>
      <a-button type="primary">查询</a-button>
      <a-button>重置</a-button>
    </div>
    <a-table :columns="columns" :data-source="data" :pagination="false" row-key="id">
    </a-table>
  </div>
</template>

<script>
export default {
  name: 'RiskAreaRanking',
  data() {
    return {
      columns: [
        { title: '序号', dataIndex: 'id', key: 'id' },
        { title: '区县', dataIndex: 'county', key: 'county' },
        { title: '编号', dataIndex: 'code', key: 'code' },
        { title: '站点名称', dataIndex: 'stationName', key: 'stationName' },
        { title: '火险等级', dataIndex: 'fireRiskLevel', key: 'fireRiskLevel' }
      ],
      data: [
        { id: 1, county: '秀山县', code: '57635', stationName: '秀山', fireRiskLevel: '一级' },
        { id: 2, county: '酉阳县', code: '57635', stationName: '酉阳', fireRiskLevel: '一级' },
        { id: 3, county: '秀山县', code: '57635', stationName: '秀山', fireRiskLevel: '一级' },
        { id: 4, county: '酉阳县', code: '57635', stationName: '酉阳', fireRiskLevel: '一级' },
        { id: 5, county: '秀山县', code: '57635', stationName: '秀山', fireRiskLevel: '一级' }
      ]
    }
  }
}
</script>

<style scoped>
.ranking-container {
  background: linear-gradient(to top left, rgba(9, 56, 174, 1), rgba(20, 45, 88, 0.7) 50%);
  border: 1px solid #0a1749;
  color: white;
  padding: 15px;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.header {
  font-size: 20px;
  font-weight: bold;
  color: #4ae3ff;
  margin-bottom: 15px;
}

.filters {
  display: grid;
  grid-template-columns: repeat(3, 1fr) repeat(2, auto);
  gap: 10px;
  margin-bottom: 15px;
  align-items: center;
}

.filters .ant-input, .filters .ant-calendar-picker, .filters .ant-select {
  background-color: #0a1749;
  border-color: #4ae3ff;
  color: white;
}

::v-deep .ant-input::placeholder, ::v-deep .ant-select-selection__placeholder, ::v-deep .ant-calendar-picker-input::placeholder {
  color: #ccc;
}

::v-deep .ant-table {
  background: transparent;
  color: white;
  flex: 1;
  min-height: 0; /* Ensure the table can shrink and grow properly within the flex container */
}

::v-deep .ant-table-thead > tr > th {
  background: #0a1749;
  color: #4ae3ff;
  border-bottom: 1px solid #4ae3ff;
}

::v-deep .ant-table-tbody > tr > td {
  border-bottom: 1px solid #0a1749;
}

::v-deep .ant-table-tbody > tr:hover > td {
  background: rgba(74, 227, 255, 0.2);
}
</style>
