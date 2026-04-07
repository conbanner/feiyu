<template>
    <div style="width: 100%;height: 100%;">
        <div class="change-content" style="width: 100%;height: 100%;">
            <div class="list-content" style="width: 100%;height: 100%;">
                <!-- 查询区域 -->
                <div class="table-page-search-wrapper">
                    <a-form layout="inline" >
                        <a-row :gutter="24">
                            <a-col :xl="7" :lg="8" :md="9" :sm="24">
                                <a-form-item>
                                    <a-range-picker class="rangestyle" v-model="datearr" @change="onChange" />
                                </a-form-item>
                            </a-col>
                            <a-col :xl="4" :lg="5" :md="6" :sm="24">
                                <span style="float: left; overflow: hidden" class="table-page-search-submitButtons">
                                  <a-button type="primary" @click="searchQuery" icon="search">查询</a-button>
                                </span>
                            </a-col>
                            <!--              <a-col :xl="6" :lg="7" :md="8" :sm="24" style="float: right">-->
                            <!--                <span style="float: right; overflow: hidden" class="table-page-search-submitButtons">-->
                            <!--                  <a-button type="primary" @click="addmodal" icon="search">新增</a-button>-->
                            <!--                  <j-super-querys-->
                            <!--                    :stations="stations"-->
                            <!--                    ref="superQueryModal"-->
                            <!--                    style="margin: 0 8px"-->
                            <!--                    @haha="haha"-->
                            <!--                    @handleSuperQuery="handleSuperQuery"-->
                            <!--                  ></j-super-querys>-->
                            <!--                </span>-->
                            <!--              </a-col>-->
                        </a-row>
                    </a-form>
                </div>
                <!-- table区域-begin -->
                <div class="table-boxs">
                    <a-table
                            ref="table"
                            size="middle"
                            :rowKey="(record,index)=>{return index}"
                            :columns="columns"
                            :dataSource="dataSource"
                            :pagination="ipagination"
                            :loading="loading"
                            class="j-table-force-nowrap"
                            @change="handleTableChange"
                    >
                        <template slot="latslot" slot-scope="text, record">
                            <div class="anty-img-wrap">
                                <img shape="square" src="../img/latlng.png" @click="showLocation(record)" />
                            </div>
                        </template>
                        <template slot="dataTemperatureSlot" slot-scope="text, record">
                            <span>{{ record.tt2 }} ℃</span>
                        </template>
                        <template slot="dataHumiditySlot" slot-scope="text, record">
                            <span>{{ record.rh }} %</span>
                        </template>
                        <template slot="dataWindspeedSlot" slot-scope="text, record">
                            <span>{{ record.ws }} m/s</span>
                        </template>
                        <template slot="dataRainSlot" slot-scope="text, record">
                            <span>{{ record.rain }} mm/h</span>
                        </template>
                        <template slot="dataPressureSlot" slot-scope="text, record">
                            <span>{{ record.ps }} Pa</span>
                        </template>

                    </a-table>

                </div>
                <!-- table区域-end -->
            </div>
        </div>
    </div>
</template>

<script>
  import '@assets/less/TableExpand.less'
  import { JeecgListMixin } from '@/mixins/JeecgListMixin'
  import { getAction, getFileAccessHttpUrl } from '@api/manage'
  import { DataFilterSelf } from '@/utils/util'
  import { DEPART, USER_CODE, ORGCODE } from '@/store/mutation-types'
  import Vue from 'vue'

  export default {
    name: 'meteorologicalObservationDetails',
    mixins: [JeecgListMixin],
    props: {
      stationId: String
    },
    components: {},
    data() {
      return {
        stations: [],
        currentTab: '实时数据',
        // 日期
        datearr: [],
        // 部门的
        departData: [],
        replaceFieldss: {
          title: 'departName',
          value: 'orgCode',
          key: 'id'
        },
        description: '气象监测',
        // 表头
        columns: [
          {
            title: '序号',
            dataIndex: '',
            key: 'rowIndex',
            width: 60,
            align: 'center',
            customRender: function(t, r, index) {
              return parseInt(index) + 1
            }
          },
          {
            title: '获取时间',
            align: 'center',
            dataIndex: 'ybTime',
            sorter: true
          },
          // {
          //   title: '海拔（米）',
          //   align: 'center',
          //   dataIndex: 'height',
          // },
          {
            title: '温度（℃）',
            align: 'center',
            dataIndex: 'tt2',
            scopedSlots: { customRender: 'dataTemperatureSlot' },
          },
          {
            title: '湿度（%）',
            align: 'center',
            dataIndex: 'rh',
            scopedSlots: { customRender: 'dataHumiditySlot' },
          },
          {
            title: '风速（m/s）',
            align: 'center',
            dataIndex: 'ws',
            scopedSlots: { customRender: 'dataWindspeedSlot' },
          },
          {
            title: '风向（°）',
            align: 'center',
            dataIndex: 'wd',
          },
          {
            title: '雨量（mm）',
            align: 'center',
            dataIndex: 'rain',
            scopedSlots: { customRender: 'dataRainSlot' },
          },
          {
            title: '气压（hpa）',
            align: 'center',
            dataIndex: 'ps',
            scopedSlots: { customRender: 'dataPressureSlot' },
          }
        ],
        url: {
          list: `/fgfws-factor-module/txDataHourCq/txDataHourCq/qxStartionByCondition?stationid=${this.stationId}`
        }
      }
    },
    created() {

    },
    computed: {
      importExcelUrl: function() {
        return `${window._CONFIG['domianURL']}/${this.url.importExcelUrl}`
      }
    },
    methods: {
      addmodal() {
        this.$refs.addmodal.visible = true
      },
      mytabClick(item) {
        this.currentTab = item
      },
      haha(obj) {
        this.superQueryParams = obj
        this.loadData()
      },
      // 日期
      onChange(a, b, c) {
        console.log(b)
        if(b[0] == '' || b[1] == ''){
          this.queryParam.startime = b[0]
          this.queryParam.endtime = b[1]
        }else{
          console.log('ssssssss')
          this.queryParam.startime = b[0] + ' 00:00:00'
          this.queryParam.endtime = b[1] + ' 23:59:59'
        }
      },
      // 获取所有区县
      async getAllArea() {
        const res = await getAction('/sys/sysDepart/queryNextList', par)
        console.log(res)
      },
      departChange() {
        console.log('query-orgcode=', this.queryParam.orgCode)
        //this.queryParam.orgCode = item;
      },
      //部门查询
      onLoadData(treeNode) {
        let that = this
        let par = {
          orgCode: treeNode.dataRef.orgCode
        }
        return getAction('/sys/sysDepart/queryNextList', par).then((a) => {
          console.log('动态查询pid下面所有部门')
          //a.result = a.result.sort(this.sortBy('numMax'))
          return new Promise((resolve) => {
            setTimeout(() => {
              treeNode.dataRef.children = a.result
              that.departData = [...that.departData]
              resolve()
            }, 300)
          })
        })
      }
    }
  }
</script>
<style scoped lang="less">
    @import '~@assets/less/common.less';

    .table-page-search-wrapper {
        margin-top: 11px;

        /deep/ .ant-form-item {
            margin-bottom: 11px;
        }

        /deep/ .table-page-search-submitButtons {
            margin-bottom: 11px;
        }
    }

    .table-boxs {
        background: #fff;
        width: 100%;
        height: calc(100% - 76px);
        padding: 0px 0px 14px 0px;
        overflow-y: auto;
    }

    // .chart-wrapper{
    //   height: 240px;
    // }
</style>


