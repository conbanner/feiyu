<template>
  <!--  气象监测站在线状态-->
  <div>
    <div v-if="modelType == '列表'" class="activity">
      <deviceonline-stat ref="devonline" />

      <water-warn-list :model-type="modelType" ref="waterstation" />

      <div class="jiange">
        <a-card  :bordered="false">
          <!-- 查询区域 -->
          <div class="table-page-search-wrapper">
            <a-form layout="inline" @keyup.enter.native="searchQuery">
              <a-row :gutter="24">
                <a-col :span="5">
                  <a-form-item label="">
                    <j-select-depart
                      customReturnField="orgCode"
                      placeholder="请选择所属区划"
                      v-model="queryParam.sysOrgCode"
                    />
                  </a-form-item>
                </a-col>
                <a-col :span="5">
                  <a-form-item>
                    <a-input placeholder="编号" v-model="queryParam.waterId"></a-input>
                  </a-form-item>
                </a-col>
                <a-col :span="5">
                  <a-form-item label="">
                    <a-input placeholder="液位仪名称" v-model="queryParam.waterName"></a-input>
                  </a-form-item>
                </a-col>
                <!--        <template v-if="toggleSearchStatus">-->
                <!--          <a-col :xl="6" :lg="7" :md="8" :sm="24">-->
                <!--            <a-form-item label="类型,1,水箱,2,水池">-->
                <!--              <a-input placeholder="请输入类型,1,水箱,2,水池" v-model="queryParam.type"></a-input>-->
                <!--            </a-form-item>-->
                <!--          </a-col>-->
                <!--          <a-col :xl="6" :lg="7" :md="8" :sm="24">-->
                <!--            <a-form-item label="蓄水量,立方米">-->
                <!--              <a-input placeholder="请输入蓄水量,立方米" v-model="queryParam.capacity"></a-input>-->
                <!--            </a-form-item>-->
                <!--          </a-col>-->
                <!--          <a-col :xl="6" :lg="7" :md="8" :sm="24">-->
                <!--            <a-form-item label="最大深度,米">-->
                <!--              <a-input placeholder="请输入最大深度,米" v-model="queryParam.heigh"></a-input>-->
                <!--            </a-form-item>-->
                <!--          </a-col>-->
                <!--          </template>-->
                <a-col :span="5">
                  <span style="float: left; overflow: hidden" class="table-page-search-submitButtons">
                    <a-button type="primary" @click="searchQuery" icon="search">查询</a-button>
                    <!--                <a-button type="primary" @click="test" icon="search" style="margin-left: 8px" >test</a-button>-->
                    <a-button type="primary" @click="searchReset" icon="reload" style="margin-left: 8px">重置</a-button>
                    <!--              <a @click="handleToggleSearch" style="margin-left: 8px">-->
                    <!--                {{ toggleSearchStatus ? '收起' : '展开' }}-->
                    <!--                <a-icon :type="toggleSearchStatus ? 'up' : 'down'"/>-->
                    <!--              </a>-->
                  </span>
                </a-col>
                <a-col :span="4" style="text-align:right">
                  <a-radio-group v-model="modelType" button-style="solid">
                    <a-radio-button value="地图"> 地图 </a-radio-button>
                    <a-radio-button value="列表"> 列表 </a-radio-button>
                  </a-radio-group>
                </a-col>
              </a-row>
            </a-form>
          </div>

          <!-- 操作按钮区域 -->
          <div class="table-operator">
<!--            <a-button @click="handleAdd" type="primary" icon="plus">新增</a-button>-->
<!--            <a-button type="primary" icon="download" @click="handleExportXls('消防水池/水箱')">导出</a-button>-->
            <a-upload
              name="file"
              :showUploadList="false"
              :multiple="false"
              :headers="tokenHeader"
              :action="importExcelUrl"
              @change="handleImportExcel"
            >
              <a-button type="primary" icon="import">导入</a-button>
            </a-upload>
            <a-dropdown v-if="selectedRowKeys.length > 0">
              <a-menu slot="overlay">
                <a-menu-item key="1" @click="batchDel"><a-icon type="delete" />删除</a-menu-item>
              </a-menu>
              <a-button style="margin-left: 8px"> 批量操作 <a-icon type="down" /></a-button>
            </a-dropdown>
          </div>

          <!-- table区域-begin -->
          <div>


            <a-table
              ref="table"
              size="middle"
              bordered
              rowKey="id"
              :columns="columns"
              :scroll='{x:true}'
              :dataSource="dataSource"
              :pagination="ipagination"
              :loading="loading"
              class="j-table-force-nowrap"
              :rowSelection="{ selectedRowKeys: selectedRowKeys, onChange: onSelectChange }"
              @change="handleTableChange"
            >
              <template slot="SlotsOnline" slot-scope="text, record">
                <div
                  v-if="isOnline(record) === 1"
                  style="width: 60px; color: #2d5bff; border: 1px solid #2d5bff; border-radius: 3px"
                >
                  在线
                </div>
                <div
                  v-else-if="isOnline(record) === 0"
                  style="width: 60px; color: #bfbfbf; border: 1px solid #bfbfbf; border-radius: 3px"
                >
                  离线
                </div>
                <div v-else>/</div>
              </template>
              <template slot="slotLocation" slot-scope="text, record">
                <img
                  style="cursor: pointer"
                  @click="showLocation(record)"
                  class="closebot"
                  src="./compoent/latlng.png"
                  alt=""
                />
              </template>

              <span slot="action" slot-scope="text, record">
               <a-tag color="cyan" @click="getRealTime(record)">实时</a-tag>
                <a-tag color="green"  @click="ywyDetail(record)">详情</a-tag>
                <a-tag color="cyan" @click="handleEdit(record)">编辑</a-tag>

 <!--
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
          </a-dropdown> -->
              </span>
            </a-table>
            <Map
              v-if="mapVisible"
              @changeMap="changeMap"
              :edit="false"
              :centerLatLng="centers"
              @mapHandleCancel="mapHandleCancel"
              :mapVisible="mapVisible"
              :special="3"
            ></Map>
          </div>
          <!-- table区域-end -->

<!--          &lt;!&ndash; 表单区域 &ndash;&gt;-->
          <waterStation-modal ref="modalForm" @ok="modalFormOk"></waterStation-modal>
        </a-card>
      </div>
    </div>
    <div v-if="modelType == '地图'">
      <Maps :modelType="modelType"></Maps>
    </div>
    <div v-if="modelType == '详情'">
      <Details ref="ywyDetail"></Details>
    </div>
  </div>
</template>

<script>
import '@/assets/less/TableExpand.less'
import WaterStationModal from './modules/WaterStationModal.Style#Drawer.vue'
import { JeecgListMixin } from '@/mixins/JeecgListMixin'
import { getAction, postAction } from '@api/manage'
import Maps from './map.vue'
import Map from '@comp/mars-map/map.vue'
import deviceonlineStat from './compoent/onlinestat.vue'
import Details from './detailsYwy.vue'
import waterWarnList from './WaterWarnList.vue'

export default {
  name: 'WaterStationList',
  mixins: [JeecgListMixin],
  components: {
    deviceonlineStat,
    Map,
    WaterStationModal,
    Maps,
    Details,
    waterWarnList
  },
  data() {
    return {
      modelType: '列表',
      description: '消防水池/水箱管理页面',
      centers: [],
      mapVisible: false,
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
          },
        },
        {
          title: '编号',
          align: 'center',
          dataIndex: 'id',
          visible: true
        },
        {
          title: '编号',
          align: 'center',
          dataIndex: 'waterId',
        },
        {
          title: '区县',
          align:"center",
          dataIndex: 'county'
        },
        {
          title: '乡镇',
          align:"center",
          dataIndex: 'town'
        },
        // {
        //   title: '小地名',
        //   align:"center",
        //   dataIndex: 'xdm'
        // },
        {
          title: '区域码',
          align: 'center',
          dataIndex: 'sysOrgCode',
        },
        {
          title: '液位仪名称',
          align: 'center',
          dataIndex: 'waterName',
        },
        {
          title: '类型',
          align: 'center',
          dataIndex: 'typeXc',
          // customRender: (text) => {
          //   return text === '1' ? '消防水箱' : '消防水池'
          // },
        },
        {
          title: '水箱类型',
          align: 'center',
          dataIndex: 'boxModel',
          // customRender: (text) => {
          //   return text === '1' ? '消防水箱' : '消防水池'
          // },
        },
        {
          title: '蓄水量(m³)',
          align: 'center',
          dataIndex: 'capacity',
        },
        // {
        //   title: '最大深度(m)',
        //   align: 'center',
        //   dataIndex: 'heigh',
        // },
        // {
        //   title: '蓄水面积(m)',
        //   align: 'center',
        //   dataIndex: 'area',
        // },
        // {
        //   title: '水位预警(m)',
        //   align:"center",
        //   dataIndex: 'waterWarn'
        // },
        {
          title: '当前水位(m)',
          align: 'center',
          dataIndex: 'curWater',
          customRender: (text) => {
            return text?`${text}`:'/'
          },
        },
        // {
        //   title: '电量预警',
        //   align:"center",
        //   dataIndex: 'barryWarn',
        //   customRender: (text) => {
        //     return `${text}%`
        //   }
        // },
        {
          title: '当前电量',
          align: 'center',
          dataIndex: 'curBarry',
          customRender: (text) => {
            return text?`${text}%`:'/'
          },
        },
        {
          title: '状态',
          align: 'center',
          dataIndex: 'SlotsOnline',
          scopedSlots: { customRender: 'SlotsOnline' },
          //这里通过这个数据判断数据是否正常,数据时间是3小时以内
        },
        {
          title: '设备位置',
          align: 'center',
          dataIndex: 'location',
          scopedSlots: { customRender: 'slotLocation' },
        },
        // {
        //   title: '纬度',
        //   align: 'center',
        //   dataIndex: 'lat',
        // },
        // {
        //   title: '经度',
        //   align: 'center',
        //   dataIndex: 'lng',
        // },
        {
          title: '数据时间',
          align: 'center',
          dataIndex: 'dateTime',
        },
        {
          title: '更新时间',
          align: 'center',
          dataIndex: 'lastUptime',
        },
        // {
        //   title: '管理人',
        //   align: 'center',
        //   dataIndex: 'manger',
        // },
        // {
        //   title: '联系电话',
        //   align: 'center',
        //   dataIndex: 'phone',
        // },
        // {
        //   title: '照片',
        //   align: 'center',
        //   dataIndex: 'img',
        // },
        {
          title: '操作',
          dataIndex: 'action',
          align: 'center',
           fixed: 'right',
           width:70,
          scopedSlots: { customRender: 'action' },
        },
      ],
      url: {
        list: '/fgfws-factor-module/waterStation/waterStation/list',
        delete: '/fgfws-factor-module/waterStation/waterStation/delete',
        deleteBatch: '/fgfws-factor-module/waterStation/waterStation/deleteBatch',
        exportXlsUrl: 'fgfws-factor-module/waterStation/waterStation/exportXls',
        importExcelUrl: 'fgfws-factor-module/waterStation/waterStation/importExcel',
      },
    }
  },
  computed: {
    importExcelUrl: function () {
      return `${window._CONFIG['domianURL']}/${this.url.importExcelUrl}`
    },
  },
  methods: {
    getRealTime(record){
      console.log(record.waterId)
      const par={
        waterId: record.waterId
      }
      const url='/fgfws-factor-module/waterStation/waterStation/getRealtime';
      getAction(url, par).then((res) => {
        console.log(res)
        if (res.success) {
          if(res.message.length!=0){
            this.$message.success(res.message);
          }
          if(res.result.message.length!=0){
            this.$message.success(res.result.message);
          }
        }
      })
      this.$nextTick(()=>{
        // this.searchQuery()
        this.loadData();
      })
    },
    ywyDetail(obj) {
      this.modelType = '详情'
      this.$nextTick(() => {
        this.$refs.ywyDetail.init(obj)
      })
    },
    mapHandleCancel() {
      this.mapVisible = false
    },
    changeMap() {
      this.mapVisible = false
    },
    showLocation(record) {
      this.centers = [record.lat, record.lng]
      this.mapVisible = true
    },
    test() {
      let par = {
        waterId: '0001',
        waterLevel: '2.753',
        batteryLevel: '80%',
        signal: '70%',
        checkTime: '2025-04-23 10:10:30',
      }
      postAction('/fgfws-factor-module/waterlevel/waterlevel/addWater', par).then((res) => {
        console.log(res)
        if (res.success) {
          console.log('success')
        }
      })
    },
    isOnline(record) {
      if (!record.dateTime) {
        return 0
      }
      return this.timeComp(record.dateTime)
    },
    timeComp(targetTimeStr) {
      const targetDate = new Date(targetTimeStr).getTime()
      const offtimes = 3 * 60 * 60 * 1000 // 3小时的毫秒数
      return Math.abs(Date.now() - targetDate) < offtimes ? 1 : 0
    },
  },
}
</script>
<style scoped>
@import '~@assets/less/common.less';
.activity{
  padding: 13px;
}
.jiange{
  padding-top: 13px;
}
</style>