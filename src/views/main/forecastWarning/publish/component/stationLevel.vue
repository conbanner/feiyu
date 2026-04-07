<template>
<div class="station-level-box">
  <div class="county-select-box">
    <a-select v-model="selectedCounty" mode="multiple" style="width: 100%" placeholder="选择区县（可多选）"
      @change="handleCountyChange" :options="countyOptions" allowClear showArrow></a-select>
  </div>
  <div class="control-box">
    <div class="control-box-left" :class="{ 'disabled': !canDecreaseLevel }" @click="firePartMinus(selectedCounty)">
      <img src="../img/reduce.svg" alt="" />
      降低1级
    </div>
    <div class="control-box-center">{{ selectedLevel }}</div>
    <div class="control-box-right" :class="{ 'disabled': !canIncreaseLevel }" @click="firePartPlus(selectedCounty)">
      <img src="../img/add.svg" alt="" />
      升高1级
    </div>
  </div>
</div>
</template>
<script>
import { getAction } from '@api/manage'

export default {
  data() {
    return {
      leftItems: [],
      selectedLevel: 0,
      rightItems: [],
      leftSearch: '',
      rightSearch: '',
      leftSelectedCount: 0,
      rightSelectedCount: 0,
      selectedCounty: []
    }
  },
  created() {
    this.loadStationList()
  },
  computed: {
    filteredLeftItems() {
      return this.leftItems.filter(item =>
        item.county.toLowerCase().includes(this.leftSearch.toLowerCase())
      );
    },
    filteredRightItems() {
      return this.rightItems.filter(item =>
        item.county.toLowerCase().includes(this.rightSearch.toLowerCase())
      );
    },
    // 获取当前选中区县的选项，用于下拉框显示
    countyOptions() {
      return this.filteredLeftItems.map(item => ({
        label: `${item.county}(${item.level})`,
        value: item.county
      }))
    },
    // 检查是否可以降低等级
    canDecreaseLevel() {
      return this.selectedLevel > -4
    },
    // 检查是否可以升高等级
    canIncreaseLevel() {
      return this.selectedLevel < 4
    }
  },
  methods: {
    loadStationList() {
      let param = {
        sysOrgCode: 'A01'
      }
      // 获取区县列表
      getAction('fgfws-factor-module/txStation/txStation/getDistinctStationByCode', param).then(res => {
        if (res.success) {
          this.leftItems = res.result.map(item => ({
            ...item,
            checked: false,
            level: 0
          }))
        } else {
          console.error('获取区县列表失败')
        }
      })
    },
    
    // 将选中的区县转移到右侧（已选区县）
    transferToRight() {
      if (this.selectedCounty.length === 0) {
        this.$message.warning('请先选择区县')
        return
      }
      
      // 从左侧移除选中的区县
      const itemsToTransfer = this.leftItems.filter(item => 
        this.selectedCounty.includes(item.county)
      )
      
      // 添加到右侧，并设置当前等级
      itemsToTransfer.forEach(item => {
        const newItem = {
          sysOrgCode: item.sysOrgCode,
          county: item.county,
          level: this.selectedLevel, // 使用当前选中的等级
          checked: false
        }
        this.rightItems.push(newItem)
      })
      
      // 从左侧移除
      this.leftItems = this.leftItems.filter(item => 
        !this.selectedCounty.includes(item.county)
      )
      
      // 清空选择
      this.selectedCounty = []
      this.leftSelectedCount = 0
      
      this.$message.success('区县添加成功')
    },
    
    // 将选中的区县返回到左侧（可选区县）
    returnToLeft() {
      const itemsToReturn = this.rightItems.filter(item => item.checked)
      if (itemsToReturn.length === 0) {
        this.$message.warning('请先选择要返回的区县')
        return
      }
      
      itemsToReturn.forEach(item => {
        const originalItem = {
          sysOrgCode: item.sysOrgCode,
          county: item.county,
          checked: false
        }
        this.leftItems.unshift(originalItem)
      })
      
      // 从右侧移除
      this.rightItems = this.rightItems.filter(item => !item.checked)
      this.rightSelectedCount = 0
    },
    
    // 更新左侧选中计数
    updateLeftSelectedCount() {
      this.leftSelectedCount = this.leftItems.filter(item => item.checked).length
    },
    
    // 更新右侧选中计数
    updateRightSelectedCount() {
      this.rightSelectedCount = this.rightItems.filter(item => item.checked).length
    },
    
    // 左侧搜索
    handleLeftSearch(value) {
      this.leftSearch = value
    },
    
    // 右侧搜索
    handleRightSearch(value) {
      this.rightSearch = value
    },
    
    // 区县选择变化处理
    handleCountyChange(value) {
      this.selectedLevel = this.leftItems.find(item => item.county === value[0]) ? this.leftItems.find(item => item.county === value[0]).level : 0
      this.selectedCounty = value
    },
    
    // 降低等级
    firePartMinus(selectedCounties) {
      if (selectedCounties.length === 0) {
        this.$message.warning('请先选择要调整等级的区县')
        return
      }
      
      // 检查当前等级是否已达到最低限制
      if (this.selectedLevel <= -4) {
        this.$message.warning('等级已达到最低限制')
        this.leftItems.forEach(item => {
          if (selectedCounties.includes(item.county)) {
            item.level = this.selectedLevel
          }
        })
        return
      }
      
      // 降低当前等级
      this.selectedLevel -= 1
      
      // 将选中的所有区县都设置为新的selectedLevel值
      this.leftItems.forEach(item => {
        if (selectedCounties.includes(item.county)) {
          item.level = this.selectedLevel
        }
      })
    },
    
    // 升高等级
    firePartPlus(selectedCounties) {
      if (selectedCounties.length === 0) {
        this.$message.warning('请先选择要调整等级的区县')
        return
      }
      
      // 检查当前等级是否已达到最高限制
      if (this.selectedLevel >= 4) {
        this.$message.warning('等级已达到最高限制')
        this.leftItems.forEach(item => {
          if (selectedCounties.includes(item.county)) {
            item.level = this.selectedLevel
          }
        })
        return
      }
      
      // 升高当前等级
      this.selectedLevel += 1
      
      // 将选中的所有区县都设置为新的selectedLevel值
      this.leftItems.forEach(item => {
        if (selectedCounties.includes(item.county)) {
          item.level = this.selectedLevel
        }
      })
    },
    
    // 获取右侧已选区县数据（供父组件调用）
    getSelectedCounties() {
      return this.rightItems
    },
    
    // 清空所有选择
    clearAll() {
      this.selectedCounty = []
      this.leftSelectedCount = 0
      this.rightSelectedCount = 0
      this.leftItems.forEach(item => item.checked = false)
      this.rightItems.forEach(item => item.checked = false)
    }
  }
}
</script>

<style scoped
       lang="less">
      .control-box {
        margin-top: 10px;
        display: flex;
        align-items: center;
        justify-content: space-between;

        &-left,
        &-right {
          width: 220px;
          height: 35px;
          display: flex;
          align-items: center;
          justify-content: center;
          line-height: 35px;
          text-align: center;
          border: 1px solid rgba(229, 231, 235, 1);
          border-radius: 4px;
          color: #000;
          font-size: 14px;
          cursor: pointer;
          user-select: none;
          /* 防止文本被选中 */
          -webkit-user-select: none;
          /* Safari 支持 */
          -moz-user-select: none;
          /* Firefox 支持 */
          -ms-user-select: none;

          /* IE/Edge 支持 */
          &:hover:not(.disabled) {
            background-color: #f0f0f0;
            border-color: #d9d9d9;
          }

          &:active:not(.disabled) {
            background-color: #e6e6e6;
            transform: scale(0.95);
          }

          &.disabled {
            opacity: 0.5;
            cursor: not-allowed;
            border-color: #d9d9d9;
          }
        }

        &-left {
          img {
            width: 19px;
            height: 19px;
            margin-right: 4px;
          }
        }

        &-right {
          img {
            width: 12px;
            height: 12px;
            margin-right: 4px;
          }
        }

        &-center {
          width: 87px;
          height: 35px;
          line-height: 35px;
          text-align: center;
          border: 1px solid rgba(229, 231, 235, 1);
          border-radius: 4px;
          color: #000;
          font-size: 14px;
        }
      }
      .list-panel {
        border: 1px solid #d9d9d9;
        border-radius: 4px;
        padding: 8px;
      }

      .item-list {
        margin: 8px 0;
        max-height: 300px;
        overflow-y: auto;
      }

      h3 {
        margin: 16px 0 8px;
      }

      .level-selector {
        padding: 10px 0px;

        .inputnum {
          width: 40px;
          border-radius: 5px;
        }
      }

      .county-select-box {
        width: 100%;

        /deep/ .ant-select {
          width: 100%;
        }

        /deep/ .ant-select-selector {
          border-radius: 6px !important;
          border: 1px solid #d9d9d9 !important;
        }

        /deep/ .ant-select-selection-item {
          background-color: #f0f0f0;
          border-radius: 4px;
          margin-right: 4px;
        }

        /deep/ .ant-select-selection__placeholder {
          color: #000;
        }

        /deep/ .ant-select-arrow {
          color: #000;
        }
      }
    </style>