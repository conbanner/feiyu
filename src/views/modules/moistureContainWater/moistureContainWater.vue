<template>
  <div class="meteorological">
    <a-card :bordered="false">
      <!-- <my-tab :currentTab="currentTab" @mytabClick="mytabClick"></my-tab> -->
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
                    <a-button
                      @click="getTodayList('1')" 
                      :class="clickedDay == '1' ? 'btn-primary': 'btn-gray'"
                      style="margin-right: 8px;">
                      今天
                    </a-button>
                    <a-button
                      :class="clickedDay == '2' ? 'btn-primary': 'btn-gray'"
                      @click="getTodayList('2')" 
                      style="margin-right: 8px">
                      近两天
                    </a-button>
                    <a-button  
                      @click="getTodayList('3')" 
                      style="margin-right: 8px"
                      :class="clickedDay == '3' ? 'btn-primary': 'btn-gray'">
                      近三天
                    </a-button>
                    <a-button type="primary" @click="mysearchQuery" icon="search">查询</a-button>
                  </span>
                </a-col>
                <a-col :xl="6" :lg="7" :md="8" :sm="24" style="float: right;">
                  <span style="float: right;overflow: hidden;" class="table-page-search-submitButtons">
                    <j-super-querys
                      :stations="stations"
                      ref="superQueryModal" 
                      style="margin-right: 8px"
                      @haha="haha"
                      @handleSuperQuery="handleSuperQuery"></j-super-querys>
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
              <template slot="dataZfsSlot" slot-scope="text, record">
                <span>{{ record.dataZfs }} %</span>
              </template>
              <span slot="action" slot-scope="text, record">
                <a @click="handleEdit(record)" style="color: #1890FF">详情</a>
              </span>
            </a-table>
          </div>
          <!-- table区域-end -->
        </div>
      </div>
      <!-- <current-data v-show="currentTab === '实时数据'" :stations="stations"></current-data> -->
      <moisture-contain-water-modal :dituStatus="dituStatus" ref="modalForm" @ok="modalFormOk"></moisture-contain-water-modal>
    </a-card>
  </div>
</template>

<script>
  import '@assets/less/TableExpand.less'
  import MyTab from '../../../components/mytab'
  import JSuperQuerys from './modules/JSuperQuery'
  // import CurrentData from './compoent/currentdata'
  import moistureContainWaterModal from './modules/moistureContainWaterModal'
  import { JeecgListMixin } from '@/mixins/JeecgListMixin'
  import {getAction, getFileAccessHttpUrl} from "@api/manage";
  import {DataFilterSelf} from "@/utils/util";
  import {DEPART, USER_CODE, ORGCODE} from "@/store/mutation-types";
  import Vue from 'vue'
  export default {
    name: "WebFireFactorList",
    mixins:[JeecgListMixin],
    components: {
      MyTab,
      JSuperQuerys,
      moistureContainWaterModal,
      // CurrentData,
    },
    data () {
      return {
        clickedDay: 0,
        stations: [],
        stationId: '',
        currentTab: '历史数据',
        // 日期
        datearr:[],
        // 部门的
        departData:[],
        replaceFieldss: {
          title: 'departName',
          value: 'orgCode',
          key: 'id',
        },
        description: '气象监测',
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
            title: '可燃物含水率',
            align:"center",
            dataIndex: 'dataZfs',
            scopedSlots: { customRender: 'dataZfsSlot' },
           },
          {
            title: '可燃物干湿程度',
            align:"center",
            dataIndex: '',
          },
          {
            title: '腐殖含水率',
            align:"center",
            dataIndex: '',
           },
           {
            title: '更新时间',
            align:"center",
            dataIndex: 'dataTime',
            sorter: true,
           },
           {
            title: '操作',
            dataIndex: 'action',
            align:"center",
            scopedSlots: { customRender: 'action' },
          }
        ],
        url: {
          list: "/fgfws-factor-module/txDataHourCq/txDataHourCq/getHistory",
        },
    }

  },
  created() {
    this.departData = [Vue.ls.get(DEPART)];//初始化部门选择
    // 站点下拉框
    this.getStation();
  },
  computed: {
    importExcelUrl: function(){
      return `${window._CONFIG['domianURL']}/${this.url.importExcelUrl}`;
    }
  },
  methods: {
    // 获取站点
    getStation() {
      getAction('/fgfws-factor-module/txStation/txStation/list', { pageSize: 1000 }).then(res => {
      this.stations = res.result.records
    })
    },
    mytabClick(item){
      this.currentTab = item;
      console.log(item);
    },
    haha(obj){
      this.superQueryParams = obj
      this.loadData()
      },
    // 今天 昨天 前天 查询
    async getTodayList(num) {
      this.clickedDay = num;
      this.datearr = [];
      this.tagnum = num;
      this.queryParam.tag = num;
      this.queryParam.dataTime_begin = '';
      this.queryParam.dataTime_end = '';
      const res = await this.searchQuery();
    },
    async mysearchQuery() {
      this.clickedDay = '0';
      this.queryParam.tag = '';
      const res = await this.searchQuery();
    },
    // 日期
    onChange(a,b,c){
      this.queryParam.dataTime_begin = b[0]
      this.queryParam.dataTime_end = b[1]
    },

    // 获取所有区县
    async getAllArea() {
      const res = await getAction('/sys/sysDepart/queryNextList', par);
      console.log(res);
    },
    departChange(){
      console.log('query-orgcode=',this.queryParam.orgCode);
      //this.queryParam.orgCode = item;
    },
    //部门查询
    onLoadData(treeNode) {
      let that = this
      let par = {
        orgCode: treeNode.dataRef.orgCode,
      }
      return getAction('/sys/sysDepart/queryNextList', par).then((a) => {
        console.log('动态查询pid下面所有部门')
        //a.result = a.result.sort(this.sortBy('numMax'))
        return new Promise((resolve) => {
          setTimeout(() => {
            treeNode.dataRef.children = a.result
            that.departData = [...that.departData]
            resolve()
          }, 300)
        })
      })
    },
  }
}
</script>
<style scoped lang="less">
  @import '~@assets/less/common.less';
  .table-page-search-wrapper {
    margin-top: 16px;
  }
  .chart-wrapper{
    height: 240px;
  }
  .meteorological {
    padding: 13px;
  }
  .btn-gray {
  background-color: #262F3E;
   border-color: #262F3E;
   color: #fff;
}
.btn-primary {
  background-color: #0052D9;
   border-color: #0052D9;
   color: #fff;
}
</style>