<template>
    <div class="tableBoxStyle">
        <div class="change-content">
            <div class="list-content">
                <!-- 查询区域 -->
                <div class="table-page-search-wrapper">
                    <a-form layout="inline" @keyup.enter.native="searchQuery">
                        <a-row :gutter="24">
                            <a-col :xl="6" :lg="7" :md="8" :sm="24" style="float: right;">
                                <span style="float: right; overflow: hidden" class="table-page-search-submitButtons">
                                    <a-button type="primary" @click="searchQuery" icon="search" style="width: 94px;height: 30px;">查询</a-button>
                                    <a-button type="primary" @click="searchReset" style="margin-left:8px;width: 94px;height: 30px;" icon="reload">重置</a-button>
                                </span>
                            </a-col>
                            <a-col :xl="6" :lg="7" :md="8" :sm="24" style="float: right;">
                                <a-form-model-item >
                                    <div class="select-wrap">
                                        <j-input class="rangestyle" v-model="queryParam.stationName"  placeholder="搜索设备"></j-input>
                                    </div>
                                </a-form-model-item>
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
                    </a-table>
                </div>
                <!-- table区域-end -->
            </div>
        </div>
    </div>
</template>

<script>
  import '@assets/less/TableExpand.less'
  import { JeecgListMixin } from '@/mixins/JeecgListMixin'
  import { getAction, getFileAccessHttpUrl } from '@api/manage'
  import { DataFilterSelf } from '@/utils/util'
  import { DEPART, USER_CODE, ORGCODE } from '@/store/mutation-types'
  import Vue from 'vue'

  export default {
    name: 'thresholdHistory',
    mixins: [JeecgListMixin],
    data() {
      return {
        stations: [],
        currentTab: '实时数据',
        // 日期
        datearr: [],
        // 部门的
        departData: [],
        replaceFieldss: {
          title: 'departName',
          value: 'orgCode',
          key: 'id'
        },
        description: '阈值设置',
        // 表头
        columns: [
          {
            title: '序号',
            dataIndex: '',
            key: 'rowIndex',
            width: 60,
            align: 'center',
            customRender: function(t, r, index) {
              return parseInt(index) + 1
            }
          },
          {
            title: '阈值预警时间',
            align: 'center',
            dataIndex: 'createTime'
          },
          {
            title: '阈值设备',
            align: 'center',
            dataIndex: 'stationName'
          },
          {
            title: '监测区域',
            align: 'center',
            dataIndex: 'stationDepart',
          },
          {
            title: '阈值触发条件',
            align: 'center',
            dataIndex: 'triggeringCondition',
          },
        ],
        url: {
          list: '/fgfws-factor-module/ewThresholdWarning/ewThresholdWarning/list',
        }
      }
    },
    created() {
      this.departData = [Vue.ls.get(DEPART)] //初始化部门选择
    },
    computed: {
      importExcelUrl: function() {
        return `${window._CONFIG['domianURL']}/${this.url.importExcelUrl}`
      }
    },
    methods: {
      mytabClick(item) {
        this.currentTab = item
      },
      haha(obj) {
        this.superQueryParams = obj
        this.loadData()
      },
      // 获取所有区县
      async getAllArea() {
        const res = await getAction('/sys/sysDepart/queryNextList', par)
        console.log(res)
      },
      departChange() {
        console.log('query-orgcode=', this.queryParam.orgCode)
        //this.queryParam.orgCode = item;
      },
      //部门查询
      onLoadData(treeNode) {
        let that = this
        let par = {
          orgCode: treeNode.dataRef.orgCode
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
      }
    }
  }
</script>
<style scoped lang="less">
    @import '~@assets/less/common.less';
    .tableBoxStyle{
        // height: calc(100% - 56px - 47px);
        width: calc(100% - 237px - 237px);
        box-shadow: 0px 4px 8px 0px rgba(24, 24, 24, 0.2);
        background: rgb(255, 255, 255);
        padding: 20px;
        overflow: auto;
    }
    .table-page-search-wrapper {
        margin-top: 16px;
    }
</style>
