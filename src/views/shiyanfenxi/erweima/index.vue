<template>
    <a-card :bordered="false">

        <!-- 查询区域 -->
        <div class="table-page-search-wrapper">
            <a-form layout="inline" @keyup.enter.native="searchQuery">
                <a-row :gutter="24">
                    <a-col :span='4'>
                        <a-form-item label="可燃物实验">
                            <a-input placeholder="请输入监测站名称" v-model="queryParam.realname"></a-input>
                        </a-form-item>
                    </a-col>
                    <a-col :span='4'>
                        <a-form-item label="监测站名称">
                            <a-select v-model="queryParam.sex" placeholder="是否在使用">
                                <a-select-option value="">请选择</a-select-option>
                                <a-select-option value="1">男</a-select-option>
                                <a-select-option value="2">女</a-select-option>
                            </a-select>
                        </a-form-item>
                    </a-col>
                    <a-col :md="4" :sm="8">
                        <span style="float: left;overflow: hidden;" class="table-page-search-submitButtons">
                            <a-button type="primary" @click="searchQuery" icon="search">查询</a-button>
                            <a-button type="primary" @click="searchResets" icon="reload"
                                style="margin-left: 8px">重置</a-button>
                        </span>
                    </a-col>
                    <!-- <a-col :offset='12' :span='4' style="text-align:right">
              <a-button @click="handleAdd" type="primary" icon="plus">新增</a-button>
            </a-col> -->
                </a-row>
            </a-form>
        </div>

        <!-- 操作按钮区域 -->
        <div class="table-operator">


            <!-- <a-dropdown v-if="selectedRowKeys.length > 0">
          <a-menu slot="overlay">
            <a-menu-item key="1" @click="batchDel">
              <a-icon type="delete"/>
              删除
            </a-menu-item>
          </a-menu>
          <a-button style="margin-left: 8px"> 批量操作
            <a-icon type="down"/>
          </a-button>
        </a-dropdown> -->
        </div>

        <!-- table区域-begin -->
        <div>
            <div class="ant-alert ant-alert-info" style="margin-bottom: 16px;">
                <i class="anticon anticon-info-circle ant-alert-icon"></i> 已选择 <a style="font-weight: 600">{{
                    selectedRowKeys.length }}</a>项
                <a style="margin-left: 24px" @click="onClearSelected">清空</a>
            </div>

            <a-table ref="table" size="middle" bordered rowKey="id" :columns="columns" :dataSource="dataSource"
                :pagination="ipagination" :loading="loading"
                :rowSelection="{ selectedRowKeys: selectedRowKeys, onChange: onSelectChange }" @change="handleTableChange">
                <template slot="imgslot" slot-scope="text, record">
                    <img :src="record.url" width="67" alt="" :preview="record.id">
                </template>
                <span slot="action" slot-scope="text, record">
                    <a @click="handleEdit(record)">编辑</a>

                    <a-divider type="vertical" />
                    <a-dropdown>
                        <a class="ant-dropdown-link">下载 <a-icon type="down" /></a>
                        <!-- <a-menu slot="overlay">
                <a-menu-item>
                  <a-popconfirm title="确定删除吗?" @confirm="() => handleDelete(record.id)">
                    <a>删除</a>
                  </a-popconfirm>
                </a-menu-item>
              </a-menu> -->
                    </a-dropdown>
                </span>

            </a-table>
        </div>
        <!-- table区域-end -->

        <!-- 表单区域 -->
        <sysPosition-modal ref="modalForm" @ok="modalFormOk"></sysPosition-modal>
    </a-card>
</template>
  
<script>
import SysPositionModal from './modules/SysPositionModal'
import { JeecgListMixin } from '@/mixins/JeecgListMixin'
import JDictSelectTag from '@/components/dict/JDictSelectTag'

export default {
    name: 'SysPositionList',
    mixins: [JeecgListMixin],
    components: {
        SysPositionModal,
        JDictSelectTag
    },
    data() {
        return {
            datearr: [],
            description: '职务表管理页面',
            // 表头
            columns: [
                {
                    title: '#',
                    dataIndex: '',
                    key: 'rowIndex',
                    width: 60,
                    align: 'center',
                    customRender: function (t, r, index) {
                        return parseInt(index) + 1
                    }
                },
                {
                    title: '监测站名称',
                    align: 'center',
                    dataIndex: 'stationName1'
                },

                {
                    title: '所属区域',
                    align: 'center',
                    dataIndex: 'departName'
                },
                {
                    title: '小地名',
                    align: 'center',
                    dataIndex: 'stationTemp7'
                },
                {
                    title: '监测站编码',
                    align: 'center',
                    dataIndex: 'stationId'
                },

                {
                    title: '台站是否在使用',
                    align: 'center',
                    dataIndex: 'stationStatus'
                },

                {
                    title: '台站经度',
                    align: 'center',
                    dataIndex: 'stationY'
                },
                {
                    title: '台站维度',
                    align: 'center',
                    dataIndex: 'stationX'
                },
                {
                    title: '海拔高度',
                    align: 'center',
                    dataIndex: 'stationHeight'
                },
                {
                    title: '图片',
                    align: 'center',
                    width: 120,
                    dataIndex: 'stationX',
                    scopedSlots: { customRender: "stationTemp1" }
                },
                {
                    title: '二维码',
                    align: 'center',
                    width: 120,
                    dataIndex: 'qrCode',
                    scopedSlots: { customRender: "avatarslot" }
                },
                {
                    title: '操作',
                    dataIndex: 'action',
                    align: 'center',
                    scopedSlots: { customRender: 'action' },
                }
            ],
            url: {
                list: '/fgfws-factor-module/txStation/txStation/stationList',
                delete: '/fgfws-factor-module/tedSystemNotice/tedSystemNotice/delete',
                deleteBatch: '/fgfws-factor-module/tedSystemNotice/tedSystemNotice/deleteBatch',
                exportXlsUrl: '/fgfws-factor-module/tedSystemNotice/tedSystemNotice/exportXls',
                importExcelUrl: 'fgfws-factor-module/tedSystemNotice/tedSystemNotice/importExcel',
            },
        }
    },
    methods: {
        searchResets() {
            this.datearr = []
            this.queryParam.createTime_begin = null
            this.queryParam.createTime_end = null
            this.searchReset()
        },
        onChange(a, b, c) {
            this.queryParam.createTime_begin = b[0]
            this.queryParam.createTime_end = b[1]
        },
    },
    computed: {
        importExcelUrl: function () {
            return `${window._CONFIG['domianURL']}/${this.url.importExcelUrl}`
        }
    }
}
</script>
<style scoped>
@import '~@assets/less/common.less'
</style>