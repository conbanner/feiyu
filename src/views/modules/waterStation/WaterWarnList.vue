<template>
  <!--  液位仪报警列表-->
    <a-card>
      <span style="padding-left: 10px;font-size: 16px;color: #7A7A7A;">实时预警记录</span>

      <div style="border-top: 1px solid #c5c3c3;border-bottom: 1px solid #c5c3c3;padding: 4px 0;margin-top: 15px;">
        <a-row style="z-index: 999;background-color: #fff;">
          <a-col :span="2">报警时间</a-col>
          <a-col :span="3">水位仪名称</a-col>

          <a-col :span="2">区划</a-col>
          <a-col :span="2">乡镇</a-col>
          <a-col :span="2">水位仪id</a-col>
          <a-col :span="2">报警类型</a-col>
          <a-col :span="2">当前水位</a-col>
          <a-col :span="2">当前电量</a-col>
          <a-col :span="2">信号强度</a-col>
        </a-row>
      </div>

      <div style="height: 100px;overflow-y: hidden;margin-top: 10px;">
        <!-- //滚动运用的vue-seamless-scrol插件 -->
        <vue-seamless-scroll :data="datearr" :class-option="defaultOption" class="seamless-warp">
          <a-row v-for="(item, index) in datearr" :key="index">
            <a-col :span="2">{{ item.lastUptime }}</a-col>
            <a-col :span="3">{{ item.waterName }}</a-col>
            <a-col :span="2">{{ item.county }}</a-col>
            <a-col :span="2">{{ item.town }}</a-col>
            <a-col :span="2">{{ item.waterId }}</a-col>
            <a-col :span="2">{{ item.warnType === '1' ? '电量' : '水位' }}</a-col>
            <a-col :span="2">{{ item.curWater }}米</a-col>
            <a-col :span="2">{{ item.curBarry }}%</a-col>
            <a-col :span="2">{{ item.curSignal }}%</a-col>
          </a-row>
        </vue-seamless-scroll>
      </div>
    <!-- 查询区域 -->


    <!-- 操作按钮区域 -->
<!--    <div class="table-operator">-->
<!--      <a-button @click="handleAdd" type="primary" icon="plus">新增</a-button>-->
<!--      <a-button type="primary" icon="download" @click="handleExportXls('消防水池/水箱')">导出</a-button>-->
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
<!--    <div style="margin-top:10px">-->
<!--      <div class="ant-alert ant-alert-info" style="margin-bottom: 16px;">-->
<!--        <i class="anticon anticon-info-circle ant-alert-icon"></i> 已选择 <a style="font-weight: 600">{{ selectedRowKeys.length }}</a>项-->
<!--        <a style="margin-left: 24px" @click="onClearSelected">清空</a>-->
<!--      </div>-->

<!--      <a-table-->
<!--        ref="table"-->
<!--        size="middle"-->
<!--        bordered-->
<!--        rowKey="id"-->
<!--        :columns="columns"-->
<!--        :dataSource="dataSource"-->
<!--        :pagination="ipagination"-->
<!--        :loading="loading"-->
<!--        class="j-table-force-nowrap"-->
<!--        @change="handleTableChange">-->
<!--        <template slot="SlotsOnline" slot-scope="text, record">-->
<!--          <div v-if="isOnline(record)===1" style="width:60px;color: #2D5BFF;border:1px solid #2D5BFF;border-radius:3px">在线中</div>-->
<!--          <div v-else-if="isOnline(record)===0" style="width:60px;color: #BFBFBF;border:1px solid #BFBFBF;border-radius:3px">离线</div>-->
<!--          <div v-else>/</div>-->
<!--        </template>-->
<!--        <template slot="slotLocation" slot-scope="text, record">-->
<!--          <img style="cursor: pointer" @click="showLocation(record)" class="closebot" src="./compoent/latlng.png" alt="" />-->
<!--        </template>-->

<!--        <span slot="action" slot-scope="text, record">-->
<!--          <a @click="handleEdit(record)">编辑</a>-->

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
<!--        </span>-->

<!--      </a-table>-->
<!--      <Map v-if="mapVisible" @changeMap='changeMap' :edit='true' :centerLatLng="centers"-->
<!--           @mapHandleCancel='mapHandleCancel' :mapVisible='mapVisible' :special="3"></Map>-->
<!--    </div>-->
    <!-- table区域-end -->

    <!-- 表单区域 -->
<!--    <waterStation-modal ref="modalForm" @ok="modalFormOk"></waterStation-modal>-->
<!--      <div v-if="modelType=='地图'">-->
<!--        <Maps :modelType='modelType'></Maps>-->
<!--      </div>-->
  </a-card>


</template>

<script>
  import '@/assets/less/TableExpand.less'
  import WaterStationModal from './modules/WaterStationModal.Style#Drawer.vue'
  import { JeecgListMixin } from '@/mixins/JeecgListMixin'
  import { postAction,getAction } from '@api/manage'
  import Map from '@comp/mars-map/map.vue'

  export default {
    name: "WaterWarnList",
    // mixins:[JeecgListMixin],
    components: {
      Map,
    },
    props: {
      modelType: String,
    },
    created() {
      this.getWarnList()
    },
    data () {
      return {
        description: '消防水池/水箱管理页面',
        centers: [],
        mapVisible:false,
        WaterWarnDto:{},
        datearr:[],
        // 表头
    //     columns: [
    //       {
    //         title: '#',
    //         dataIndex: '',
    //         key:'rowIndex',
    //         width:60,
    //         align:"center",
    //         customRender:function (t,r,index) {
    //           return parseInt(index)+1;
    //         }
    //        },
		//    {
    //         title: '编号',
    //         align:"center",
    //         dataIndex: 'waterId'
    //        },
		//    {
    //         title: '液位仪名称',
    //         align:"center",
    //         dataIndex: 'waterName'
    //        },
		//    {
    //         title: '所属区域',
    //         align:"center",
    //         dataIndex: 'county',
    //      // customRender: (text) => {
    //      //   return text === '1' ? '消防水箱' : '消防水池'
    //      // }
    //        },
		//    {
    //         title: '预警触发类型',
    //         align:"center",
    //         dataIndex: 'warnType',
    //      customRender: (text) => {
    //        return text === '1' ? '电量' : '水位'
    //      }
    //        },
		//    {
    //         title: '预警触发时间',
    //         align:"center",
    //         dataIndex: 'reciveTime'
    //        },
    //       {
    //         title: '当前水位(m)',
    //         align:"center",
    //         dataIndex: 'waterLevel'
    //       },
    //       {
    //         title: '当前电量',
    //         align:"center",
    //         dataIndex: 'barryLevel',
    //         customRender: (text) => {
    //           return `${text}%`
    //         }
    //       },
    //       {
    //         title: '信号强度',
    //         align: 'center',
    //         dataIndex: 'signa',
    //         customRender: (text) => {
    //           return text+'%'
    //         },
    //       },
    //       // {
    //       //   title: '状态',
    //       //   align: 'center',
    //       //   width: 80,
    //       //   dataIndex: 'lastUptime', scopedSlots: { customRender: "SlotsOnline" }
    //       //   //这里通过这个数据判断数据是否正常,数据时间是3小时以内
    //       // },
    //       {
    //         title: '设备位置',
    //         align: 'center',
    //         width: 90,
    //         dataIndex: 'location',
    //         scopedSlots: { customRender: "slotLocation" }
    //       },
    //       // {
    //       //   title: '操作',
    //       //   dataIndex: 'action',
    //       //   align:"center",
    //       //   scopedSlots: { customRender: 'action' },
    //       // }
    //     ],
		// url: {
    //       list: "/fgfws-factor-module/waterStation/waterStation/getWarnNew",
    //       delete: "/fgfws-factor-module/waterStation/waterStation/delete",
    //       deleteBatch: "/fgfws-factor-module/waterStation/waterStation/deleteBatch",
    //       exportXlsUrl: "/fgfws-factor-module/waterStation/waterStation/exportXls",
    //       importExcelUrl: "/fgfws-factor-module/waterStation/waterStation/importExcel",
    //    },
    }
  },
  computed: {
    importExcelUrl: function(){
      return `${window._CONFIG['domianURL']}/${this.url.importExcelUrl}`;
    },
    defaultOption() {
      return {
        step: 0.3, // 数值越大速度滚动越快
        limitMoveNum: 2, // 开始无缝滚动的数据量 this.dataList.length
        hoverStop: true, // 是否开启鼠标悬停stop
        direction: 1, // 0向下 1向上 2向左 3向右
        openWatch: true, // 开启数据实时监控刷新dom
        singleHeight: 0, // 单步运动停止的高度(默认值0是无缝不停止的滚动) direction => 0/1
        singleWidth: 0, // 单步运动停止的宽度(默认值0是无缝不停止的滚动) direction => 2/3
        waitTime: 1000 // 单步运动停止的时间(默认值1000ms)
      }
    }
  },
    methods: {
      getShortName(text){
          if (!text) return '/';  // 处理空值
          // 查找"市"或"县"的位置  //区,会有什么景区的情况
          const indexOfShi = text.indexOf('市');
          const indexOfXian = text.indexOf('县');
          // 确定起始位置
          let startIndex = 0;
          if (indexOfShi !== -1) {
            startIndex = indexOfShi + 1; // 从"市"后面开始
          } else if (indexOfXian !== -1) {
            startIndex = indexOfXian + 1; // 从"县"后面开始
          }
          // 截取剩余文本
          const restText = text.substring(startIndex);
          // 处理截取后的文本
          if (text.length > 10) {
            return (
              <a-tooltip title={text}>
                <span>{restText.substring(0, 10)}...</span>
              </a-tooltip>
            );
          }
          return restText || text.substring(0, 10); // 确保有内容显示
      },
      getWarnList(){
        let par={
          pageNo: 1,
          pageSize: 100,
          sysOrgCode: "A01*"
        }
        getAction('/fgfws-factor-module/waterStation/waterStation/getWarnNew',par).then(res => {
          console.log(res)
          if (res.success) {
            console.log('getWarnList success')
            this.datearr = res.result.records
          }
        })
      },
      changeModelType(e){
        this.$parent.modelType = e.target.value
      },
      mapHandleCancel() {
        this.mapVisible = false
      },
      changeMap() {
        this.mapVisible = false
      },
      showLocation(record) {
        this.centers = [record.lat, record.lng];
        this.mapVisible = true
      },
      test(){
        let par={
          "waterId": "0001",
          "waterLevel": "2.753",
          "batteryLevel": "80%",
          "signal": "70%",
          "checkTime": "2025-04-23 10:10:30"
        }
        postAction('/fgfws-factor-module/waterlevel/waterlevel/addWater',par).then(res => {
          console.log(res)
          if (res.success) {
            console.log('success')
          }
        })
      },
      isOnline(record) {
        if(!record.lastUptime){
          return 0;
        }
        return this.timeComp(record.lastUptime)
      },
      timeComp(targetTimeStr){
        const targetDate =  new Date(targetTimeStr).getTime();
        const offtimes = 3 * 60 * 60 * 1000;  // 3小时的毫秒数
        return Math.abs(Date.now() - targetDate) < offtimes ? 1 : 0;
      },
     
    }
  }
</script>
<style scoped>
  @import '~@assets/less/common.less';
</style>