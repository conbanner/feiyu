<template>
  <div class="meteorological">
    <a-modal :width="900" :footer="null" v-model="wrjVisible" title="无人机研究" @ok="handleOk">
      <div class="wrjStyle">
        <video src="./wrj.mp4" controls></video>
      </div>
    </a-modal>
    <div class="filterDiv1">
      <div>
        <div class="title1">实验成效统计</div>
      </div>
      <div>
        <a-button @click="wrjVisible=true" type="primary">无人机研究</a-button>
        
      </div>
    </div>

    <div class="filterDiv2">
      <div>
        <div class="title2">
          <img src="./img/组合 8520.png" alt="图表图标" class="chart-icon" />
          可燃物理化性质分析实验
        </div>
      </div>
      <div class="text3">
        <span>不同可燃物的燃点、热值和灰分含量分析</span>
      </div>
    </div>

    <div class="jiekou2">
      <div class="randianchart">
        <div class="randianchart-top">
          <span>不同可燃物的燃点对比 (℃)</span>
        </div>
        <div class="chartcontent2">
          <!-- 导入组件 -->
          <Randianchart :duidieData="duidieData" idnum="hsldd" />
        </div>
        <div class="chart-description1">
          <div class="description-text1">
            不同可燃物的燃点存在明显差异，范围从 242°C（茅草）到
            338°C（水杉）。其中，茅草、青杠等草本和部分灌木类可燃物燃点较低，更容易被点燃；而水杉、丝栗等乔木类可燃物燃点相对较高，点燃难度更大。
          </div>
        </div>
      </div>
      <div class="rezhichart">
        <div class="rezhitop">
          <span>不同可燃物的热值对比 (J/g)</span>
        </div>
        <div class="rezhicontent">
          <!-- 导入组件 -->
          <Rezhichart :duidieData="duidieData" idnum="hsldd2" />
        </div>
        <div class="chart-description2">
          <div class="description-text2">
            可燃物的热值（燃烧释放的能量）在 3000.8J/g（竹叶）到
            4549.8J/g（丝栗）之间。丝栗、蕨类、桉树等可燃物热值较高，燃烧时释放的能量更多，火势可能更猛烈；竹叶的热值最低，燃烧强度相对较弱。
          </div>
        </div>
      </div>
    </div>

    <div class="huifeng">
      <div class="huifeng-top">
        <span>不同可燃物的灰分含量 (%)</span>
      </div>
      <div class="huifengcontent">
        <!-- 导入组件 -->
        <huifengchart idnum="huifengchart" :duidieData="duidieData"></huifengchart>
      </div>
      <div class="chart-description3">
        <div class="description-text3">
          灰分含量（燃烧后剩余的固体残渣比例）范围为 3%（马尾松）到
          24%（竹叶）。竹叶的灰分含量显著高于其他可燃物，燃烧后会产生更多残留物；马尾松、桉树、蕨类等灰分含量较低，燃烧更充分。
        </div>
      </div>
    </div>

    <div class="filterDiv2">
      <div>
        <div class="title2">
          <img src="./img/组合 8520.png" alt="图表图标" class="chart-icon" />
          可燃物点燃实验
        </div>
      </div>
      <div class="text3">
        <span>不同含水率的可燃物点燃时长与点燃率对比</span>
      </div>
    </div>

    <div class="hanshui">
      <div class="hanshui-top">
        <span>实验条件</span>
      </div>
      <div class="hanshui-condition">
        <span>3个含水率组（0%~20%）| 每组50样本 | 火源：烟头</span>
      </div>

      <div class="hanshuicontent">
        <!-- 低 -->
        <div class="itemStyle-item low-moisture">
          <div class="itemStyle-item-top">
            <span>低含水率组</span>
            <span class="range-tag low">0%~10%</span>
          </div>
          <div class="itemStyle-item-bot">
            <div class="ignition-rate">
              <span class="rate-value" style="color: #FF354A;">79%</span>
              <div class="rate-label-wrapper">
                <span class="rate-label">点燃概率</span>
              </div>
            </div>
            <div class="stats-list">
              <div class="stat-item">
                <span class="label">样本总数</span>
                <span class="value">50个</span>
              </div>
              <div class="stat-item">
                <span class="label">成功点燃数</span>
                <span class="value" style="color: #FF354A;">39个</span>
              </div>
              <div class="stat-item">
                <span class="label">平均点燃时长</span>
                <span class="value">49秒</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 中 -->
        <div class="itemStyle-item medium-moisture">
          <div class="itemStyle-item-top">
            <span>中含水率组</span>
            <span class="range-tag mid">10%~15%</span>
          </div>
          <div class="itemStyle-item-bot">
            <div class="ignition-rate">
              <span class="rate-value" style="color: #FF9A1D;">71%</span>
              <div class="rate-label-wrapper">
                <span class="rate-label">点燃概率</span>
              </div>
            </div>
            <div class="stats-list">
              <div class="stat-item">
                <span class="label">样本总数</span>
                <span class="value">50个</span>
              </div>
              <div class="stat-item">
                <span class="label">成功点燃数</span>
                <span class="value" style="color: #FF9A1D;">36个</span>
              </div>
              <div class="stat-item">
                <span class="label">平均点燃时长</span>
                <span class="value">49秒</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 高 -->
        <div class="itemStyle-item high-moisture">
          <div class="itemStyle-item-top">
            <span>高含水率组</span>
            <span class="range-tag high">15%~20%</span>
          </div>
          <div class="itemStyle-item-bot">
            <div class="ignition-rate">
              <span class="rate-value" style="color: #10b981;">51%</span>
              <div class="rate-label-wrapper">
                <span class="rate-label">点燃概率</span>
              </div>
            </div>
            <div class="stats-list">
              <div class="stat-item">
                <span class="label">样本总数</span>
                <span class="value">50个</span>
              </div>
              <div class="stat-item">
                <span class="label">成功点燃数</span>
                <span class="value" style="color: #10b981;">26个</span>
              </div>
              <div class="stat-item">
                <span class="label">平均点燃时长</span>
                <span class="value">60秒</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="chart-description4">
        <div class="description-text4">
          <span class="core-conclusion"> 核心结论：</span>
          随着可燃物含水率的增加，点燃率呈现明显下降趋势，从0%~10%区间的79%下降到15%~20%区间的51%。同时，点燃时长在含水率超过15%后明显增加，表明水分含量对可燃物的点燃难度有显著影响。
        </div>
      </div>
    </div>

    <div class="filterDiv2">
      <div>
        <div class="title2">
          <img src="./img/组合 8520.png" alt="图表图标" class="chart-icon" />
          2021-2024年可燃物载量调查
        </div>
      </div>
      <div class="text3">
        <span>不同监测点位的可燃物载量年度变化趋势</span>
      </div>
    </div>

    <div class="zailiang">
      <div class="zailiang-header">
        <div class="btn-group">
          <button class="btn" :class="{ active: activeTab === 'zailiang' }" @click="activeTab = 'zailiang'">
            载量调查
          </button>
          <button class="btn" :class="{ active: activeTab === 'absolute' }" @click="activeTab = 'absolute'">
            绝对增量
          </button>
          <button class="btn" :class="{ active: activeTab === 'relative' }" @click="activeTab = 'relative'">
            相对增量
          </button>
        </div>
        <div class="filter-group">
          <label class="filter-label">样地选择</label>
          <select v-model="selectedPlot" class="filter-select">
            <option value="all">所有样地</option>
            <option v-for="(category, index) in chartCategories" :key="index" :value="'plot' + index">
              {{ category }}
            </option>
          </select>
        </div>
      </div>
      <div class="zailiangcontent">
        <!-- 导入组件 -->
        <Zailiangchart
          v-if="activeTab === 'zailiang'"
          idnum="zailiang"
          :duidieData="duidieData"
          :activeTab="activeTab"
          :selectedPlot="selectedPlot"
          :chartCategories="chartCategories"
        />
        <Absolutechart
          v-if="activeTab === 'absolute'"
          idnum="absolute"
          :duidieData="duidieData"
          :activeTab="activeTab"
          :selectedPlot="selectedPlot"
          :chartCategories="chartCategories"
        />
        <Relativechart
        v-if="activeTab === 'relative'"
          idnum="relative"
          :duidieData="duidieData"
          :activeTab="activeTab"
          :selectedPlot="selectedPlot"
          :chartCategories="chartCategories"
          />
      </div>
    </div>
  </div>
</template>

<script>
import Randianchart from './compoent/randianchart.vue'
import Rezhichart from './compoent/rezhichart.vue'
import Huifengchart from './compoent/huifengchart.vue'
import Zailiangchart from './compoent/zailiangchart.vue'
import Absolutechart from './compoent/absolutechart.vue'
import Relativechart from './compoent/relativechart.vue'
import { JeecgListMixin } from '@/mixins/JeecgListMixin'
import JDictSelectTag from '@/components/dict/JDictSelectTag'

export default {
  name: 'SysPositionList',
  mixins: [JeecgListMixin],
  components: {
    JDictSelectTag,
    Randianchart,
    Rezhichart,
    Huifengchart,
    Zailiangchart,
    Absolutechart,
    Relativechart
  },
  data() {
    return {
      wrjVisible:false,
      duidieData: {},
      activeTab: 'zailiang',
      selectedPlot: 'all',
      chartCategories: [
        '天府监测站-YD-1',
        '玉峰山监测站-YD-1',
        '歇马监监测站-YD-1',
        '复盛监测站-YD-1',
        '奇峰寺监测站-YD-1',
        '金凤监测站-YD-1',
        '箕山监测站-YD-1',
        '箕山监测站-YD-2',
        '箕山监测站-YD-3',
        '箕山监测站-YD-4',
        '阴山分场监测站-YD-1',
        '虎头山实验监测站-YD-3',
        '十字坡监测站-YD-1',
        '大兴监测站-YD-1',
        '大路监测站-YD-1',
        '南山监测站-YD-1',
        '桥口坝监测站-YD-1',
        '金刀峡监测站-YD-1',
        '放牛坪监测站-YD-1',
        '井口监测站-YD-1',
        '楠木苗圃监测站-YD-1',
        '红旗分场监测站-YD-1',
        '歌乐山监测站-YD-1',
        '水天池监测站-YD-1'
      ]
    }
  }
}
</script>

<style scoped lang="less">
.wrjStyle{
  // width: 700px;
  // width: 600px;
  // height: 338PX;
  >video{
    object-fit: fill;
    width: 100%;
  }
}
.meteorological {
  padding: 10px 15px;
}
.filterDiv1 {
  width: 100%;
  padding: 0 24px;
  height: 50px;
  background: white;
  margin-bottom: 5px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  box-shadow: 0px 2px 10px 0px rgba(0, 0, 0, 0.1);
}
.title1 {
  font-weight: bold;
  font-size: 20px;
  color: #000;
}
.filterDiv2 {
  width: 100%;
  padding-left: -10px;
  height: 50px;
  display: flex;
  align-items: center;
  gap: 16px;
}
.title2 {
  font-weight: bold;
  font-size: 20px;
  color: #000;
}
.text3 {
  color: #7b7b7b;
  white-space: nowrap;
  font-size: 15px;
}
.chart-icon {
  width: 24px;
  height: 24px;
  vertical-align: middle;
  object-fit: contain; /* 保持图片比例 */
  border-radius: 2px;
}

.jiekou2 {
  width: 100%;
  height: 560px;
  padding: 0 6px 0 6px;
  display: flex;
  justify-content: space-between;
  margin-bottom: 3px;
}

.randianchart {
  width: 50%;
  height: 100%;
  margin-left: -5px;
  background-color: white;
  box-shadow: 0px 2px 10px 0px rgba(0, 0, 0, 0.1);
}
.randianchart-top {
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

.randianitop {
  width: 100%;
  height: 50px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 15px;
  color: var(--Black, rgba(0, 0, 0, 1));
  font-family: Inter;
  font-size: 20px;
  font-weight: 500;
}
.rezhichart {
  width: 50%;
  margin-right: -5px;
  height: 100%;
  /* height: 425PX; */
  background-color: white;
  box-shadow: 0px 2px 10px 0px rgba(0, 0, 0, 0.1);
}
.chartcontent2 {
  margin-top: 10px;
  width: 830px;
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.chart-description1 {
  width: 95%;
  margin-left: 20px;
  margin-right: 20px;
  padding: 15px;
  background-color: #d2e3ff;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);

  .description-text1 {
    color: #333;
    font-size: 14px;
    line-height: 1.5;
    text-align: left;

    // 使用伪元素实现标题加粗效果
    &::before {
      content: '燃点差异显著：';
      font-weight: bold;
      color: var(--Black, rgba(0, 0, 0, 1));
      display: inline-block;
    }
  }
}

.rezhitop {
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
.rezhicontent {
  width: 100%;
  height: 410px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.chart-description2 {
  width: 95%;
  margin-left: 20px;
  margin-right: 20px;
  padding: 15px;
  background-color: #d2e3ff;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);

  .description-text2 {
    color: #333;
    font-size: 14px;
    line-height: 1.5;
    text-align: left;

    // 使用伪元素实现标题加粗效果
    &::before {
      content: '热值与燃烧能力相关：';
      font-weight: bold;
      color: var(--Black, rgba(0, 0, 0, 1));
      display: inline-block;
    }
  }
}
.huifeng {
  width: 100%;
  height: 450px;
  background-color: white;
  padding: 15px;
  padding-top: 5px;
  margin-top: 12px;
  position: relative;
  box-shadow: 0px 2px 10px 0px rgba(0, 0, 0, 0.1);
  &-top {
    position: absolute;
    left: 0;
    width: 100%;
    height: 40px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 15px;
    color: var(--Black, rgba(0, 0, 0, 1));
    font-family: Inter;
    font-size: 20px;
    font-weight: 600;
  }
}

.huifengcontent {
  padding-top: 45px;
  width: 100%;
  height: calc(100% - 50px);
  display: flex;
  justify-content: center;
  align-items: center;
}

.chart-description3 {
  width: 98%;
  margin-left: 20px;
  margin-right: 20px;
  padding: 15px;
  background-color: #d2e3ff;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);

  .description-text3 {
    color: #333;
    font-size: 14px;
    line-height: 1.5;
    text-align: left;

    // 使用伪元素实现标题加粗效果
    &::before {
      content: '灰分含量影响残留物：';
      font-weight: bold;
      color: var(--Black, rgba(0, 0, 0, 1));
      display: inline-block;
    }
  }
}
.hanshui {
  width: 100%;
  height: 430px;
  background-color: white;
  padding: 15px;
  padding-top: 5px;
  position: relative;
  box-shadow: 0px 2px 10px 0px rgba(0, 0, 0, 0.1);
  &-top {
    position: absolute;
    left: 0;
    width: 100%;
    height: 30px;
    display: flex;
    justify-content: flex-start; /* 改为左对齐 */
    align-items: center;
    padding: 0 15px;
    font-family: Inter;
    font-size: 20px;
    font-weight: 600;
  }
  &-condition {
    position: absolute;
    left: 0;
    top: 30px;
    width: 100%;
    height: 40px;
    display: flex;
    align-items: center;
    padding: 0 15px;
    color: var(--Black, rgba(0, 0, 0, 1));
    font-family: Inter;
    font-size: 20px;
    font-weight: normal;
    font-weight: 600;
    padding-bottom: 2px;
  }
}

.hanshuicontent {
  padding-top: 25px;
  width: 100%;
  height: 350px;
  display: flex;
  justify-content: center;
  align-items: center;
}
.itemStyle-item {
  width: calc(33% - 8px);
  height: 75%;
  margin-top: 20px;
  margin-left: 10px;
  margin-right: 10px;
  background: rgba(255, 255, 255, 1);
  box-shadow: 0px 2px 10px 0px rgba(0, 0, 0, 0.1);
  padding: 10px 13px;
  padding-left: 20px;
  padding-right: 13px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;

  &-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;

    > span {
      font-size: 20px;
      color: var(--Black, rgba(0, 0, 0, 1));
    }
  }

  &-bot {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
  }
}

.rate-label-wrapper {
  margin-top: 4px;
}
/* 各组背景色 */
.itemStyle-item.low-moisture {
  background-color: #fff1f1;
  border-left-color: #f46c6c;
}

.itemStyle-item.medium-moisture {
  background-color: #fff9f0;
  border-left-color: #f59e0b;
}

.itemStyle-item.high-moisture {
  background-color: #f0fff0;
  border-left-color: #10b981;
}

/* 范围标签 */
.range-tag.low {
  background-color: #f8d7da;
  color: #ff354a;
  border-radius: 12px;
  padding: 4px 8px;
  font-size: 12px;
  margin-left: auto;
  display: inline-block;
}

.range-tag.mid {
  background-color: #fff3cd;
  color: #ff9a1d;
  border-radius: 12px;
  padding: 4px 8px;
  font-size: 12px;
  margin-left: auto;
  display: inline-block;
}

.range-tag.high {
  background-color: #d1ecf1;
  color: #52c41a;
  border-radius: 12px;
  padding: 4px 8px;
  font-size: 12px;
  margin-left: auto;
  display: inline-block;
}

/* 点燃概率区域 */
.ignition-rate {
  text-align: center;
  margin-bottom: 12px;
}

.rate-value {
  font-size: 32px;
  font-weight: bold;
  line-height: 1;
}

.rate-label {
  font-size: 14px;
  color: #333;
  margin-top: 4px;
}

.stats-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 14px;
}

.stat-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.label {
  color: #666;
}

.value {
  color: #333;
}

.chart-description4 {
  width: 99%;
  margin-left: 10px;
  padding: 15px;
  background-color: #d2e3ff;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);

  .description-text4 {
    color: #333;
    font-size: 14px;
    line-height: 1.5;
    text-align: left;

    .core-conclusion {
      padding-left: 5px;
      gap: 8px;
      font-weight: bold;
      color: var(--Black, rgba(0, 0, 0, 1));
    }

    .core-conclusion::before {
      content: '';
      display: inline-block;
      width: 20px;
      height: 20px;
      background-image: url('./img/组合 8539.png');
      background-size: contain;
      background-repeat: no-repeat;
      background-position: center;
      vertical-align: middle;
    }
  }
}
.zailiang {
  width: 100%;
  height: 730px;
  background-color: white;
  padding: 15px;
  padding-top: 5px;
  position: relative;
  box-shadow: 0px 2px 10px 0px rgba(0, 0, 0, 0.1);
}
.zailiang-header {
  margin-top: 15px;
  display: flex;
  align-items: center;
  padding: 0 15px;
  height: 40px;
  background-color: white;
  margin-bottom: 10px;
}
.btn-group {
  display: flex;
  gap: 8px;
  margin-right: 20px;
}

.btn {
  padding: 6px 12px;
  border: 1px solid #d9d9d9;
  background-color: white;
  color: #333;
  font-size: 14px;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background-color: #f5f5f5;
  }

  &.active {
    background-color: #1890ff;
    color: white;
    border-color: #1890ff;
  }
}

.filter-group {
  display: flex;
  align-items: center;
  gap: 8px;
}

.filter-label {
  font-size: 14px;
  color: #333;
  font-weight: 500;
}

.filter-select {
  padding: 6px 10px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  background-color: white;
  font-size: 14px;
  color: #333;
  outline: none;
  transition: border-color 0.2s ease;

  &:focus {
    border-color: #1890ff;
    box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.1);
  }
}
.zailiangcontent {
  width: 100%;
  margin-top: 20px;
  height: 500px;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
