<template>
  <a-drawer
    :title="title"
    :width="528"
    :visible="visible"
    :confirmLoading="confirmLoading"
    @close="handleCancel"
    switchFullscreen
    @ok="handleOk"
    :mask="true"
    @cancel="handleCancel"
    cancelText="关闭"
  >
    <a-spin :spinning="confirmLoading">
      <a-table  :showHeader="false" :columns="columns" :data-source="data">
        
        <span slot="tags" slot-scope="text, record">
          <a-col :span="12">
            <a-slider v-model="record.age" :min="1" :max="20" />
          </a-col>
          <a-col :span="4">
            <a-input-number v-model="record.age" :min="1" :max="20" style="margin-left: 16px" />
          </a-col>
        </span>
      </a-table>
    </a-spin>
  </a-drawer>
</template>

<script>
import { httpAction } from '@api/manage'
import { ACCESS_TOKEN } from '@/store/mutation-types'
import moment from 'moment'
import { DEPART, USER_CODE } from '@/store/mutation-types'
import Vue from 'vue'
import JSwitch from '../../../components/jeecg/JSwitch.vue'

export default {
  components: { JSwitch },
  name: 'ThresholdModal',
  data() {
    return {
      data: [
        {
          key: 1,
          name: '天气现象',
          age: 60,
          children: [
            {
              key: 11,
              name: '雪天',
              age: 42,
            },
            {
              key: 12,
              name: '雨天',
              age: 30,
            },
            {
              key: 13,
              name: '雾天',
              age: 72,
            },
            {
              key: 13,
              name: '阴天',
              age: 72,
            },
            {
              key: 13,
              name: '多云天',
              age: 72,
            },
            {
              key: 13,
              name: '晴天',
              age: 72,
            },
          ],
        },
        {
          key: 2,
          name: '气温',
          age: 32,
          children: [
            {
              key: 112,
              name: '≤0℃',
              age: 42,
            },
            {
              key: 122,
              name: '0~5℃',
              age: 30,
            },
            {
              key: 133,
              name: '5~10℃',
              age: 72,
            },
            {
              key: 133,
              name: '10~15℃',
              age: 72,
            },
            {
              key: 133,
              name: '15~20℃',
              age: 72,
            },
            {
              key: 133,
              name: '≥20℃',
              age: 72,
            },
          ],
        },
        {
          key: 3,
          name: '风速',
          age: 32,
          children: [
            {
              key: 112,
              name: '无风',
              age: 42,
            },
            {
              key: 122,
              name: '1~2级',
              age: 30,
            },
            {
              key: 133,
              name: '3~4级',
              age: 72,
            },
            {
              key: 133,
              name: '5~6级',
              age: 72,
            },
            {
              key: 133,
              name: '7~8级',
              age: 72,
            },
            {
              key: 133,
              name: '≥9级',
              age: 72,
            },
          ],
        },
        {
          key: 4,
          name: '近24H降雨时长',
          age: 32,
          children: [
            {
              key: 112,
              name: '无下雨',
              age: 42,
            },
            {
              key: 122,
              name: '＞10分钟',
              age: 30,
            },
            {
              key: 133,
              name: '＞30分钟',
              age: 72,
            },
            {
              key: 133,
              name: '＞60分钟',
              age: 72,
            },
            {
              key: 133,
              name: '＞90分钟',
              age: 72,
            },
          ],
        },
        {
          key: 5,
          name: '降雨间隔',
          age: 32,
          children: [
            {
              key: 112,
              name: '≥6日未降雨',
              age: 42,
            },
            {
              key: 122,
              name: '4日前降雨',
              age: 30,
            },
            {
              key: 133,
              name: '2日前降雨',
              age: 72,
            },
            {
              key: 133,
              name: '1日前降雨',
              age: 72,
            },
            {
              key: 133,
              name: '当日降雨',
              age: 72,
            },
          ],
        },
        {
          key: 6,
          name: '可燃物含水率',
          age: 32,
          children: [
            {
              key: 112,
              name: '≥30%',
              age: 42,
            },
            {
              key: 122,
              name: '20~30%',
              age: 30,
            },
            {
              key: 133,
              name: '10~20%',
              age: 72,
            },
            {
              key: 133,
              name: '≤10%',
              age: 72,
            },
          ],
        },
      ],
      columns: [
        {
          title: 'Name',
          dataIndex: 'name',
          key: 'name',
          width: '40%',
        },
        {
          title: 'Age',
          dataIndex: 'age',
          key: 'age',
          scopedSlots: { customRender: 'tags' },
          width: '60%',
        },
      ],
      title: null,
      confirmLoading: false,
      visible: false,
      model: {},
      url: {
        add: '/fgfws-factor-module/modelGodown/add',
        edit: '/fgfws-factor-module/modelGodown/edit',
      },
    }
  },
  methods: {
    renderTabBarWithCustomIcon(props, DefaultTabBar) {
      const customIcon = (
        <a-button type="link" size="small">
          123
        </a-button>
      );
      return <DefaultTabBar {...props} moreIcon={customIcon} />;
    },
    add() {
      //初始化默认值
      this.edit({})
    },
    edit(record) {
      this.model = JSON.parse(JSON.stringify(record))
      // 深拷贝保存原始值
      this.originalRecord = JSON.parse(JSON.stringify(record))
      this.visible = true
    },
    close() {
      this.$emit('close')
      this.visible = false
      this.$refs.form.clearValidate()
    },
    async handleOk() {
      const that = this
      // First show confirmation dialog
    },
    handleReset() {
      // 1. 恢复到最初接收的 record 值（从父组件传入的初始值）
    },
    handleCancel() {
      // if (this.dituStatus) {
      //   this.$parent.init()
      // }
      this.close()
    },
  },
}
</script>

<style lang="less" scoped>
</style>