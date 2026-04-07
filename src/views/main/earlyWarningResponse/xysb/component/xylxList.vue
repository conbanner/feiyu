<template>
    <div  class="fire-factor-box">
            <firefactor-chart ref="firefactor" />
            <a-card :bordered="false">
                <div class="list-content">
                    <!-- 查询区域 -->
                    <div class="table-page-search-wrapper">
                        <a-form layout="inline" @keyup.enter.native="searchQuery">
                            <a-row :gutter="24">
                                <a-col :span='4'>
                                    <a-form-item label="响应类型名称">
                                        <j-input  v-model="queryParam.typeName"  placeholder="响应类型名称"></j-input>
                                    </a-form-item>
                                </a-col>
                                <a-col :span='4'>
                                    <a-form-item label="关联角色">
                                        <a-select  @change="handleSelectChange" placeholder="关联角色" v-model="relatedRoles">
                                            <a-select-option :value="item.roleName" v-for="(item,index) in sysRoleData" :key="index">
                                                {{item.roleName}}
                                            </a-select-option>
                                        </a-select>
                                    </a-form-item>
                                </a-col>
                                <a-col :span='3'>
                                  <span style="float: left; overflow: hidden" class="table-page-search-submitButtons">
                                    <a-button type="primary" @click="searchQuery" icon="search">查询</a-button>
                                    <a-button style="margin-left:8px;" type="primary" @click="searchResets" class="btn-gray">重置</a-button>
                                  </span>
                                </a-col>
                                <a-col :span='3' style="float: right">
                                  <span style="float: right; overflow: hidden" class="table-page-search-submitButtons">
<!--                                    <a-button type="primary" style="margin-right: 8px" @click="handleExportXls('可燃物干湿度')"-->
<!--                                    >导出</a-button>-->
                                    <a-button @click="handleAdd" type="primary" icon="plus" v-has="'xylx-add'">新增</a-button>
                                  </span>
                                </a-col>
                            </a-row>
                        </a-form>
                    </div>
                    <!-- table区域-begin -->
                    <div class="table-head">
                        <a-table
                                :scroll="{x:true}"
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
                            <template slot="imgslot" slot-scope="text, record">
                                <div v-if="record.img" class="anty-img-wrap">
                                    <img shape="square" :src="getImgView(record.img)" @click="imgshow(record.img)" />
                                </div>
                                <div v-else>/</div>
                            </template>
                            <span slot="action" slot-scope="text, record">
                <a @click="handleEdit(record)" style="color: #1890FF;" v-has="'xylx-edit'">编辑</a>
                <a-divider type="vertical" />
                <a @click="handleDetail(record)" style="color: #1890FF;">详情</a>
                <a-divider type="vertical" />
                <a-dropdown>
                  <a class="ant-dropdown-link">更多 <a-icon type="down" /></a>
                  <a-menu slot="overlay">
                    <a-menu-item>
                      <a-popconfirm title="确定删除吗?" @confirm="() => handleDelete(record.id)" v-has="'xylx-delet'">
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
            </a-card>
            <!-- 表单区域 -->
            <xylx-modal @ok="modalFormOk" ref="modalForm" :sysRoleData="sysRoleData"></xylx-modal>
            <a-modal v-model="imgShows" :width="700" title="图片" :footer="null" class="modals">
                <div style="width: 100%; height: 100%; overflow: hidden">
                    <viewer :images="[imgsrc]">
                        <img
                                :src="imgsrc"
                                style="width: 100%; "
                        />
                    </viewer>
                </div>
            </a-modal>
    </div>
</template>

<script>
  import '@assets/less/TableExpand.less'
  import { JeecgListMixin } from '@/mixins/JeecgListMixin'
  import { getAction, getFileAccessHttpUrl } from '@api/manage'
  import { DataFilterSelf } from '@/utils/util'
  import { mapActions, mapState } from 'vuex'
  import Map from '@comp/mars-map/map.vue'
  import { DEPART, USER_CODE, ORGCODE } from '@/store/mutation-types'
  import Vue from 'vue'
  import JSelectMultiple from '@/components/jeecg/JSelectMultiple'
  import xylxModal from './modules/xylxModal'
  export default {
    name: 'WebFireFactorList',
    mixins: [JeecgListMixin],
    components: {
      JSelectMultiple,
      xylxModal
    },
    data() {
      return {
        // 日期
        datearr: [],
        // 部门的
        departData: [],
        replaceFieldss: {
          title: 'departName',
          value: 'orgCode',
          key: 'id',
        },
        description: '响应类型',
        imgShows: false,
        imgsrc: '',
        centers: [],
        mapVisible: false,
        // 表格和图表联动
        tagnum: '',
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
            title: '响应类型名称',
            align: 'center',
            dataIndex: 'typeName',
          },
          {
            title: '关联角色',
            align: 'center',
            dataIndex: 'relatedRole',
            scopedSlots: { customRender: 'relatedRole' },
          },

          {
            title: '内容描述',
            align: 'center',
            dataIndex: 'content',
          },
          {
            title: '操作',
            dataIndex: 'action',
            align: 'center',
            fixed: 'right',
            width: 117,
            scopedSlots: { customRender: 'action' },

          },
        ],
        url: {
          list: '/fgfws-factor-module/responseType/list?order=desc&column=createTime',
          delete: '/fgfws-factor-module/responseType/delete',
          deleteBatch: '/fgfws-factor-module/responseType/deleteBatch',
          exportXlsUrl: '/fgfws-factor-module/responseType/exportXls',
          importExcelUrl: '/fgfws-factor-module/responseType/importExcel',
        },
        sysRoleData:[],
        relatedRoles:''
      }
    },
    created() {
      this.departData = [Vue.ls.get(DEPART)] //初始化部门选择
      this.getSysRole()
    },
    computed: {
      importExcelUrl: function () {
        return `${window._CONFIG['domianURL']}/${this.url.importExcelUrl}`
      },
      ...mapState({
        collapsedSlider: (state) => state.user.collapsedSlider,
      }),
    },
    methods: {
      handleSelectChange(e){
        console.log(e)
        this.queryParam.relatedRole = '*' + e + '*'
      },
      //获取角色数据
      getSysRole(){
        getAction('/fgfws-system/sys/role/queryall').then((res) => {
            if(res.success){
              this.sysRoleData = res.result
            }
        })
      },
      searchResets(){
        this.queryParam.createTime_begin = null
        this.queryParam.createTime_end = null
        this.queryParam.relatedRole = null
        this.datearr = []
        this.relatedRoles = ''
        this.searchReset()
      },
      handleDetailMoudle(obj){
        this.detailModules = true
        if(this.detailModules){
          this.$nextTick(()=>{
            this.$refs.detailk.setData(obj)

          })
        }
      },
      closeeDetailMoudle(){
        this.detailModules = false
      },
      // 日期
      onChange(a, b, c) {
        this.queryParam.createTime_begin = b[0]?b[0]:null
        this.queryParam.createTime_end = b[1]?b[1]:null
      },
      // 获取所有区县
      async getAllArea() {
        const res = await getAction('/sys/sysDepart/queryNextList', par)
        console.log(res)
      },
      departChange() {
        console.log('query-orgcode=', this.queryParam.orgCode)
        this.queryParam.orgCode = item;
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
      getImgView: function (avatar) {
        return getFileAccessHttpUrl(avatar)
      },
      //图片预览
      imgshow(t) {
        this.imgShows = true
        this.imgsrc = t
      },
    },
  }
</script>
<style scoped lang="less">
    .color湿{
        margin: 0 auto;
        width: 40%;
        background: #60A6A6;
        color: white;
    }
    .color很湿{
        margin: 0 auto;
        width: 40%;
        background: #6CA7FC;
        color: white;
    }
    .color一般{
        margin: 0 auto;
        width: 40%;
        background: #2D5BFF;
        color: white;
    }
    .color干{
        margin: 0 auto;
        width: 40%;
        background: #E9A226;
        color: white;
    }
    .color很干{
        margin: 0 auto;
        width: 40%;
        background: #DB0000;
        color: white;
    }
    @import '~@assets/less/common.less';
    .u-pic{
        width: 40px;
    }
    .table-page-search-wrapper {
        margin-top: 16px;
    }
    .chart-wrapper {
        height: 240px;
    }
    .fire-factor {
        width: 100%;
        padding: 13px 13px;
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
