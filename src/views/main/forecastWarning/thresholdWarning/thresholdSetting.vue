<template>
  <div class="tableBoxStyle">
    <div class="change-content">
      <div class="list-content">
        <!-- 查询区域 -->
        <div class="table-page-search-wrapper">
          <a-form layout="inline" @keyup.enter.native="searchQuery">
            <a-row :gutter="24">
              <a-col :span="6">
                <span style="overflow: hidden" class="table-page-search-submitButtons">
                  <a-button v-has="'yzyjPermission'" type="primary" @click="handleAdd()" icon="plus">新增</a-button>
                  <a-popconfirm v-has="'yzyjPermission'" title="是否删除所有站点的阈值信息?" @confirm="() => resetYjyz()">
                    <a-button style="margin-left: 8px">清空</a-button>
                  </a-popconfirm>
                  <a-dropdown v-if="selectedRowKeys.length > 0">
                    <a-menu slot="overlay">
                      <a-menu-item key="1" @click="batchDel">
                        <a-icon type="delete" />
                        删除
                      </a-menu-item>
                    </a-menu>
                    <a-button style="margin-left: 8px">
                      批量操作
                      <a-icon type="down" />
                    </a-button>
                  </a-dropdown>
                  
                </span>
              </a-col>
              <a-col :xl="6" :lg="7" :md="8" :sm="24" style="float: right">
                <span style="float: right; overflow: hidden" class="table-page-search-submitButtons">
                  <a-button type="primary" @click="searchQuery" icon="search" style="width: 94px; height: 30px"
                    >查询</a-button
                  >
                  <a-button
                    type="primary"
                    @click="searchReset"
                    style="margin-left: 8px; width: 94px; height: 30px"
                    icon="reload"
                    >重置</a-button
                  >
                </span>
              </a-col>
              <!-- <a-col :xl="6" :lg="7" :md="8" :sm="24" style="float: right">
                <a-form-model-item>
                  <div class="select-wrap">
                    <j-input class="rangestyle" v-model="queryParam.stationName" placeholder="搜索设备"></j-input>
                  </div>
                </a-form-model-item>
              </a-col> -->
              <a-col :xl="6" :lg="7" :md="8" :sm="24" style="float: right">
                <a-form-model-item>
                  <div class="select-wrap">
                    <j-select-depart customReturnField="orgCode" placeholder="区域" v-model="queryParam.sysOrgCode" />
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
            :rowKey="
              (record, index) => {
                return record.id
              }
            "
            :columns="columns"
            :dataSource="dataSource"
            :pagination="ipagination"
            :loading="loading"
            class="j-table-force-nowrap"
            :rowSelection="{ selectedRowKeys: selectedRowKeys, onChange: onSelectChange }"
            @change="handleTableChange"
          >
            <span slot="action" slot-scope="text, record">
              <a v-has="'yzyjPermission'" @click="handleEdit(record)" style="color: #1890ff">修改</a>
              <a-divider v-has="'yzyjPermission'" type="vertical" />
              <a @click="handleDetail(record)" style="color: #1890ff">详情</a>
              <a-divider v-has="'yzyjPermission'" type="vertical" />

              <a-popconfirm v-has="'yzyjPermission'" title="确定删除吗?" @confirm="() => handleDelete(record.id)">
                <a>删除</a>
              </a-popconfirm>
            </span>
          </a-table>
          <Addmodal ref="modalForm"></Addmodal>
        </div>
        <!-- table区域-end -->
      </div>
    </div>
  </div>
</template>

<script>
import '@assets/less/TableExpand.less'
import Addmodal from './thresholdSettingmodal.vue'
import { JeecgListMixin } from '@/mixins/JeecgListMixin'
import { getAction, getFileAccessHttpUrl } from '@api/manage'
import { DataFilterSelf } from '@/utils/util'
import { DEPART, USER_CODE, ORGCODE,USER_INFO } from '@/store/mutation-types'
import Vue from 'vue'

export default {
  name: 'thresholdSetting',
  mixins: [JeecgListMixin],
  components: {
    Addmodal,
  },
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
        key: 'id',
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
          customRender: function (t, r, index) {
            return parseInt(index) + 1
          },
        },
        {
          title: '站点编号',
          align: 'center',
          dataIndex: 'id',
          customRender: function (index, ab) {
            return index ? index : ab.id
          },
        },
        {
          title: '监测区域',
          align: 'center',
          dataIndex: 'stationDepart',
        },
        {
          title: '乡镇',
          align: 'center',
          dataIndex: 'town',
          customRender: function (index) {
            return index ? index : '/'
          },
        },
        {
          title: '站点名称',
          align: 'center',
          dataIndex: 'stationName',
          customRender: function (index) {
            return index ? index : '/'
          },
        },
        {
          title: '阈值条件',
          align: 'center',
          dataIndex: 'condition',
        },
        {
          title: '操作',
          dataIndex: 'action',
          align: 'center',
          scopedSlots: { customRender: 'action' },
        },
      ],
      url: {
        list: '/fgfws-factor-module/ewThreshold/ewThreshold/list',
        delete: '/fgfws-factor-module/ewThreshold/ewThreshold/delete',
        deleteBatch: '/fgfws-factor-module/ewThreshold/ewThreshold/deleteBatch',
      },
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
    resetYjyz(){
      let par = {
        sysOrgCode:Vue.ls.get(USER_INFO).orgCode
      }
      getAction('/fgfws-factor-module/ewThreshold/ewThreshold/clean',par).then(res=>{
          this.$message.success(res.message)
          this.loadData()
      })
    },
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
.tableBoxStyle {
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

// .chart-wrapper{
//   height: 240px;
// }
</style>
