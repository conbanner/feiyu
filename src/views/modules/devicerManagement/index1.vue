<template>
  <!--  气象监测站在线状态-->
  <div class="activity">
    <div  class="activity-padd">
      <deviceonline-stat ref="devonline" />

      <a-card style="width: 100%"  :bordered="false">
        <!-- 查询区域 -->
        <div class="table-page-search-wrapper">
          <a-form layout="inline" @keyup.enter.native="searchQuery">
            <a-row :gutter="24">
              <a-col :span="4">
                <a-form-item label="">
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
<!--                <a-form-item label="">-->
<!--                  <a-select v-model="queryParam.stationStatus" placeholder="是否在使用">-->
<!--                    <a-select-option value="">请选择</a-select-option>-->
<!--                    <a-select-option value="使用中">使用中</a-select-option>-->
<!--                    <a-select-option value="未使用">未使用</a-select-option>-->
<!--                  </a-select>-->
                <a-form-item label="数据来源">
                  <a-select v-model="tempDataSouce" @change="sourceChange">
<!--                    <a-select-option value="-1">全部</a-select-option>-->
<!--                    <a-select-option value="0">国家监测站</a-select-option>-->
                    <a-select-option value="11">林业监测站</a-select-option>
                    <a-select-option value="12">应急监测站</a-select-option>
<!--                    <a-select-option value="2">虚拟监测站</a-select-option>-->
                    <a-select-option value="3">智能终端</a-select-option>
                  </a-select>
                </a-form-item>
              </a-col>

              <a-col :md="4" :sm="8">
                <span style="float: left;overflow: hidden;" class="table-page-search-submitButtons">
                  <a-button type="primary" @click="searchQuery" icon="search">查询</a-button>
                  <a-button type="primary" @click="searchResets" icon="reload" style="margin-left: 8px">重置</a-button>
                </span>
              </a-col>
<!--              <a-col :md="4" :sm="8" style="width: 240px">-->
<!--                  <a-radio-group class="colorMulti" value="1" @change="gotoUrl">-->
<!--                    <a-radio-button value="1">气象模组</a-radio-button>-->
<!--                    <a-radio-button value="2">物候模组</a-radio-button>-->
<!--                  </a-radio-group>-->
<!--              </a-col>-->
<!--             <a-col :offset='12' :span='4' style="text-align:right">-->

<!--&lt;!&ndash;                <a-button @click="handleAdd" type="primary" icon="plus">新增</a-button>&ndash;&gt;-->
<!--              </a-col>-->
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
          <div class="ant-alert ant-alert-info" style="margin-bottom: 16px;display: none">
            <i class="anticon anticon-info-circle ant-alert-icon"></i> 已选择 <a style="font-weight: 600">{{
              selectedRowKeys.length }}</a>项
            <a style="margin-left: 24px" @click="onClearSelected">清空</a>
          </div>

          <a-table ref="table" size="middle" bordered rowKey="id" :columns="columns" :dataSource="dataSource"
                   :pagination="ipagination" :loading="loading" @change="handleTableChange">
            <!--        :rowSelection="{ selectedRowKeys: selectedRowKeys, onChange: onSelectChange }"-->


            <template slot="soltLnglat" slot-scope="text, record">
              {{ `${record.stationX} , ${record.stationY}` }}
            </template>
            <template slot="slotLocation" slot-scope="text, record">
              <img @click="showLocation(record)" class="closebot" src="./compoent/latlng.png" alt="" />
            </template>
            <template slot="SlotsOnlineWh" slot-scope="text, record">
<!--              <div v-if="record.stationKrwStatus"-->
<!--                   style="width:60px;color: #BFBFBF;border:1px solid #BFBFBF;border-radius:3px">{{ isOnlinWh(record) }}-->
<!--              </div>-->
              <div v-if="isOnlinWh(record)===1"
                   style="width:60px;color: #2D5BFF;border:1px solid #2D5BFF;border-radius:3px">在线中</div>
              <div v-else-if="isOnlinWh(record)===0"
                   style="width:60px;color: #BFBFBF;border:1px solid #BFBFBF;border-radius:3px">离线</div>
              <div v-else-if="isOnlinWh(record)==='正常'"
                   style="width:60px;color: #2D5BFF;border:1px solid #2D5BFF;border-radius:3px">正常</div>
              <div v-else-if="isOnlinWh(record)==='可疑'"
                   style="width:60px;color: #e7c72d;border:1px solid #e7c72d;border-radius:3px">可疑</div>
              <div v-else-if="isOnlinWh(record)==='未收到'"
                   style="width:60px;color: #BFBFBF;border:1px solid #BFBFBF;border-radius:3px">离线</div>
              <div v-else style="width:60px;color: #ff004d;border:1px solid #ff004d;border-radius:3px">{{ isOnlinWh(record) }}</div>
            </template>
            <template slot="SlotsOnline" slot-scope="text, record">
              <div v-if="isOnline(record)===1" style="width:60px;color: #2D5BFF;border:1px solid #2D5BFF;border-radius:3px">在线中</div>
              <div v-else-if="isOnline(record)===0" style="width:60px;color: #BFBFBF;border:1px solid #BFBFBF;border-radius:3px">离线</div>
              <div v-else>/</div>
            </template>
            <template slot="soltWeathertime" slot-scope="text, record">
              <div v-if="isOnlineWeather(record)===1" style="width:60px;color: #2D5BFF;border:1px solid #2D5BFF;border-radius:3px">正常</div>
              <div v-else-if="isOnlineWeather(record)===0" style="width:60px;color: #ff004d;border:1px solid #ff004d;border-radius:3px">故障</div>
              <div v-else>/</div>
            </template>
            <template slot="soltUptime" slot-scope="text, record">
              {{ formatDate(text) }}
            </template>

            <template slot="stationTemp1" slot-scope="text, record">
              <img :src="record.stationTemp1" width="67" alt="" :preview="record.id">
            </template>
            <span slot="action" slot-scope="text, record">
          <a @click="handleEdit(record)">编辑</a>
          <a-divider type="vertical" />
        </span>

          </a-table>
          <Map v-if="mapVisible" @changeMap='changeMap' :edit='false' :centerLatLng="centers"
               @mapHandleCancel='mapHandleCancel' :mapVisible='mapVisible' :special="3"></Map>
        </div>
        <!-- table区域-end -->

        <!-- 表单区域 -->
        <sysPosition-modal ref="modalForm" @ok="modalFormOk"></sysPosition-modal>
      </a-card>
    </div>
  </div>
</template>

<script>
import SysPositionModal from './modules/SysPositionModal'
import { JeecgListMixin } from '@/mixins/JeecgListMixin'
import JDictSelectTag from '@/components/dict/JDictSelectTag'
import deviceonlineStat from './compoent/onlinestat'
import { getAction } from '@/api/manage'
import Map from '@comp/mars-map/map.vue'

export default {
  name: 'SysPositionList',
  mixins: [JeecgListMixin],
  components: {
    SysPositionModal,
    JDictSelectTag,
    deviceonlineStat,
    Map
  },
  data() {
    return {
      tempDataSouce:'11',
      centers: [],
      mapVisible:false,
      datearr: [],
      description: '设备在线管理',
      // 表头
      columns: [
        {
          title: '#',
          show:false,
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
          title: '监测站编码',
          align: 'center',
          dataIndex: 'stationId'
        },
        {
          title: '所属区域',
          align: 'center',
          dataIndex: 'county'
        },
        {
          title: '乡镇',
          align: 'center',
          dataIndex: 'township'
        },

        // {
        //   title: '经纬度',
        //   align: 'center',
        //   width: 150,
        //   dataIndex: 'stationX',
        //   scopedSlots: { customRender: "soltLnglat" }
        // },
        {
          title: '设备位置',
          align: 'center',
          width: 90,
          dataIndex: 'location',
          scopedSlots: { customRender: "slotLocation" }
        },
        {
          title: '电量',
          align: 'center',
          width: 80,
          dataIndex: 'stationPower'
        },
        {
          title: '物候模组',
          align: 'center',
          width:100,
          dataIndex: 'onlineWh',
          scopedSlots: { customRender: "SlotsOnlineWh" }
        },
        {
          title: '气象模组',
          align: 'center',
          width:100,
          dataIndex: 'onlineQx',
          scopedSlots: { customRender: "SlotsOnline" }
        },
        {
          title: '传输状态',
          align: 'center',
          width: 100,
          dataIndex: 'weatherTime', scopedSlots: { customRender: "soltWeathertime" }
          //这里通过这个数据判断数据是否正常,数据时间是3小时以内
        },
        {
          title: '更新时间',//最后天气时间
          align: 'center',
          width: 120,
          dataIndex: 'weatherTime',
          scopedSlots: { customRender: "soltUptime" }
        },
        // {
        //   title: '最后上传时间',
        //   align: 'center',
        //   width: 120,
        //   dataIndex: 'lastUptime',
        //   scopedSlots: { customRender: "soltUptime" }
        // },
        {
          title: '操作',
          dataIndex: 'action',
          align: 'center',
          scopedSlots: { customRender: 'action' },
        }
      ],
      url: {
        // list: '/fgfws-factor-module/txStation/txStation/stationList',
        list: '/fgfws-factor-module/txStation/txStation/getStationStatus',
        delete: '/fgfws-factor-module/tedSystemNotice/tedSystemNotice/delete',
        deleteBatch: '/fgfws-factor-module/tedSystemNotice/tedSystemNotice/deleteBatch',
        exportXlsUrl: '/fgfws-factor-module/tedSystemNotice/tedSystemNotice/exportXls',
        importExcelUrl: 'fgfws-factor-module/tedSystemNotice/tedSystemNotice/importExcel',
      },
    }
  },
  methods: {
    sourceChange(val){
      this.queryParam.dataSource = val
      this.queryParam.realStationType = null
      if(val === "11"){
        this.queryParam.realStationType = "1" //林业
        this.queryParam.dataSource = '1'
        // console.log("林业")
      }
      if(val === "12"){
        this.queryParam.realStationType = "2" //应急
        this.queryParam.dataSource = '1'
        // console.log("应急")
      }
      // console.log("this.queryParam.dataSource"+this.queryParam.dataSource)
    },
    formatDate(timestamp) {
      console.log('时间戳'+timestamp)
      if(!timestamp){
        return "/"
      }
      if (!timestamp || isNaN(parseInt(timestamp))) {
        return '无效时间戳';
      }
      const date = new Date(parseInt(timestamp));
      // 手动增加 8 小时（转换为北京时间）
      date.setHours(date.getHours() + 8);
      const ret= date.toISOString()
        .replace('T', ' ')
        .slice(0, 19);
      console.log("time:"+ret)
      return ret
    },
    isOnlineWeather(record) {
      // console.log('位置:'+record.stationId.indexOf('HXJC')) 应急局监测站
      if(record.stationId.indexOf('HXJC')>0){
        if(record.stationTemp4==='正常'){
          return 1
        }else{
          return 0
        }
      }
      if(!record.weatherTime){
        return 0;
      }
      return this.timeComp(record.weatherTime)
    },
    isOnline(record) {
      // console.log('位置:'+record.stationId.indexOf('HXJC')) 应急局监测站
      if(record.stationId.indexOf('HXJC')>0){
        if(record.stationTemp1==='在线'){
          return 1
        }else{
          return 0
        }
      }
      if(!record.lastUptime){
         return 0;
      }
      return this.timeComp(record.lastUptime)

    },
    isOnlinWh(record)
    {
      // console.log('位置:'+record.stationId.indexOf('HXJC')) 应急局监测站
      if(record.stationId.indexOf('HXJC')>0){
        if(record.stationTemp1==='在线'){
          return 1
        }else{
          return 0
        }
      }
      //长春的设备,可燃物传感器状态（0正常 1可疑 2未收到传感器数据 3木棒损坏）
      if(record.stationKrwStatus>=0){
        console.log('station:'+record.stationName1+'krwStatus:'+record.stationKrwStatus)
        switch (record.stationKrwStatus){
          case 0: {return '正常'}
          case 1: {return '可疑'}
          case 2: {return '未收到'}
          case 3,4: {return '损坏'}
          default : {console.log('可燃物没有值,进入雨根判断')}
        }
      }
      //雨根设备
      if(!record.lastUptime){
        return 0;
      }
      if(record.stationFatherCity){
        return 0;
      }
      return  this.timeComp(record.lastUptime)
    },
    timeComp(targetTimeStr){
      const targetDate = targetTimeStr;
      const offtimes = 3 * 60 * 60 * 1000;  // 3小时的毫秒数
      return Math.abs(Date.now() - targetDate) < offtimes ? 1 : 0;
    },
    gotoUrl(e) {
      console.log('跳转到',e.target.value)
      switch (e.target.value) {
        case "1":{
          console.log("/yunweizx/realStation")
          this.$router.push({ path: "/yunweizx/realStation" }).catch(()=>{
            console.log('跳转页1出错,这个错误从哪里来的')
          })
          break;
        }
        case "2":{
          console.log("/devicerManagement")
          this.$router.push({ path: "/devicerManagement" }).catch(()=>{
            console.log('跳转页2出错,这个错误从哪里来的')
          })
          break;
        }
        default :
          console.log("没有跳转")
      }
    },
    mapHandleCancel() {
      this.mapVisible = false
    },
    changeMap() {
      this.mapVisible = false
    },
    showLocation(record) {
      this.centers = [record.stationY, record.stationX];
      this.mapVisible = true
    },
    handleDelete() {
      console.log('11111111')
    },
    addimg(item) {
      ///fgfws-factor-module/txStation/txStation/makeQrCode
      let param = {
        stationId: item.stationId
      }
      // //查看在线状态
      getAction('fgfws-factor-module/txStation/txStation/getStationOnline', param).then(res => {
        if (res.success) {
          console.log(res)
        } else {

        }
      })
      // getAction('fgfws-factor-module/txStation/txStation/makeQrCode', param).then(res => {
      //   if (res.success) {
      //     alert('生成成功');
      //     this.searchReset()
      //   } else {
      //
      //   }
      // })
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
        const link = document.createElement("a");
        link.href = base64;
        link.download = name;
        link.click();
      });
    },

    //下载图片
    donlod(record) {
      this.handleDowondImg(record.qrCode, record.stationName1)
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
  },
  computed: {
    importExcelUrl: function () {
      return `${window._CONFIG['domianURL']}/${this.url.importExcelUrl}`
    }
  }
}
</script>
<style lang="less" scoped>
@import '~@assets/less/common.less';
.colorMulti{
  display: flex;
  justify-content: space-evenly;
  ::v-deep{
    .ant-radio-button-wrapper-checked{
      border: 1px solid #0052D9;
    }
  }
}
.closebot{
  cursor:pointer
}
.activity {
  display: flex;
  padding: 13px 13px;
  justify-content: space-between;
  &-padd {
    width: 98%;
    // display: flex;
    // justify-content: space-between;
  }

}
.change-content {
  margin-top: 16px;
}
.btn-gray {
  background-color: #262f3e;
  border-color: #262f3e;
  color: #fff;
}
.btn-primary {
  background-color: #0052d9;
  border-color: #0052d9;
  color: #fff;
}
</style>