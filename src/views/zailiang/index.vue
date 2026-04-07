<template>
  <div class="activity">
<!-- 
    <div class="meteorological">
      <div class="filterDiv">
        <div class="date-buttons">
          <a-form-item label="" class="depart-select">
            <j-select-depart customReturnField="orgCode" placeholder="全部区域" v-model="queryParam.sysOrgCode" />
          </a-form-item>
        </div>

      </div>
      <div class="bingChart">
        <div class="bingChart-l">
          <div class="bingChart-l-top">
            <div>
              <span class="chart-name">总载量统计</span>
              <span style="color: rgb(22, 107, 234)" class="chart-time1">当前数据</span>
            </div>
          </div>
          <div class="bingChart-l-content1">
            <div class="bingChart-l-content-top">
              <span style="color:#2D5BFF;font-size: 40px;font-weight: 700;">12,846</span>
              <span style="font-size: 20px;">总可燃物载量(吨/公顷)</span>
            </div>
            <div class="bingChart-l-content-bottom">
              <div class="zhenyelin">
                <span style="color: #000;font-size: 15px;">针叶林</span>
                <span style="color: #2D5BFF;font-size: 25px;font-weight: 600;">5,632</span>
              </div>
              <div class="zhenyelin">
                <span style="color: #000;font-size: 15px;">阔叶林</span>
                <span style="color: #2D5BFF;font-size: 25px;font-weight: 600;">7,214</span>
              </div>
            </div>
          </div>
          <div class="bingChart-l-content2">
            <div>与去年相比：</div>
            <div style="color: #54AA58; font-weight: bold;">↑3.2%</div>
          </div>
        </div>

        <div class="bingChart-c">
          <div class="bingChart-l-top">
            <div>
              <span class="chart-name">按类型统计</span>
              <span style="color: rgb(22, 107, 234)" class="chart-time2">各类型占比统计</span>
            </div>
          </div>
          <div class="bingChart-l-content">
            <lxtj :data="numData" idnum="years1" :radius="['40%', '70%']"></lxtj>
          </div>
        </div>

        <div class="bingChart-r">
          <div class="bingChart-l-top">
            <div>
              <span class="chart-name">计算总载量</span>
              <span class="chart-time">
                <img style="margin-bottom: 3px;" src="./component/tb/jsj.svg" /> 载量计算工具
              </span>
            </div>
          </div>
          <div class="bingChart-l-content3">
            <div style="margin-top: 10px;">
              <a-form-item label="可燃物类型" class="xuanzhe">
                <a-select v-model="selectedType" placeholder="请选择类型" style="width: 100%;">
                  <a-select-option value="1">活立木</a-select-option>
                  <a-select-option value="2">枯立木</a-select-option>
                  <a-select-option value="3">林下凋落物</a-select-option>
                  <a-select-option value="4">灌木草本</a-select-option>
                </a-select>
              </a-form-item>
            </div>
            <div class="daxiao">
              <a-form-item label="单位面积" class="area">
                <div class="input-with-unit">
                  <a-input v-model="area" placeholder="请输入面积" style="width: 100%;" />
                  <span class="unit-text">m²</span>
                </div>
              </a-form-item>

              <a-form-item label="密度" class="density">
                <div class="input-with-unit">
                  <a-input v-model="density" placeholder="请输入密度" style="width: 100%;" />
                  <span class="unit-text">kg/m²</span>
                </div>
              </a-form-item>
            </div>

            
            <div class="result-wrapper">
              <span class="result-label">计算结果：</span>
              <span class="result-value">{{ result }}吨/公顷</span>
            </div>

           
            <div class="calculateButton" @click="calculateResult">
              <img src="./component/tb/ksjs.svg" />
            </div>
          </div>
        </div>
      </div>
    </div> -->

    <a-card :bordered="false">
      <a-tabs v-model="activeKey" @change="callback">
        <!--        <a-tab-pane key="1" tab="乔木可燃物载量"> <Qiaomu></Qiaomu> </a-tab-pane>-->
        <a-tab-pane key="2" tab="可燃物载量">
          <Yangdi></Yangdi>
        </a-tab-pane>
        <!--        <a-tab-pane key="3" tab="灌木可燃"> <Guanmu></Guanmu> </a-tab-pane>-->
      </a-tabs>
      <!--      <Yangdi></Yangdi>-->
    </a-card>
  </div>
</template>
<script>
import Qiaomu from './component/qiaomu.vue'
import Guanmu from './component/guanmu.vue'
import Yangdi from './component/yangdi.vue'
import lxtj from './component/chart/lxtj.vue'
export default {
  components: {
    Qiaomu,
    Guanmu,
    Yangdi
  },
  data() {
    return {
      activeKey: "2",
      selectedType: "", // 可燃物类型
      area: "", // 单位面积
      density: "", // 密度
      result: "",// 计算结果
      //图表数据
      numData:[],
      queryParam: {
        sysOrgCode: ''
      }
    }
  },
  methods: {
    callback(key) {
      console.log(key)
    },
    // 计算结果（面积 × 密度）
    calculateResult() {
      if (!this.area || !this.density || !this.selectedType) {
        this.$message.warning("请填写完整信息");
        return;
      }
      const areaNum = parseFloat(this.area);
      const densityNum = parseFloat(this.density);
      if (isNaN(areaNum) || isNaN(densityNum)) {
        this.$message.error("请输入有效的数字");
        return;
      }

      // 1. 先算出总质量（kg）
      const totalKg = areaNum * densityNum;

      // 2. 转换为“吨/公顷”（1吨=1000kg；1公顷=10000m² ）
      // 公式：(总质量 kg ÷ 1000) ÷ (面积 m² ÷ 10000) = (totalKg × 10) / areaNum 
      const tonsPerHectare = (totalKg * 10) / areaNum;

      // 3. 保留2位小数，拼接业务常用单位
      this.result = tonsPerHectare.toFixed(2);
    }
  },
}
</script>
<style lang='less' scoped>
.activity {
  padding: 13px 13px;
}

.chart-name {
  font-size: 20px;
  font-weight: 700;
  color: rgb(0, 0, 0);
  margin-top: 20px;
}

.chart-time {
  font-size: 16px;
  font-weight: 500;
  margin-left: 320px;
  margin-top: 23px;
}

.chart-time1 {
  font-size: 16px;
  font-weight: 500;
  margin-left: 370px;
  margin-top: 23px;
}

.chart-time2 {
  font-size: 16px;
  font-weight: 500;
  margin-left: 330px;
  margin-top: 23px;
}

.xuanzhe {
  margin: 0 20px;
}

.daxiao {
  display: flex;
  flex-wrap: nowrap;
  justify-content: space-between;
}

.area {
  margin-left: 20px;
}

.density {
  margin-right: 57px;
}

.result-wrapper {
  display: flex;
  align-items: center;
  margin: 0 20px;
  padding: 15px 12px;
  background-color: #e8f3ff;
  border-radius: 4px;
  justify-content: space-between;
}

.result-label {
  color: #666;
  font-size: 14px;
}

.result-value {
  color: #0052d9;
  font-size: 20px;
  font-weight: bold;
  flex-grow: 1;
  text-align: right;
  // margin-right: 8px;
}

.calculateButton {
  height: 60px;
  background-color: #0052D9;
  margin: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 5px;
}

// 调整图表顶部容器样式
.bingChart-l-top {
  align-items: center;
  width: 100%;
  padding: 0 20px;
  height: 65px;
  border-bottom: 1px solid rgb(240, 240, 240);
}

.bingChart-l-content1 {
  border-bottom: 1px solid rgb(240, 240, 240);
  height: 280px;
  display: flex;
  flex-wrap: wrap;
  // flex:1;
}

.bingChart-l-content-top {
  width: 100%;
  height: 120px;
  display: flex;
  flex-direction: column;
  // background-color: rgb(220, 177, 121);
  justify-content: center;
  align-items: center;
}

.bingChart-l-content-bottom {
  width: 100%;
  display: flex;
  justify-content: space-around;
}

.zhenyelin {
  width: 40%;
  height: 100px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  border-radius: 5px;
  align-items: center;
  background-color: #E8F3FF;
}

.bingChart-l-content2 {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 5px;
  line-height: normal;
  padding: 30px 40px;
  font-size: 18px;
}

// 图表区域样式
.meteorological {
  padding-bottom: 13px;
  background-color: #f0f2f5;
}

.filterDiv {
  width: 100%;
  padding: 0 15px;
  height: 50px;
  background: white;
  margin-bottom: 7px;
  display: flex;
  align-items: center;
}

// 按钮样式
.date-buttons {
  display: flex;
  gap: 8px;

  .ant-btn {
    min-width: 60px;
  }
}

.depart-select {
  margin: 0;
  width: 220px;

  ::v-deep .ant-form-item-label {
    padding-right: 8px; // 标签与输入框间距
    white-space: nowrap; // 防止标签换行
  }

  ::v-deep .ant-select {
    width: 140px; // 输入框宽度
  }
}

.bingChart {
  display: flex;
  justify-content: space-between;

  &-l,
  &-c,
  &-r {
    width: calc(33.3% - 6px);
    height: 425px;
    background: white;

    &-top {
      display: flex;
      height: 65px;
      border-bottom: 1px solid rgb(240, 240, 240);

      >div {
        display: flex;

        >span:nth-child(1) {
          font-size: 20px;
          font-weight: 700;
          color: rgb(0, 0, 0);
        }

        >span:nth-child(2) {
          font-size: 13px;
          font-weight: 500;
          color: rgb(79, 79, 79);
        }
      }
    }

    &-content {
      height: calc(100% - 87px);
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }
}

.btn-gray {
  background-color: #262f3e;
  border-color: #262f3e;
  color: #fff;
}

.input-with-unit {
  position: relative;
  width: 120%;
}

.unit-text {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: #666;
  pointer-events: none;
  font-size: 14px;
  font-family: sans-serif;
}

::v-deep .ant-form-item-label>label::after {
  content: none !important; // 清除默认的冒号内容
}
</style>