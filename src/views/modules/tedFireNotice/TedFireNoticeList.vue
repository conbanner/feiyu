<template>
  <a-card :bordered="false">

    <!-- 查询区域 -->
    <div class="table-page-search-wrapper">
      <a-form layout="inline" @keyup.enter.native="searchQuery">
        <a-row :gutter="24">

          <a-col :xl="6" :lg="7" :md="8" :sm="24">
            <a-form-item label="">
              <j-select-depart
                :allowClear='true'
                customReturnField="orgCode"
                placeholder="请选择部门"
                v-model="queryParam.sysOrgCode"
                :multi="false"
              />
            </a-form-item>
          </a-col>
          <a-col :xl="6" :lg="7" :md="8" :sm="24">
            <a-form-item label="">
<!--              <a-range-picker showTime-->
<!--                              format="YYYY-MM-DD HH:mm:ss"-->
<!--                              placeholder={['开始时间', '结束时间']} />-->
              <a-range-picker @change="rangeDPchange"
                              :default-value="[today,tomorrow]"
              />
            </a-form-item>
          </a-col>
          <a-col :xl="6" :lg="7" :md="8" :sm="24">
            <a-form-item label="">
              <a-select placeholder="火险等级" v-model="queryParam.level">
                <a-select-option value="1">1级</a-select-option>
                <a-select-option value="2">2级</a-select-option>
                <a-select-option value="3">3级</a-select-option>
                <a-select-option value="4">4级</a-select-option>
                <a-select-option value="5">5级</a-select-option>
                <a-select-option value="">全部</a-select-option>
              </a-select>
<!--              <a-input placeholder="火险等级" v-model="queryParam.level"></a-input>-->
            </a-form-item>
          </a-col>
<!--          <a-input placeholder="当前用户" v-model="queryParam.curUser" :value="onlineUser" class="hide"/>-->
<!--          <a-col :xl="6" :lg="7" :md="8" :sm="24" style="display: none">-->
<!--            <a-form-item label="">-->
<!--              <a-input placeholder="审核人" v-model="queryParam.checker"></a-input>-->
<!--            </a-form-item>-->
<!--            <a-form-item label="">-->
<!--              <a-input placeholder="创建人" v-model="queryParam.createBy"></a-input>-->
<!--            </a-form-item>-->
<!--          </a-col>-->

          <a-col :xl="6" :lg="7" :md="8" :sm="24">
            <span style="float: left;overflow: hidden;" class="table-page-search-submitButtons">
              <a-button type="primary" @click="searchQuery" icon="search">查询</a-button>
<!--              <a-button type="primary" @click="searchReset" icon="reload" style="margin-left: 8px">重置</a-button>-->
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
<!--    <div class="table-operator">-->
<!--      <a-button @click="handleAdd" type="primary" icon="plus">新增</a-button>-->
<!--      <a-button type="primary" icon="download" @click="handleExportXls('等级预报表')">导出</a-button>-->
<!--      <a-upload name="file" :showUploadList="false" :multiple="false" :headers="tokenHeader" :action="importExcelUrl" @change="handleImportExcel">-->
<!--        <a-button type="primary" icon="import">导入</a-button>-->
<!--      </a-upload>-->
<!--      <a-dropdown v-if="selectedRowKeys.length > 0">-->
<!--        <a-menu slot="overlay">-->
<!--          <a-menu-item key="1" @click="batchDel"><a-icon type="delete"/>删除</a-menu-item>-->
<!--        </a-menu>-->
<!--        <a-button style="margin-left: 8px"> 批量操作 <a-icon type="down" /></a-button>-->
<!--      </a-dropdown>-->
<!--    </div>-->

    <!-- table区域-begin -->
    <div>
<!--      <div class="ant-alert ant-alert-info" style="margin-bottom: 16px;">-->
<!--        <i class="anticon anticon-info-circle ant-alert-icon"></i> 已选择 <a style="font-weight: 600">{{ selectedRowKeys.length }}</a>项-->
<!--        <a style="margin-left: 24px" @click="onClearSelected">清空</a>-->
<!--      </div>-->

<!--      :rowSelection="{selectedRowKeys: selectedRowKeys, onChange: onSelectChange}"-->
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

        @change="handleTableChange">

        <template slot="soltcheckStatus" slot-scope="text, record">
          <span :class="['status-tag', getStatusClass(text)]">
          {{ getStatusLabel(text) }}
          </span>
        </template>
        <template slot="solttimerange" slot-scope="text, record">
          <span >
          {{ record.timestart }} ~ {{record.timeend}}
          </span>
        </template>


        <span slot="action" slot-scope="text, record">
          <a v-if="record.checkStatus == 0 && onlineUser === record.checker" @click="handleEdit(record)">审核</a>
            <a-divider type="vertical" />
           <a  @click="handleEdit(record)">详情</a>
           <a-divider type="vertical" />
           <a-popconfirm title="确定删除吗?" @confirm="() =>deleteBtn(record)">
             <a>删除</a>
           </a-popconfirm>


<!--          <a-divider type="vertical" />-->
<!--          <a-dropdown>-->
<!--            <a class="ant-dropdown-link">更多 <a-icon type="down" /></a>-->
<!--            <a-menu slot="overlay">-->
<!--              <a-menu-item>-->
<!--                <a-popconfirm title="确定删除吗?" @confirm="() => handleDelete(record.id)">-->
<!--                  <a>删除</a>-->
<!--                </a-popconfirm>-->
<!--              </a-menu-item>-->
<!--            </a-menu>-->
<!--          </a-dropdown>-->
        </span>

      </a-table>
    </div>
    <!-- table区域-end -->

    <!-- 表单区域 -->
    <tedFireNotice-modal ref="modalForm" @ok="modalFormOk"></tedFireNotice-modal>
  </a-card>
</template>

<script>
  import '@/assets/less/TableExpand.less'
  import TedFireNoticeModal from './modules/TedFireNoticeModal.Style#Drawer.vue'
  import { JeecgListMixin } from '@/mixins/JeecgListMixin'
  import Vue from 'vue'
  import { USER_INFO } from '@/store/mutation-types'
  import moment from 'moment/moment'
  import { deleteAction } from '@api/manage'

  export default {
    name: "TedFireNoticeList",
    mixins:[JeecgListMixin],
    components: {
      TedFireNoticeModal
    },
    data () {
      return {
        description: '等级预报表管理页面',
        lsfbDelete:false, //历史发布按钮权限
        onlineUser: Vue.ls.get(USER_INFO).username,
        queryParam: {
          curUser: Vue.ls.get(USER_INFO).username,
          wayss:"火险官网",
          //createBy: Vue.ls.get(USER_INFO).username,
        },
        today:moment().startOf('day').format("YYYY-MM-DD HH:mm:ss"),
        tomorrow:moment( moment().startOf('day') ).add(1, 'days').format("YYYY-MM-DD  HH:mm:ss"),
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
            title: '标题',
            align:"center",
            dataIndex: 'tittle'
           },
		   {
            title: '火险等级',
            align:"center",
            dataIndex: 'level'
           },
		   {
            title: '预报区域',
            align:"center",
            dataIndex: 'departName'
           },
          {
            title: '生效时间',
            align:"center",
            dataIndex: 'timestart',
            scopedSlots: { customRender: 'solttimerange' },
          },

		   {
            title: '制作人',
            align:"center",
            dataIndex: 'createByname'
           },
		   {
            title: '审核人',
            align:"center",
            dataIndex: 'checkername'
           },

		   // {
       //      title: 'pdf文件',
       //      align:"center",
       //      dataIndex: 'pdf'
       //     },

		   {
            title: '当前状态',  //审核状态0,未审核,1,撤回,2,驳回,3通过
            align:"center",
         dataIndex: 'checkStatus',
         scopedSlots: { customRender: 'soltcheckStatus' },
           },
          {
            title: '创建时间',
            align:"center",
            dataIndex: 'createTime'
          },
          {
            title: '发布时间',
            align:"center",
            dataIndex: 'checktime'
          },

          {
            title: '预报区间',
            align:"center",
            dataIndex: 'timeRange'
          },
          {
            title: '时间点',
            align:"center",
            dataIndex: 'pointHour'
          },
          {
            title: '发布渠道',
            align:"center",
            dataIndex: 'ways'
          },
          {
            title: '操作',
            dataIndex: 'action',
            align:"center",
            scopedSlots: { customRender: 'action' },
          }
        ],
		url: {
          list: "/fgfws-factor-module/tedFireNotice/tedFireNotice/checklist",
          // list: "/fgfws-factor-module/tedFireNotice/tedFireNotice/list",
          delete: "/fgfws-factor-module/tedFireNotice/tedFireNotice/delete",
          deleteBatch: "/fgfws-factor-module/tedFireNotice/tedFireNotice/deleteBatch",
          exportXlsUrl: "fgfws-factor-moduletedFireNotice/tedFireNotice/exportXls",
          importExcelUrl: "fgfws-factor-moduletedFireNotice/tedFireNotice/importExcel",
       },
    }
  },
    created() {
      //获得删除按钮授权
      let allAuthList = JSON.parse(sessionStorage.getItem('LOGIN_USER_BUTTON_AUTH') || "[]");
      allAuthList.map(item=>{
        if(item.action=='lsfbDelete'){
          this.lsfbDelete = true
        }
      })
    },
    mounted: {
    importExcelUrl: function(){
      return `${window._CONFIG['domianURL']}/${this.url.importExcelUrl}`;
    },
  },
    methods: {
      deleteBtn(record){
        let that = this;
        let url = '';
        url = this.url.delete
        deleteAction(url, { id: record.id.toString() }).then((res) => {
          if (res.success) {
            that.$message.success(res.message);
            that.loadData();
          } else {
            that.$message.warning(res.message);
          }
        })
      },
      rangeDPchange(dates, dateStrings) {
        // dates: [moment, moment] 对象（Ant Design 的 moment 格式）
        // dateStrings: ["YYYY-MM-DD", "YYYY-MM-DD"] 字符串格式
        const [timeStart, timeEnd] = dateStrings;
        console.log("时间:", dateStrings); // 如 "2023-01-01"
        //console.log("结束时间:", timeEnd);   // 如 "2023-01-31"
        // 可以存储到 data 里
        this.queryParam.startTime = timeStart;
        this.queryParam.endTime = timeEnd;
      },
      getStatusClass(value) {
        switch (value) {
          case 0:
            return 'status-pending';
          case 1:
            return 'status-withdrawn';
          case 2:
            return 'status-rejected';
          case 3:
            return 'status-approved';
          default:
            return '';
        }
      },
      getStatusLabel(value) {
        const labels = {
          0: '待审核',
          1: '已撤回',
          2: '已驳回',
          3: '已审核发布',
        };
        return labels[value] || '';
      },
    }
  }
</script>
<style scoped>
  @import '~@assets/less/common.less';
  .status-tag {
    display: inline-block;
    padding: 2px 8px;
    border-radius: 4px;
    font-size: 12px;
  }
  .status-pending {
    //background-color: #2D5BFF; /* 橙色 - 待审核 */
    border: 1px solid #2D5BFF;
    color: #2D5BFF;
  }
  .status-withdrawn {
    //background-color: #9E9E9E; /* 灰色 - 已撤回 */
    border: 1px solid #9E9E9E;
    color: #9E9E9E;
  }
  .status-rejected {
    //background-color: #F44336; /* 红色 - 已驳回 */
    border: 1px solid #F44336;
    color: #F44336;
  }
  .status-approved {
    //background-color: #4CAF50; /* 绿色 - 已审核发布 */
    border: 1px solid #4CAF50;
    color: #4CAF50;
  }
</style>