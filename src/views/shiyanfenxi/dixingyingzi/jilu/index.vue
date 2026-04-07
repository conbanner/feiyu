<template>
  <a-card :bordered="false">

    <!-- 查询区域 -->
    <div class="table-page-search-wrapper">
      <a-form layout="inline" @keyup.enter.native="searchQuery">
        <a-row :gutter="24">
<!--          <a-col :xl="6" :lg="7" :md="8" :sm="24">-->
<!--          <a-form-model-item  label="实验开始时间~结束时间">-->
<!--            <a-range-picker-->
<!--              showTime-->
<!--              :showTime="{ format: 'HH:mm:ss' }"-->
<!--              format="YYYY-MM-DD HH:mm:ss"-->
<!--              @change="changeTime"/>-->
<!--          </a-form-model-item>-->
<!--          </a-col>-->
          <a-col :xl="6" :lg="7" :md="8" :sm="24">
            <a-form-item label="实验开始时间">
              <a-date-picker showTime valueFormat="YYYY-MM-DD HH:mm:ss"  placeholder="开始时间" v-model="queryParam.timeStart"></a-date-picker>
            </a-form-item>
          </a-col>
<!--        <template v-if="toggleSearchStatus">-->
          <a-col :xl="6" :lg="7" :md="8" :sm="24">
            <a-form-item label="实验结束时间"  >
              <a-date-picker showTime valueFormat="YYYY-MM-DD HH:mm:ss"  placeholder="结束时间" v-model="queryParam.timeEnd"></a-date-picker>
            </a-form-item>
          </a-col>
          <a-col :xl="6" :lg="7" :md="8" :sm="24">
            <a-form-item label="操作人姓名">
              <a-input placeholder="请输入操作人姓名" v-model="queryParam.realname"></a-input>
            </a-form-item>
          </a-col>
<!--          </template>-->
          <a-col :xl="6" :lg="7" :md="8" :sm="24">
            <span style="float: left;overflow: hidden;" class="table-page-search-submitButtons">
              <a-button type="primary" @click="searchQuery" icon="search">查询</a-button>
              <a-button type="link" class="black-btn" @click="searchReset" icon="reload" style="margin-left: 8px">重置</a-button>
<!--              <a @click="handleToggleSearch" style="margin-left: 8px">-->
<!--                {{ toggleSearchStatus ? '收起' : '展开' }}-->
<!--                <a-icon :type="toggleSearchStatus ? 'up' : 'down'"/>-->
<!--              </a>-->
            </span>
          </a-col>

        </a-row>
      </a-form>
    </div>

    <!-- 操作按钮区域 -->
    <div class="table-operator">

      <a-radio-group  v-model="queryParam.dataType" @change="changeDataType">
        <a-radio-button size="large" :value=1>坡度</a-radio-button>
        <a-radio-button size="large" :value=2>光照</a-radio-button>
      </a-radio-group>
      <span style="margin-left: 20px"></span>
      <a-button @click="handleAdd" type="primary" icon="plus">新增</a-button>
      <a-button type="primary" icon="download" @click="handleExportXls('实验记录-光照坡度')">导出</a-button>
      <a-upload name="file" :showUploadList="false" :multiple="false" :headers="tokenHeader" :action="importExcelUrl" @change="handleImportExcel">
        <a-button type="primary" icon="import">导入</a-button>
      </a-upload>
      <a-dropdown v-if="selectedRowKeys.length > 0">
        <a-menu slot="overlay">
          <a-menu-item key="1" @click="batchDel"><a-icon type="delete"/>删除</a-menu-item>
        </a-menu>
        <a-button style="margin-left: 8px"> 批量操作 <a-icon type="down" /></a-button>
      </a-dropdown>
    </div>

    <!-- table区域-begin -->
    <div>
      <div class="ant-alert ant-alert-info" style="margin-bottom: 16px;">
        <i class="anticon anticon-info-circle ant-alert-icon"></i> 已选择 <a style="font-weight: 600">{{ selectedRowKeys.length }}</a>项
        <a style="margin-left: 24px" @click="onClearSelected">清空</a>
      </div>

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
        :rowSelection="{selectedRowKeys: selectedRowKeys, onChange: onSelectChange}"
        @change="handleTableChange">

        <span slot="action" slot-scope="text, record">
          <a-tag color="green" @click="getXq(record)">详情</a-tag>
          <a-tag color="blue" @click="handleEdit(record)">编辑</a-tag>
          <a-tag color="red">
            <a-popconfirm title="确定删除吗?" @confirm="() => handleDelete(record.id)">
                  <a>删除</a>
                </a-popconfirm>
            </a-tag>

<!--          <a-divider type="vertical" />-->
<!--          <a-dropdown>-->
<!--            <a class="ant-dropdown-link">更多 <a-icon type="down" /></a>-->
<!--            <a-menu slot="overlay">-->
<!--              <a-menu-item>-->

<!--              </a-menu-item>-->
<!--            </a-menu>-->
<!--          </a-dropdown>-->
        </span>

      </a-table>
    </div>
    <!-- table区域-end -->

    <!-- 表单区域 -->
    <labRecords-modal ref="modalForm" @ok="modalFormOk"></labRecords-modal>
  </a-card>
</template>

<script>
  import '@/assets/less/TableExpand.less'
  import LabRecordsModal from './modules/LabRecordsModal.Style#Drawer.vue'
  import { JeecgListMixin } from '@/mixins/JeecgListMixin'
  import Vue from 'vue'
  import { USER_INFO } from '@/store/mutation-types'
  import { getAction } from '@api/manage'
  import moment from 'moment/moment'

  export default {
    name: "LabRecordsList",
    mixins:[JeecgListMixin],
    components: {
      LabRecordsModal
    },
    data () {
      return {
        description: '实验记录-光照坡度管理页面',
        queryParam: {
          dataType: 1,
          //createBy: Vue.ls.get(USER_INFO).username,
        },
        // 表头
        columns: [
          {
            title: '#',
            dataIndex: '',
            key:'rowIndex',
            width:60,
            align:"center",
            customRender:function (t,r,index) {
              return parseInt(index)+1;
            }
           },
		   {
            title: '类型(1:坡度,2:光照)',
            align:"center",
            dataIndex: 'dataType',
         customRender: (text) => {
           return text === 1 ? '坡度' : '光照'
         },
           },
		   {
            title: '实验开始时间',
            align:"center",
            dataIndex: 'timeStart'
           },
		   {
            title: '实验结束时间',
            align:"center",
            dataIndex: 'timeEnd'
           },
		   {
            title: '操作人姓名',
            align:"center",
            dataIndex: 'realname'
           },
          {
            title: '操作',
            dataIndex: 'action',
            align:"center",
            scopedSlots: { customRender: 'action' },
          }
        ],
		url: {
          list: "/fgfws-factor-module/labRecords/labRecords/list",
          delete: "/fgfws-factor-module/labRecords/labRecords/delete",
          deleteBatch: "/fgfws-factor-module/labRecords/labRecords/deleteBatch",
          exportXlsUrl: "/fgfws-factor-module/labRecords/labRecords/exportXls",
          importExcelUrl: "/fgfws-factor-module/labRecords/labRecords/importExcel",
       },
    }
  },
  computed: {
    importExcelUrl: function(){
      return `${window._CONFIG['domianURL']}/${this.url.importExcelUrl}`;
    }
  },
    methods: {
      changeDataType(type) {
        console.log("选择了"+type.target.value);
        this.loadData();
      },
      changeTime(dates, dateStrings) {
        console.log('Moment对象:', dates);
        console.log('格式化后的字符串:', dateStrings);
        this.queryParam.timeStart = dateStrings[0]
        this.queryParam.timeEnd = dateStrings[1]
        console.log('timeStart:', this.queryParam.timeStart);
        console.log('timeEnd:', this.queryParam.timeEnd);
        // dateStrings 已经是 ["2025-09-07 08-36-22", "2025-10-14 08-36-22"] 格式
      },
      getXq(record){
        let url=""
        if(this.queryParam.dataType ===2){
          url ="/fgfws-factor-module/labLight/labLight/timeRangeList"
        }else{
          url ="/fgfws-factor-module/labSlopeHsl/labSlopeHsl/timeRangeList"
        }
        let par={
          timeStart: record.timeStart,
          timeEnd: record.timeEnd
        }
        getAction(url,par).then(res=>{
          console.log('res:'+res.result)
        })
      },
    }
  }
</script>
<style scoped>

.black-btn {
  background-color: #000;
  color: white;
  border: none;
  padding: 0 12px;
  height: 32px;
  line-height: 32px;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
}

.black-btn:hover {
  background-color: #333;
  color: white;
}
  @import '~@assets/less/common.less';
</style>