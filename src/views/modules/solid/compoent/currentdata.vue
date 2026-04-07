<template>
    <div>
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
                    <!-- <a-button type="primary" style="margin-right: 8px" @click="handleExportXls('可燃物干湿度')">导出</a-button> -->
                    <!-- <a-button @click="handleAdd" type="primary" icon="plus">新增</a-button> -->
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
          </div>
          <!-- table区域-end -->
          <solid-current-modal :dituStatus="dituStatus" ref="modalForm" @ok="modalFormOk"></solid-current-modal>
        </div>
      </div>
    </div>
  </template>
  
  <script>
    import '@assets/less/TableExpand.less'
    import JSuperQuerys from '../modules/RealDataJSuperQuery'
    import { JeecgListMixin } from '@/mixins/JeecgListMixin'
    import SolidCurrentModal from '../modules/SolidCurrentModal'
    import {getAction, getFileAccessHttpUrl} from "@api/manage";
    import {DataFilterSelf} from "@/utils/util";
    import {DEPART, USER_CODE, ORGCODE} from "@/store/mutation-types";
    import Vue from 'vue'
    export default {
      name: "WebFireFactorList",
      mixins:[JeecgListMixin],
      components: {
        JSuperQuerys,
        SolidCurrentModal
      },
      data () {
        return {
          clickedDay: 0,
          stations: [],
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
          description: '土壤',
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
              title: '监测站名称',
              align:"center",
              dataIndex: 'samplePlotNo'
            },
            {
              title: '土壤含水率%',
              align:"center",
              dataIndex: 'soilMoistureContent',
            },
            {
              title: '容积含水率%',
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
            list: "/fgfws-factor-module/webPhenologySoil/webPhenologySoil/getRealTimeData",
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
        // console.log('站点',res.result.records)
        this.stations = res.result.records
      })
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
        this.clickedDay = num;
        this.datearr = [];
        this.tagnum = num;
        this.queryParam.tag = num;
        this.queryParam.startTime = '';
        this.queryParam.endTime = '';
        const res = await this.searchQuery();
      },
      async mysearchQuery() {
        this.clickedDay = '0';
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
      //获得指定数据
      getDetail(a,b){
        return DataFilterSelf(a,b)
      },
      getImgView: function (avatar) {
        return getFileAccessHttpUrl(avatar)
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