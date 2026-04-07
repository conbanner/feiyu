<template>
  <a-card :bordered="false">

    <!-- 查询区域 -->
    <div class="table-page-search-wrapper">
      <a-form layout="inline" @keyup.enter.native="searchQuery">
        <a-row :gutter="24">
          <a-col :xl="6" :lg="7" :md="8" :sm="24">
            <a-form-item label="关联用户姓名">
              <a-input placeholder="请输入关联用户姓名" v-model="queryParam.userName"></a-input>
            </a-form-item>
          </a-col>
          <a-col :xl="6" :lg="7" :md="8" :sm="24">
            <a-form-item label="关联手机号">
              <a-input placeholder="请输入关联手机号" v-model="queryParam.userPhone"></a-input>
            </a-form-item>
          </a-col>
          <a-col :xl="6" :lg="7" :md="8" :sm="24">
            <a-form-item label="备注">
              <a-input placeholder="备注" v-model="queryParam.remark"></a-input>
            </a-form-item>
          </a-col>


          <template v-if="toggleSearchStatus">
            <a-col :xl="24" :lg="24" :md="24" :sm="24">
              <a-form-item label="缓存key">
                <a-input placeholder="请输入缓存key" v-model="queryParam.cacheKey"></a-input>
              </a-form-item>
            </a-col>
            <a-col :xl="24" :lg="24" :md="24" :sm="24">
              <a-form-item label="缓存value">
                <a-input placeholder="请输入缓存value" v-model="queryParam.cacheValue"></a-input>
              </a-form-item>
            </a-col>
          </template>
          <a-col :xl="6" :lg="7" :md="8" :sm="24">
            <span style="float: left;overflow: hidden;" class="table-page-search-submitButtons">
              <a-button type="primary" @click="searchQuery" icon="search">查询</a-button>
              <a-button type="primary" @click="searchReset" icon="reload" style="margin-left: 8px">重置</a-button>
              <a @click="handleToggleSearch" style="margin-left: 8px">
                {{ toggleSearchStatus ? '收起' : '展开' }}
                <a-icon :type="toggleSearchStatus ? 'up' : 'down'"/>
              </a>
            </span>
          </a-col>

        </a-row>
      </a-form>
    </div>

    <!-- 操作按钮区域 -->
    <div class="table-operator">
<!--      <a-button @click="handleAdd" type="primary" icon="plus">新增</a-button>-->
<!--      <a-button type="primary" icon="download" @click="handleExportXls('系统持续token')">导出</a-button>-->
<!--      <a-upload name="file" :showUploadList="false" :multiple="false" :headers="tokenHeader" :action="importExcelUrl"-->
<!--                @change="handleImportExcel">-->
<!--        <a-button type="primary" icon="import">导入</a-button>-->
<!--      </a-upload>-->
      <a-popconfirm title="手动更新持久token?" @confirm="() => updateToken()">
        <a-button type="primary" icon="sync">
          更新token
        </a-button>
      </a-popconfirm>
      <a-dropdown v-if="selectedRowKeys.length > 0">
        <a-menu slot="overlay">
          <a-menu-item key="1" @click="batchDel">
            <a-icon type="delete"/>
            删除
          </a-menu-item>
        </a-menu>
        <a-button style="margin-left: 8px"> 批量操作
          <a-icon type="down"/>
        </a-button>
      </a-dropdown>
    </div>

    <!-- table区域-begin -->
    <div>
<!--      <div class="ant-alert ant-alert-info" style="margin-bottom: 16px;">-->
<!--        <i class="anticon anticon-info-circle ant-alert-icon"></i> 已选择 <a-->
<!--        style="font-weight: 600">{{ selectedRowKeys.length }}</a>项-->
<!--        <a style="margin-left: 24px" @click="onClearSelected">清空</a>-->
<!--      </div>-->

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
        @change="handleTableChange">
        <!--        :rowSelection="{selectedRowKeys: selectedRowKeys, onChange: onSelectChange}"-->
        <span slot="action" slot-scope="text, record">
          <a-tag color="green" style="cursor: pointer" @click="handleEdit(record)">编辑</a-tag>
<!--         <a-popconfirm title="确定删除吗?" @confirm="() => handleDelete(record.id)">-->
<!--              <a-tag color="red" style="cursor: pointer">-->
<!--                删除</a-tag>-->
<!--            </a-popconfirm>-->

        </span>

      </a-table>
    </div>
    <!-- table区域-end -->

    <!-- 表单区域 -->
    <sysRedis-modal ref="modalForm" @ok="modalFormOk"></sysRedis-modal>
  </a-card>
</template>

<script>
import '@/assets/less/TableExpand.less'
import SysRedisModal from './modules/SysRedisModal.Style#Drawer.vue'
import { JeecgListMixin } from '@/mixins/JeecgListMixin'
import { deleteAction, getAction, postAction } from '@api/manage'
import Icons from '@views/system/modules/icon/Icons.vue'
import Vue from 'vue'
import { USER_INFO } from '@/store/mutation-types'

export default {
  name: 'SysRedisList',
  mixins: [JeecgListMixin],
  components: {
    Icons,
    SysRedisModal
  },
  data() {
    return {
      description: '系统持续token管理页面',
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
          title: '缓存key',
          align: 'center',
          dataIndex: 'cacheKey',
          customRender: (text) => {
            if (!text) return '/'  // 处理空值
            // 处理截取后的文本
            if (text.length > 10) {
              return (
                <a-tooltip title={text}>
                  <span>{text.substring(0, 10)}...</span>
                </a-tooltip>
              )
            }
            return text.substring(0, 10) // 确保有内容显示
          },
        },
        {
          title: '缓存value',
          align: 'center',
          dataIndex: 'cacheValue',
          customRender: (text) => {
            if (!text) return '/'  // 处理空值
            // 处理截取后的文本
            if (text.length > 10) {
              return (
                <a-tooltip title={text}>
                  <span>{text.substring(0, 10)}...</span>
                </a-tooltip>
              )
            }
            return text.substring(0, 10) // 确保有内容显示
          },
        },
        {
          title: '关联用户姓名',
          align: 'center',
          dataIndex: 'userName'
        },
        {
          title: '关联手机号',
          align: 'center',
          dataIndex: 'userPhone'
        },
        // {
        //   title: 'ip',
        //   align: 'center',
        //   dataIndex: 'ip'
        // },
        {
          title: '备注',
          align: 'center',
          dataIndex: 'remark'
        },
        {
          title: '是否初始持久化',
          align: 'center',
          dataIndex: 'initialize',
          customRender: (text, record) => {
            // 将 1/0 转换为 true/false
            const isChecked = text ? 1 : 0;
            return (
              // <a-popconfirm
              //   title="确定要修改这个状态吗？"
              //   okText="确定"
              //   cancelText="取消"
              //   onConfirm={() => {
              //     record.initialize = !isChecked ? 1 : 0; // 切换状态
              //     this.editShareUser(record);
              //   }}
              // >
                <a-switch
                  checked={isChecked}
                  onChange={(checked) => {
                    // 注意：这里不再直接修改，而是由 Popconfirm 的 onConfirm 处理
                    // 保留 onChange 是为了让 Switch 的 UI 可以交互
                    record.initialize = !isChecked ? 1 : 0; // 切换状态
                    this.editShareUser(record);
                  }}
                />
              // </a-popconfirm>
            );
          },
        },
        {
          title: '是否确认',
          align: 'center',
          dataIndex: 'affirm',
          customRender: (text, record) => {
            // 将 1/0 转换为 true/false
            const isChecked = text ? 1 : 0;
            return (
              // <a-popconfirm
              //   title="确定要修改这个状态吗？"
              //   okText="确定"
              //   cancelText="取消"
              //   onConfirm={() => {
              //     record.affirm = !isChecked ? 1 : 0; // 切换状态
              //     this.editShareUser(record);
              //   }}
              // >
                <a-switch
                  checked={isChecked}
                  onChange={(checked) => {
                    // 注意：这里不再直接修改，而是由 Popconfirm 的 onConfirm 处理
                    // 保留 onChange 是为了让 Switch 的 UI 可以交互
                    record.affirm = !isChecked ? 1 : 0; // 切换状态
                    this.editShareUser(record);
                  }}
                />
              // </a-popconfirm>
            );
          },
        },
        {
          title: '重启删除',
          align: 'center',
          dataIndex: 'del',
          customRender: (text, record) => {
            // 将 1/0 转换为 true/false
            const isChecked = text ? 1 : 0;

            return (
              // <a-popconfirm
              //   title="确定要修改这个状态吗？"
              //   okText="确定"
              //   cancelText="取消"
              //   onConfirm={() => {
              //     record.del = !isChecked ? 1 : 0; // 切换状态
              //     this.editShareUser(record);
              //   }}
              // >
                <a-switch
                  checked={isChecked}
                  onChange={(checked) => {
                    // 注意：这里不再直接修改，而是由 Popconfirm 的 onConfirm 处理
                    // 保留 onChange 是为了让 Switch 的 UI 可以交互
                    record.del = !isChecked ? 1 : 0; // 切换状态
                    this.editShareUser(record);
                  }}
                />
              // </a-popconfirm>
            );
          },
        },
        // {
        //   title: '确认人用户名',
        //   align: 'center',
        //   dataIndex: 'affirmName'
        // },

        {
          title: '操作',
          dataIndex: 'action',
          align: 'center',
          scopedSlots: { customRender: 'action' },
        }
      ],
      url: {
        list: '/fgfws-factor-module/sysRedis/sysRedis/list',
        delete: '/fgfws-factor-module/sysRedis/sysRedis/delete',
        deleteBatch: '/fgfws-factor-module/sysRedis/sysRedis/deleteBatch',
        exportXlsUrl: 'fgfws-factor-module/sysRedis/sysRedis/exportXls',
        importExcelUrl: 'fgfws-factor-module/sysRedis/sysRedis/importExcel',
      },
    }
  },
  computed: {
    importExcelUrl: function () {
      return `${window._CONFIG['domianURL']}/${this.url.importExcelUrl}`
    }
  },
  methods: {
    updateToken(){
      getAction('/fgfws-system/sys/updateLastingToekn').then(res => {
        console.log(res)
        if (res.success) {
          console.log(res.message)
          this.$message.info(res.message)
        }
      })
    },
    editShareUser(record){
      record.affirmName =Vue.ls.get(USER_INFO).username
      postAction('/fgfws-factor-module/sysRedis/sysRedis/edit',record).then(res => {
        console.log(res)
        if (res.success) {
          console.log(res.message)
          this.$message.info(res.message)
        }
      })
      this.loadData()
    },
    handleDelete (id) {
      console.log('删除数据')
      if (!this.url.delete) {
        this.$message.error("请设置url.delete属性!")
        return
      }
      var that = this;
      getAction(that.url.delete, { id: id }).then((res) => {
        if (res.success) {
          //重新计算分页问题
          that.reCalculatePage(1)
          that.$message.success(res.message);
          that.loadData();
        } else {
          that.$message.warning(res.message);
        }
      });
    },

  }
}
</script>
<style scoped>
@import '~@assets/less/common.less';
</style>