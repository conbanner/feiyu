<template>
  <div class="detailComplete">
    <div>
      <a-row>
        <a-col :span="6"><a-range-picker class="rangestyle" v-model="datearr" @change="onChange" /></a-col>
        <a-col :span="9">
          <span style="float: left; overflow: hidden" class="table-page-search-submitButtons">
            <a-button style="margin-left: 8px" type="primary" @click="searchQuery" icon="search">查询</a-button>
            <a-button style="margin: 0 8px" type="primary" @click="searchResets" class="btn-gray">重置</a-button>
            <a-button type="primary" @click="handleExportXls('完成度统计')">导出</a-button>
            <a-button v-if="sysOrgCode!=queryParam.sysOrgCode" style="margin: 0 8px" type="primary" @click="toLevel" class="btn-gray">返回上一层级</a-button>
          </span>
        </a-col>
      </a-row>
    </div>
    <div class="detailComplete-content">
      <a-table
              ref="table"
              size="middle"
              bordered
              rowKey="departName"
              :columns="columns"
              :dataSource="dataSource"
              :pagination="ipagination"
              :loading="loading"
              class="j-table-force-nowrap"
              @change="handleTableChange"
              :customRow="handleRowClick"
            >
      </a-table>
    </div>
  </div>
</template>

<script>
import Vue from 'vue'
import { ACCESS_TOKEN, TENANT_ID, USER_INFO } from "@/store/mutation-types"
import { deleteAction, downFile, getFileAccessHttpUrl,postAction } from '@/api/manage'
import { getAction } from '../../../../api/manage'
export default {
  data() {
    return {
      sysOrgCode:Vue.ls.get(USER_INFO).orgCode,
      /* 分页参数 */
      ipagination: {
        current: 1,
        pageSize: 10,
        pageSizeOptions: ['10', '15', '30'],
        showTotal: (total, range) => {
          return range[0] + "-" + range[1] + " 共" + total + "条"
        },
        showQuickJumper: true,
        showSizeChanger: true,
        total: 0
      },
      loading:false,
      dataSource:[],
      queryParam: {
        sysOrgCode:Vue.ls.get(USER_INFO).orgCode,
      },
      datearr: [],
      columns:[
        {
          title: '序号',
          dataIndex: '',
          key: 'rowIndex',
          width: 60,
          align: 'center',
          customRender: function (t, r, index) {
            return parseInt(index) + 1
          },
        },
        {
          title: '部门',
          align: 'center',
          dataIndex: 'departName',
        },
        {
          title: '未完成数',
          align: 'center',
          dataIndex: 'notCompletionNum',
        },
        {
          title: '完成数',
          align: 'center',
          dataIndex: 'completionNum',
        },
        {
          title: '完成率',
          align: 'center',
          dataIndex: 'completionRate',
          customRender:(val)=>{
            return val+'%'
          }
        }
      ]
    }
  },
  methods: {
    toLevel(){
      this.queryParam.sysOrgCode = this.queryParam.sysOrgCode.slice(0, -3)
      this.loadData()
    },
    handleRowClick(record, index) {
            let that = this;
            return {
                on:{
                  click: (event) => {
                  that.queryParam.sysOrgCode = record.sysOrgCode
                  that.loadData()
                   //Do something
                },
                }
            };
        },
    loadData(num){
      if(num==1){
        this.queryParam.sysOrgCode = this.sysOrgCode
      }
      this.loading = true
      getAction('/fgfws-factor-module/webCombustible/webCombustible/completionRateDetail',this.queryParam).then(res=>{
        console.log(res)
        this.dataSource = res.result
        this.loading = false
      })
    },
    handleTableChange(pagination, filters, sorter) {
      if (Object.keys(sorter).length > 0) {
        this.isorter.column = sorter.field;
        this.isorter.order = "ascend" == sorter.order ? "asc" : "desc"
      }
      this.ipagination = pagination;
      this.loadData();
    },
    // 日期
    onChange(a, b, c) {
      this.queryParam.startTime = b[0] ? b[0] : null
      this.queryParam.endTime = b[1] ? b[1] : null
    },
    searchQuery() {
      this.loadData()
    },
    searchResets() {
      this.queryParam = {sysOrgCode:this.sysOrgCode}
      this.datearr = []
      this.loadData()
    },
    handleExportXls(fileName) {
      if (!fileName || typeof fileName != "string") {
        fileName = "导出文件"
      }
      
      downFile('/fgfws-factor-module/webCombustible/webCombustible/completionRateExcel',this.queryParam).then((data) => {
        if (!data) {
          this.$message.warning("文件下载失败")
          return
        }
        if (typeof window.navigator.msSaveBlob !== 'undefined') {
          window.navigator.msSaveBlob(new Blob([data], { type: 'application/vnd.ms-excel' }), fileName + '.xls')
        } else {
          let url = window.URL.createObjectURL(new Blob([data], { type: 'application/vnd.ms-excel' }))
          let link = document.createElement('a')
          link.style.display = 'none'
          link.href = url
          link.setAttribute('download', fileName + '.xls')
          document.body.appendChild(link)
          link.click()
          document.body.removeChild(link); //下载完成移除元素
          window.URL.revokeObjectURL(url); //释放掉blob对象
        }
      })
    },
  },
}
</script>

<style scoped lang='less'>
.detailComplete{
  &-content{
    margin-top: 20px;
  }
}
</style>