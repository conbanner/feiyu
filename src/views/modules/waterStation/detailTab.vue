<template>
  <div>
    <div class="meteorological">
      <a-card :bordered="false">
        <div class="change-content">
          <div class="list-content">
            <div class="titlell">
              <span>{{ dataName }}</span>
            </div>
            <!-- 查询区域 -->
            <div class="table-page-search-wrapper">
              <a-form layout="inline" @keyup.enter.native="searchQuery">
                <a-row :gutter="24">
                  <a-col :span="5">
                    <a-form-item label="">
                      <a-range-picker style="width: 100%" class="rangestyle" v-model="datearr" @change="onChange" />
                    </a-form-item>
                  </a-col>
                  <a-col :span="4">
                    <a-form-item label="">
                      <a-select placeholder="预警类型" v-model="queryParam.warnType">
                        <a-select-option value="1">电量</a-select-option>
                        <a-select-option value="2">水位</a-select-option>
                      </a-select>
                    </a-form-item>
                  </a-col>
<!--                  <a-col :span="4">-->
<!--                    <a-form-item label="">-->
<!--                      <a-input placeholder="液位仪编码" v-model="queryParam.waterId"></a-input>-->
<!--                    </a-form-item>-->
<!--                  </a-col>-->
<!--                  <a-col :span="4">-->
<!--                    <a-form-item label="">-->
<!--                      <a-input placeholder="液位仪名称" v-model="queryParam.waterName"></a-input>-->
<!--                    </a-form-item>-->
<!--                  </a-col>-->

                  <a-col :span="7">
                    <span style="float: left; overflow: hidden" class="table-page-search-submitButtons">
                      <a-button type="primary" @click="mysearchQuery" icon="search">查询</a-button>
                      <a-button
                        type="primary"
                        @click="searchResets"
                        style="margin-left: 8px; margin-right: 8px"
                        
                        >重置</a-button
                      >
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
                :rowKey="
                  (record, index) => {
                    return index
                  }
                "
                :columns="columns"
                :dataSource="dataSource"
                :pagination="ipagination"
                :loading="loading"
                class="j-table-force-nowrap"
                @change="handleTableChange"
              >
                <!-- <template slot="latslot" slot-scope="text, record">
                            <div class="anty-img-wrap">
                                <img shape="square" src="./img/latlng.png" @click="showLocation(record)" />
                            </div>
                        </template> -->
                <span slot="action" slot-scope="text, record">
                  <a @click="handleEdits(record)" style="color: #1890ff">详情</a>
                </span>
              </a-table>
            </div>
            <!-- table区域-end -->
          </div>
        </div>
      </a-card>
      <!-- 表单 -->
    </div>
  </div>
</template>
  
<script>
import '@assets/less/TableExpand.less'

import { JeecgListMixin } from '@/mixins/JeecgListMixin'
import { getAction, getFileAccessHttpUrl } from '@api/manage'
import { DEPART, USER_CODE, USER_INFO, ORGCODE } from '@/store/mutation-types'
import Vue from 'vue'
import moment from 'moment'

var maps = null
var graphicLayer = null
export default {
  name: 'WebFireFactorList',
  mixins: [JeecgListMixin],
  props: {
    dataStation: String,
    dataName: String,
    waterStationId:String
  },
  components: {},
  watch: {
    "waterStationId":{
      deep:true,
      immediate:true,
      handler(a,b){
        if(a){
          this.queryParam.waterId = this.waterStationId
        this.loadData()
        }
        
      }
    }
  },
  data() {
    return {
      disableMixinCreated:true,
      showState: false,
      clickedDay: 0,
      showRightStation: false,
      rightStationData: null,
      rightStationContentData: null,
      stations: [],
      stationId: '',
      currentTab: '实时数据',
      // 日期
      datearr: [],
      // 部门的
      departData: [],
      replaceFieldss: {
        title: 'departName',
        value: 'orgCode',
        key: 'id',
      },
      description: '气象监测',
      // 表头
      columns: [
        {
          title: '序列',
          dataIndex: '',
          key: 'rowIndex',
          width: 60,
          align: 'center',
          customRender: function (t, r, index) {
            return parseInt(index) + 1
          },
        },
        {
          title: '液位仪名称',
          align: 'center',
          dataIndex: 'waterName',
        },

        {
          title: '编号',
          align: 'center',
          dataIndex: 'waterId',
        },
        {
          title: '所属区域',
          align: 'center',
          dataIndex: 'county',
         
        },
        {
          title: '街道/镇',
          align: 'center',
          dataIndex: 'town',

        },
        {
          title: '预警触发类型',
          align: 'center',
          dataIndex: 'warnType',
          customRender: (text) => {
            return text===1 ? '电量' : text===2?'水位' : ''
          },
        },
        {
          title: '预警结果',
          align: 'center',
          dataIndex: 'warnLevel',
          customRender: (text) => {  // 1.正常 2.中等 3.低位',
            return text===1 ? '正常' : text===2?'中等' : '低位'
          },
        },
        {
          title: '当前水位',
          align: 'center',
          dataIndex: 'waterLevel',
          customRender: (text) => {
            return `${text}m`
          },

        },
        {
          title: '当前电量',
          align: 'center',
          dataIndex: 'barryLevel',
          customRender: (text) => {
            return `${text}%`
          },
        },
        {
          title: '信号强度',
          align: 'center',
          dataIndex: 'signa',
          customRender: (text) => {
            return text+'%'
          },
        },
        {
          title: '预警触发时间',
          align: 'center',
          dataIndex: 'warnTime',
        }, {
          title: '更新时间',
          align: 'center',
          dataIndex: 'reciveTime',
        },


        // {
        //   title: '经度',
        //   align: 'center',
        //   dataIndex: 'lng',
        // },
        // {
        //   title: '纬度',
        //   align: 'center',
        //   dataIndex: 'lat',
        // },
      ],
      url: {
        list: '/fgfws-factor-module/waterStation/waterStation/getWarnList',
      },
      params: {},
    }
  },
  created() {
    this.departData = [Vue.ls.get(DEPART)] //初始化部门选择
    
  },
  computed: {
    importExcelUrl: function () {
      return `${window._CONFIG['domianURL']}/${this.url.importExcelUrl}`
    },
  },

  methods: {
    moment,

    toggleColumn(key) {
      console.log('隐藏显示:' + key)
      this.showState = !this.showState
      this.columns = this.columns.map((col) => {
        if (col.dataIndex === key) {
          return { ...col, visible: !col.visible }
        }
        return col
      })
    },

    async mysearchQuery() {
      const res = await this.searchQuery()
    },
    searchResets() {
      this.datearr = []
      this.queryParam.dataTime_begin = null
      this.queryParam.dataTime_end = null
      this.queryParam.waterStationId = this.waterStationId
      this.queryParam.warnType = this.warnType
      this.queryParam.waterId = this.waterId
      this.queryParam.waterName = this.waterName
      this.loadData(1)
    },
    // 日期
    onChange(a, b, c) {
      this.queryParam.dataTime_begin = b[0]
      this.queryParam.dataTime_end = b[1]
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
  },
}
</script>
<style scoped lang="less">
@import '~@assets/less/common.less';
/deep/.ant-card-body {
  padding: 0 !important;
}

.table-page-search-wrapper {
  margin-top: 16px;
}

.chart-wrapper {
  height: 240px;
}

.meteorological {
  // padding: 13px 13px;
}

.btn-gray {
  background-color: #262f3e;
  border-color: #262f3e;
  color: #fff;
}

.btn-primary {
  background-color: #0052d9;
  border-color: #0052d9;
  color: #fff;
}
.titlell {
  font-size: 18px;
}
</style>