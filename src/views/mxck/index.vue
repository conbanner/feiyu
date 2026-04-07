<template>
  <div class="mxck">
    <a-card :bordered="false">
      <div class="mxck-add">
        <a-button @click="handleAdd" type="primary" icon="plus">新增</a-button>
      </div>
      <div class="mxck-content">
        <div v-for="item in dataSource" :key="item.id" class="mxck-content-item">
          <div class="mxck-content-item-top">
            <span>{{item.modelName}}</span>
            <a-switch @click="editStatus(item)" :options="['1','0']" :checked="item.status==1?true:false" size='small'></a-switch>
          </div>
          <div class="mxck-content-item-center">
              {{item.descri}}
          </div>
          <div class="mxck-content-item-bottom">
              <span>{{item.status==1?'已启用':'未启用'}}</span>
              <div>
<!--                <span @click="handOpen()">test</span>-->
                <span @click="handleEdit(item)">配置</span>
                <span @click="handleDetail(item)">详情</span>
              </div>
          </div>
        </div>
      </div>
    </a-card>
    <grade-modal 
      :stations="stations"
      ref="modalForm" 
      @ok="modalFormOk">
    </grade-modal>
    <NewModel ref="models"></NewModel>
  </div>
</template>
<script>
  import gradeModal from './modules/gradeModal'
  import { JeecgListMixin } from '@/mixins/JeecgListMixin'
  import {getAction, getFileAccessHttpUrl} from "@api/manage";
  import {DataFilterSelf} from "@/utils/util";
import { putAction } from '../../api/manage';
import NewModel from './modules/newgradeModal.vue'
 export default {
  name: 'ThresholdList',
  mixins:[JeecgListMixin],
  components: {
    gradeModal,
    NewModel
  },
  data() {
      return {
        datearr: [],
        stations: [],
        model: {},
        // 表头
        columns: [
        ],
        url: {
          list: "/fgfws-factor-module/modelGodown/pageList",
          delete: "/fgfws-factor-module/tedFireNotice/tedFireNotice/delete",
          deleteBatch: "/fgfws-factor-module/tedFireNotice/tedFireNotice/deleteBatch",
        },
      }
  },
  created() {
    this.getStation();
  },
  methods: {
    handOpen(){
      this.$refs.models.add()
    },
    editStatus(obj){
      obj.status=obj.status==1?0:1
      putAction('/fgfws-factor-module/modelGodown/edit',obj).then(res=>{
        this.loadData(0)
      })
      console.log(obj)
    },
    onChange(a, b, c) {
      this.queryParam.createTime_begin = b[0]
      this.queryParam.createTime_end = b[1]
    },
    async getStation() {
      const res = await getAction('/fgfws-factor-module/txStation/txStation/list', { pageSize: 1000 });
      this.stations = res.result.records;
      // console.log(res.result.records);
    },
  },
 }

</script>
<style scoped lang="less">
@import '~@assets/less/common.less';
.mxck{
  margin: 10px;
  &-content{
    margin-top: 14px;
    display: flex;
    flex-wrap: wrap;
    &-item{
      width: 270px;
      margin: 0 8px;
      margin-bottom: 16px;
      height: 290px;
      border: 1px solid rgb(196, 196, 196);
      border-radius: 4px;
      &-center{
        width: 100%;
        padding: 0 13px;
        height: 186px;
        color: rgb(78, 78, 78);
        font-size: 14px;
      }
      &-bottom{
        padding: 0 13px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        width: 100%;
        height: 44px;
        font-size: 14px;
        color: rgb(45, 91, 255);
        span{
          cursor: pointer;
        }
        >:last-child{
          >:first-child{
            margin-right: 8px;
          }
        }
      }
      &-top{
        padding: 0 13px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        width: 100%;
        height: 60px;
        font-size: 16px;
        color: rgb(0, 0, 0);
      }
    }
  }
}

</style>