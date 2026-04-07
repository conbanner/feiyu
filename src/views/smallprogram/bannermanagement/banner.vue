<template>
  <div class="banner">
    <a-card :bordered="false">
      <div class="change-content">
        <div class="list-content">
          <!-- 查询区域 -->
          <div class="table-page-search-wrapper">
            <a-form layout="inline" @keyup.enter.native="searchQuery">
              <a-row :gutter="24">
                <a-col :xl="6" :lg="7" :md="8" :sm="24">
                  <a-form-item label="名称">
                    <j-input class="rangestyle" v-model="queryParam.bannerName" placeholder="轮播图名称模糊查询" />
                  </a-form-item>
                </a-col>
                <a-col :xl="6" :lg="7" :md="8" :sm="24">
                  <span style="float: left;overflow: hidden;" class="table-page-search-submitButtons">
                    <a-button style="margin-right: 5px;" type="primary" @click="searchQuery" icon="search">查询</a-button>
                    <a-switch :checked="isLogo == 0 ? false : true" @change="onChangeisLogo" />
                  </span>
                </a-col>
                <a-col :xl="6" :lg="7" :md="8" :sm="24" style="float: right">
                  <span style="float: right;">
                    <a-button @click="handleAdd" type="primary" icon="plus">新增</a-button>
                  </span>
                </a-col>
              </a-row>
            </a-form>
          </div>
          <!-- table区域-begin -->
          <div>
            <a-table ref="table" size="middle" bordered rowKey="id" :columns="columns" :dataSource="dataSource"
              :pagination="ipagination" :loading="loading" class="j-table-force-nowrap" @change="handleTableChange">
              <template slot="imgslot" slot-scope="text, record">
                <div class="anty-img-wrap">
                  <img shape="square" :src="getImgView(record.img)" @click="imgshow(record.img)" />
                </div>
              </template>
              <span slot="action" slot-scope="text, record">
                <a @click="handleEdit(record)" style="color: #1890FF;">编辑</a>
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
        </div>
      </div>
    </a-card>
    <a-modal v-model="imgShows" :width="700" title="图片" :footer="null" class="modals">
      <div style="width: 100%; height: 100%; overflow: hidden">
        <viewer :images="[imgsrc]">
          <img :src="imgsrc"
            onerror="onerror=src='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAVgAAADNCAYAAAD9sGgEAAAAAXNSR0IArs4c6QAAGcNJREFUeAHt3XuQnXV9x/Hf85zrXsKyye6GXCUmS8LNAKZFLBJWI4qIbccaKU61IlOcVpxaL7V/6GSmYx3/qG3T0tqpRlqdqWM7CmIQaiBoBYYhSmNMSDY3WNhssoTcNtndc3uefr6/55zN2aANlj2by3n/9Le/5/p7nvPKzpfv+T2XdY6CAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIHBeCVz+7TXZt2z70znn1Yfiw5wTAulz4iw5SQROI/DGTX+U6Uh395RdpSesVGZHQdjjAtcTxnEqCE6kwjjbry7+8zTdsBqBKRUgwE4pJ51Nh8C1G9Zc5jJufqQAGiiQRnE0OxwLOkaiOHBaEYRBrPPYm86X0umg0hPHQXa0UrlnOs6NYyBQL0CArddg+pwQOD6WP+4KwTtcHLRPPuGgmMqUns+1FGem05XXR8V0peBSqcAFT/70t9Ycnbwtcwg0XiBs/CE4AgJTK7D11s8OlI5e+MUTI7mh0eMtbvREy7FKJezPtRXK2Vy5t1JOzyqM51yxkE6VCul49Hjbg1N7BvSGwKsT0Fcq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'"
            style="width: 100%; height: 400px" />
        </viewer>
      </div>
    </a-modal>
    <banner-modal :stations="stations" ref="modalForm" @ok="modalFormOk">
    </banner-modal>
  </div>
</template>
<script>
import bannerModal from './modules/bannerModal'
import { JeecgListMixin } from '@/mixins/JeecgListMixin'
import { getAction, getFileAccessHttpUrl } from "@api/manage";
import { DataFilterSelf } from "@/utils/util";
export default {
  name: 'Banner',
  mixins: [JeecgListMixin],
  components: {
    bannerModal,
  },
  data() {
    return {
      isLogo: false,
      imgShows: false,
      stations: [],
      model: {},
      // 表头
      columns: [
        {
          title: '序号',
          dataIndex: '',
          key: 'rowIndex',
          width: 60,
          align: "center",
          customRender: function (t, r, index) {
            return parseInt(index) + 1;
          }
        },
        {
          title: '轮播图名称',
          align: "center",
          dataIndex: 'bannerName'
        },
        {
          title: '排序',
          align: "center",
          dataIndex: 'ranking'
        },
        {
          title: '轮播图图片(340*116)',
          align: "center",
          dataIndex: 'img',
          scopedSlots: { customRender: 'imgslot' },
        },
        {
          title: '操作',
          dataIndex: 'action',
          align: "center",
          scopedSlots: { customRender: 'action' },
        }
      ],
      url: {
        list: "/fgfws-factor-module/tedFireBanner/tedFireBanner/list",
        delete: "/fgfws-factor-module/tedFireBanner/tedFireBanner/delete",
        deleteBatch: "/fgfws-factor-module/tedFireBanner/tedFireBanner/deleteBatch",
      },
    }
  },
  created() {
    this.getLogoStatus()
  },
  methods: {
    onChangeisLogo(a) {

      getAction('/fgfws-factor-module/LogoInfo/setLogoOpen', { open: a ? 1 : 0 }).then(res => {
        if (res.code == 500) {
          this.$message.warning(res.message)
        } else {
          if (a) {
            this.isLogo = 1
          } else {
            this.isLogo = 0
          }
          this.$store.dispatch('changeLogo', this.isLogo);
        }

      })
    },
    getLogoStatus() {
      getAction('/fgfws-factor-module/LogoInfo/getLogoOpen').then(res => {
        this.isLogo = res.result
      })
    },
    getImgView: function (avatar) {
      return getFileAccessHttpUrl(avatar)
    },
    imgshow(t) {
      this.imgShows = true
      this.imgsrc = t
    },
  },
}

</script>
<style scoped lang="less">
@import '~@assets/less/common.less';

.banner {
  padding: 13px;
}
</style>