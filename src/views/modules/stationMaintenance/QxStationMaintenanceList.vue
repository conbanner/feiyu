<template>
<!--  所有站点的数据-->
  <div class="activity">
    <div  class="activity-padd">
      <mainten-count ref="devonline" />
  <a-card :bordered="false">
    <!-- 查询区域 -->
    <div class="table-page-search-wrapper">
      <a-form layout="inline" @keyup.enter.native="searchQuery">
        <a-row :gutter="24">
          <a-col :xl="6" :lg="7" :md="8" :sm="24">
            <a-form-item >
              <j-select-depart
                customReturnField="orgCode"
                placeholder="所属区划"
                v-model="queryParam.sysOrgCode"
              />
            </a-form-item>
          </a-col>
          <a-col :xl="6" :lg="7" :md="8" :sm="24">
            <a-form-item >
              <a-input placeholder="监测站名称" v-model="queryParam.stationName"></a-input>
            </a-form-item>
          </a-col>
          <a-col :xl="6" :lg="7" :md="8" :sm="24">
            <a-form-item >
              <a-date-picker
                format="YYYY-MM-DD"
                v-model="queryParam.parupTime"
                @change="(date, dateString) => queryParam.parupTime = dateString"
                faceholder="维护时间"/>
            </a-form-item>
          </a-col>
          <a-col :md="4" :sm="8">
                <span style="float: left;overflow: hidden;" class="table-page-search-submitButtons">
                  <a-button type="primary" @click="searchQuery" icon="search">查询</a-button>
                  <a-button type="primary" @click="searchResets" icon="reload" style="margin-left: 8px">重置</a-button>
                </span>
          </a-col>

        </a-row>
      </a-form>
    </div>

    <!-- 操作按钮区域 -->
    <div class="table-operator">
      <a-button @click="handleAdd" type="primary" icon="plus">新增</a-button>
<!--      <a-button type="primary" icon="download" @click="handleExportXls('监测站巡检记录')">导出</a-button>-->
<!--      <a-upload name="file" :showUploadList="false" :multiple="false" :headers="tokenHeader" :action="importExcelUrl" @change="handleImportExcel">-->
<!--        <a-button type="primary" icon="import">导入</a-button>-->
<!--      </a-upload>-->
      <a-dropdown v-if="selectedRowKeys.length > 0">
        <a-menu slot="overlay">
          <a-menu-item key="1" @click="batchDel"><a-icon type="delete"/>删除</a-menu-item>
        </a-menu>
        <a-button style="margin-left: 8px"> 批量操作 <a-icon type="down" /></a-button>
      </a-dropdown>
    </div>

    <!-- table区域-begin -->
    <div>
      <div class="ant-alert ant-alert-info" style="margin-bottom: 16px;">
        <i class="anticon anticon-info-circle ant-alert-icon"></i> 已选择 <a style="font-weight: 600">{{ selectedRowKeys.length }}</a>项
        <a style="margin-left: 24px" @click="onClearSelected">清空</a>
      </div>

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
        :rowSelection="{selectedRowKeys: selectedRowKeys, onChange: onSelectChange}"
        @change="handleTableChange">

        <template slot="soltArea" slot-scope="text, record">
          {{ getAreaByStaid(record.stationId) }}
        </template>
        <template slot="soltStatus" slot-scope="text, record">
            <a-popover :title="record.stationName">
              <template #content>
                <p>站点完好性巡检 <a-tag :color="statusTag(getAllstatus(record).b1a).color">
                  {{ statusTag(getAllstatus(record).b1a).text }}</a-tag></p>
                <p>气象传感器维护 <a-tag :color="statusTag(getAllstatus(record).b2a).color">
                  {{ statusTag(getAllstatus(record).b2a).text }}</a-tag></p>
                <p>物候传感器维护 <a-tag :color="statusTag(getAllstatus(record).b3a).color">
                  {{ statusTag(getAllstatus(record).b3a).text }}</a-tag></p>
                <p>监测站环境整治 <a-tag :color="statusTag(getAllstatus(record).b4a).color">
                  {{ statusTag(getAllstatus(record).b4a).text }}</a-tag></p>
                <p>监测站周边采样 <a-tag :color="statusTag(getAllstatus(record).b5a).color">
                  {{ statusTag(getAllstatus(record).b5a).text }}</a-tag></p>
              </template>
              <template v-if="getAllstatus(record).status=='1'">
                &nbsp;&nbsp;&nbsp;&nbsp;<img src="./image/status_1.png"/>
              </template>
              <template v-else>
                {{ getAllstatus(record).count }}项 <img src="./image/status_0.png"/>
              </template>
<!--              {{getAllstatus(record).status}}-->
            </a-popover>
        </template>

        <template slot="slotLocation" slot-scope="text, record">
          <div class="anty-img-wrap tab-pointer">
            <img shape="square" src="./compoent/latlng.png" @click="showLocation(record)" />
          </div>
<!--          <img @click="showLocation(record)" class="closebot" src="./compoent/billboard.svg" alt="" />-->
        </template>

        <template slot="slotpicBefor" slot-scope="text, record">
          <div v-if="record.picBefor" class="anty-img-wrap tab-pointer">
            <img shape="square" :src="getImgView(record.picBefor)" @click="setImgshow(record.picBefor)" />
          </div>
          <div v-else>/</div>
<!--          <img class="table-pic" :src="record.picBefor" alt="" />-->
        </template>

        <template slot="slotpicAfter" slot-scope="text, record">
          <div v-if="record.picAfter" class="anty-img-wrap tab-pointer">
            <img shape="square" :src="getImgView(record.picAfter)" @click="setImgshow(record.picAfter)" />
          </div>
          <div v-else>/</div>
<!--          <img class="table-pic" :src="record.picAfter" alt="" />-->
        </template>


        <span slot="action" slot-scope="text, record">
          <a @click="handleDetail(record)">查看</a>&nbsp&nbsp
       <a-divider type="vertical"/>
          <a @click="handleEdit(record)">编辑</a>
          <a-divider type="vertical"/>
          <!--          <a-dropdown>-->
          <!--            <a class="ant-dropdown-link">更多 <a-icon type="down" /></a>-->
          <!--            <a-menu slot="overlay">-->
          <!--              <a-menu-item>-->
                <a-popconfirm title="确定删除吗?" @confirm="() => handleDelete(record.id)">
                  <a>删除</a>
                </a-popconfirm>
          <!--              </a-menu-item>-->
          <!--            </a-menu>-->
          <!--          </a-dropdown>-->
        </span>

      </a-table>
      <template v-if="imgShows" >
        <!-- 图片缩略图列表 -->
        <div class="thumbnail-list">
          <img
            v-for="(img, index) in imgList"
            :key="index"
            :src="img"
            @click="openPreview(index)"
            class="thumbnail"
          />
        </div>

        <!-- 预览模态框 -->
        <a-modal
          v-model="imgShows"
          :footer="null"
          :width="800"
          class="image-preview-modal"
        >
          <div class="preview-container">
            <!-- 主图 -->
            <img :src="currentImg" class="preview-image"/>

            <!-- 导航按钮 -->
            <a-icon
              v-if="imgArray.length > 1"
              type="left"
              @click="prevImage"
              class="nav-arrow left-arrow"
            />
            <a-icon
              v-if="imgArray.length > 1"
              type="right"
              @click="nextImage"
              class="nav-arrow right-arrow"
            />

            <!-- 图片计数器 -->
            <div v-if="imgArray.length > 1" class="image-counter">
              {{ currentImgIndex + 1 }}/{{ imgArray.length }}
            </div>
          </div>
        </a-modal>
      </template>
<!--      <a-modal v-model="imgShows" :width="700" title="图片" :footer="null" class="image-preview-modal">-->
<!--        <div class="preview-container">-->
<!--          &lt;!&ndash; 主图 &ndash;&gt;-->
<!--          <img :src="currentImg" class="preview-image"/>-->

<!--          &lt;!&ndash; 导航按钮 &ndash;&gt;-->
<!--          <a-icon-->
<!--            v-if="imgArray.length > 1"-->
<!--            type="left"-->
<!--            @click="prevImage"-->
<!--            class="nav-arrow left-arrow"-->
<!--          />-->
<!--          <a-icon-->
<!--            v-if="imgArray.length > 1"-->
<!--            type="right"-->
<!--            @click="nextImage"-->
<!--            class="nav-arrow right-arrow"-->
<!--          />-->

<!--          &lt;!&ndash; 图片计数器 &ndash;&gt;-->
<!--          <div v-if="imgArray.length > 1" class="image-counter">-->
<!--            {{ currentImgIndex + 1 }}/{{ imgArray.length }}-->
<!--          </div>-->
<!--        </div>-->
<!--      </a-modal>-->
      <Map v-if="mapVisible" @changeMap='changeMap' :edit='false' :centerLatLng="centers"
           @mapHandleCancel='mapHandleCancel' :mapVisible='mapVisible' :special="3"></Map>


    </div>
    <!-- table区域-end -->

    <!-- 表单区域 -->
    <qxStationMaintenance-modal ref="modalForm" @ok="modalFormOk"></qxStationMaintenance-modal>
  </a-card>
    </div>
  </div>
</template>

<script>
  import '@/assets/less/TableExpand.less'
  import QxStationMaintenanceModal from './modules/QxStationMaintenanceModal.Style#Drawer.vue'
  import { JeecgListMixin } from '@/mixins/JeecgListMixin'
  import { getAction } from '@api/manage'
  import Vue from 'vue'
  import { USER_INFO } from '@/store/mutation-types'
  import { DatePicker } from 'ant-design-vue';
  import 'ant-design-vue/dist/antd.css';

  Vue.use(DatePicker);
  import Map from '@comp/mars-map/map.vue'
  import MaintenCount from './compoent/maintenCount'
  // 在使用的组件文件中

  export default {
    name: "QxStationMaintenanceList",
    mixins:[JeecgListMixin],
    components: {
      Map,
      QxStationMaintenanceModal,
      MaintenCount,
    },
    data () {
      return {
        centers: [],
        mapVisible:false,
        imgShows: false,
        imgArray: [],
        currentImgIndex: 0, // Current image index
        currentImg:'',
        stationList:[],//站点列表
        description: '监测站巡检记录管理页面',
        // 表头
        columns: [
          {
            title: '#',
            dataIndex: '',
            key:'rowIndex',
            width:60,
            align:"center",
            customRender:function (t,r,index) {
              return parseInt(index)+1;
            }
           },
		   {
            title: '站台序号',
            align:"center",
            dataIndex: 'stationId'
           },
		   {
            title: '站台名称',
            align:"center",
            dataIndex: 'stationName'
           },
		   {
            title: '区域',
            align:"center",
            scopedSlots: { customRender: "soltArea" }
           },
          {
            title: '异常信息',
            align:"center",
            scopedSlots: { customRender: "soltStatus" }
          },
          {
            title: '位置',
            align: 'center',
            dataIndex: 'location',
            scopedSlots: { customRender: "slotLocation" }
          },
		   // {
       //      title: '站点完好性巡检',
       //      align:"center",
       //      dataIndex: 'b1aStation'
       //     },
		   // {
       //      title: '气象传感器维护',
       //      align:"center",
       //      dataIndex: 'b2aMeteoro'
       //     },
		   // {
       //      title: '物候传感器维护',
       //      align:"center",
       //      dataIndex: 'b3aPheno'
       //     },
		   // {
       //      title: '监测站环境整治',
       //      align:"center",
       //      dataIndex: 'b4aEnv'
       //     },
		   // {
       //      title: '监测站周边采样',
       //      align:"center",
       //      dataIndex: 'b5aSurround'
       //     },
          {
            title: '采集时间',
            align: "center",
            dataIndex: 'upTime',
            customRender: (text) => {  // 自定义渲染函数
              return `${text.substring(0, 10)}` // 截取前10位（假设格式是YYYY-MM-DD HH:mm:ss）
            }
          },
          {
            title: '维护前照片',
            align:"center",
         // dataIndex: 'url',
         // scopedSlots: { customRender: 'image' }
            dataIndex: 'picBefor',
            scopedSlots: { customRender: "slotpicBefor"}
           },
		   {
            title: '维护后照片',
            align:"center",
         dataIndex: 'picAfter',
         scopedSlots: { customRender: "slotpicAfter"}
           },
          {
            title: '操作人',
            align:"center",
            dataIndex: 'optor'
          },
          {
            title: '操作',
            dataIndex: 'action',
            align:"center",
            scopedSlots: { customRender: 'action' },
          }
        ],
		url: {
          list: "/fgfws-factor-module/qxStationMaintenance/qxStationMaintenance/list",
          delete: "/fgfws-factor-module/qxStationMaintenance/qxStationMaintenance/delete",
          deleteBatch: "/fgfws-factor-module/qxStationMaintenance/qxStationMaintenance/deleteBatch",
          exportXlsUrl: "fgfws-factor-module/qxStationMaintenance/qxStationMaintenance/exportXls",
          importExcelUrl: "fgfws-factor-module/qxStationMaintenance/qxStationMaintenance/importExcel",
       },
    }
  },
    created() {
      this.getStationList()
    },
    computed: {
    importExcelUrl: function(){
      return `${window._CONFIG['domianURL']}/${this.url.importExcelUrl}`;
    }
  },
    methods: {
      searchResets() {
        this.queryParam.sysOrgCode = null
        this.queryParam.stationName = null
        this.queryParam.parupTime = null
        this.searchReset()
      },
      mapHandleCancel() {
        this.mapVisible = false
      },
      changeMap() {
        this.mapVisible = false
      },
      //图片预览
      setImgshow(t) {
        this.imgShows = true
        this.imgArray = typeof t === 'string' ? t.split(',').map(url => url.trim()) : t;
        this.currentImgIndex = 0 // Current image index
        this.currentImg = this.imgArray[this.currentImgIndex]
        // console.log(this.imgArray)
        console.log(this.currentImg)
      },
      nextImage() {
        this.currentImgIndex = (this.currentImgIndex + 1) % this.imgArray.length;
        this.currentImg = this.imgArray[this.currentImgIndex]
      },
      prevImage() {
        this.currentImgIndex = (this.currentImgIndex - 1 + this.imgArray.length) % this.imgArray.length;
        this.currentImg = this.imgArray[this.currentImgIndex]
      },
      showLocation(record) {
        this.centers = [record.stationY, record.stationX];
        this.mapVisible = true
      },
      getbool(list){
        let json1={
          'rect': 1,
          icount:0
        }
        for (const item of list) {
          if (item == '0'){
            json1.rect= 0
            json1.icount ++
          }
        }
        return json1
      },
      //获得总体情况
      getAllstatus(rec){
        // console.log('status'+rec.b1aStation,rec.b2aMeteoro,rec.b3aPheno,rec.b4aEnv,rec.b1aStation)
        let statusJson = this.getbool([rec.b1aStation,rec.b2aMeteoro,rec.b3aPheno,rec.b4aEnv,rec.b1aStation])
        var json1={}
        json1.status = statusJson.rect
        json1.count = statusJson.icount
        json1.b1a = rec.b1aStation
        json1.b2a = rec.b2aMeteoro
        json1.b3a = rec.b3aPheno
        json1.b4a = rec.b4aEnv
        json1.b5a = rec.b1aStation
        // console.log(JSON.stringify(json1))
        return json1
      },
      statusTag(ball) {
        return {
          color: ball === 1 ? 'green' : 'red',
          text: ball === 1 ? '正常' : '异常'
        }
      },
      getAreaByStaid(staid){
        let item =  this.stationList.filter(item => item.stationId === staid) // 查找id为2的元素
        // console.log('area',item)
        return item[0].county
      },
      getStationList(){
        getAction('/fgfws-factor-module/txStation/txStation/getStationStatus').then(res => {
          if (res.success) {
            //console.log(res)
            //console.log('数据变化'+JSON.stringify(res.result))
            this.stationList = res.result
            // this.stationList.forEach(function (item,index) {
            //   // 遍历数组，对每个元素进行操作
            //   console.log('item'+index+':'+JSON.stringify(item))
            // });
          }
        })
      },
    }
  }
</script>
<style scoped>

  @import '~@assets/less/common.less';
  .thumbnail {
    width: 100px;
    height: 100px;
    object-fit: cover;
    margin-right: 10px;
    cursor: pointer;
    border: 1px solid #ddd;
  }

  .preview-container {
    position: relative;
    text-align: center;
  }

  .preview-image {
    max-width: 100%;
    max-height: 70vh;
    display: block;
    margin: 0 auto;
  }

  .nav-arrow {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    font-size: 24px;
    color: white;
    background: rgba(0,0,0,0.5);
    padding: 10px;
    border-radius: 50%;
    cursor: pointer;
    z-index: 1000;
  }

  .left-arrow {
    left: 20px;
  }

  .right-arrow {
    right: 20px;
  }

  .image-counter {
    position: absolute;
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%);
    background: rgba(0,0,0,0.5);
    color: white;
    padding: 5px 15px;
    border-radius: 20px;
  }

  .containergzl {
    width: 100%;
    height: 100%;
  }
  .statusColor0{
    color: red;
  }
  .statusColor1{
    color: green;
  }
  .closebot{
    width: 25px;
    height: 40px;
    cursor:pointer
  }
  .tab-pointer{
    cursor:pointer
  }
</style>