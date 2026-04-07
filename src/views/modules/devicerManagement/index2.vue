<template>
  <!--  <div class="activity-padd">-->
  <!--  监测站在线状态-->
  <!--&lt;!&ndash;   <deviceonline-stat ref="devonline" > </deviceonline-stat>&ndash;&gt;-->
  <!--  </div>-->
  <a-card :bordered="false">
    <!-- 查询区域 -->
    <div class="table-page-search-wrapper">
      <a-form layout="inline" @keyup.enter.native="searchQuery">
        <a-row :gutter="24">
          <a-col :span="4">
            <a-form-item label="区划">
              <j-select-depart
                customReturnField="orgCode"
                placeholder="请选择所属区划"
                v-model="queryParam.sysOrgCode"
              />
            </a-form-item>
          </a-col>
          <a-col :span='4'>
            <a-form-item label="">
              <a-input placeholder="监测站名称" v-model="queryParam.stationName"></a-input>
            </a-form-item>
          </a-col>
          <a-col :span='4'>
            <a-form-item label="">
              <a-select v-model="queryParam.stationStatus" placeholder="监测站状态">
                <a-select-option value="">请选择</a-select-option>
                <a-select-option value="使用中">使用中</a-select-option>
                <a-select-option value="未使用">未使用</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :md="4" :sm="8">
            <span style="float: left;overflow: hidden;" class="table-page-search-submitButtons">
              <a-button type="primary" @click="searchQuery" icon="search">查询</a-button>
              <a-button type="primary" @click="searchResets" icon="reload" style="margin-left: 8px">重置</a-button>
            </span>
          </a-col>
          <a-col :md="4" :sm="8">
            <a-radio-group class="colorMulti" value="2" @change="gotoUrl">
              <a-radio-button value="1">气象模组</a-radio-button>
              <a-radio-button value="2">物候模组</a-radio-button>
            </a-radio-group>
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
      <!--      <div class="ant-alert ant-alert-info" style="margin-bottom: 16px;">-->
      <!--        <i class="anticon anticon-info-circle ant-alert-icon"></i> 已选择 <a style="font-weight: 600">{{-->
      <!--          selectedRowKeys.length }}</a>项-->
      <!--        <a style="margin-left: 24px" @click="onClearSelected">清空</a>-->
      <!--      </div>-->

      <a-table ref="table" size="middle" bordered rowKey="id" :columns="columns" :dataSource="dataSource"
               :pagination="ipagination" :loading="loading" @change="handleTableChange">
        <!--        :rowSelection="{ selectedRowKeys: selectedRowKeys, onChange: onSelectChange }" -->

        <template slot="imgslot" slot-scope="text, record">
          <img :src="record.qrCode" width="67" alt="" :preview="record.stationId">
        </template>
        <template slot="stationTemp1" slot-scope="text, record">
          <img :src="record.stationTemp1" width="67" alt="" :preview="record.id">
        </template>
        <span slot="action" slot-scope="text, record">
          <a @click="handleEdit(record)">编辑</a>
          <a-divider type="vertical"/>
          <a-dropdown>
            <a class="ant-dropdown-link" @click="addimg(record)">生成二维码 <a-icon type="down"/></a>
            <a-menu slot="overlay">
              <a-menu-item>
                <a-popconfirm title="确定下载吗?" @confirm="() => donlod(record)">
                  <a>下载</a>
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
    JDictSelectTag,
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
          dataIndex: 'county'
        },
        {
          title: '小地名',
          align: 'center',
          dataIndex: 'stationTemp7'
        },
        // {
        //   title: '监测站编码',
        //   align: 'center',
        //   dataIndex: 'stationId'
        // },

        {
          title: '台站是否在使用',
          align: 'center',
          dataIndex: 'stationIsusing'
        },

        {
          title: '台站经度',
          align: 'center',
          dataIndex: 'stationY'
        },
        {
          title: '台站纬度',
          align: 'center',
          dataIndex: 'stationX'
        },
        // {
        //   title: '海拔高度',
        //   align: 'center',
        //   dataIndex: 'stationHeight'
        // },
        {
          title: '图片',
          align: 'center',
          width: 120,
          dataIndex: 'stationTemp1',
          scopedSlots: { customRender: 'stationTemp1' }
        },
        {
          title: '状态',
          align: 'center',
          width: 120,
          dataIndex: 'qrCode',
          scopedSlots: { customRender: 'imgslot' }
        },
        {
          title: '操作',
          dataIndex: 'action',
          align: 'center',
          scopedSlots: { customRender: 'action' },
        }
      ],
      url: {
        //list: '/fgfws-factor-module/txStation/txStation/stationList',
        list: '/fgfws-factor-module/txStation/txStation/getStationStatus',
        delete: '/fgfws-factor-module/tedSystemNotice/tedSystemNotice/delete',
        deleteBatch: '/fgfws-factor-module/tedSystemNotice/tedSystemNotice/deleteBatch',
        exportXlsUrl: '/fgfws-factor-module/tedSystemNotice/tedSystemNotice/exportXls',
        importExcelUrl: 'fgfws-factor-module/tedSystemNotice/tedSystemNotice/importExcel',
      },
    }
  },
  methods: {
    gotoUrl(e) {
      console.log('跳转到', e.target.value)
      switch (e.target.value) {
        case '1': {
          console.log('/yunweizx/realStation')
          this.$router.push({ path: '/yunweizx/realStation' }).catch(() => {
            console.log('跳转页1出错,这个错误从哪里来的')
          })
          break
        }
        case '2': {
          console.log('/devicerManagement')
          this.$router.push({ path: '/devicerManagement' }).catch(() => {
            console.log('跳转页2出错,这个错误从哪里来的')
          })
          break
        }
        default :
          console.log('没有跳转')
      }
      if (e === '1') {
        this.pieType = e.target.value
        this.queryDatepie()
      } else {
        this.barType = e.target.value
        this.queryDatebar()
      }
    },
    handleDelete() {
      console.log('11111111')
    },
    addimg(item) {
      ///fgfws-factor-module/txStation/txStation/makeQrCode
      let param = {
        stationId: item.stationId
      }
      getAction('fgfws-factor-module/txStation/txStation/makeQrCode', param).then(res => {
        if (res.success) {
          alert('生成成功')
          this.searchReset()
        } else {

        }
      })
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

    handleDowondImg(url, name) {
      this.getUrlBase64(url).then((base64) => {
        const link = document.createElement('a')
        link.href = base64
        link.download = name
        link.click()
      })
    },
    //下载图片
    donlod(record) {
      this.handleDowondImg(record.qrCode, record.stationName1)
    },
    getUrlBase64(imgUrl) {
      return new Promise((resolve) => {
        let canvas = document.createElement('canvas')
        let ctx = canvas.getContext('2d')
        let img = new Image() //允许进行跨域
        img.crossOrigin = 'Anonymous'
        img.src = imgUrl
        img.onload = function () {
          canvas.height = img.height //图片的高度
          canvas.width = img.width//图片的宽度
          ctx.drawImage(img, 0, 0, img.width, img.height)
          let dataURL = canvas.toDataURL('image/png')
          canvas = null
          resolve(dataURL)
        }
      })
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
<style lang="less">
.colorMulti {
  display: flex;
  justify-content: space-evenly;

  ::v-deep {
    .ant-radio-button-wrapper-checked {
      border: 1px solid #0052D9;
    }
  }
}
</style>