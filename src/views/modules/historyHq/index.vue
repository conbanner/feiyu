<template>
    <a-card :bordered="false">
        <!-- 查询区域 -->
        <div class="table-page-search-wrapper">
            <a-form layout="inline" @keyup.enter.native="searchQuery">
                <a-row :gutter="24">
                    <a-col :xl="6" :lg="7" :md="8" :sm="24">
                        <a-form-item label="所属部门">
                            <j-select-depart
                                    customReturnField="orgCode"
                                    placeholder="请选择所属部门"
                                    v-model="queryParam.sysOrgCode"
                            />
                        </a-form-item>
                    </a-col>
                    <a-col :xl="4" :lg="7" :md="8" :sm="24">
                        <a-form-item label="报警设备">
                            <j-input placeholder="请输入报警设备名称" v-model="queryParam.deviceName"></j-input>
                        </a-form-item>
                    </a-col>
                    <a-col :xl="7" :lg="11" :md="12" :sm="24">
                        <a-form-item label="日期">
                            <j-date
                                    :show-time="{ defaultValue: moment('00:00:00', 'HH:mm:ss') }"
                                    dateFormat="YYYY-MM-DD HH:mm:ss"
                                    placeholder="请选择开始日期"
                                    class="query-group-cust"
                                    v-model="queryParam.createTime_begin"
                            ></j-date>
                            <span class="query-group-split-cust"></span>
                            <j-date
                                    :show-time="{ defaultValue: moment('23:59:59', 'HH:mm:ss') }"
                                    dateFormat="YYYY-MM-DD HH:mm:ss"
                                    placeholder="请选择结束日期"
                                    class="query-group-cust"
                                    v-model="queryParam.createTime_end"
                            ></j-date>
                        </a-form-item>
                    </a-col>

                    <a-col :xl="4" :lg="7" :md="8" :sm="24">
                        <span style="float: left; overflow: hidden" class="table-page-search-submitButtons">
                          <a-button type="primary" @click="searchQuerys" icon="search">查询</a-button>
                          <a-button type="primary" @click="searchResets" icon="reload" style="margin-left: 8px">重置</a-button>
                        </span>
                    </a-col>
                </a-row>
            </a-form>
        </div>
        <!-- 查询区域-END -->

        <!-- 操作按钮区域 -->
        <div class="table-operator">
            <!-- <a-button @click="handleAdd" type="primary" icon="plus">新增</a-button> -->
            <div>
                <!-- <a-button type="primary" icon="download" @click="handleExportXls('报警管理')">导出</a-button> -->
                <!-- <a-dropdown v-if="selectedRowKeys.length > 0">
                  <a-menu slot="overlay">
                    <a-menu-item key="1" @click="batchDel">
                      <a-icon type="delete" />
                      删除
                    </a-menu-item>
                  </a-menu>
                  <a-button style="margin-left: 8px">
                    批量操作
                    <a-icon type="down" />
                  </a-button>
                </a-dropdown> -->
            </div>


            <!-- <a-upload name="file" :showUploadList="false" :multiple="false" :headers="tokenHeader" :action="importExcelUrl" @change="handleImportExcel">
                    <a-button type="primary" icon="import">导入</a-button>
                  </a-upload> -->
            <!-- 高级查询区域 -->
            <!-- <j-super-query :fieldList="superFieldList" ref="superQueryModal" @handleSuperQuery="handleSuperQuery"></j-super-query> -->
        </div>

        <!-- table区域-begin -->
        <div>
            <div class="ant-alert ant-alert-info" style="margin-bottom: 16px">
                <i class="anticon anticon-info-circle ant-alert-icon"></i> 已选择
                <a style="font-weight: 600">{{ selectedRowKeys.length }}</a
                >项
                <a style="margin-left: 24px" @click="onClearSelected">清空</a>
            </div>

            <a-table
                    ref="table"
                    size="middle"
                    :scroll="{ x: true }"
                    bordered
                    rowKey="id"
                    :columns="columns"
                    :dataSource="dataSource"
                    :pagination="ipagination"
                    :loading="loading"
                    :rowSelection="{ selectedRowKeys: selectedRowKeys, onChange: onSelectChange }"
                    class="j-table-force-nowrap"
                    @change="handleTableChange"
            >
                <template slot="htmlSlot" slot-scope="text">
                    <div v-html="text"></div>
                </template>
                <template slot="ishuoq" slot-scope="text, record">
                    <span>{{ record.status == 7 ? '是' : '否' }}</span>
                </template>
                <template slot="isinvolve" slot-scope="text, record">
                    <span>{{ record.involve == 1 ? '是' : '否' }}</span>
                </template>
                <template slot="colorDisposalStatus" slot-scope="text">
          <span :class="text == '处置中' ? 'yel' : text == '未处置' ? 'gre' : text == '已处置' ? 'red' : ''">{{
            text
          }}</span>
                </template>
                <template slot="alarmLnglat" slot-scope="text, record">
                    <img style="cursor: pointer" @click="showLocation(record)" src="./img/locationicon.svg" alt="" />
                </template>
                <template slot="alarmVideos" slot-scope="text, record">
          <span @click="openLayer(record)" style="cursor: pointer">
            <img src="./img/shiping.svg" alt />
          </span>
                </template>
                <template slot="imgSlot" slot-scope="text, record">
                    <span v-if="!text" style="font-size: 12px; font-style: italic">无图片</span>
                    <img
                            v-else
                            :src="getImgView(handleRequestUrl(text))"
                            :preview="record.id"
                            height="25px"
                            alt=""
                            style="max-width: 80px; font-size: 12px; font-style: italic"
                    />
                </template>
                <template slot="fileSlot" slot-scope="text">
                    <span v-if="!text" style="font-size: 12px; font-style: italic">无文件</span>
                    <a-button v-else :ghost="true" type="primary" icon="download" size="small" @click="downloadFile(text)">
                        下载
                    </a-button>
                </template>

                <span slot="action" slot-scope="text, record">

          <!-- <a @click="backVideo(record)">回放下载</a>
          <a-divider type="vertical" /> -->
          <a @click="handleDetail(record)">详情</a>
<!--          <a-divider type="vertical" />-->
<!--          <a-popconfirm title="确定删除吗?" @confirm="() => handleDelete(record.id)">-->
<!--            <a>删除</a>-->
<!--          </a-popconfirm>-->
        </span>
            </a-table>
        </div>
        <Map :centerLatLng="centerLatLng" v-if="mapVisible" @changeMap="changeMap"></Map>
        <pa-fire-modal ref="modalForm" @ok="modalFormOk"></pa-fire-modal>
        <!-- <Dingwei ref="Dingwei"></Dingwei> -->
        <a-modal :footer="null" v-model="visibleVideo" title="视频" @ok="hideModal" @cancel="closemo">
            <div class="videop">
                <div v-if="(activeAlarmData.videoStartTime && activeAlarmData.videoEndTime)" id="htalarm" style="width: 100%; height: 300px"></div>
                <video v-else class="allstys" :src="urlVideo" :controls="true"></video>
                <div v-if="activeAlarmData.videoStartTime && activeAlarmData.videoEndTime" class="luzhitit">
                    <div class="luzhitit-l">
                        <div class="cirs">
                            <a-radio-group @change="alarmVideochange" v-model="activeAlarmData.alarmType" size="small">
                                <a-radio value="0"> 可见光 </a-radio>
                                <a-radio value="1"> 热成像 </a-radio>
                            </a-radio-group>
                        </div>
                        <span>
              录制时长：{{ activeAlarmData | compuSeconds }}秒
            </span>
                    </div>
                </div>
            </div>
        </a-modal>
    </a-card>
</template>

<script>
  import '@/assets/less/TableExpand.less'
  import { mixinDevice } from '@/utils/mixin'
  import { JeecgListMixin } from '@/mixins/JeecgListMixin'
  import PaFireModal from './modules/PaFireModal'
  import { getAction, downFile } from '@/api/manage'
  import Vue from 'vue'
  import Map from './map/map.vue'
  import { ACCESS_TOKEN, TENANT_ID, USER_INFO } from '@/store/mutation-types'
  import { filterDictTextByCache } from '@/components/dict/JDictSelectUtil'
  // import Dingwei from './dingwei/fillStateModal.vue'
  import moment from 'moment'
  import JSelectMultiple from '@/components/jeecg/JSelectMultiple'
  export default {
    name: 'PaFireList',
    mixins: [JeecgListMixin, mixinDevice],
    components: {
      JSelectMultiple,
      // Dingwei,
      PaFireModal,
      Map,
    },
    data() {
      return {
        disableMixinCreated:true,
        activeAlarmData: {},
        wasmplayer: null,
        allObj: {},
        labelData: [],
        urlVideo: '',
        visibleVideo: false,
        centerLatLng: [],
        mapVisible: false,
        alarmSources: [],
        description: 'pa_fire管理页面',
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
            title: '报警时间',
            align: 'center',
            dataIndex: 'createTime',
          },
          {
            title: '报警设备',
            align: 'center',
            dataIndex: 'deviceName',
          },
          {
            title: '报警来源',
            align: 'center',
            dataIndex: 'alarmName',
          },
          {
            title: '报警位置',
            align: 'center',
            dataIndex: 'address',
          },
          {
            title: '报警截图',
            align: 'center',
            dataIndex: 'img',
            scopedSlots: { customRender: 'imgSlot' },
          },
          {
            title: '短视频回放',
            align: 'center',
            dataIndex: 'alarmVideo',
            scopedSlots: { customRender: 'alarmVideos' },
          },
          {
            title: '坐标',
            align: 'center',
            scopedSlots: { customRender: 'alarmLnglat' },
          },
          {
            title: '处置标签',
            align: 'center',
            dataIndex: 'labelName',
          },
          {
            title: '操作',
            dataIndex: 'action',
            align: 'center',
            fixed: 'right',
            width: 147,
            scopedSlots: { customRender: 'action' },
          },
        ],
        url: {
          list: '/fgfws-factor-module/pa/fireAlarm/fireAlarm/pageList?column=createTime&order=desc',
          delete: '/ffw-patorl-alarm/pa/fireAlarm/fireAlarm/delete',
          deleteBatch: '/ffw-patorl-alarm/pa/fireAlarm/fireAlarm/deleteBatch',
          exportXlsUrl: '/ffw-patorl-alarm/pa/fireAlarm/fireAlarm/exportXls',
          importExcelUrl: 'ffw-patorl-alarm/pa/fireAlarm/fireAlarm/exportXls',
        },
        dictOptions: {},
        superFieldList: [],
      }
    },
    created() {
      //const oneMonthAgo =
      // this.$set(this.queryParam,'createTime_begin',moment().subtract(1, 'months').format('YYYY-MM-DD') + ' 00:00:00')
      // this.$set(this.queryParam,'createTime_end',(new Date()).format('yyyy-MM-dd')+' 23:59:59')
      this.$set(this.queryParam,'createTime_begin',(new Date()).format('yyyy-MM-dd')+' 00:00:00')
      this.$set(this.queryParam,'createTime_end',(new Date()).format('yyyy-MM-dd')+' 23:59:59')
      this.$set(this.queryParam,'status',7)
      this.$set(this.queryParam,'involve',1)
      this.loadData(1)
      this.getSuperFieldList()
    },
    computed: {
      importExcelUrl: function () {
        return `${window._CONFIG['domianURL']}/${this.url.importExcelUrl}`
      },
    },
    filters: {
      compuSeconds(obj) {
        if (obj.videoStartTime && obj.videoEndTime) {
          const startTime = new Date(obj.videoStartTime)
          const endTime = new Date(obj.videoEndTime)
          const timeDiff = Math.abs(endTime.getTime() - startTime.getTime())
          const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000)
          return seconds
        }
      },
    },
    methods: {
      searchResets(){
        let par = {
          createTime_begin:this.$set(this.queryParam,'createTime_begin',(new Date()).format('yyyy-MM-dd')+' 00:00:00'),
          //createTime_begin:moment().subtract(1, 'months').format('YYYY-MM-DD') + ' 00:00:00',
          createTime_end:(new Date()).format('yyyy-MM-dd') +' 23:59:59',
          involve:1,
          status:7
        }
        this.searchReset(2,par)
      },
      async backVideo(obj) {
        let prams = {
          id: obj.id,
        }
        if (obj.videoStartTime && obj.videoEndTime) {
          let par = {
            alarmType: obj.alarmType,
            deviceId: obj.source,
            beginTime: new Date(obj.videoStartTime).toISOString(),
            endTime: new Date(obj.videoEndTime).toISOString(),
          }
          let res = await getAction('/ffw-module-device/tedDeviceOperate/tedDeviceOperate/devicePlayback', par)
          if (res.data) {
            let url = res.data.url ? res.data.url : ''
            if (url != '') {
              prams.url = url
            }
          }
          this.getVideo(prams, obj.deviceName)
        } else {
          this.getVideo(prams, obj.deviceName)
        }
      },
      //根据报警ID查询视频
      getVideo(obj, deviceName) {
        downFile('/ffw-patorl-alarm/pa/fireAlarm/fireAlarm/videoStream', obj).then((data) => {
          let url = window.URL.createObjectURL(new Blob([data]))
          let link = document.createElement('a')
          link.style.display = 'none'
          link.href = url
          let name = obj.url ? `${deviceName}.flv` : `${deviceName}.mp4`
          link.setAttribute('download', name)
          document.body.appendChild(link)
          link.click()
          document.body.removeChild(link) //下载完成移除元素
          window.URL.revokeObjectURL(url) //释放掉blob对象
        })
      },
      searchQuerys() {
        this.searchQuery()
        // this.getData()
      },
      getData() {
        getAction('/ffw-office/cockpit/cockpit/disposeDto', { sysOrgCode: Vue.ls.get(USER_INFO).orgCode }).then((res) => {
          this.allObj = res.result
        })
      },
      moment,
      openDingwei(record) {
        this.$refs.Dingwei.add(record)
      },
      async getBiaoqian() {
        let { result } = await getAction('/ffw-patorl-alarm/paLabelType/paLabelType/list', {
          switchOn: 'Y',
          pageSize: 1000,
        })
        // console.log(result)
        this.labelData = result.records
      },
      async alarmVideochange(val){
        let flag = val.target.value
        let urlvideo
        let par = {
          alarmType: flag*1,
          deviceId: this.activeAlarmData.source,
          beginTime: new Date(this.activeAlarmData.videoStartTime).toISOString(),
          endTime: new Date(this.activeAlarmData.videoEndTime).toISOString(),
        }
        let res = await getAction('/ffw-module-device/tedDeviceOperate/tedDeviceOperate/devicePlayback', par)
        if (res.data) {
          urlvideo = await this.handleRequestUrl(res.data.url ? res.data.url : urlvideo)
        } else {
          urlvideo = await this.handleRequestUrl(urlvideo)
        }
        if (urlvideo) {
        } else {
          urlvideo = ''
        }
        if (this.wasmplayer) {
          this.wasmplayer.destroy()
          this.wasmplayer = null
        }
        this.wasmplayer = new WasmPlayer(null, 'htalarm')
        this.wasmplayer.play(urlvideo, 1)
      },
      async openLayer(obj) {
        this.activeAlarmData = JSON.parse(JSON.stringify(obj))
        if (obj.videoStartTime && obj.videoEndTime) {
          var urls = ''
          let par = {
            sysOrgCode:obj.sysOrgCode,
            alarmType: obj.alarmType,
            deviceId: obj.source,
            beginTime: new Date(obj.videoStartTime).toISOString(),
            endTime: new Date(obj.videoEndTime).toISOString(),
          }
          let res = await getAction('/fgfws-factor-module/pa/fireAlarm/fireAlarm/replayVideo', par)
          if (res.result) {
            urls = await this.handleRequestUrl(res.result.url ? res.result.url : obj.fireVideo)
          } else {
            urls = await this.handleRequestUrl(obj.fireVideo)
          }
        } else {
          urls = await this.handleRequestUrl(obj.fireVideo)
        }

        if (urls) {
          this.urlVideo = urls
        } else {
          this.urlVideo = ''
        }
        this.visibleVideo = true
        this.$nextTick(() => {
          if (this.urlVideo.indexOf('flv') >= 0) {
            if (this.wasmplayer) {
              this.wasmplayer.destroy()
              this.wasmplayer = null
            }
            this.wasmplayer = new WasmPlayer(null, 'htalarm')
            this.wasmplayer.play(this.urlVideo, 1)
          }else{
            if(obj.videoStartTime&&obj.videoEndTime){
              this.wasmplayer = new WasmPlayer(null, 'htalarm')
            }
          }
        })
      },
      closemo() {
        this.urlVideo = ''
        if (this.wasmplayer) {
          this.wasmplayer.destroy()
          this.wasmplayer = null
        }
        this.visibleVideo = false
      },
      hideModal() {
        this.visibleVideo = false
      },
      changeMap() {
        this.mapVisible = false
      },
      showLocation(record) {
        this.centerLatLng = [record.lat, record.lng]
        this.mapVisible = true
      },
      getAlarmSources() {
        let par = {
          sysOrgCode: Vue.ls.get(USER_INFO).orgCode,
        }
        getAction('/ffw-patorl-alarm/pa/fireAlarm/fireAlarm/typeList', par).then((res) => {
          this.alarmSources = res.result
        })
      },
      initDictConfig() {},
      getSuperFieldList() {
        let fieldList = []
        fieldList.push({
          type: 'string',
          value: 'alarmType',
          text: '类型(0可见光报警、1热成像报警、2小程序群众报警、3电话报警、4观察报警、11病虫害情、12侵占林地、13盗伐滥伐、14盗捕滥猎、15其他)',
          dictCode: '',
        })
        fieldList.push({
          type: 'string',
          value: 'alarmName',
          text: '0云台报警（AI算法）、1智能卡口报警、2林下监测报警、3无人机报警、4卫星遥感报警;5110/119电话报警，6巡护报警',
          dictCode: '',
        })
        fieldList.push({ type: 'string', value: 'deviceName', text: '设备名称', dictCode: '' })
        fieldList.push({
          type: 'string',
          value: 'status',
          text: '火情状态(0未核实、1误报、2屏蔽、3火情、-1完成)',
          dictCode: '',
        })
        fieldList.push({ type: 'sel_depart', value: 'sysOrgCode', text: '所属部门' })
        fieldList.push({ type: 'string', value: 'img', text: '预警截图', dictCode: '' })
        fieldList.push({ type: 'double', value: 'lng', text: '经度', dictCode: '' })
        fieldList.push({ type: 'double', value: 'lat', text: '纬度', dictCode: '' })
        fieldList.push({ type: 'string', value: 'address', text: '小地名', dictCode: '' })
        fieldList.push({
          type: 'string',
          value: 'alarmSubType',
          text: '报警类型(0可见光报警、1热成像报警、2小程序群众报警、3电话报警、4观察报警、5APP报警)',
          dictCode: '',
        })
        fieldList.push({ type: 'string', value: 'des', text: 'des', dictCode: '' })
        fieldList.push({ type: 'string', value: 'labelName', text: 'labelName', dictCode: '' })
        fieldList.push({ type: 'string', value: 'disposalStatus', text: '未处置 已处置 处置中', dictCode: '' })
        this.superFieldList = fieldList
      },
    },
  }
</script>
<style scoped lang='less'>
    @import '~@assets/less/common.less';
    .videop {
        position: relative;
        width: 100%;
        .luzhitit {
            display: none;
            width: 100%;
            height: 24px;
            background: rgba(0, 0, 0, 0.45);
            position: absolute;
            top: -1px;
            left: 0;
            color: white;
            z-index: 2;
            padding: 0 8px;
            &-l {
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
            .cirs {
                ::v-deep{
                    .ant-radio-group{
                        display: flex;
                        align-items: center;
                    }
                    .ant-radio-wrapper{
                        color: white;
                        display: flex;
                        align-items: center;
                    }
                }
            }
        }
        &:hover{
            .luzhitit{
                display: block;
            }
        }
    }
    .allstys {
        width: 100%;
        height: 400px;
    }

    .yel {
        color: #ff7600;
    }

    .gre {
        color: #41c542;
    }

    .red {
        color: #ff3209;
    }

    .table-operator {
        display: flex;
        justify-content: space-between;
    }

    .totalshow {
        display: flex;

        > span {
            margin: 0 10px;
            color: #ff3209;
        }
    }
</style>
