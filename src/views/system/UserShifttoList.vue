<template>
    <a-card :bordered="false">
        <!-- 查询区域 -->
        <div class="table-page-search-wrapper">
            <a-form layout="inline" @keyup.enter.native="searchQuery">
                <a-row :gutter="24">
                    <a-col :span='4'>
                        <a-form-item label="姓名">
                            <j-input placeholder="输入姓名" v-model="queryParam.realname"></j-input>
                        </a-form-item>
                    </a-col>
                    <a-col :span='4'>
                        <a-form-item label="区划">
                            <j-select-depart
                                    customReturnField="orgCode"
                                    placeholder="请选择所属区划"
                                    v-model="queryParam.sysOrgCode"
                            />
                        </a-form-item>
                    </a-col>
                    <a-col :span='4'>
                        <a-form-item label="手机号码">
                            <a-input placeholder="请输入手机号码查询" v-model="queryParam.phone"></a-input>
                        </a-form-item>
                    </a-col>
<!--                    <a-col :span='4'>-->
<!--                        <a-form-item label="用户层级">-->
<!--                            <a-select v-model="queryParam.hierarchy" placeholder="请选择">-->
<!--                                <a-select-option value="市级">市级</a-select-option>-->
<!--                                <a-select-option value="区级">区级</a-select-option>-->
<!--                                <a-select-option value="乡镇/国有林场级">乡镇/国有林场级</a-select-option>-->
<!--                                <a-select-option value="村社/管护站级">村社/管护站级</a-select-option>-->
<!--                            </a-select>-->
<!--                        </a-form-item>-->
<!--                    </a-col>-->
                    <a-col :span='4'>
                        <span style="float: left; overflow: hidden" class="table-page-search-submitButtons">
                          <a-button type="primary" @click="searchQuery" icon="search">查询</a-button>
                          <a-button type="primary" @click="searchReset" icon="reload" style="margin-left: 8px">重置</a-button>

                        </span>
                    </a-col>
                </a-row>
            </a-form>
        </div>
        <!-- 操作按钮区域 -->
        <div class="table-operator" style="border-top: 5px">

        </div>
        <!-- table区域-begin -->
        <div>
<!--            <div class="ant-alert ant-alert-info" style="margin-bottom: 16px">-->
<!--                <i class="anticon anticon-info-circle ant-alert-icon"></i>已选择&nbsp;<a style="font-weight: 600">{{-->
<!--                selectedRowKeys.length-->
<!--                }}</a-->
<!--            >项&nbsp;&nbsp;-->
<!--                <a style="margin-left: 24px" @click="onClearSelected">清空</a>-->
<!--            </div>-->

            <a-table
                    ref="table"
                    bordered
                    size="middle"
                    rowKey="id"
                    :columns="columns"
                    :dataSource="dataSource"
                    :pagination="ipagination"
                    :loading="loading"
                    :rowSelection="{ selectedRowKeys: selectedRowKeys, onChange: onSelectChange }"
                    @change="handleTableChange"
            >
                <template slot="avatarslot" slot-scope="text, record, index">
                    <div class="anty-img-wrap">
                        <a-avatar shape="square" :src="getAvatarView(record.avatar)" icon="user" />
                    </div>
                </template>
<!--                <template slot="hierarchy" slot-scope="text, record">-->
<!--                    <span>{{record.userSpt.hierarchy?record.userSpt.hierarchy:'暂无'}}</span>-->
<!--                </template>-->
                <template slot="unit" slot-scope="text, record">
                    <span>{{record.userSpt.unit?record.userSpt.unit:'暂无'}}</span>
                </template>
                <template slot="posttion" slot-scope="text, record">
                    <span>{{record.userSpt.posttion?record.userSpt.posttion:'暂无'}}</span>
                </template>
                <span slot="action" slot-scope="text, record">
                    <a @click="handleEdit(record)"  class="ant-dropdown-link">转入</a>
                </span>
            </a-table>
        </div>
        <!-- table区域-end -->

        <UserShifttoModal ref="modalForm" @ok="modalFormOk"></UserShifttoModal>
    </a-card>
</template>

<script>
  import UserShifttoModal from './modules/UserShifttoModal'
  import { putAction, getFileAccessHttpUrl } from '@/api/manage'
  import { frozenBatch } from '@/api/api'
  import { JeecgListMixin } from '@/mixins/JeecgListMixin'
  import JInput from '@/components/jeecg/JInput'
  import JSuperQuery from '@/components/jeecg/JSuperQuery'

  export default {
    name: 'UserShifttoList',
    mixins: [JeecgListMixin],
    components: {
      UserShifttoModal,
      JInput,
      JSuperQuery,
    },
    data() {
      return {
        description: '这是用户管理页面',
        queryParam: {},
        recycleBinVisible: false,
        columns: [
          /*{
              title: '#',
              dataIndex: '',
              key:'rowIndex',
              width:60,
              align:"center",
              customRender:function (t,r,index) {
                return parseInt(index)+1;
              }
            },*/
          {
            title: '用户部门',
            align: 'center',
            dataIndex: 'orgCode_dictText',
            width: 180,
          },
          {
            title: '用户姓名',
            align: 'center',
            width: 100,
            dataIndex: 'realname',
          },
          {
            title: '手机号码',
            align: 'center',
            width: 100,
            dataIndex: 'phone',
          },
          {
            title: '单位',
            align: 'center',
            width: 100,
            dataIndex: 'unit',
            scopedSlots: { customRender: 'unit' },
          },
          {
            title: '职位',
            align: 'center',
            width: 100,
            dataIndex: 'posttion',
            scopedSlots: { customRender: 'posttion' },
          },
          // {
          //   title: '权限层级',
          //   align: 'center',
          //   width: 130,
          //   dataIndex: 'hierarchy',
          //   scopedSlots: { customRender: 'hierarchy' },
          // },
          {
            title: '操作',
            dataIndex: 'action',
            scopedSlots: { customRender: 'action' },
            align: 'center',
            width: 100,
          },
        ],
        superQueryFieldList: [
          { type: 'input', value: 'username', text: '用户账号' },
          { type: 'input', value: 'realname', text: '用户姓名' },
          { type: 'select', value: 'sex', dbType: 'int', text: '性别', dictCode: 'sex' },
        ],
        url: {
          list: '/sys/user/listSpt',
        },
      }
    },
    computed: {
      importExcelUrl: function () {
        return `${window._CONFIG['domianURL']}/${this.url.importExcelUrl}`
      },
    },
    methods: {
      getAvatarView: function (avatar) {
        return getFileAccessHttpUrl(avatar)
      },

      batchFrozen: function (status) {
        if (this.selectedRowKeys.length <= 0) {
          this.$message.warning('请选择一条记录！')
          return false
        } else {
          let ids = ''
          let that = this
          let isAdmin = false
          that.selectionRows.forEach(function (row) {
            if (row.username == 'admin') {
              isAdmin = true
            }
          })
          if (isAdmin) {
            that.$message.warning('管理员账号不允许此操作,请重新选择！')
            return
          }
          that.selectedRowKeys.forEach(function (val) {
            ids += val + ','
          })
          that.$confirm({
            title: '确认操作',
            content: '是否' + (status == 1 ? '解冻' : '冻结') + '选中账号?',
            onOk: function () {
              frozenBatch({ ids: ids, status: status }).then((res) => {
                if (res.success) {
                  that.$message.success(res.message)
                  that.loadData()
                  that.onClearSelected()
                } else {
                  that.$message.warning(res.message)
                }
              })
            },
          })
        }
      },
      handleMenuClick(e) {
        if (e.key == 1) {
          this.batchDel()
        } else if (e.key == 2) {
          this.batchFrozen(2)
        } else if (e.key == 3) {
          this.batchFrozen(1)
        }
      },
      handleFrozen: function (id, status, username) {
        let that = this
        //TODO 后台校验管理员角色
        if ('admin' == username) {
          that.$message.warning('管理员账号不允许此操作！')
          return
        }
        frozenBatch({ ids: id, status: status }).then((res) => {
          if (res.success) {
            that.$message.success(res.message)
            that.loadData()
          } else {
            that.$message.warning(res.message)
          }
        })
      },
      handleChangePassword(username) {
        this.$refs.passwordmodal.show(username)
      },
      passwordModalOk() {
        //TODO 密码修改完成 不需要刷新页面，可以把datasource中的数据更新一下
      },
      onSyncFinally({ isToLocal }) {
        // 同步到本地时刷新下数据
        if (isToLocal) {
          this.loadData()
        }
      },
    },
  }
</script>
<style scoped>
    @import '~@assets/less/common.less';
</style>
