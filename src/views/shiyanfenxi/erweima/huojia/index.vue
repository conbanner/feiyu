<template>
    <a-card :bordered="false">
        <!--导航区域-->
        <div>
            <a-tabs defaultActiveKey="1" @change="callback">
                <a-tab-pane tab="测量设备" key="1"></a-tab-pane>
                <a-tab-pane tab="实验样品1" key="2a"></a-tab-pane>
                <a-tab-pane tab="实验样品2" key="2b"></a-tab-pane>
                <a-tab-pane tab="实验样品3" key="2c"></a-tab-pane>
                <a-tab-pane tab="实验样品4" key="2d"></a-tab-pane>
                <a-tab-pane tab="实验工具" key="3"></a-tab-pane>
                <a-tab-pane tab="检修工具" key="4"></a-tab-pane>
                <a-tab-pane tab="检修设备1" key="5a"></a-tab-pane>
                <a-tab-pane tab="检修设备2" key="5b"></a-tab-pane>
            </a-tabs>
        </div>
        <!-- 查询区域 -->
        <div class="table-page-search-wrapper">
            <a-form layout="inline" @keyup.enter.native="searchQuery">
                <a-row :gutter="24">
                    <a-col :span='4'>
                        <a-form-item label="测量设备名称">
                            <a-input placeholder="请填写" v-model="queryParam.name"></a-input>
                        </a-form-item>
                    </a-col>
                    <!-- <a-col :span='4'>
                        <a-form-item label="监测站名称">
                            <a-select v-model="queryParam.sex" placeholder="是否在使用">
                                <a-select-option value="">请选择</a-select-option>
                                <a-select-option value="1">男</a-select-option>
                                <a-select-option value="2">女</a-select-option>
                            </a-select>
                        </a-form-item>
                    </a-col> -->
                    <a-col :md="4" :sm="8">
                        <span style="float: left;overflow: hidden;" class="table-page-search-submitButtons">
                            <a-button type="primary" @click="searchQuery" icon="search">查询</a-button>
                            <a-button type="primary" @click="searchResets" icon="reload"
                                style="margin-left: 8px">重置</a-button>
                        </span>
                    </a-col>
                    <a-col :offset='19' :span='5' style="text-align:right">
                        <img :src="erweimaurl" width="40" alt="">
                        <a-button @click="downloadUrl()" type="primary" style="margin-right: 9px;">下载二维码</a-button>

                        <a-button @click="handleAdd(goodsType)" type="primary" icon="plus">新增</a-button>
                    </a-col>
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
                        <a class="ant-dropdown-link">详情<a-icon type="down" /></a>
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
            columns: [],
            columns0: [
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
                    title: '测量设备名称',
                    align: 'center',
                    dataIndex: 'name'
                },

                {
                    title: '测量内容',
                    align: 'center',
                    dataIndex: 'testContent'
                },
                {
                    title: '测量时间',
                    align: 'center',
                    dataIndex: 'dataTime'
                },
                {
                    title: '测量人员',
                    align: 'center',
                    dataIndex: 'testPerson'
                },
                {
                    title: '备注',
                    align: 'center',
                    dataIndex: 'des'
                },
                {
                    title: '操作',
                    dataIndex: 'action',
                    align: 'center',
                    scopedSlots: { customRender: 'action' },
                }
            ],
            columns1: [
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
                    title: '样品名称',
                    align: 'center',
                    dataIndex: 'name'
                },

                {
                    title: '采样时间',
                    align: 'center',
                    dataIndex: 'dataTime'
                },
                {
                    title: '样品数量',
                    align: 'center',
                    dataIndex: 'num'
                },
                {
                    title: '剩余数量',
                    align: 'center',
                    dataIndex: 'residueNum'
                },
                {
                    title: '备注',
                    align: 'center',
                    dataIndex: 'des'
                },
                {
                    title: '操作',
                    dataIndex: 'action',
                    align: 'center',
                    scopedSlots: { customRender: 'action' },
                }
            ],
            columns2: [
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
                    title: '工具名称',
                    align: 'center',
                    dataIndex: 'name'
                },

                {
                    title: '工具用途',
                    align: 'center',
                    dataIndex: 'purpose'
                },
                {
                    title: '工具数量',
                    align: 'center',
                    dataIndex: 'num'
                },
                {
                    title: '备注',
                    align: 'center',
                    dataIndex: 'des'
                },
                {
                    title: '操作',
                    dataIndex: 'action',
                    align: 'center',
                    scopedSlots: { customRender: 'action' },
                }
            ],
            columns3: [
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
                    title: '工具名称',
                    align: 'center',
                    dataIndex: 'name'
                },

                {
                    title: '工具用途',
                    align: 'center',
                    dataIndex: 'purpose'
                },
                {
                    title: '工具数量',
                    align: 'center',
                    dataIndex: 'num'
                },
                {
                    title: '备注',
                    align: 'center',
                    dataIndex: 'des'
                },
                {
                    title: '操作',
                    dataIndex: 'action',
                    align: 'center',
                    scopedSlots: { customRender: 'action' },
                }
            ],
            columns4: [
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
                    title: '设备名称',
                    align: 'center',
                    dataIndex: 'name'
                },

                {
                    title: '设备数量',
                    align: 'center',
                    dataIndex: 'num'
                },
                {
                    title: '备注',
                    align: 'center',
                    dataIndex: 'des'
                },
                {
                    title: '操作',
                    dataIndex: 'action',
                    align: 'center',
                    scopedSlots: { customRender: 'action' },
                }
            ],
            url: {
                list: '/fgfws-factor-module/goodsShelf/goodsShelf/list?goodsType=测量设备',
                delete: '/fgfws-factor-module/goodsShelf/goodsShelf/delete',
                deleteBatch: '/fgfws-factor-module/tedSystemNotice/tedSystemNotice/deleteBatch',
                exportXlsUrl: '/fgfws-factor-module/tedSystemNotice/tedSystemNotice/exportXls',
                importExcelUrl: 'fgfws-factor-module/tedSystemNotice/tedSystemNotice/importExcel',
            },
            goodsType: '测量设备',
            erweimaurl: 'http://58.144.147.215:90/xiem/fgfws-file/image/A01/20231009/908762301761822720.png'
        }
    },
    created() {
        this.columns = this.columns0
    },
    methods: {
        handleDowondImg(url, name) {
            this.getUrlBase64(url).then((base64) => {
                const link = document.createElement("a");
                link.href = base64;
                link.download = name;
                link.click();
            });
        },
        //下载图片
        downloadUrl() {
            this.handleDowondImg(this.erweimaurl, this.goodsType)
        },
        getUrlBase64(imgUrl) {
            return new Promise((resolve) => {
                let canvas = document.createElement("canvas");
                let ctx = canvas.getContext("2d");
                let img = new Image(); //允许进行跨域
                img.crossOrigin = "Anonymous";
                img.src = imgUrl;
                img.onload = function () {
                    canvas.height = img.height; //图片的高度
                    canvas.width = img.width;//图片的宽度
                    ctx.drawImage(img, 0, 0, img.width, img.height);
                    let dataURL = canvas.toDataURL("image/png");
                    canvas = null;
                    resolve(dataURL);
                };
            });
        },
        callback(e) {
            console.log(e, '点击头部')
            if (e == '1') {
                this.goodsType = '测量设备'
                this.erweimaurl = 'http://58.144.147.215:90/xiem/fgfws-file/image/A01/20231009/908762301761822720.png'
                this.columns = this.columns0
            } else if (e == '2a') {
                this.columns = this.columns1
                this.erweimaurl = 'http://58.144.147.215:90/xiem/fgfws-file/image/A01/20231009/908764616002850816.png'
                this.goodsType = '实验样品1'
            } else if (e == '2b') {
                this.columns = this.columns1
                this.erweimaurl = 'http://58.144.147.215:90/xiem/fgfws-file/image/A01/20231009/908764658127134720.png'
                this.goodsType = '实验样品2'
            } else if (e == '2c') {
                this.columns = this.columns1
                this.erweimaurl = 'http://58.144.147.215:90/xiem/fgfws-file/image/A01/20231016/911349633528360960.png'
                this.goodsType = '实验样品3'
            } else if (e == '2d') {
                this.columns = this.columns1
                this.erweimaurl = 'http://58.144.147.215:90/xiem/fgfws-file/image/A01/20231016/911349658553610240.png'
                this.goodsType = '实验样品4'
            }
            else if (e == '3') {
                this.columns = this.columns2
                this.erweimaurl = 'http://58.144.147.215:90/xiem/fgfws-file/image/A01/20231009/908764726237474816.png'
                this.goodsType = '实验工具'
            } else if (e == '4') {
                this.columns = this.columns3
                this.erweimaurl = 'http://58.144.147.215:90/xiem/fgfws-file/image/A01/20231009/908764843909427200.png'
                this.goodsType = '检修工具'
            } else if (e == '5a') {
                this.columns = this.columns4
                this.erweimaurl = 'http://58.144.147.215:90/xiem/fgfws-file/image/A01/20231009/908764843909427200.png'
                this.goodsType = '检修设备1'
            } else if (e == '5b') {
                this.columns = this.columns4
                this.erweimaurl = 'http://58.144.147.215:90/xiem/fgfws-file/image/A01/20231009/908764940236021760.png'
                this.goodsType = '检修设备2'
            }
            this.url.list = '/fgfws-factor-module/goodsShelf/goodsShelf/list?goodsType=' + this.goodsType
            this.searchReset()
        },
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