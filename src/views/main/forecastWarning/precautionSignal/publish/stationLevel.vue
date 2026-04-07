<template>
  <a-row :gutter="16" style="display: flex;justify-items: center;justify-content: center">
    <!-- 8项列表 -->
    <a-col :span="10">
      <div class="list-panel">
        <div>{{ leftItems.length }} 项</div>
        <a-input-search
          placeholder="请输入搜索内容"
          v-model="leftSearch"
          @search="handleLeftSearch"
        />

        <a-list
          :dataSource="filteredLeftItems"
          bordered
          size="small"
          class="item-list"
        >
          <a-list-item slot="renderItem" slot-scope="item">
            <a-checkbox
              v-model="item.checked"
              @change="updateLeftSelectedCount"
            ></a-checkbox>
            <span style="margin-left: 8px">{{ item.county }}</span>
          </a-list-item>
        </a-list>


      </div>
    </a-col>

    <!-- Transfer Buttons Column -->
    <a-col :span="2" style="max-height:300px;display: flex; flex-direction: column; align-items: center; justify-content: center">
      <div class="level-selector">
        <div>等级</div>
        <a-input-number v-model="selectedLevel" class="inputnum" size="small"
                        :min='1' :max='5' />
      </div>
      <a-button
        type="primary"
        icon="right"
        :disabled="leftSelectedCount === 0"
        @click="transferToRight"
        style="margin-bottom: 16px"
      ></a-button>
      <a-button
        type="primary"
        icon="left"
        :disabled="rightSelectedCount === 0"
        @click="returnToLeft"
      ></a-button>
    </a-col>

    <!-- Right List (12 items) -->
    <a-col :span="10">
      <div class="list-panel">
        <div>{{ rightItems.length }} 项</div>
        <a-input-search
          placeholder="请输入搜索内容"
          v-model="rightSearch"
          @search="handleRightSearch"
        />

        <a-list
          :dataSource="filteredRightItems"
          bordered
          size="small"
          class="item-list"
        >
          <a-list-item slot="renderItem" slot-scope="item">
            <a-checkbox
              v-model="item.checked"
              @change="updateRightSelectedCount"
            ></a-checkbox>
            <span style="margin-left: 8px">{{ item.county }} ({{ item.level }})</span>
          </a-list-item>
        </a-list>
      </div>
    </a-col>
  </a-row>
</template>
<script>
import { getAction } from '@api/manage'
import Vue from 'vue'
import { USER_INFO } from '@/store/mutation-types'
export default {
  data() {
    return {
      leftItems: [
        { sysOrgCode: '001', county: 'content2' },
        { sysOrgCode: '002', county: 'content6' },
      ],
      selectedLevel:1,
      rightItems: [],
      leftSearch: '',
      rightSearch: '',
      leftSelectedCount: 0,
      rightSelectedCount: 0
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
    }
  },
  methods: {
    loadStationList(){
      let param = {
        sysOrgCode: Vue.ls.get(USER_INFO).orgCode
      }
      // //查看在线状态
      getAction('fgfws-factor-module/txStation/txStation/getDistinctStationByCode', param).then(res => {
        if (res.success) {
          console.log(res)
          this.leftItems = res.result
        } else {

        }
      })
    },
    transferToRight() {
      const itemsToTransfer = this.leftItems.filter(item => item.checked)
      itemsToTransfer.forEach(item => {
        const newItem = {
          sysOrgCode: item.sysOrgCode,
          county: item.county,
          level: this.selectedLevel,
          checked: false
        }
        this.rightItems.push(newItem)
      })
      this.leftItems = this.leftItems.filter(item => !item.checked)
      this.leftSelectedCount = 0
    },
    returnToLeft() {
      const itemsToReturn = this.rightItems.filter(item => item.checked)
      itemsToReturn.forEach(item => {
        const originalItem = {
          sysOrgCode: item.sysOrgCode,
          county: item.county,
          checked: false
        }
        this.leftItems.unshift(originalItem)
      })
      this.rightItems = this.rightItems.filter(item => !item.checked)
      this.rightSelectedCount = 0
    },
    updateLeftSelectedCount() {
      this.leftSelectedCount = this.leftItems.filter(item => item.checked).length
    },
    updateRightSelectedCount() {
      this.rightSelectedCount = this.rightItems.filter(item => item.checked).length
    },
    handleLeftSearch(value) {
      this.leftSearch = value
    },
    handleRightSearch(value) {
      this.rightSearch = value
    }
  }
}
</script>

<style scoped>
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
  .inputnum{
    width: 40px;border-radius: 5px;
  }
}
</style>