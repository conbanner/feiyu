<template>
  <div>
    <div class="meteorological">
            <div class="filterDiv">
                <div class="date-buttons">
                    <a-button @click="selectDateRange('today')" :type="currentRange === 'today' ? 'primary' : 'default'">今日</a-button>
                     <a-button @click="selectDateRange('yesterday')" :type="currentRange === 'yesterday' ? 'primary' : 'default'">昨日</a-button>
                     <a-button @click="selectDateRange('week')" :type="currentRange === 'week' ? 'primary' : 'default'">本周</a-button>
                    <a-button @click="selectDateRange('month')" :type="currentRange === 'month' ? 'primary' : 'default'">本月</a-button>
                </div>
                <a-button type="primary" style="margin-left: 6px" @click="chartSearch">查询</a-button>
                <a-button type="primary" @click="chartReset" style="margin-left: 6px" class="btn-gray">重置</a-button>
            </div>           
            <div class="bingChart">
                <!-- 第一个图：竖向柱状图 -->
                <div class="bingChart-l">
                    <div class="bingChart-l-top">
                        <div>
                            <span class="chart-name">处置标签数量统计</span>
                            <span style="color: rgb(22, 107, 234)" class="chart-time">{{ rangeTextMap[currentRange] }}</span>
                        </div>
                    </div>
                    <div class="bingChart-l-content">
                        <czbqsltj :data="regionData" idnum="regions1"></czbqsltj>
                    </div>
                </div>
                <!-- 第二个图：圆角环形图 -->
                <div class="bingChart-c">
                    <div class="bingChart-l-top">
                        <div>
                            <span class="chart-name">报警数量占比统计</span>
                            <span style="color: rgb(22, 107, 234)" class="chart-time">{{ rangeTextMap[currentRange] }}</span>
                        </div>
                    </div>
                    <div class="bingChart-l-content">
                        <bjslzb :data="yearData" idnum="years1" :radius="['40%', '70%']"></bjslzb>
                    </div>
                </div>
                <!-- 第三个图：横向柱状图 -->
                <div class="bingChart-r">
                    <div class="bingChart-l-top">
                        <div>
                            <span class="chart-name">重庆区县报警排名</span>
                            <span style="color: rgb(22, 107, 234)" class="chart-time">{{ rangeTextMap[currentRange] }}</span>
                        </div>
                    </div>
                    <div class="bingChart-l-content">
                        <cqqxbjpm :data="areaData" idnum="areas1"></cqqxbjpm>
                    </div>
                </div>
            </div>
        </div>

    <div style="padding: 0 10px 10px 10px;">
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
                    <!--          <a-col :xl="8" :lg="11" :md="12" :sm="24">-->
                    <!--            <a-form-item label="报警时间">-->
                    <!--              <j-date dateFormat='YYYY-MM-DD HH:mm:ss' placeholder="请选择开始日期" class="query-group-cust" v-model="queryParam.createTime_begin"></j-date>-->
                    <!--              <span class="query-group-split-cust"></span>-->
                    <!--              <j-date dateFormat='YYYY-MM-DD HH:mm:ss' placeholder="请选择结束日期" class="query-group-cust" v-model="queryParam.createTime_end"></j-date>-->
                    <!--            </a-form-item>-->
                    <!--          </a-col>-->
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
                    <template v-if="toggleSearchStatus">
                        <!-- <a-col :xl="6" :lg="7" :md="8" :sm="24">
                          <a-form-item label="报警来源">
                            <a-select placeholder="请选择报警来源" v-model="queryParam.alarmName">
                              <a-select-option v-for="(item, index) in alarmSources" :key="index" :value="item.alarmName"
                                >{{ item.alarmName }}
                              </a-select-option>
                            </a-select>
                          </a-form-item>
                        </a-col> -->


                        <!-- <a-col :xl="6" :lg="7" :md="8" :sm="24">
                          <a-form-item label="标签">
                            <JSelectMultiple :options="labelData" v-model="queryParam.labelNames" placeholder="请选择标签"></JSelectMultiple>
                          </a-form-item>
                        </a-col> -->
                        <a-col :xl="6" :lg="7" :md="8" :sm="24">
                            <a-form-item label="是否火情">
                                <a-select placeholder="请选择" v-model="queryParam.status">
                                    <a-select-option value="7">是</a-select-option>
                                    <a-select-option value="3">否</a-select-option>
                                </a-select>
                            </a-form-item>
                        </a-col>
                        <a-col :xl="6" :lg="7" :md="8" :sm="24">
                            <a-form-item label="是否涉林">
                                <a-select placeholder="请选择" v-model="queryParam.involve">
                                    <a-select-option value="1">是</a-select-option>
                                    <a-select-option value="0">否</a-select-option>
                                </a-select>
                            </a-form-item>
                        </a-col>


                    </template>
                    <a-col :xl="4" :lg="7" :md="8" :sm="24">
            <span style="float: left; overflow: hidden" class="table-page-search-submitButtons">
              <a-button type="primary" @click="searchQuerys" icon="search">查询</a-button>
              <a-button type="primary" @click="searchResets" icon="reload" style="margin-left: 8px">重置</a-button>
              <a @click="handleToggleSearch" style="margin-left: 8px">
                {{ toggleSearchStatus ? '收起' : '展开' }}
                <a-icon :type="toggleSearchStatus ? 'up' : 'down'" />
              </a>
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
                    <!-- <a-dropdown>
                                <a class="ant-dropdown-link">更多 <a-icon type="down" /></a>
                                <a-menu slot="overlay">
                                  <a-menu-item>

                                  </a-menu-item>
                                  <a-menu-item>
                                    <a-popconfirm title="确定删除吗?" @confirm="() => handleDelete(record.id)">
                                      <a>删除</a>
                                    </a-popconfirm>
                                  </a-menu-item>
                                </a-menu>
                              </a-dropdown> -->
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
    </div>
  </div>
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
  import bjslzb from './chart/bjslzb.vue'
  import cqqxbjpm from './chart/cqqxbjpm.vue'
  import czbqsltj from './chart/czbqsltj.vue'
  export default {
    name: 'PaFireList',
    mixins: [JeecgListMixin, mixinDevice],
    components: {
      JSelectMultiple,
      // Dingwei,
      PaFireModal,
      Map,
      bjslzb,
      cqqxbjpm,
      czbqsltj,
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
          // 图表相关数据
        regionData: [], // 处置标签数量统计
        yearData: [],   // 报警数量占比统计
        areaData: [],   // 重庆区县报警排名
        currentRange: 'yesterday', // 默认选中昨日
        rangeTextMap: {
          'today': '今日',
          'yesterday': '昨日',
          'week': '本周',
          'month': '本月'
        },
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
            title: '是否为上报火情',
            align: 'center',
            dataIndex: 'status',
            scopedSlots: { customRender: 'ishuoq' },
          },
          {
            title: '是否涉林',
            align: 'center',
            dataIndex: 'involve',
            scopedSlots: { customRender: 'isinvolve' },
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
      // 初始化日期范围
      this.selectDateRange('today');
      this.setTableDate('today');

      this.$set(this.queryParam,'createTime_begin',(new Date()).format('yyyy-MM-dd')+' 00:00:00')
      this.$set(this.queryParam,'createTime_end',(new Date()).format('yyyy-MM-dd')+' 23:59:59')
      this.loadData(1)
      // this.getData()
      // this.getBiaoqian()
      // this.getAlarmSources()
      this.getSuperFieldList()
       // 初始化图表数据
      this.loadChartData(); 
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
    activated() {
    // 组件从缓存中激活时，强制重新加载图表数据
    this.loadChartData();
  },
    methods: {
      // 选择日期范围（仅设置dateType参数）
      selectDateRange(rangeType) {
        this.currentRange = rangeType;
      },
      
      // 设置表格日期范围（保持原有逻辑）
      setTableDate(rangeType) {
        const now = moment();
        let start, end;
        switch(rangeType) {
          case 'today':
            start = now.startOf('day').format('yyyy-MM-dd HH:mm:ss');
            end = now.endOf('day').format('yyyy-MM-dd HH:mm:ss');
            break;
          case 'yesterday':
            // 注意：now.subtract(1, 'day') 会修改 now 对象，建议使用 clone
            const yesterday = now.clone().subtract(1, 'day'); 
            start = yesterday.startOf('day').format('yyyy-MM-dd HH:mm:ss');
            end = yesterday.endOf('day').format('yyyy-MM-dd HH:mm:ss');
            break;
          case 'week':
            // 明确本周起始（如按周一作为起始，可根据业务调整）
            const weekStart = now.clone().startOf('week').add(1, 'day'); 
            start = weekStart.startOf('day').format('yyyy-MM-dd HH:mm:ss');
            end = now.endOf('day').format('yyyy-MM-dd HH:mm:ss');
            break;
          case 'month':
            start = now.startOf('month').format('yyyy-MM-dd HH:mm:ss');
            end = now.endOf('day').format('yyyy-MM-dd HH:mm:ss');
            break;
        }
        console.log('当前时间范围：', rangeType, '，start：', start, '，end：', end); 
        this.queryParam.createTime_begin = start;
        this.queryParam.createTime_end = end;
      },
      
      // 图表查询
      chartSearch() {
        this.loadChartData();
      },
      
      // 图表重置（恢复默认昨日）
      chartReset() {
        this.selectDateRange('today');
        this.loadChartData();
      },
      
      // 加载图表数据（核心修改：调用新接口）
     // 在loadChartData方法中修改接口路径
// 在loadChartData方法中修改接口路径和数据处理逻辑
loadChartData() {
  const params = {
    dateType: this.currentRange,
    sysOrgCode: Vue.ls.get(USER_INFO).orgCode
  };
  console.log('传递给图表接口的参数：', params); 
  getAction('http://58.144.147.215:90/wxapi/fgfws-factor-module/pa/fireAlarm/fireAlarm/statMultiType', params)
    .then((res) => {
      console.log('接口原始返回：', res);
      if (res.success) {
        const data = res.result || {};
        // 处理处置标签数量统计数据（竖向柱状图）
        this.regionData = (data.labelNumStat || []).map((item, index) => ({
          name: item.key,
          value: Number(item.value) || 0, // 确保为数字，处理可能的空值
          color: this.getColorByIndex(index)
        }));

       // 2. 报警数量占比统计（环形图，修正为y字段，保留百分比数值）
        this.yearData = (data.labelRatioStat || []).map((item, index) => {
          // 提取百分比数值（如"34.5%" → 34.5）
          const percentageValue = parseFloat(item.value.replace(/%/g, '')) || 0;
          return {
            name: item.key,
            y: percentageValue, // 关键：使用y字段（Highcharts饼图默认读取y）
            color: this.getColorByIndex(index)
          };
        });

        // 3. 重庆区县报警排名（横向柱状图，修正数据格式）
        this.areaData = (data.regionStat || []).map((item, index) => ({
          name: item.key,
          value: Number(item.value) || 0, // 与第一个图格式一致
          color: this.getColorByIndex(index)
        }));

        this.$nextTick(() => {
          this.$refs.czbqsltj.updateChart(this.regionData); // 第一个图表
          this.$refs.bjslzb.updateChart(this.yearData);     // 第二个图表
        });
        
        // 检查数据是否为空
        if (this.regionData.length === 0 && this.yearData.length === 0 && this.areaData.length === 0) {
          this.$message.info(`当前${this.rangeTextMap[this.currentRange]}暂无数据`);
        }
      }
    })
    .catch((err) => {
      console.error('图表数据加载失败：', err);
      if (err.response && err.response.status === 404) {
        this.$message.error('接口地址不存在，请联系开发人员');
      } else if (err.response && err.response.status === 500) {
        this.$message.error('服务器内部错误，请稍后重试');
      } else {
        this.$message.error('获取图表数据失败，请检查网络或稍后重试');
      }
    });
},
  
// 颜色分配方法（保持不变）
getColorByIndex(index) {
  const colors = [
    'rgb(67, 170, 139)',
    'rgb(144, 190, 109)',
    'rgb(255, 177, 82)',
    'rgb(243, 114, 44)',
    'rgb(249, 65, 68)',
    'rgb(177, 118, 250)',
    'rgb(95, 158, 160)'
  ];
  return colors[index % colors.length];
},
      searchResets(){
        let par = {
          createTime_begin:(new Date()).format('yyyy-MM-dd') +' 00:00:00',
          createTime_end:(new Date()).format('yyyy-MM-dd') +' 23:59:59'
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
    .chart-header {
    display: flex;
    align-items: center;
  }
  .chart-name {
    font-size: 20px;
    font-weight: 700;
    color: rgb(0, 0, 0);
    margin-top: 20px;
  }
  
  .chart-time {
    font-size: 15px;
    font-weight: 500;
    margin-left: 320px;
    margin-top: 23px;
  }
  
  // 调整图表顶部容器样式
  .bingChart-l-top {
    // display: flex;
    // flex-wrap: nowrap;
    // justify-content: space-between;
    align-items: center;
    width: 100%;
    padding: 0 25px;
    height: 65px;
    border-bottom: 1px solid rgb(240, 240, 240);
  } 
    .table-page-search-wrapper{
      padding-top: 20px;
    }
    // 图表区域样式
    .meteorological {
        padding: 13px 13px;
        background-color: #f0f2f5;
    }
    .filterDiv {
        width: 100%;
        padding: 0 15px;
        height: 50px;
        background: white;
        margin-bottom: 7px;
        display: flex;
        align-items: center;
    }
    
    // 日期按钮样式
    .date-buttons {
        display: flex;
        gap: 8px;
        
        .ant-btn {
            min-width: 60px;
        }
    }
    
    .bingChart {
        margin-bottom: 10px;
        display: flex;
        justify-content: space-between;
        &-l,
        &-c,
        &-r {
            width: calc(33.3% - 6px);
            height: 425px;
            background: white;
            overflow: hidden;
            &-top {
                display: flex;
                // flex-wrap: nowrap;
                // justify-content: space-between;
                // align-items: center;
                // padding: 0 25px;
                height: 65px;
                border-bottom: 1px solid rgb(240, 240, 240);
                > div {
                    display: flex;
                    // flex-direction: column;
                    > span:nth-child(1) {
                        font-size: 20px;
                        font-weight: 700;
                        color: rgb(0, 0, 0);
                    }
                    > span:nth-child(2) {
                        font-size: 13px;
                        font-weight: 500;
                        color: rgb(79, 79, 79);
                    }
                }
                > img {
                    width: 24px;
                    height: 27px;
                }
            }
            &-content {
                height: calc(100% - 87px);
                width: 100%;
                display: flex;
                align-items: center;
                justify-content: center;
            }
        }
    }
    .btn-gray {
        background-color: #262f3e;
        border-color: #262f3e;
        color: #fff;
    }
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
