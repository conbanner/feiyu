<template>
  <div class="change-content">
    <div class="list-content">
      <!-- 查询区域 -->
      <div class="table-page-search-wrapper">
        <a-form layout="inline" @keyup.enter.native="searchQuery">
          <a-row :gutter="24">
            <a-col :xl="6" :lg="7" :md="8" :sm="24">
              <a-form-model-item  label="发布时间">
                <div class="select-wrap">
                  <a-range-picker class="rangestyle" v-model="datearr" @change="onChange" />
                </div>
              </a-form-model-item>
            </a-col>
            <a-col :xl="6" :lg="7" :md="8" :sm="24">
              <span style="float: left;overflow: hidden;" class="table-page-search-submitButtons">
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
          :rowKey="(record,index)=>{return index}"
          :columns="columns"
          :dataSource="dataSource"
          :pagination="ipagination"
          :loading="loading"
          class="j-table-force-nowrap"
          @change="handleTableChange"
          >
          <template slot="dataTemperatureSlot" slot-scope="text, record">
            <span>{{ record.dataTemperature }} ℃</span>
          </template>
          <template slot="dataHumiditySlot" slot-scope="text, record">
            <span>{{ record.dataHumidity }} %</span>
          </template>
          <template slot="dataWindspeedSlot" slot-scope="text, record">
            <span>{{ record.dataWindspeed }} m/s</span>
          </template>
          <template slot="dataRainSlot" slot-scope="text, record">
            <span>{{ record.dataRain }} %</span>
          </template>
          <template slot="dataPressureSlot" slot-scope="text, record">
            <span>{{ record.dataPressure }} Pa</span>
          </template>
          <span slot="action" slot-scope="text, record">
          <a @click="handleEdit(record)" style="color: #1890FF;">详情</a>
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
      <!-- table区域-end -->
    </div>
  </div>
  </div>
</template>

<script>
  import '@assets/less/TableExpand.less'
  import JSuperQuerys from '../modules/RealDataJSuperQuery'
  import { JeecgListMixin } from '@/mixins/JeecgListMixin'
  import {getAction, getFileAccessHttpUrl} from "@api/manage";
  import {DataFilterSelf} from "@/utils/util";
  import {DEPART, USER_CODE, ORGCODE} from "@/store/mutation-types";
  import Vue from 'vue'
  export default {
    name: "WebFireFactorList",
    mixins:[JeecgListMixin],
    components: {
      JSuperQuerys,
    },
    props: {
      stations: {
        type: Array,
        default: () => []
      },
    },
    data () {
      return {
        // stations: [],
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
            title: '实时天气现象',
            align: 'center',
            dataIndex: 'cond',
          },
          {
            title: '发布时间',
            align:"center",
            dataIndex: 'updatetime',
            // scopedSlots: { customRender: '' },
          },
          {
            title: '温度',
            align:"center",
            dataIndex: 'temp',
            // scopedSlots: { customRender: '' },
          },
          {
            title: '气压',
            align:"center",
            dataIndex: 'pressure',
            // scopedSlots: { customRender: '' },
           },
          {
            title: '风向角度',
            align:"center",
            dataIndex: 'windDegrees',
          },
          {
            title: '风向',
            align:"center",
            dataIndex: 'windDir',
            // scopedSlots: { customRender: '' },
          },
          {
            title: '风级',
            align:"center",
            dataIndex: 'windLevel',
          },
          {
            title: '风速',
            align:"center",
            dataIndex: 'windSpeed',
          },
          {
            title: '紫外线强度',
            align:"center",
            dataIndex: 'uvi',
          },
          {
            title: '能见度',
            align:"center",
            dataIndex: 'vis',
            // scopedSlots: { customRender: '' },
          },
          {
            title: '日出时间',
            align:"center",
            dataIndex: 'sunRise',
            // scopedSlots: { customRender: '' },
          },
          {
            title: '日落时间',
            align:"center",
            dataIndex: 'sunSet',
            // scopedSlots: { customRender: '' },
          },
          {
            title: '一句话提示',
            align:"center",
            dataIndex: 'tips',
            // scopedSlots: { customRender: '' },
          },
        ],
        url: {
          list: "/fgfws-factor-module/mojiTqsk/mojiTqsk/list",
        },
    }

  },
  created() {
    this.departData = [Vue.ls.get(DEPART)];//初始化部门选择
  },
  computed: {
    importExcelUrl: function(){
      return `${window._CONFIG['domianURL']}/${this.url.importExcelUrl}`;
    }
  },
  methods: {
    mytabClick(item){
      this.currentTab = item;
    },
    haha(obj){
      this.superQueryParams = obj
      this.loadData()
      },
    // 今天 昨天 前天 查询
    async getTodayList(num) {
      this.datearr = [];
      this.tagnum = num;
      this.queryParam.tag = num;
      this.queryParam.updatetime_begin = '';
      this.queryParam.updatetime_end = '';
      const res = await this.searchQuery();
    },
    async mysearchQuery() {
      this.queryParam.tag = '';
      const res = await this.searchQuery();
    },
    // 日期
    onChange(a,b,c){
      this.queryParam.updatetime_begin = b[0]
      this.queryParam.updatetime_end = b[1]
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
  // .chart-wrapper{
  //   height: 240px;
  // }

</style>