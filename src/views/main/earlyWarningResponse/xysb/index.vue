<template>
    <div  class="fire-factor" :style="{'padding-top':xylxVisible ? '0px':'9px'}">
        <template v-if="xylxVisible">
            <div class="fire-factor-header">
                <span style="cursor: pointer" @click="xylxVisible = false">< 返回</span>
            </div>
            <xylxList></xylxList>
        </template>
        <template v-else>
            <firefactor-chart ref="firefactor" />
            <a-card :bordered="false">
                <div class="list-content">
                    <!-- 查询区域 -->
                    <div class="table-page-search-wrapper">
                        <a-form layout="inline" @keyup.enter.native="searchQuery">
                            <a-row :gutter="24">
                                <a-col :span='4'>
                                    <a-form-item label="部门">
                                        <j-select-depart
                                                customReturnField="orgCode"
                                                placeholder="请选择所属部门"
                                                v-model="queryParam.sysOrgCode"
                                        />
                                    </a-form-item>
                                </a-col>
                                <a-col :span='4'>
                                    <a-form-item label="时间">
                                        <a-range-picker class="rangestyle" v-model="datearr" @change="onChange" />
                                    </a-form-item>
                                </a-col>
<!--                                <a-col :span='3'>-->
<!--                                    <a-form-item label="响应预警">-->
<!--                                        <a-select  @change="handleSelectChange" placeholder="响应预警" v-model="queryParam.type">-->
<!--                                            <a-select-option value="等级预报" >-->
<!--                                                等级预报-->
<!--                                            </a-select-option>-->
<!--                                            <a-select-option value="预警信号">-->
<!--                                                预警信号-->
<!--                                            </a-select-option>-->
<!--                                        </a-select>-->
<!--                                    </a-form-item>-->
<!--                                </a-col>-->
<!--                                <a-col :span='4'>-->
<!--                                    <a-form-item label="发布事件">-->
<!--                                        <j-input  v-model="queryParam.eventName" ></j-input>-->
<!--                                    </a-form-item>-->
<!--                                </a-col>-->
                                <a-col :span='5'>
                                    <a-form-item label="响应类型">
                                        <a-select  @change="handleSelectChange" placeholder="响应类型" v-model="xytype">
                                            <a-select-option :value="item.typeName" v-for="(item,index) in xytypeData" :key="index">
                                                {{item.typeName}}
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
                                      <a-button v-has="'set-xylx'" type="primary" style="margin-right: 8px" @click="xylxVisible = true"
                                      >设置响应类型</a-button>
                                      <a-button @click="handleAdd" type="primary" icon="plus">新增</a-button>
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
                            <template slot="xyTime" slot-scope="text, record">
                                <span>{{record.startTime}}-{{record.endTime}}</span>
                            </template>
                            <template slot="responseType" slot-scope="text, record">
                                <span style="color: rgb(45, 91, 255);margin-right:5px;font-size: 14px;display: inline-block;padding: 4px 9px;border: 1px solid rgb(45, 91, 255);" v-for="(item,index) in getResponseTypes(text)">{{item}}</span>
                            </template>
                            <template slot="imgslot" slot-scope="text, record">
                                <div v-if="record.img" class="anty-img-wrap">
                                    <img shape="square" :src="getImgView(record.img)" @click="imgshow(record.img)" />
                                </div>
                                <div v-else>/</div>
                            </template>
                            <span slot="action" slot-scope="text, record">
                            <a @click="handleEdit(record)" style="color: #1890FF;" v-has="'xysb-edit'">编辑</a>
                            <a-divider type="vertical" />
                            <a @click="handleDetail(record)" style="color: #1890FF;">详情</a>
                            <a-divider type="vertical" />
                            <a-dropdown v-has="'xysb-delet'">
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
            </a-card>
            <!-- 表单区域 -->
            <xysb-modal @ok="modalFormOk" ref="modalForm" ></xysb-modal>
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
        </template>
    </div>
</template>

<script>
  import '@assets/less/TableExpand.less'
  import FirefactorChart from './component/xyjcChart'
  import JSuperQuerys from '../../../modules/fireFactor/modules/JSuperQuery'
  import { JeecgListMixin } from '@/mixins/JeecgListMixin'
  import { getAction, getFileAccessHttpUrl } from '@api/manage'
  import { DataFilterSelf } from '@/utils/util'
  import { mapActions, mapState } from 'vuex'
  import { DEPART, USER_CODE, ORGCODE } from '@/store/mutation-types'
  import Vue from 'vue'
  import JSelectMultiple from '@/components/jeecg/JSelectMultiple'
  import xylxList from './component/xylxList'
  import xysbModal from './modules/xysbModal'
  export default {
    name: 'WebFireFactorList',
    mixins: [JeecgListMixin],
    components: {
      JSuperQuerys,
      FirefactorChart,
      JSelectMultiple,
      xylxList,
      xysbModal
    },
    data() {
      return {
        xylxVisible:false,
        clickedDay: 0,
        // 日期
        datearr: [],
        // 部门的
        departData: [],
        replaceFieldss: {
          title: 'departName',
          value: 'orgCode',
          key: 'id',
        },
        description: '响应上报管理页面',
        imgShows: false,
        imgsrc: '',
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
            title: '响应区域',
            align: 'center',
            dataIndex: 'departName',
          },
          {
            title: '响应标题',
            align: 'center',
            dataIndex: 'title',
          },
          {
            title: '响应时间',
            align: 'center',
            dataIndex: 'createTime',
          },
          // {
          //   title: '发布事件',
          //   align: 'center',
          //   dataIndex: 'eventName',
          // },
          {
            title: '响应预警',
            align: 'center',
            dataIndex: 'type',
          },

          {
            title: '响应类型',
            align: 'center',
            dataIndex: 'responseType',
            scopedSlots: { customRender: 'responseType' },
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
          list: '/fgfws-factor-module/responseReport/list?order=desc&column=createTime',
          delete: '/fgfws-factor-module/responseReport/delete',
          deleteBatch: '/fgfws-factor-module/responseReport/deleteBatch',
          exportXlsUrl: '/fgfws-factor-module/responseReport/exportXls',
          importExcelUrl: '/fgfws-factor-module/responseReport/importExcel',
        },
        xytypeData:[],
        xytype:''
      }
    },
    created() {
      this.departData = [Vue.ls.get(DEPART)] //初始化部门选择
      this.getxyTepe()
    },
    computed: {
      importExcelUrl: function () {
        return `${window._CONFIG['domianURL']}/${this.url.importExcelUrl}`
      },
    },
    watch: {

    },
    methods: {
      //获取响应类型
      getxyTepe(){
        getAction('/fgfws-factor-module/responseType/list',{pageSize:1000,pageNo:1}).then((res) => {
          if(res.success){
            if(res.result){
              this.xytypeData = res.result.records;
            }
          }
        })
      },
      handleSelectChange(e){
        console.log(e)
        this.queryParam.responseType = '*' + e + '*'
      },
      getResponseTypes(responseType) {
        // 分割字符串并去除每个元素的前后空白
        return responseType.split(',').map(type => type.trim());
      },
      searchResets(){
        this.queryParam.createTime_begin = null
        this.queryParam.createTime_end = null
        this.datearr = [];
        this.xytype = '';
        this.queryParam.responseType = null
        this.searchReset()
      },
      async mysearchQuery() {
        this.clickedDay = '0';
        this.queryParam.tag = '';
        let par = {
          startTime:this.queryParam.createTime_begin,
          endTime:this.queryParam.createTime_end,
          sysOrgCode:this.queryParam.sysOrgCode.replace(/\*/g, ""),
        }
        const res = await this.searchQuery();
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
        padding-top: 0;
        .fire-factor-header{
            height: 40px;
            width: 100%;
            padding-left: 26px;
            display: flex;
            align-items: center;
            background: #fff;
            margin-bottom: 9px;
        }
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
