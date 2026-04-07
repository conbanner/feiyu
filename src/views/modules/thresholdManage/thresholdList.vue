<template>
  <div class="threshold">
    <a-card :bordered="false">
      <my-tab 
        :currentTab="currentTab" 
        @mytabClick="mytabClick"
        :mytabData="mytabData"
      ></my-tab>
      <div class="change-content" v-show="currentTab === '阈值条件'">
        <div class="list-content">
          <!-- 查询区域 -->
          <div class="table-page-search-wrapper">
            <a-form layout="inline" @keyup.enter.native="searchQuery">
              <a-row :gutter="24">
                <a-col :xl="6" :lg="7" :md="8" :sm="24">
                  <a-form-item label="关键字">
                    <j-input class="rangestyle" v-model="queryParam.stationName" placeholder="设备名称模糊搜索"/>
                  </a-form-item>
                </a-col>
                <a-col :xl="6" :lg="7" :md="8" :sm="24">
                  <span style="float: left;overflow: hidden;" class="table-page-search-submitButtons">
                   <a-button type="primary" @click="searchQuery" icon="search">查询</a-button>
                  </span>
                </a-col>
                <a-col :xl="6" :lg="7" :md="8" :sm="24" style="float: right">
                  <span style="float: right;">
                    <a-button @click="handleAdd" type="primary" icon="plus">新增</a-button>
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
                  <a @click="handleEdit(record)" style="color: #1890FF;">编辑</a>
                  <a-divider type="vertical" />
                  <a-dropdown>
                    <a class="ant-dropdown-link">更多 <a-icon type="down" /></a>
                    <a-menu slot="overlay">
                      <a-menu-item>
                        <a-popconfirm title="确定删除吗?" @confirm="() => handleDelete(record.id)">
                          <a>删除</a>
                        </a-popconfirm>
                      </a-menu-item>
                    </a-menu>
                  </a-dropdown>
                </span>
            </a-table>
          </div>
          <!-- table区域-end -->
        </div>
      </div>
      <Threshold-Alarm v-show="currentTab === '阈值报警'"></Threshold-Alarm>
    </a-card>
    <threshold-modal 
      :stations="stations"
      ref="modalForm" 
      @ok="modalFormOk"></threshold-modal>
  </div>
</template>
<script>
  import MyTab from '../../../components/mytab/index.vue'
  import ThresholdAlarm from './compoent/thresholdAlarm.vue'
  import ThresholdModal from './modules/thresholdModal'
  import { JeecgListMixin } from '@/mixins/JeecgListMixin'
  import {getAction, getFileAccessHttpUrl} from "@api/manage";
  import {DataFilterSelf} from "@/utils/util";
 export default {
  name: 'ThresholdList',
  mixins:[JeecgListMixin],
  components: {
    MyTab,
    ThresholdAlarm,
    ThresholdModal,
  },
  data() {
      return {
        stations: [],
        model: {},
        mytabData: ['阈值条件', '阈值报警'],
        currentTab: '阈值条件',
        // 表头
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
            dataIndex: 'stationDepart'
          },
          {
            title: '阈值条件',
            align:"center",
            dataIndex: 'condition'
          },
          {
            title: '操作',
            dataIndex: 'action',
            align:"center",
            scopedSlots: { customRender: 'action' },
          }
        ],
        url: {
          list: "/fgfws-factor-module/ewThreshold/ewThreshold/list",
          delete: "/fgfws-factor-module/ewThreshold/ewThreshold/delete",
          deleteBatch: "/fgfws-factor-module/ewThreshold/ewThreshold/deleteBatch",
        },
      }
  },
  created() {
    this.getStation();
  },
  methods: {
    async getStation() {
      const res = await getAction('/fgfws-factor-module/txStation/txStation/list', { pageSize: 1000 });
      this.stations = res.result.records;
      console.log(res.result.records);
    },
    mytabClick(item) {
        this.currentTab = item
    }
  },
 }

</script>
<style>
.threshold {
  padding: 13px;
}

</style>