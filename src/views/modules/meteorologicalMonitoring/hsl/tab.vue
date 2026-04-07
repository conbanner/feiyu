<template>
  <div>

    <!-- 查询区域 -->
    <div class="formLayoutstyle">
      <a-form layout="inline" @keyup.enter.native="searchQuery">
        <a-form-item label="更新时间">
          <a-date-picker :allowClear="false" :showToday="false" v-model="queryParam.dateTime" format="YYYY-MM-DD HH:mm:ss"
            valueFormat="YYYY-MM-DD HH:mm:ss" placeholder="请选择更新时间"
            :show-time="{ hideDisabledOptions: true, format: 'HH时', defaultValue: moment('00:00', 'mm:ss') }" />
        </a-form-item>
        <span style="overflow: hidden;" class="table-page-search-submitButtons">
          <a-button type="primary" @click="searchQuery" icon="search">查询</a-button>
          <!-- <a-button type="primary" @click="searchResets" icon="reload" style="margin-left: 8px">重置</a-button> -->
          <a-button type="primary" icon="download" style="margin-left: 8px" @click="handleExportXls('职务表')">导出</a-button>
        </span>

      </a-form>
    </div>

    <!-- table区域-begin -->
    <div>


      <a-table ref="table" size="middle" bordered rowKey="id" :columns="columns" :dataSource="dataSource"
        :pagination="ipagination" :loading="loading"
        :rowSelection="{ selectedRowKeys: selectedRowKeys, onChange: onSelectChange }" @change="handleTableChange">
        <template slot="coreFzzss" slot-scope="text, record">
          <div :class="'itemstyle' + record.coreFzz">{{ mains(record.coreFzz) }}</div>
        </template>
        <template slot="mains" slot-scope="text, record">
          <div :class="'itemstyle' + record.coreFzz">{{ mainsP(record.coreFzz) }}</div>
        </template>
        <span slot="action" slot-scope="text, record">
          <a @click="handleEdit(record)">编辑</a>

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
          </a-dropdown>
        </span>

      </a-table>
    </div>
    <!-- table区域-end -->

    <!-- 表单区域 -->
  </div>
</template>

<script>
import moment from 'moment'
import { JeecgListMixin } from '@/mixins/JeecgListMixin'
import JDictSelectTag from '@/components/dict/JDictSelectTag'
let enums = {
  1: '0~10%',
  2: '11~20%',
  3: '21~30%',
  4: '31~40%',
  5: '>40%'
}
export default {
  name: 'SysPositionList',
  mixins: [JeecgListMixin],
  components: {
    JDictSelectTag
  },
  data() {
    return {
      disableMixinCreated: true,
      description: '逐小时统计详细数据',
      // 表头
      columns: [
        {
          title: '区域',
          align: 'center',
          dataIndex: 'group',
          customRender: (text) => {
            switch (text) {
              case '1':
                return '中心城区'
                break;
              case '2':
                return '渝西地区'
                break;
              case '3':
                return '渝东新城'
                break;
              case '4':
                return '渝东北'
                break;
              case '5':
                return '渝东南'
                break;

              default:
                break;
            }

          },
        },
        {
          title: '0~10%',
          align: 'center',
          dataIndex: 'fzzRange1',
          customRender: (text) => {
            return text + '%'
          }
        },
        {
          title: '11~20%',
          align: 'center',
          dataIndex: 'fzzRange2',
          customRender: (text) => {
            return text + '%'
          }
        },
        {
          title: '21~30%',
          align: 'center',
          dataIndex: 'fzzRange3',
          customRender: (text) => {
            return text + '%'
          }
        },
        {
          title: '31~40%',
          align: 'center',
          dataIndex: 'fzzRange4',
          customRender: (text) => {
            return text + '%'
          }
        },
        {
          title: '40%以上',
          align: 'center',
          dataIndex: 'fzzRange5',
          customRender: (text) => {
            return text + '%'
          }
        },
        {
          title: '主要区间',
          align: 'center',
          dataIndex: 'coreFzz',
          scopedSlots: { customRender: 'mains' },
        },
        {
          title: '干湿程度',
          align: 'center',
          dataIndex: 'coreFzzs',
          scopedSlots: { customRender: 'coreFzzss' },
          // customRender: (text,record) => {
          //   switch (record.coreFzz) {
          //     case '1':
          //       return '很干'
          //       break;
          //       case '2':
          //       return '干'
          //       break;
          //       case '3':
          //       return '一般'
          //       break;
          //       case '4':
          //       return '湿'
          //       break;
          //       case '5':
          //       return '很湿'
          //       break;

          //     default:
          //       break;
          //   }

          // },
        },
        {
          title: '更新时间',
          align: 'center',
          dataIndex: 'dateTime'
        }
      ],
      url: {
        list: '/fgfws-factor-module/weather/weather/statFzzGroupDistribution',
        delete: '/fgfws-system/sys/position/delete',
        deleteBatch: '/fgfws-system/sys/position/deleteBatch',
        exportXlsUrl: '/fgfws-system/sys/position/exportXls',
        importExcelUrl: 'fgfws-system/sys/position/importExcel',
      },
    }
  },
  created() {
    this.$set(this.queryParam, 'dateTime', null)
    this.queryParam.dateTime = moment().format('YYYY-MM-DD HH') + ':00:00'
    this.loadData()
  },
  methods: {
    mains(text) {
      switch (text) {
        case '1':
          return '很干'
          break;
        case '2':
          return '干'
          break;
        case '3':
          return '一般'
          break;
        case '4':
          return '湿'
          break;
        case '5':
          return '很湿'
          break;

        default:
          break;
      }
    },
    mainsP(text) {
      return enums[text]
    },

    moment,
    searchResets() {
      this.queryParam.dateTime = moment().format('YYYY-MM-DD HH') + ':00:00'
      this.loadData(1)

    }
  },
  computed: {
    importExcelUrl: function () {
      return `${window._CONFIG['domianURL']}/${this.url.importExcelUrl}`
    }
  }
}
</script>
<style lang="less" scoped>
.formLayoutstyle {
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: flex-end;

  .ant-form {
    height: 100%;
    display: flex;
    align-items: center;

    .ant-row {
      height: 100%;
      display: flex;
      align-items: center;
    }
  }
}

.itemstyle1 {
  width: 73px;
  height: 27px;
  border-radius: 100px;
  font-size: 15px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
  color: rgba(219, 0, 0, 1);
  background: rgba(219, 0, 0, 0.2);
}

.itemstyle2 {
  width: 73px;
  height: 27px;
  border-radius: 100px;
  font-size: 15px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
  color: rgba(233, 162, 38, 1);
  background: rgba(233, 162, 38, 0.2);
}

.itemstyle3 {
  width: 73px;
  height: 27px;
  border-radius: 100px;
  font-size: 15px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
  color: rgba(45, 91, 255, 1);
  background: rgba(45, 91, 255, 0.2);
}

.itemstyle4 {
  width: 73px;
  height: 27px;
  border-radius: 100px;
  font-size: 15px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
  color: rgba(96, 166, 166, 1);
  background: rgba(96, 166, 166, 0.2);
}

.itemstyle5 {
  width: 73px;
  height: 27px;
  border-radius: 100px;
  font-size: 15px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
  color: rgba(108, 167, 252, 1);
  background: rgba(108, 167, 252, 0.2);
}
</style>