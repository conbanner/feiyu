<template>
  <div class="grade">
    <a-card :bordered="false">
      <div class="change-content">
        <div class="list-content">
          <!-- 查询区域 -->
          <div class="table-page-search-wrapper">
            <a-form layout="inline" @keyup.enter.native="searchQuery">
              <a-row :gutter="24">
                <a-col :xl="6" :lg="7" :md="8" :sm="24">
                  <a-form-item label="火险等级">
                    <div class="select-wrap">
                        <a-select v-model="queryParam.level" placeholder="全部">
                          <a-select-option value="极高">极高 </a-select-option>
                          <a-select-option value="高">高</a-select-option>
                          <a-select-option value="较高">较高</a-select-option>
                          <a-select-option value="较低">较低</a-select-option>
                          <a-select-option value="低">低</a-select-option>
                        </a-select>
                      </div>
                  </a-form-item>
                </a-col>
                <a-col :xl="6" :lg="7" :md="8" :sm="24">
                  <a-form-item label="发布时间">
                    <a-range-picker class="rangestyle" v-model="datearr" @change="onChange" />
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
            <span slot="levelColorSlot" slot-scope="text, record">
              <span :style="{ backgroundColor: `${text}`}" class="leve-color"></span>
            </span>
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
    </a-card>
    <grade-modal 
      :stations="stations"
      ref="modalForm" 
      @ok="modalFormOk">
    </grade-modal>
  </div>
</template>
<script>
  import gradeModal from './modules/gradeModal'
  import { JeecgListMixin } from '@/mixins/JeecgListMixin'
  import {getAction, getFileAccessHttpUrl} from "@api/manage";
  import {DataFilterSelf} from "@/utils/util";
 export default {
  name: 'ThresholdList',
  mixins:[JeecgListMixin],
  components: {
    gradeModal,
  },
  data() {
      return {
        datearr: [],
        stations: [],
        model: {},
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
            title: '气象火险等级预报标题',
            align:"center",
            dataIndex: 'tittle'
          },
          {
            title: '火险等级',
            align:"center",
            dataIndex: 'level'
          },
          {
            title: '等级颜色',
            align:"center",
            dataIndex: 'levelColor',
            scopedSlots: { customRender: 'levelColorSlot' },
            // customRender:(text ) => {
            //   //字典值翻译通用方法
            //   return filterDictTextByCache('level_color', text);
            // }
          },
          {
            title: '发布日期',
            align:"center",
            dataIndex: 'createTime'
          },
          {
            title: '阅读量',
            align: 'center',
            dataIndex: 'viewNum'
          },
          {
            title: '操作',
            dataIndex: 'action',
            align:"center",
            scopedSlots: { customRender: 'action' },
          }
        ],
        url: {
          list: "/fgfws-factor-module/tedFireNotice/tedFireNotice/list",
          delete: "/fgfws-factor-module/tedFireNotice/tedFireNotice/delete",
          deleteBatch: "/fgfws-factor-module/tedFireNotice/tedFireNotice/deleteBatch",
        },
      }
  },
  created() {
    this.getStation();
  },
  methods: {
    onChange(a, b, c) {
      this.queryParam.createTime_begin = b[0]
      this.queryParam.createTime_end = b[1]
    },
    async getStation() {
      const res = await getAction('/fgfws-factor-module/txStation/txStation/list', { pageSize: 1000 });
      this.stations = res.result.records;
      // console.log(res.result.records);
    },
  },
 }

</script>
<style scoped lang="less">
@import '~@assets/less/common.less';
.grade {
  padding: 13px;
}
.leve-color {
  display: inline-block;
  width: 80px;
  height: 20px;
  border: 1px solid rgb(185, 183, 183);
}

</style>