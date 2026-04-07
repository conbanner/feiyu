<template>
  <div class="change-content">
    <div class="list-content">
      <!-- 查询区域 -->
      <div class="table-page-search-wrapper">
        <a-form layout="inline" @keyup.enter.native="searchQuery">
          <a-row :gutter="24">
            <a-col :xl="6" :lg="7" :md="8" :sm="24">
              <a-form-model-item  label="查询时间">
                <div class="select-wrap">
                  <a-range-picker format="YYYY-MM-DD HH:mm:ss" class="rangestyle" v-model="datearr" @change="onChange" />
                </div>
              </a-form-model-item>
            </a-col>
            <a-col :xl="6" :lg="7" :md="8" :sm="24">
              <a-form-model-item  label="设备名称">
                <div class="select-wrap">
                  <a-input class="rangestyle" v-model="queryParam.stationName" ></a-input>
                </div>
              </a-form-model-item>
            </a-col>
            <a-col :xl="6" :lg="7" :md="8" :sm="24">
              <a-form-model-item  label="区划选择">
                <div class="select-wrap">
                  <j-select-depart
                      customReturnField="orgCode"
                      placeholder="请选择所属区划"
                      v-model="queryParam.sysOrgCode"
                    />
                </div>
              </a-form-model-item>
            </a-col>
            <a-col :xl="6" :lg="7" :md="8" :sm="24">
              <span style="float: left;overflow: hidden;" class="table-page-search-submitButtons">
                <a-button type="primary" @click="mysearchQuery" icon="search">查询</a-button>
                <a-button type="primary" @click="searchResets" style="margin-left:8px" icon="reload">重置</a-button>
              </span>
            </a-col>
            <!-- <a-col :xl="6" :lg="7" :md="8" :sm="24" style="float: right;">
              <span style="float: right;overflow: hidden;" class="table-page-search-submitButtons">
                <j-super-querys
                  :stations="stations"
                  ref="superQueryModal"
                  style="margin-right: 8px"
                  @haha="haha"
                  @handleSuperQuery="handleSuperQuery"></j-super-querys>
              </span>
            </a-col> -->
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
            title: '所在区划',
            align: 'center',
            dataIndex: 'departName',
          },
          {
            title: '设备名称',
            align:"center",
            dataIndex: 'stationName',
            // scopedSlots: { customRender: '' },
          },
          {
            title: '查询时间',
            align:"center",
            dataIndex: 'skTime',
            // scopedSlots: { customRender: '' },
          },
          {
            title: '温度(℃)',
            align:"center",
            dataIndex: 'temp',
            // scopedSlots: { customRender: '' },
           },
          {
            title: '湿度(%)',
            align:"center",
            dataIndex: 'sh',
          },
          {
            title: '风速(m/s)',
            align:"center",
            dataIndex: 'windSpeed',
            // scopedSlots: { customRender: '' },
          },
          {
            title: '风向',
            align:"center",
            dataIndex: 'windDir',
            // scopedSlots: { customRender: '' },
          },
          {
            title: '雨量(mm)',
            align:"center",
            dataIndex: 'rain',
          },
          {
            title: '气压(hpa)',
            align:"center",
            dataIndex: 'pres',
          }
        ],
        url: {
          list: "/fgfws-factor-module/weather/weather/mojiList",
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
    searchResets(){
        this.datearr = []
        this.queryParam.createTime_begin = null
        this.queryParam.createTime_end = null
        this.searchReset()
      },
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
      this.queryParam.startTime = '';
      this.queryParam.endTime = '';
      const res = await this.searchQuery();
    },
    async mysearchQuery() {
      this.queryParam.tag = '';
      const res = await this.searchQuery();
    },
    // 日期
    onChange(a,b,c){
      this.queryParam.startTime = b[0]
      this.queryParam.endTime = b[1]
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
