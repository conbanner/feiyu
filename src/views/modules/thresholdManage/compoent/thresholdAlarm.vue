<template>
    <div class="change-content">
        <div class="list-content">
          <!-- 查询区域 -->
          <div class="table-page-search-wrapper">
            <a-form layout="inline" @keyup.enter.native="searchQuery">
              <a-row :gutter="24">
                <a-col :xl="6" :lg="7" :md="8" :sm="24">
                  <a-form-item label="日期">
                    <a-range-picker class="rangestyle" v-model="datearr" @change="onChange" />
                  </a-form-item>
                </a-col>
                <a-col :xl="6" :lg="7" :md="8" :sm="24">
                  <span style="float: left;overflow: hidden;" class="table-page-search-submitButtons">
                   <a-button type="primary" @click="searchQuery" icon="search">查询</a-button>
                  </span>
                </a-col>
              </a-row>
            </a-form>
          </div>
          <!-- table区域-begin -->
          <div>
            <a-table
              ref="table"
              size="middle"
              bordered
              rowKey="id"
              :columns="columns"
              :dataSource="dataSource"
              :pagination="ipagination"
              :loading="loading"
              class="j-table-force-nowrap"
              @change="handleTableChange"
            >
            <span slot="action" slot-scope="text, record">
                  <a @click="handleEdit(record)" style="color: #1890ff">详情</a>
                </span>
            </a-table>
          </div>
          <!-- table区域-end -->
        </div>
        <threshold-alarm-modal ref="modalForm" @ok="modalFormOk"></threshold-alarm-modal>
      </div>
</template>
<script>
  import ThresholdAlarmModal from '../modules/thresholdAlarmModal.vue'
  import { JeecgListMixin } from '@/mixins/JeecgListMixin'
  import {getAction, getFileAccessHttpUrl} from "@api/manage";
  import {DataFilterSelf} from "@/utils/util";
  export default {
    name: 'ThresholdAlarm',
    mixins: [JeecgListMixin],
    components: {
      ThresholdAlarmModal
    },
    data() {
      return {
        // 日期
        datearr:[],
        columns: [
          {
            title: '序号',
            dataIndex: '',
            key:'rowIndex',
            width:60,
            align:"center",
            customRender:function (t,r,index) {
              return parseInt(index) + 1;
            }
          },
		      {
            title: '阈值设备',
            align:"center",
            dataIndex: 'stationName'
           },
          {
            title: '监测区域',
            align:"center",
            dataIndex: 'stationDepart',
          },
		      {
            title: '阈值预警时间',
            align:"center",
            dataIndex: 'createTime',
           },
           {
            title: '触发阈值条件',
            align:"center",
            dataIndex: 'triggeringCondition',
           },
          {
            title: '操作',
            dataIndex: 'action',
            align:"center",
            scopedSlots: { customRender: 'action' },
          }
        ],
        url: {
          list: "/fgfws-factor-module/ewThresholdWarning/ewThresholdWarning/list",
          delete: "/fgfws-factor-module/ewThresholdWarning/ewThresholdWarning/delete",
          deleteBatch: "/fgfws-factor-module/ewThresholdWarning/ewThresholdWarning/deleteBatch",
        },
      }
    },
    methods: {
      // 日期
      onChange(a,b,c){
        this.queryParam.createTime_begin = b[0]
        this.queryParam.createTime_end = b[1]
      },
    }
 }
</script>
<style>
</style>