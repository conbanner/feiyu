<template>
    <a-card :bordered="false">
        <!--导航区域-->
        <div>
            <a-tabs defaultActiveKey="1" @change="callback">
                <a-tab-pane tab="茶山竹海街道粽粑检查站物资储备库" key="茶山竹海街道粽粑检查站物资储备库"></a-tab-pane>
                <a-tab-pane tab="茶竹村物资库" key="茶竹村物资库"></a-tab-pane>
                <a-tab-pane tab="游客中心物资库" key="游客中心物资库"></a-tab-pane>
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
                        <!-- <img :src="erweimaurl" width="40" alt=""> -->
                        <!-- <a-button @click="downloadUrl()" type="primary" style="margin-right: 9px;">下载二维码</a-button> -->

                        <!-- <a-button @click="handleAdd(goodsType)" type="primary" icon="plus">新增</a-button> -->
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
                    <img :src="record.img" width="67" alt="" :preview="record.img">
                </template>
                <template slot="imgslot1" slot-scope="text, record">
                    <img :src="record.qrCode" width="67" alt="" :preview="record.id">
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
                            <a-menu-item>
                                <a-popconfirm title="确定生成吗?" @confirm="() => addimg(record.id)">
                                    <a>生成二维码</a>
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
import { getAction } from '@/api/manage'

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
                    title: '物资名称',
                    align: 'center',
                    dataIndex: 'name'
                },

                {
                    title: '型号',
                    align: 'center',
                    dataIndex: 'modelType'
                },
                {
                    title: '数量',
                    align: 'center',
                    dataIndex: 'num'
                },
                {
                    title: '来源',
                    align: 'center',
                    dataIndex: 'source'
                },
                {
                    title: '状态',
                    align: 'center',
                    dataIndex: 'status'
                },
                {
                    title: '图片',
                    align: "center",
                    width: 120,
                    dataIndex: 'img',
                    scopedSlots: { customRender: "imgslot" }
                },
                {
                    title: '二维码',
                    align: "center",
                    width: 120,
                    dataIndex: 'qrCode',
                    scopedSlots: { customRender: "imgslot1" }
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
                list: '/fgfws-factor-module/reserveManagement/reserveManagement/list?reserveName=茶山竹海街道粽粑检查站物资储备库',
                delete: '/fgfws-factor-module/reserveManagement/reserveManagement/delete',
                deleteBatch: '/fgfws-factor-module/tedSystemNotice/tedSystemNotice/deleteBatch',
                exportXlsUrl: '/fgfws-factor-module/tedSystemNotice/tedSystemNotice/exportXls',
                importExcelUrl: 'fgfws-factor-module/tedSystemNotice/tedSystemNotice/importExcel',
            },
            goodsType: '测量设备',
            erweimaurl: 'http://58.144.147.215:90/xiem/fgfws-file/image/A01/20231009/908762301761822720.png'
        }
    },
    created() {

    },
    methods: {
        addimg(item) {
            ///fgfws-factor-module/txStation/txStation/makeQrCode
            let param = {
                reserveId: item,
                h5url: "http://yj.cqslfh.com/h5/#/pages/index/wuzhiku?id="
            }
            getAction('/fgfws-factor-module/reserveManagement/reserveManagement/makeQrCode', param).then(res => {
                if (res.success) {
                    // alert('生成成功');
                    this.searchReset()
                } else {

                }
            })
        },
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
            this.goodsType = e
            this.url.list = '/fgfws-factor-module/reserveManagement/reserveManagement/list?reserveName=' + this.goodsType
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