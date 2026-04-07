<template>
  <div class="marsfa">
    <!-- <div class="marsfa-classfy">
      <span @click="stationDeed=1" :class="stationDeed==1?'activespan':''" >全市</span>
      <span @click="stationDeed=2" :class="stationDeed==2?'activespan':''">试验区</span>
    </div> -->
    <div class="marsfa-menu">
      <div
        @click="changeMenu(item)"
        class="marsfa-menu-item"
        :class="selmenu == item.id ? 'active' : ''"
        v-for="item in menu"
        :key="item.id"
      >
        <img :src="selmenu == item.id ? item.selimg : item.img" :title="item.title" />
        <span>{{ item.title }}</span>
        <div v-if="item.title != '可燃物载量'" class="marsfa-menu-item-line"></div>
      </div>
    </div>
    <div class="marsfa-toolbar dx">
      <div
        class="marsfa-toolbar-item"
        v-if="item.title == '地形'"
        @click="leftMenu(item)"
        v-for="item in toolbar"
        :key="item.id"
      >
        <img :src="item.img" :title="item.title" />
        <span>{{ item.title }}</span>
      </div>
    </div>
    <div class="marsfa-toolbar">
      <div
        class="marsfa-toolbar-item"
        v-if="item.title != '全屏' && item.title != '专业' && item.title != '地形'"
        @click="leftMenu(item)"
        v-for="item in toolbar"
        :key="item.id"
      >
        <img :src="item.img" :title="item.title" />
        <span>{{ item.title }}</span>
        <div v-if="item.title != '全屏' && item.title != '专业'&& item.title != '工具'" class="marsfa-toolbar-item-line"></div>
      </div>
    </div>
    <div class="marsfa-toolbar fullsceen">
      <div
        class="marsfa-toolbar-item"
        v-if="item.title == '专业'"
        @click="leftMenu(item)"
        :class="zylayer ? 'active' : ''"
        v-for="item in toolbar"
        :key="item.id"
      >
        <img :src="zylayer?item.selimg:item.img" :title="item.title" />
        <span>{{ item.title }}</span>
      </div>
    </div>
    <div class="marsfa-toolbar fullsceens">
      <div
        class="marsfa-toolbar-item"
        v-if="item.title == '全屏'"
        @click="leftMenu(item)"
        v-for="item in toolbar"
        :key="item.id"
      >
        <img :src="item.img" :title="item.title" />
        <span>{{ item.title }}</span>
      </div>
    </div>
    <div v-if="tuliStatus && selectTuli != '可燃物载量' && selectTuli != '可燃物分类'" class="marsfa-tl">
      <div class="marsfa-tl-top">
        <span>{{ colorDiv[selectTuli].name }}</span>
        <div>
          <a-checkbox v-model="isShow.value" @change="onChangeVlaue"> 数值 </a-checkbox>
          <a-checkbox v-model="isShow.color" @change="onChangeColor"> 填色 </a-checkbox>
        </div>
      </div>
      <div v-if="selectTuli != '可燃物载量'" class="marsfa-tl-center">
        <div
          v-for="item in colorDiv[selectTuli].colors"
          :style="{ background: item.color, width: itemWidth }"
          :key="item.color"
        >
          <span>{{ item.num }}</span>
        </div>
      </div>
      <div v-else class="marsfa-tl-centers">
        <div v-for="item in colorDiv['可燃物载量'].colors" :key="item.name">
          <img :src="item.img" alt="" />
          <span>{{ item.name }}</span>
        </div>
      </div>
      <!-- <img v-if="selmenu == 1" src="./qximg/wdli.svg" alt="" />
      <img v-if="selmenu == 2" src="./qximg/sdli.svg" alt="" />
      <img v-if="selmenu == 5" src="./qximg/qyli.svg" alt="" />
      <img v-if="selmenu == 4" src="./qximg/ylli.svg" alt="" />
      <img v-if="selmenu == 3" src="./qximg/ftuli.svg" alt="" /> -->
    </div>
    <Mars3d @onMapload="onMapload" :terrain="true" :mode="true" ref="mars3d"></Mars3d>
    <template v-if="!(querParam.sources === '可燃物(MC)' && querParam.dataSource === '2')">
      <QxBotVue
        :selmenu="selmenu"
        ref="seTimeLine"
        :querParam="querParam"
        v-if="
          (selmenu || zhuanyestatus) &&
          querParam.sources != '可燃物分类' &&
          querParam.sources != '可燃物载量' &&
          selectTuli != '可燃物载量' &&
          selectTuli != '可燃物分类'
        "
        :timeType="timeType"
      ></QxBotVue>
    </template>
    <!-- 单个监测站详情及10天天气 -->
    <Tenweather
      :stationId="besData.stationId"
      @changeBotstaus="changeBotstaus"
      v-if="botStatus"
      :menu="menu"
      ref="detailsrg"
    ></Tenweather>
    <div v-if="zylayer" class="zhuanyeLayerStyle">
      <div class="zhuanyeLayerStyle-top">
        <div class="zhuanyeLayerStyle-top-title">
          <img src="./qximg/fxypt.svg" alt="">
        </div>
        <div class="zhuanyeLayerStyle-top-yz">
          <img src="./qximg/wh.svg" alt="">
          <div class="zhuanyeLayerStyle-top-yz-content">
            <span :class="querParam.sources=='可燃物(MC)'?'activeSpan':''" @click="sourcesChange('可燃物(MC)')">可燃物(MC)</span>
            <span :class="querParam.sources=='土壤(MC)'?'activeSpan':''" @click="sourcesChange('土壤(MC)')">土壤(MC)</span>
            <span :class="querParam.sources=='可燃物载量'?'activeSpan':''" @click="sourcesChange('可燃物载量')">可燃物载量</span>
            <span :class="querParam.sources=='可燃物分类'?'activeSpan':''" @click="sourcesChange('可燃物分类')">可燃物分类</span>
          </div>
        </div>
        <div v-if="querParam.sources!='可燃物分类'" class="zhuanyeLayerStyle-top-ly">
          <img src="./qximg/ly.svg" alt="">
          <div class="zhuanyeLayerStyle-top-ly-content">
            <template v-if="querParam.sources == '可燃物载量'">
              <span @click="dataSourceChange('风险普查')" :class="querParam.dataSource=='风险普查'?'activeSpan':''">风险普查</span>
              <span @click="dataSourceChange('实验样地')" :class="querParam.dataSource=='实验样地'?'activeSpan':''">实验样地</span>
            </template>
            <template v-if="querParam.sources == '可燃物(MC)' || querParam.sources == '土壤(MC)'">
              <span @click="dataSourceChange('1')" :class="querParam.dataSource=='1'?'activeSpan':''">实体站</span>
              <span @click="dataSourceChange('2')" v-if="querParam.sources == '可燃物(MC)'" :class="querParam.dataSource=='2'?'activeSpan':''">人工上报</span>
            </template>
            
            </div>
        </div>
        <div v-if="querParam.sources == '可燃物载量'" class="zhuanyeLayerStyle-top-sj">
          <img src="./qximg/fl.svg" alt="">
          <div class="zhuanyeLayerStyle-top-sj-content">
            <span @click="combustibleTypeChange('乔木')" :class="querParam.combustibleType.indexOf('乔木')!==-1?'activeSpan':''">乔木</span>
            <span @click="combustibleTypeChange('灌木')" :class="querParam.combustibleType.indexOf('灌木')!==-1?'activeSpan':''">灌木</span>
            <span @click="combustibleTypeChange('其他')" :class="querParam.combustibleType.indexOf('其他')!==-1?'activeSpan':''">其他</span>
          </div>
        </div>
        <div v-if="querParam.sources == '土壤(MC)'" class="zhuanyeLayerStyle-top-sj">
          <img src="./qximg/trsd.svg" alt="">
          <div class="zhuanyeLayerStyle-top-sj-content">
            <span @click="dataSourcelevelChange('1')" :class="querParam.dataSourcelevel=='1'?'activeSpan':''">第一层</span>
            <span @click="dataSourcelevelChange('2')" :class="querParam.dataSourcelevel=='2'?'activeSpan':''">第二层</span>
            <span @click="dataSourcelevelChange('3')" :class="querParam.dataSourcelevel=='3'?'activeSpan':''">第三层</span>
          </div>
        </div>
        <div v-if="querParam.sources!='可燃物分类'&&querParam.dataSource != '2'" class="zhuanyeLayerStyle-top-sj">
          <img src="./qximg/sj.svg" alt="">
          <div v-if="querParam.sources == '可燃物(MC)' && querParam.dataSource == '1'" class="zhuanyeLayerStyle-top-sj-content">
            <span @click="typeChange('逐时')" :class="querParam.type=='逐时'?'activeSpan':''">逐时</span>
            <span @click="typeChange('日最低')" :class="querParam.type=='日最低'?'activeSpan':''">日最低</span>
            <span @click="typeChange('最低')" :class="querParam.type=='最低'?'activeSpan':''">最低</span>
          </div>
          <div v-if="querParam.sources == '可燃物(MC)'&& querParam.type=='逐时'" class="zhuanyeKrw110">
            <span @click="krwTypeChange('1')" :class="querParam.krwType=='1'?'activeSpan':''">1小时</span>
            <span @click="krwTypeChange('10')" :class="querParam.krwType=='10'?'activeSpan':''">10小时</span>
          </div>
          <div v-if="querParam.sources == '土壤(MC)'" class="zhuanyeLayerStyle-top-sj-content">
            <span @click="typeChange('逐时')" :class="querParam.type=='逐时'?'activeSpan':''">逐时</span>
            <span @click="typeChange('日最低')" :class="querParam.type=='日最低'?'activeSpan':''">日最低</span>
            <span @click="typeChange('最低')" :class="querParam.type=='最低'?'activeSpan':''">最低</span>
          </div>
          <div v-if="querParam.sources == '可燃物载量'" class="zhuanyeLayerStyle-top-sj-content">
            <span @click="typeChange('2021')" :class="querParam.type=='2021'?'activeSpan':''">2021年</span>
            <span @click="typeChange('2022')" :class="querParam.type=='2022'?'activeSpan':''">2022年</span>
            <span @click="typeChange('2023')" :class="querParam.type=='2023'?'activeSpan':''">2023年</span>
          </div>
        </div>
        <div v-if="querParam.sources == '可燃物(MC)' && querParam.dataSource == '2'" class="zhuanyeLayerStyle-top-sj">
          <img src="./qximg/lx.svg" alt="">
          <div  class="zhuanyeLayerStyle-top-sj-content">
            <span @click="combustibleTypeChange('针叶')" :class="querParam.combustibleType.indexOf('针叶')!==-1?'activeSpan':''">针叶</span>
            <span @click="combustibleTypeChange('阔叶')" :class="querParam.combustibleType.indexOf('阔叶')!==-1?'activeSpan':''">阔叶</span>
            <span @click="combustibleTypeChange('竹叶')" :class="querParam.combustibleType.indexOf('竹叶')!==-1?'activeSpan':''">竹叶</span>
            <span @click="combustibleTypeChange('草本')" :class="querParam.combustibleType.indexOf('草本')!==-1?'activeSpan':''">草本</span>
            <span @click="combustibleTypeChange('其他')" :class="querParam.combustibleType.indexOf('其他')!==-1?'activeSpan':''">其他</span>
          </div>
        </div>
        
        <div v-if="querParam.sources == '可燃物(MC)' && querParam.dataSource == '2'" class="zhuanyeLayerStyle-top-sj">
          <img src="./qximg/cd.svg" alt="">
          <div  class="zhuanyeLayerStyle-top-sj-content">
            <span @click="dryWetDegreeChange('很干')" :class="querParam.dryWetDegree.indexOf('很干')!==-1?'activeSpan':''">很干</span>
            <span @click="dryWetDegreeChange('干')" :class="querParam.dryWetDegree.indexOf('干')!==-1?'activeSpan':''">干</span>
            <span @click="dryWetDegreeChange('一般')" :class="querParam.dryWetDegree.indexOf('一般')!==-1?'activeSpan':''">一般</span>
            <span @click="dryWetDegreeChange('湿')" :class="querParam.dryWetDegree.indexOf('湿')!==-1?'activeSpan':''">湿</span>
            <span @click="dryWetDegreeChange('很湿')" :class="querParam.dryWetDegree.indexOf('很湿')!==-1?'activeSpan':''">很湿</span>
          </div>
        </div>
        <div v-if="querParam.type == '最低' " class="zhuanyeLayerStyle-top-sjfw">
          <img src="./qximg/sjfw.svg" alt="">
          <div class="zhuanyeLayerStyle-top-sjfw-content">
            <a-range-picker
          formt="YYYY-MM-DD"
          valueFormat="yyyy-MM-DD"
          v-model="querParam.date"
          :popupStyle="{ zIndex: 55555550, 'border-radius': '4px' }"
        />
          </div>
        </div>
        <div v-if="querParam.sources == '可燃物(MC)' && querParam.dataSource == '2' " class="zhuanyeLayerStyle-top-sjfw">
          <img src="./qximg/sjfw.svg" alt="">
          <div class="zhuanyeLayerStyle-top-sjfw-content">
            <a-date-picker
            formt="YYYY-MM-DD"
            style="width: 100%;"
            class="dates"
            valueFormat="yyyy-MM-DD"
            v-model="querParam.date"
            :popupStyle="{ zIndex: 55555550, 'border-radius': '4px' }"
            @change="onChangedates"
          />
          </div>
        </div>
        <div v-if="querParam.sources == '可燃物分类' " class="zhuanyeLayerStyle-top-sj">
          <!-- <img src="./qximg/sj.svg" alt=""> -->
          <div class="sjname">中心城区
            <img @click="classfyNameChange('中心城区')" v-if="classfyName !='中心城区' " src="./qximg/close.svg" alt="">
            <img @click="classfyNameChanges('中心城区')" v-if="classfyName =='中心城区' " src="./qximg/open.svg" alt="">
          </div>
          <div v-if="classfyName =='中心城区' " class="zhuanyeLayerStyle-top-sj-content">
            <span v-for="item in classfyData['中心城区']" :key="item.id" @click="layerChange(item.id,'中心城区')" :class="layerList['中心城区'].indexOf(item.id)!==-1?'activeSpan':''">{{item.name}}</span>
          </div>
          <div class="sjname">渝西地区
            <img @click="classfyNameChange('渝西地区')"  v-if="classfyName !='渝西地区' " src="./qximg/close.svg" alt="">
            <img @click="classfyNameChanges('渝西地区')" v-if="classfyName =='渝西地区' " src="./qximg/open.svg" alt="">
          </div>
          <div v-if="classfyName =='渝西地区' " class="zhuanyeLayerStyle-top-sj-content">
            <span v-for="item in classfyData['渝西地区']" :key="item.id" @click="layerChange(item.id,'渝西地区')" :class="layerList['渝西地区'].indexOf(item.id)!==-1?'activeSpan':''">{{item.name}}</span>
          </div>
          <div class="sjname">渝东新城
            <img @click="classfyNameChange('渝东新城')" v-if="classfyName !='渝东新城' " src="./qximg/close.svg" alt="">
            <img @click="classfyNameChanges('渝东新城')" v-if="classfyName =='渝东新城' " src="./qximg/open.svg" alt="">
          </div>
          <div v-if="classfyName =='渝东新城' " class="zhuanyeLayerStyle-top-sj-content">
            <span v-for="item in classfyData['渝东新城']" :key="item.id" @click="layerChange(item.id,'渝东新城')" :class="layerList['渝东新城'].indexOf(item.id)!==-1?'activeSpan':''">{{item.name}}</span>
          </div>
          <div class="sjname">渝东北
            <img @click="classfyNameChange('渝东北')" v-if="classfyName !='渝东北' " src="./qximg/close.svg" alt="">
            <img @click="classfyNameChanges('渝东北')" v-if="classfyName =='渝东北' " src="./qximg/open.svg" alt="">
          </div>
          <div v-if="classfyName =='渝东北' " class="zhuanyeLayerStyle-top-sj-content">
            <span v-for="item in classfyData['渝东北']" :key="item.id" @click="layerChange(item.id,'渝东北')" :class="layerList['渝东北'].indexOf(item.id)!==-1?'activeSpan':''">{{item.name}}</span>
          </div>
          <div class="sjname">渝东南
            <img @click="classfyNameChange('渝东南')" v-if="classfyName !='渝东南' " src="./qximg/close.svg" alt="">
            <img @click="classfyNameChanges('渝东南')" v-if="classfyName =='渝东南' " src="./qximg/open.svg" alt="">
          </div>
          <div v-if="classfyName =='渝东南' " class="zhuanyeLayerStyle-top-sj-content">
            <span v-for="item in classfyData['渝东南']" :key="item.id" @click="layerChange(item.id,'渝东南')" :class="layerList['渝东南'].indexOf(item.id)!==-1?'activeSpan':''">{{item.name}}</span>
          </div>
        </div>
      </div>
      <div class="zhuanyeLayerStyle-bot">
        <div @click="zhuanyeSearchReset()">重置</div>
<!--        <div @click="zhuanyeSearch()">推演</div>-->
        <div @click="zhuanyeSearch()">查询</div>
      </div>
    </div>
    <div id="zhuanye" class="zhuanyeLayer" style="display: none">
      <div class="zhuanyeLayer-title">物候因子</div>
      <div class="zhuanyeLayer-content">
        <a-radio-group @change="sourcesChange" v-model="querParam.sources">
          <a-row>
            <a-col :span="6">
              <a-radio value="可燃物(MC)"> 可燃物(MC) </a-radio>
            </a-col>
            <a-col :span="6">
              <a-radio value="土壤(MC)"> 土壤(MC) </a-radio>
            </a-col>
            <a-col :span="6">
              <a-radio value="可燃物载量"> 可燃物载量 </a-radio>
            </a-col>
            <a-col :span="6">
              <a-radio value="可燃物分类"> 可燃物分类 </a-radio>
            </a-col>
          </a-row>
        </a-radio-group>
      </div>
      <template v-if="querParam.sources == '可燃物分类'">
        <div class="zhuanyeLayer-title">中心城区</div>
        <div class="zhuanyeLayer-content pddlr">
          <a-checkbox-group v-model="layerList['中心城区']" @change="krwadd">
            <a-row>
              <a-col
                v-for="item in classfyData['中心城区']"
                :key="item.id"
                :span="item.name == '九龙坡区' || item.name == '沙坪坝区' || item.name == '大渡口区' ? 6 : 6"
              >
                <a-checkbox :value="item.id"> {{ item.name }} </a-checkbox>
              </a-col>
            </a-row>
          </a-checkbox-group>
        </div>
        <div class="zhuanyeLayer-title">渝西地区</div>
        <div class="zhuanyeLayer-content pddlr">
          <a-checkbox-group v-model="layerList['渝西地区']" @change="krwadd1">
            <a-row>
              <a-col v-for="item in classfyData['渝西地区']" :key="item.id" :span="6">
                <a-checkbox :value="item.id"> {{ item.name }} </a-checkbox>
              </a-col>
            </a-row>
          </a-checkbox-group>
        </div>
        <div class="zhuanyeLayer-title">渝东新城</div>
        <div class="zhuanyeLayer-content pddlr">
          <a-checkbox-group v-model="layerList['渝东新城']" @change="krwadd4">
            <a-row>
              <a-col v-for="item in classfyData['渝东新城']" :key="item.id" :span="item.name == '万盛经开区' ? 6 : 6">
                <a-checkbox :value="item.id"> {{ item.name }} </a-checkbox>
              </a-col>
            </a-row>
          </a-checkbox-group>
        </div>
        <div class="zhuanyeLayer-title">渝东北</div>
        <div class="zhuanyeLayer-content pddlr">
          <a-checkbox-group v-model="layerList['渝东北']" @change="krwadd2">
            <a-row>
              <a-col v-for="item in classfyData['渝东北']" :key="item.id" :span="6">
                <a-checkbox :value="item.id"> {{ item.name }} </a-checkbox>
              </a-col>
            </a-row>
          </a-checkbox-group>
        </div>
        <div class="zhuanyeLayer-title">渝东南</div>
        <div class="zhuanyeLayer-content pddlr">
          <a-checkbox-group v-model="layerList['渝东南']" @change="krwadd3">
            <a-row>
              <a-col v-for="item in classfyData['渝东南']" :key="item.id" :span="6">
                <a-checkbox :value="item.id"> {{ item.name }} </a-checkbox>
              </a-col>
            </a-row>
          </a-checkbox-group>
        </div>
      </template>
      <template v-else>
        <div class="zhuanyeLayer-title">数据来源</div>
        <div v-if="querParam.sources == '可燃物载量'" class="zhuanyeLayer-content">
          <a-radio-group v-model="querParam.dataSource">
            <a-row>
              <a-col :span="12">
                <a-radio value="风险普查"> 风险普查 </a-radio>
              </a-col>
              <a-col :span="12">
                <a-radio value="实验样地"> 实验样地 </a-radio>
              </a-col>
            </a-row>
          </a-radio-group>
        </div>
        <div v-else class="zhuanyeLayer-content">
          <a-radio-group @change="sourcesChanges" v-model="querParam.dataSource">
            <a-row>
              <a-col :span="8">
                <a-radio value="1"> 监测站 </a-radio>
              </a-col>
              <a-col v-if="querParam.sources == '可燃物(MC)'" :span="8">
                <a-radio value="2"> 人工上报 </a-radio>
              </a-col>
            </a-row>
          </a-radio-group>
        </div>
        <div v-if="querParam.sources == '可燃物载量'" class="zhuanyeLayer-title">可燃物分类</div>
        <div v-if="querParam.sources == '可燃物载量'" class="zhuanyeLayer-content">
          <a-radio-group v-model="querParam.combustibleType">
            <a-row>
              <a-col :span="8">
                <a-radio value="乔木"> 乔木 </a-radio>
              </a-col>
              <a-col :span="8">
                <a-radio value="灌木"> 灌木 </a-radio>
              </a-col>
              <a-col :span="8">
                <a-radio value="其他"> 其他 </a-radio>
              </a-col>
            </a-row>
          </a-radio-group>
        </div>
        <div class="zhuanyeLayer-title" v-if="querParam.sources == '土壤(MC)'">土壤深度</div>
        <div class="zhuanyeLayer-content" v-if="querParam.sources == '土壤(MC)'">
          <a-radio-group v-model="querParam.dataSourcelevel">
            <a-row>
              <a-col :span="8">
                <a-radio value="1"> 第一层 </a-radio>
              </a-col>
              <a-col :span="8">
                <a-radio value="2"> 第二层 </a-radio>
              </a-col>
              <a-col :span="8">
                <a-radio value="3"> 第三层 </a-radio>
              </a-col>
            </a-row>
          </a-radio-group>
        </div>
        <div class="zhuanyeLayer-title">类型</div>
        <div class="zhuanyeLayer-content">
          <a-checkbox-group
            v-model="querParam.combustibleType"
            v-if="querParam.sources == '可燃物(MC)' && querParam.dataSource == '2'"
          >
            <a-row>
              <a-col :span="8">
                <a-checkbox value="针叶"> 针叶 </a-checkbox>
              </a-col>
              <a-col :span="8">
                <a-checkbox value="阔叶"> 阔叶 </a-checkbox>
              </a-col>
              <a-col :span="8">
                <a-checkbox value="竹叶"> 竹叶 </a-checkbox>
              </a-col>
              <a-col :span="8">
                <a-checkbox value="草本"> 草本 </a-checkbox>
              </a-col>
              <a-col :span="8">
                <a-checkbox value="其他"> 其他 </a-checkbox>
              </a-col>
            </a-row>
          </a-checkbox-group>
          <a-radio-group
            v-model="querParam.type"
            @change="setTime()"
            v-if="querParam.sources == '可燃物(MC)' && querParam.dataSource == '1'"
          >
            <a-row>
              <a-col :span="8">
                <a-radio value="逐时"> 逐时 </a-radio>
              </a-col>
              <a-col :span="8">
                <a-radio value="日最低"> 日最低 </a-radio>
              </a-col>
              <a-col :span="8">
                <a-radio value="最低"> 最低 </a-radio>
              </a-col>
            </a-row>
          </a-radio-group>
          <a-radio-group @change="setTime()" v-model="querParam.type" v-if="querParam.sources == '土壤(MC)'">
            <a-row>
              <a-col :span="8">
                <a-radio value="逐时"> 逐时 </a-radio>
              </a-col>
              <a-col :span="8">
                <a-radio value="日最低"> 日最低 </a-radio>
              </a-col>
              <a-col :span="8">
                <a-radio value="最低"> 最低 </a-radio>
              </a-col>
            </a-row>
          </a-radio-group>
          <a-radio-group v-model="querParam.type" v-if="querParam.sources == '可燃物载量'">
            <a-row>
              <a-col :span="8">
                <a-radio value="2021"> 2021年 </a-radio>
              </a-col>
              <a-col :span="8">
                <a-radio value="2022"> 2022年 </a-radio>
              </a-col>
              <a-col :span="8">
                <a-radio value="2023"> 2023年 </a-radio>
              </a-col>
            </a-row>
          </a-radio-group>
        </div>
        <div class="zhuanyeLayer-title" v-if="querParam.sources == '可燃物(MC)' && querParam.dataSource == '2'">
          干湿程度
        </div>
        <div class="zhuanyeLayer-content" v-if="querParam.sources == '可燃物(MC)' && querParam.dataSource == '2'">
          <a-checkbox-group v-model="querParam.dryWetDegree">
            <a-row>
              <a-col :span="8">
                <a-checkbox value="很干"> 很干 </a-checkbox>
              </a-col>
              <a-col :span="8">
                <a-checkbox value="干"> 干 </a-checkbox>
              </a-col>
              <a-col :span="8">
                <a-checkbox value="一般"> 一般 </a-checkbox>
              </a-col>
              <a-col :span="8">
                <a-checkbox value="湿"> 湿 </a-checkbox>
              </a-col>
              <a-col :span="8">
                <a-checkbox value="很湿"> 很湿 </a-checkbox>
              </a-col>
            </a-row>
          </a-checkbox-group>
        </div>
        <div class="zhuanyeLayer-title" v-if="querParam.sources == '可燃物(MC)' && querParam.dataSource == '2'">
          时间类型
        </div>
        <div class="zhuanyeLayer-content" v-if="querParam.sources == '可燃物(MC)' && querParam.dataSource == '2'">
          <a-date-picker
            formt="YYYY-MM-DD"
            class="dates"
            valueFormat="yyyy-MM-DD"
            v-model="querParam.date"
            :popupStyle="{ zIndex: 55555550, 'border-radius': '4px' }"
            @change="onChangedates"
          />
          <!-- :disabledDate="disabledDate" 日期时间范围控制-->
        </div>
        <div class="zhuanyeLayer-date" v-if="querParam.sources == '可燃物(MC)' && querParam.type == '最低'">
          <a-range-picker
            formt="YYYY-MM-DD"
            valueFormat="yyyy-MM-DD"
            v-model="querParam.date"
            :popupStyle="{ zIndex: 55555550, 'border-radius': '4px' }"
          />
        </div>
        <div class="zhuanyeLayer-date" v-if="querParam.sources == '土壤(MC)' && querParam.type == '最低'">
          <a-range-picker
            formt="YYYY-MM-DD"
            valueFormat="yyyy-MM-DD"
            v-model="querParam.date"
            :popupStyle="{ zIndex: 55555550, 'border-radius': '4px' }"
          />
        </div>
      </template>
      <div v-if="querParam.sources != '可燃物分类'" class="zhuanyeLayer-bottom">
        <div>重置</div>
        <div @click="zhuanyeSearch()">查询</div>
      </div>
    </div>
    <div class="marsfa-topContent">
      <div>{{ topTitle.label }}</div>
      <div>
        <span>{{ topTitle.startTime  }}</span> <span v-if="topTitle.endTime">-</span
        ><span>{{ topTitle.endTime }}</span>
      </div>
    </div>
  </div>
</template>

<script>
var mapsqx
var graphicLayerQx
var canvasWindLayer
var graphicLayerFeng
import { kriging_bounds, kriging_colors } from './kriging/krigingConfig'
import { kriging } from './kriging/kriging'
import Mars3d from '@/components/mars-map/index.vue'
import QxBotVue from './newComponent/qxBotwh.vue'
import { getAction, postAction } from '../../api/manage'
import Jsons from './rwimg/cq.json'
import Tenweather from './newComponent/krwdetail.vue'
import moment from 'moment'
import { DEPART, USER_CODE, ORGCODE, USER_INFO } from '@/store/mutation-types'
import Vue from 'vue'
import { classfyData } from './newComponent/krwClassfy'
export default {
  components: { Mars3d, QxBotVue, Tenweather },
  data() {
    return {
      classfyName:null,
      zylayer: null,
      stationDeed:1,
      topTitle: {
        label: null,
        startTime: null,
        endTime: null,
      },
      classfyData,
      pointData: [],
      isShow: {
        value: true,
        color: true,
      },
      selectTuli: null,
      tuliStatus: false,
      colorDiv: {
        '可燃物(MC)': {
          name: '可燃物含水率(%)',
          colors: [
            { color: 'rgba(219, 0, 0, 1)', num: 10 },
            { color: 'rgba(233, 162, 38, 1)', num: 15 },
            { color: 'rgba(255, 255, 151, 1)', num: 20 },
            { color: 'rgba(103, 219, 255, 1)', num: 25 },
            { color: 'rgba(108, 167, 252, 1)', num: 30 },
            { color: 'rgba(181, 207, 246, 1)', num: null },
          ],
        },
        '土壤(MC)': {
          name: '土壤含水率(%)',
          colors: [
            { color: 'rgb(230, 247, 255)', num: 0 },
            { color: 'rgb(145, 213, 255)', num: 20 },
            { color: 'rgb(64, 169, 255)', num: 40 },
            { color: 'rgb(24, 144, 255)', num: 60 },
            { color: 'rgb(9, 109, 217)', num: 80 },
            { color: 'rgb(0, 58, 140)', num: null },
          ],
        },
      },
      zhuanyestatus: false,
      querParam: {
        sources: null,
        type: null,
        date: null,
        dataSource:null,
        dataSourcelevel: null,
        combustibleType: [],
        dryWetDegree: [],
        krwType: '1',
      },
      currentTime: new Date(moment().format('YYYY-MM-DD HH:mm:ss')),
      timeType: '1',
      besData: {
        addressAndOrgCodeVO: {},
      },
      openfeng: 1,
      botStatus: false,
      selmenu: 0,
      seltype: 1,
      type: [
        { id: 1, name: '实况' },
        { id: 2, name: '2h' },
        { id: 3, name: '12h' },
        { id: 4, name: '24h' },
        { id: 5, name: '48h' },
      ],
      typefeng: [
        { id: 1, name: '开启效果' },
        { id: 2, name: '关闭效果' },
      ],
      toolbar: [
        { id: 1, img: require('./qximg/tc.svg'), selimg: require('./qximg/wdsel.svg'), title: '图层' },
        { id: 3, img: require('./qximg/ls.svg'), selimg: require('./qximg/fssel.svg'), title: '工具' },
        { id: 4, img: require('./qximg/qp.svg'), selimg: require('./qximg/ylsel.svg'), title: '全屏' },
        { id: 5, img: require('./qximg/zy.svg'), selimg: require('./qximg/selzy.svg'), title: '专业' },
        { id: 6, img: require('./krwimg/dx.svg'), selimg: require('./krwimg/dx.svg'), title: '地形' },
      ],
      menu: [
        { id: 4, img: require('./krwimg/krw.svg'), selimg: require('./krwimg/krwsel.svg'), title: '可燃物(MC)' },
        { id: 1, img: require('./krwimg/tr.svg'), selimg: require('./krwimg/trsel.svg'), title: '土壤(MC)' },
        { id: 3, img: require('./krwimg/zl.svg'), selimg: require('./krwimg/zlsel.svg'), title: '可燃物载量' },
        // { id: 8, img: require('./krwimg/fl.svg'), selimg: require('./krwimg/flsel.svg'), title: '可燃物分类' },
      ],
      layerList: {
        中心城区: [],
        渝西地区: [],
        渝东新城: [],
        渝东北: [],
        渝东南: [],
      },
    }
  },
  methods: {
    classfyNameChange(type){
      this.classfyName = type
    },
    classfyNameChanges(){
      this.classfyName = null
    },
    zhuanyeSearchReset(){
      let that = this
      var flag = mapsqx.getLayerById('qxwd')
      if (flag) {
        flag.show = false
        flag.destroy()
      }
      this.zhuanyestatus = false
      this.tuliStatus = false
      graphicLayerQx.clear()
            graphicLayerFeng.clear()
      this.topTitle = {
              label: null,
              startTime: null,
              endTime: null,
            }
            that.clearKrwclassfy()
    },
     dataSourcelevelChange(type){
      
          this.querParam.dataSourcelevel=type
    },
    combustibleTypeChange(type){
      const index = this.querParam.combustibleType.indexOf(type);
      if (index !== -1) {
          // 如果数组中存在该值，删除它
          this.querParam.combustibleType.splice(index, 1);
      } else {
          // 如果数组中不存在该值，添加它
          this.querParam.combustibleType.push(type);
      }
    },
    dryWetDegreeChange(type){
      const index = this.querParam.dryWetDegree.indexOf(type);
      if (index !== -1) {
          // 如果数组中存在该值，删除它
          this.querParam.dryWetDegree.splice(index, 1);
      } else {
          // 如果数组中不存在该值，添加它
          this.querParam.dryWetDegree.push(type);
      }
    },
    topLabel(type, num) {
      // 创建一个表示特定日期时间的Date对象（2024年9月2日15:00:00）
      const specificDate = moment(this.currentTime, 'YYYY-MM-DD HH:mm:ss')
      // 创建一个表示当前日期时间的Date对象
      const currentDate = moment().format('yyyy-MM-DD HH') + ':00:00'
      // 比较特定日期和当前日期
      let str
      if (specificDate.isAfter(currentDate)) {
        str = '预报'
      } else if (specificDate.isBefore(currentDate)) {
        str = '实况'
      } else {
        str = '实况'
      }
      if (num == 1) {
        switch (type) {
          case 1:
            if (str == '预报') {
              this.topTitle.label = '逐小时土壤含水率' + str,
              this.topTitle.startTime = moment(this.currentTime).format('yyyy-MM-DD HH') + ':00'
              this.topTitle.endTime = specificDate.add(1, 'hours').format('YYYY-MM-DD HH') + ':00'
            } else {
              this.topTitle = {
              label: '逐小时土壤含水率' + str,
              startTime: specificDate.subtract(1, 'hours').format('YYYY-MM-DD HH:mm'),
              endTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
            }
            }


            
            break
          case 4:
            if (str == '预报') {
              this.topTitle.label = '逐小时可燃物含水率' + str,
              this.topTitle.startTime = moment(this.currentTime).format('yyyy-MM-DD HH') + ':00'
              this.topTitle.endTime = specificDate.add(1, 'hours').format('YYYY-MM-DD HH') + ':00'
            } else {
              this.topTitle = {
              label: '逐小时可燃物含水率' + str,
              startTime: specificDate.subtract(1, 'hours').format('YYYY-MM-DD HH:mm'),
              endTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
            }
            }


            
            break
          default:
            break
        }
      }
      if (num == 2) {
        if (type.sources == '可燃物(MC)') {
          if (type.type == '逐时') {
            if (str == '预报') {
              this.topTitle.label = '逐小时可燃物含水率' + str,
              this.topTitle.startTime = moment(this.currentTime).format('yyyy-MM-DD HH') + ':00'
              this.topTitle.endTime = specificDate.add(1, 'hours').format('YYYY-MM-DD HH') + ':00'
            } else {
              this.topTitle = {
              label: '逐小时可燃物含水率' + str,
              startTime: specificDate.subtract(1, 'hours').format('YYYY-MM-DD HH') + ':00',
              endTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
            }
            }
            
          } else {
            this.topTitle = {
              label: type.type + '可燃物含水率' + str,
              startTime: moment(this.currentTime).format('MM月DD日'),
            }
          }
        }else if (type.sources == '土壤(MC)') {
          if (type.type == '逐时') {
            if (str == '预报') {
              this.topTitle.label = '逐小时土壤含水率' + str,
              this.topTitle.startTime = moment(this.currentTime).format('yyyy-MM-DD HH') + ':00'
              this.topTitle.endTime = specificDate.add(1, 'hours').format('YYYY-MM-DD HH') + ':00'
            } else {
              this.topTitle = {
              label: '逐小时土壤含水率' + str,
              startTime: specificDate.subtract(1, 'hours').format('YYYY-MM-DD HH') + ':00',
              endTime: moment(this.currentTime).format('yyyy-MM-DD HH') + ':00',
            }
            }


            
          } else {
            this.topTitle = {
              label: type.type + '土壤含水率' + str,
              startTime: moment(this.currentTime).format('MM月DD日'),
            }
          }
        }else{
          this.topTitle = {
            label: null,
            startTime: null,
            endTime: null,
          }
        }
      }
      if(this.topTitle.startTime&&this.topTitle.endTime){
        let stdate = moment(this.topTitle.startTime)
        let endate = moment(this.topTitle.endTime)
        const sameDay = stdate.isSame(endate, 'day');
        console.log('wwwwwwwww',sameDay)
        if(sameDay){
          this.topTitle.startTime = stdate.format('MM月DD日 HH时') 
          this.topTitle.endTime = endate.format('HH时')
        }else{
          this.topTitle.startTime = stdate.format('MM月DD日 HH时') 
          this.topTitle.endTime = endate.format('MM月DD日 HH时') 
        }
      }
    },
    layerChange(id,type){
      const index = this.layerList[type].indexOf(id);
      if (index !== -1) {
          // 如果数组中存在该值，删除它
          this.layerList[type].splice(index, 1);
      } else {
          // 如果数组中不存在该值，添加它
          this.layerList[type].push(id);
      }
      this.newkrwadd(type)
    },
    addKrwLayer(type, num) {
      let arr = this.layerList[type]
      if (num == 1) {
        arr.map((item) => {
          var flag = mapsqx.getLayerById(item)
          if (flag) {
            mapsqx.removeLayer(flag)
          }
        })
        return
      }

      let weiadd = this.classfyData[type].filter((element) => !arr.includes(element.name))
      weiadd.map((item) => {
        var flag = mapsqx.getLayerById(item.name)
        if (flag) {
          mapsqx.removeLayer(flag)
        } else {
        }
      })

      arr.map((item) => {
        var flag = mapsqx.getLayerById(item)
        if (flag) {
        } else {
          let result = this.classfyData[type].find((items) => items.id === item)
          if(!result.url){
            return
          }
          result.zIndex = 17
          var tileLayer = new mars3d.layer.WmsLayer(result)
          mapsqx.addLayer(tileLayer)
        }
      })
    },
    krwadd(a, b) {
      this.addKrwLayer('中心城区')
    },
    krwadd1(a, b) {
      this.addKrwLayer('渝西地区')
    },
    krwadd4(a, b) {
      this.addKrwLayer('渝东新城')
    },
    krwadd2(a, b) {
      this.addKrwLayer('渝东北')
    },
    krwadd3(a, b) {
      this.addKrwLayer('渝东南')
    },
     newkrwadd(type) {
      this.addKrwLayer(type)
    },
    setTime() {
      this.currentTime = new Date((moment().subtract(1, 'hours')).format('YYYY-MM-DD HH:mm:ss'))
    },
    sourcesChanges(e) {
      this.querParam.type = null
      this.querParam.date = null
      if (this.querParam.dataSource == 2 && this.querParam.sources == '可燃物(MC)') {
        var flag = mapsqx.getLayerById('qxwd')
        if (flag) {
          flag.show = false
          flag.destroy()
        }
      }
    },
    disabledDate(date) {
       if (!date) {
        return false;
      }
      const currentDate = new Date();
      const diff = Math.floor((date - currentDate) / (1000 * 60 * 60 * 24)); // 计算日期差值
      console.log(diff)
      return diff > 3 || diff < -8;
    },
    onChangedates() {},
    onChangeVlaue(e) {
      graphicLayerFeng.clear()
      if (this.isShow.value) {
        this.addPoint()
      } else {
        graphicLayerFeng.clear()
      }
    },
    onChangeColor(e) {
      console.log(e)
      if (this.isShow.color) {
        if (!this.zhuanyestatus) {
          this.getImg(this.selectTuli)
          // mapsqx.on('click', this.clickmap)
        } else {
          var flag = mapsqx.getLayerById('qxwd')
          if (flag) {
            flag.show = true
          }
        }
      } else {
        var flag = mapsqx.getLayerById('qxwd')
        // mapsqx.off('click', this.clickmap)
        if (flag) {
          flag.show = false
        }
      }
    },
    dataSourceChange(type) {
      this.querParam.dataSource = type
      if(type === '2'){ //人工上报
        this.querParam.combustibleType=['针叶','阔叶','竹叶','草本','其他']
        this.querParam.dryWetDegree=['很干','干','一般','湿','很湿']
      }
      if(this.querParam.sources == '可燃物(MC)'){
        this.querParam.type = '逐时'
        this.querParam.date = moment().add(-1,'days').format('YYYY-MM-DD')
      }
    },
    typeChange(type){
      this.querParam.type = type
      this.setTime()
    },
    krwTypeChange(type){
      console.log('传入类型:', typeof type, '值:', type)
      console.log('当前krwType类型:', typeof this.querParam.krwType, '值:', this.querParam.krwType)
      this.querParam.krwType = type
      console.log('赋值后比较:', this.querParam.krwType == type)
      this.setTime()
    },
    sourcesChange(type) {
      this.querParam = {
        sources: null,
        type: null,
        date: null,
        dataSource:null,
        dataSourcelevel: null,
        combustibleType: [],
        dryWetDegree: [],
        krwType: '1',
      },
      this.querParam.sources = type
      this.classfyName = null
      console.log(this.querParam)
      if(this.querParam.sources=='可燃物载量'){
        this.querParam.dataSource='风险普查'
        this.querParam.type = 2021
      }else if(this.querParam.sources=='可燃物(MC)'){
        this.querParam.dataSource='1'
        this.querParam.type = '逐时'
      }else if(this.querParam.sources=='土壤(MC)'){
        this.querParam.dataSource='1'
        this.querParam.type = '逐时'
        this.querParam.dataSourcelevel = 1
      }else{
        this.querParam.dataSource='1'
      }
      this.topTitle = {
            label: null,
            startTime: null,
            endTime: null,
          }
      this.querParam.date = null
      this.currentTime = new Date((moment().subtract(1, 'hours')).format('YYYY-MM-DD HH:mm:ss'))
      var flag = mapsqx.getLayerById('qxwd')
      if (flag) {
        flag.show = false
        flag.destroy()
      }
      graphicLayerFeng.clear()
      this.clearKrwclassfy()
    },
    clearKrwclassfy() {
      // 清除可燃物分类图层
      this.addKrwLayer('中心城区', 1)
      this.addKrwLayer('渝西地区', 1)
      this.addKrwLayer('渝东新城', 1)
      this.addKrwLayer('渝东南', 1)
      this.addKrwLayer('渝东北', 1)
      this.layerList = {
        中心城区: [],
        渝西地区: [],
        渝东新城: [],
        渝东北: [],
        渝东南: [],
      }
    },
    changeTimes(times) {
      this.isShow.value = true
      this.isShow.color = true
      this.currentTime = times
      if (this.zhuanyestatus) {
        this.topLabel(this.querParam, 2)
        this.getZydata()
        return
      }
      switch (this.selmenu) {
        case 1:
          //土壤(MC)
          this.getImg('土壤(MC)', window._CONFIG['wd'])
          this.topLabel(this.selmenu, 1)

          break
        case 2:
          //湿度
          this.getImg('湿度', window._CONFIG['sd'])
          break
        case 3:
          //风速/风向
          this.getImg('风速/风向', window._CONFIG['土壤(MC)'])
          break
        case 4:
          //可燃物(MC)
          this.getImg('可燃物(MC)', window._CONFIG['jyl'])
          this.topLabel(this.selmenu, 1)
          break
        case 5:
          //气压
          this.getImg('气压', window._CONFIG['qy'])
          break
        case 6:
          this.$message.success('暂无数据')
          //气象雷达
          this.getImg('雷达', window._CONFIG['土壤(MC)'])
          break
        case 7:
          this.$message.success('暂无数据')
          //辐射
          this.getImg('辐射', window._CONFIG['土壤(MC)'])
          break
        default:
          break
      }
    },
    getZydata() {
      this.isShow.color = true
      var flag = mapsqx.getLayerById('qxwd')
      if (flag) {
        flag.show = false
        flag.destroy()
      }
      if(this.querParam.sources == '可燃物载量'){
        if(this.querParam.dataSource == '风险普查'){
          let tileLayerss = new mars3d.layer.WmsLayer({
              id: 'qxwd',
              url: 'http://58.144.147.215:90/geoservers/geoserver/fph/wms',
              layers: 'fph:web_plot_survey',
              parameters: {
                transparent: true,
                format: 'image/png',
              },
              getCapabilities:false,
              enablePickFeatures: true,
              popup: 'all',
              show: true,
              zIndex:17,
            })
            mapsqx.addLayer(tileLayerss)
        }else if(this.querParam.dataSource == '实验样地'){
          let tileLayerss = new mars3d.layer.WmsLayer({
              id: 'qxwd',
              url: 'http://58.144.147.215:90/geoservers/geoserver/fph/wms',
              layers: 'fph:gis_combustible_msg',
              parameters: {
                transparent: true,
                format: 'image/png',
              },
              getCapabilities:false,
              enablePickFeatures: true,
              popup: 'all',
              show: true,
              zIndex:17,
            })
            mapsqx.addLayer(tileLayerss)
        }
        return
      }
      console.log(this.querParam)
      let par = {
        time: moment(this.currentTime).format('YYYY-MM-DD HH') + ':00:00',
        sysOrgCode: Vue.ls.get(USER_INFO).orgCode,
        // factor: this.querParam.sources,
        stationDeed:this.stationDeed,
        dataSource: this.querParam.dataSource,
      }
      if (this.querParam.type) {
        if (this.querParam.type.indexOf('最高') != -1) {
          par.numState = 1
          par.time = moment(this.currentTime).format('YYYY-MM-DD')
        } else if (this.querParam.type.indexOf('最低') != -1) {
          par.numState = 2
          par.time = moment(this.currentTime).format('YYYY-MM-DD')
        } else {
          par.numState = null
        }
      }
      if (this.querParam.sources == '可燃物(MC)' && this.querParam.dataSource == '2') {
        par.dryWetDegree = this.querParam.dryWetDegree.toString()
        par.combustibleType = this.querParam.combustibleType.toString()
        par.time = this.querParam.date
      }
      if (par.factor == '可燃物分类') {
        par.time = moment(this.currentTime).format('YYYY-MM-DD')
        if (this.querParam.type == '其他') {
          par.noRainRange = this.querParam.noRainRange
        } else {
          par.noRainRange = this.querParam.type
        }
      }
      let url
      if (this.querParam.sources == '可燃物(MC)') {
        url = '/fgfws-factor-module/weather/weather/getQxCombustible'
        par.stationType = 1
        par.krwType = this.querParam.krwType
      }
      if (this.querParam.sources == '土壤(MC)') {
        url = '/fgfws-factor-module/weather/weather/getQxSoil'
      }
      this.topLabel(this.querParam, 2)
      postAction(url, par)
        .then((res) => {
          if (res.code == 500) {
            this.$message.error(res.message)
            return
          }
          this.pointData = res.result
          if (this.querParam.sources == '可燃物(MC)' && this.querParam.dataSource == '2') {
            this.addPoint(1)
            return
          }
          this.addPoint()
          if (this.querParam.sources == '可燃物载量') {
            this.initFeng(res.result)
          } else {
            this.addWmsLayer()
          }
        })
        .catch((err) => {
          this.$message.error(err.message)
        })
    },
    addWmsLayer() {
      let layers
      switch (this.querParam.sources) {
        case '可燃物(MC)':
          if(this.querParam.krwType=='1'){
            layers = 'fph:gis_fzz'
          }else{
            layers = 'fph:gis_krw10'
          }
          break
        case '土壤(MC)':
          layers = 'fph:gis_hsl'
          break
        case '湿度':
          layers = 'fph:gis_humidity_level'
          break
        case '气压':
          layers = 'fph:gis_pressure_level '
          break
        case '辐射':
          layers = 'fph:gis_zfs_level '
          break
        default:
          break
      }
      if (!layers) {
        return
      }
      let time
      if (this.querParam.type) {
        if (this.querParam.type.indexOf('最高') != -1) {
          time = moment(this.currentTime).format('YYYY-MM-DD')
        } else if (this.querParam.type.indexOf('最低') != -1) {
          time = moment(this.currentTime).format('YYYY-MM-DD')
        } else {
          time = moment(this.currentTime).format('YYYY-MM-DD HH') + ':00:00'
        }
      }
      let type = this.querParam.dataSource==-1?2:this.querParam.dataSource
      var cql = `sysOrgCode like '${Vue.ls.get(USER_INFO).orgCode}%' and level_time='${time}' and region like '%${this.stationDeed}%' and type like '%1%'`
      var tileLayer = new mars3d.layer.WmsLayer({
        id: 'qxwd',
        url: 'http://58.144.147.215:90/geoservers/geoserver/fph/wms',
        layers: layers,
        parameters: {
          transparent: true,
          format: 'image/png',
          cql_filter: cql,
        },
        getCapabilities:false,
        enablePickFeatures: false,
        popup: false,
        zIndex:17,
        show: true,
      })
      mapsqx.addLayer(tileLayer)
    },
    leftMenu(obj) {
      let that = this
      if (obj.id == 6) {
        let opt = {
          name: '态势分析',
          icon: 'fa fa-object-group',
          uri: 'widgets/denggaoxian/widget.js',
        }
        mars3d.widget.activate(opt)
      }
      if (obj.id == 5) {
        if(this.zylayer){
          this.zylayer = false
          that.tuliStatus = false
            that.zhuanyestatus = false
            that.topTitle = {
            label: null,
            startTime: null,
            endTime: null,
          }
            this.querParam = {
              sources: '可燃物(MC)',
              dataSource:'1',
              type: '逐时',
              date: null,
              dataSourcelevel: null,
              combustibleType: [],
              dryWetDegree: [],
              krwType: '1',
            }
          graphicLayerQx.clear()
            graphicLayerFeng.clear()
            var flag = mapsqx.getLayerById('qxwd')
            if (flag) {
              flag.show = false
            }
            return
        }
        this.zylayer = true
        this.querParam = {
              sources: '可燃物(MC)',
              dataSource:'1',
              type: '逐时',
              date: null,
              dataSourcelevel: null,
              combustibleType: [],
              dryWetDegree: [],
          krwType: '1',
            }
        this.currentTime = (moment().subtract(1, 'hours')).format('yyyy-MM-DD HH') + ':00:00'
        graphicLayerQx.clear()
        var flag = mapsqx.getLayerById('qxwd')
        // mapsqx.off('click', this.clickmap)
        if (flag) {
          flag.show = false
        }
        this.tuliStatus = false
        this.selmenu = null
        return
        if (this.zylayer) {
          return
        }
        this.zylayer = layer.open({
          id: `zhuanyesss123`,
          title: '风险研判',
          skin: 'layer_styleback',
          type: 1,
          offset: 'r',
          shade: false,
          resize: false,
          content: $(`#zhuanye`),
          end: function (a, b) {
            that.topTitle = {
            label: null,
            startTime: null,
            endTime: null,
          }
            layer.close(that.zylayer)
            that.zylayer = null
            that.tuliStatus = false
            that.zhuanyestatus = false
            that.botStatus = false
            that.querParam = {
              sources: null,
              dataSource:null,
              type: null,
              date: null,
            }
            graphicLayerQx.clear()
            graphicLayerFeng.clear()
            var flag = mapsqx.getLayerById('qxwd')
            if (flag) {
              flag.show = false
            }
            that.clearKrwclassfy()
          },
          success: function (layero, index) {},
        })
      }
      if (obj.id == 4) {
        let element = document.documentElement // 获取整个文档
        if (document.fullscreenElement) {
          document.exitFullscreen()
        } else {
          element.webkitRequestFullscreen()
        }
      }
      if (obj.id == 1) {
        let opt = {
          name: '图层',
          icon: 'fa fa-tasks',
          uri: 'widgets/manageLayers/widget.js',
        }
        mars3d.widget.activate(opt)
      }
      if (obj.id == 3) {
        let opt = {
          name: '图上量算',
          icon: 'fa fa-calculator',
          uri: 'widgets/measure/widget.js',
        }
        mars3d.widget.activate(opt)
      }
      console.log(obj)
    },
    changeBotstaus() {
      this.botStatus = false
    },
    async getImg(type, colors) {
      let shadow = layer.load(0, {
        shade: [0.5, '#000'],
        content: '数据加载中,请稍后...'
      })
      graphicLayerFeng.clear()
      var flag = mapsqx.getLayerById('qxwd')
      if (flag) {
        flag.show = false
        flag.destroy()
      }
      let par = {
        sysOrgCode: Vue.ls.get(USER_INFO).orgCode,
        time: moment(this.currentTime).format('YYYY-MM-DD HH') + ':00:00',
        dataSource: 1,//1是实体监测站2人工上报
        stationDeed:this.stationDeed
      }

      if(type == '可燃物载量'){
        graphicLayerQx.clear()
          var tileLayerss = new mars3d.layer.WmsLayer({
              id: 'qxwd',
              url: 'http://58.144.147.215:90/geoservers/geoserver/fph/wms',
              layers: 'fph:web_plot_survey',
              parameters: {
                transparent: true,
                format: 'image/png',
              },
              getCapabilities:false,
              enablePickFeatures: true,
              popup: 'all',
              show: true,
              zIndex:17,
            })
            mapsqx.addLayer(tileLayerss)
        layer.close(shadow)
        return
      }

      let url
      if (type == '可燃物(MC)') {
        url = '/fgfws-factor-module/weather/weather/getQxCombustible'
        par.stationType = 1
        par.krwType = this.querParam.krwType
      } else if (type == '土壤(MC)') {
        url = '/fgfws-factor-module/weather/weather/getQxSoil'
      } else {
        layer.close(shadow)
        return
      }
      let graphic = graphicLayerQx.getGraphicById('billqx')
      if (graphic) {
        let params = {
          lng: graphic.point.lng,
          lat: graphic.point.lat,
          time: par.time,
          krwType:this.querParam.krwType,
        }

        let ress = await getAction('/fgfws-factor-module/weather/weather/findQxByCoordinates?dataType=2', params)
        if (ress.code == 200) {
          this.besData = ress.result ? ress.result : { addressAndOrgCodeVO: {} }
        } else {
          this.$message.warning(ress.message)
          this.besData = { addressAndOrgCodeVO: {} }
        }
      }

      postAction(url, par)
        .then((res) => {
          console.log(res, '3===============可燃物')
          if (res.result.length == 0) {
            this.$message.warning('暂无数据')
            layer.close(shadow)
            return
          }
          this.pointData = res.result //点位数据
          let iKrwCount = 0
          this.pointData.forEach(item => {
            if (item.dataFzz === null || item.dataFzz === undefined) {
              iKrwCount++;
              console.log(`点位ID ${item.stationId || '未知'}: 可燃物含水率为空值`);
              return;
            }
            if (item.dataFzz === 0) {
              iKrwCount++;
              console.log(`点位ID ${item.stationId || '未知'}: 可燃物含水率为0`);
              return;
            }
          })
          this.addPoint()
          if (this.selmenu == '3') {
            //风场
            this.initFeng(res.result)
            //点位
            this.pointData = res.result
            layer.close(shadow)
          } else {
            let layers
            switch (type) {
              case '可燃物(MC)':
                if(this.querParam.krwType=='1'){
                  layers = 'fph:gis_fzz'
                }else{
                  layers = 'fph:gis_krw10'
                }
                break
              case '土壤(MC)':
                layers = 'fph:gis_hsl'
                break
              case '湿度':
                layers = 'fph:gis_humidity_level'
                break
              case '气压':
                layers = 'fph:gis_pressure_level'
                break
              case '辐射':
                layers = 'fph:gis_zfs_level'
                break
              default:
                break
            }
            if (!layers) {
              layer.close(shadow)
              return
            }
            var tileLayers = new mars3d.layer.WmsLayer({
              id: 'qxwd',
              url: 'http://58.144.147.215:90/geoservers/geoserver/fph/wms',
              layers: layers,
              getCapabilities:false,
              parameters: {
                transparent: true,
                format: 'image/png',
                cql_filter: `sysOrgCode like '${Vue.ls.get(USER_INFO).orgCode}%' and level_time='${moment(this.currentTime).format('YYYY-MM-DD HH') + ':00:00'}' and region like '%${this.stationDeed}%' and type like '%1%'`,
              },
              enablePickFeatures: false,
              popup: false,
              show: true,
              zIndex:17,
            })
            if(iKrwCount > 10 && type == '可燃物(MC)')
            {
              this.$message.info("未获取到数据")
              layer.close(shadow)
              return
            }
            mapsqx.addLayer(tileLayers)

            layer.close(shadow)
          }
        })
        .catch((err) => {
          this.$message.error('网络错误')
          layer.close(shadow)
        })
    },
    isPointInsideMultiPolygon(multiPolygons, point) {
      for (const polygons of multiPolygons) {
        for (const polygon of polygons) {
          let inside = false
          for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
            const xi = polygon[i][0]
            const yi = polygon[i][1]
            const xj = polygon[j][0]
            const yj = polygon[j][1]

            const intersect =
              yi > point[1] !== yj > point[1] && point[0] < ((xj - xi) * (point[1] - yi)) / (yj - yi) + xi
            if (intersect) inside = !inside
          }
          if (inside) return true
        }
      }
      return false
    },
    async clickmap(point) {
      let that = this
      // const cartesian = event.cartesian
      // const point = mars3d.LngLatPoint.fromCartesian(cartesian)
      let par = {
        lng: point.lng,
        lat: point.lat,
        time: moment(this.currentTime).format('YYYY-MM-DD HH') + ':00:00',
        krwType:this.querParam.krwType,
      }
      let polygon = Jsons.features[0].geometry.coordinates
      let points = [point.lng, point.lat]
      let flag = await this.isPointInsideMultiPolygon(polygon, points)
      if (!flag) {
        this.botStatus = false
        graphicLayerQx.clear()
        // this.$message.warning('请拾取白线边界以内的坐标！')
      } else {
        //获取最近检查站的天气 小地名
        let res = await getAction('/fgfws-factor-module/weather/weather/findQxByCoordinates?dataType=2', par)
        if (res.code == 200) {
          this.besData = res.result ? res.result : { addressAndOrgCodeVO: {} }
        } else {
          this.$message.warning(res.message)
          this.besData = { addressAndOrgCodeVO: {} }
          // return
        }

        await this.addDemoGraphic1(par)
      }
    },
    changeTypefeng(item) {
      this.openfeng = item.id
      if (item.id == 1) {
        var flag = mapsqx.getLayerById('qxwd')
        if (flag) {
          flag.show = true
        }
      }
      if (item.id == 2) {
        var flag = mapsqx.getLayerById('qxwd')
        if (flag) {
          flag.show = false
        }
      }
    },
    changeType(item) {
      if (item.id == this.seltype) {
        return
      }
      this.seltype = item.id
      this.changeMenu({ id: this.selmenu }, 1)
    },
    zhuanyeSearch() {
      console.log(this.querParam)
      // return
      this.zhuanyestatus = true
      this.tuliStatus = true
      this.selectTuli = this.querParam.sources
      var flag = mapsqx.getLayerById('qxwd')
      if (flag) {
        flag.show = false
        flag.destroy()
      }
      this.pointData = []
      if (this.querParam.type == '最高' || this.querParam.type == '最低') {
      } else {
        this.getZydata()
      }
    },
    changeMenu(item, num) {
      this.topTitle = {
            label: null,
            startTime: null,
            endTime: null,
          }
      if (this.zylayer) {
        this.$message.warning('请关闭专业模式窗口')
        return
      }
      this.currentTime = (moment().subtract(1, 'hours')).format('yyyy-MM-DD HH') + ':00:00'
      // mapsqx.on('click', this.clickmap)
      // mapsqx.off('click',this.clickmap)
      if (num == 1) {
      } else {
        this.tuliStatus = true
        if (item.id == '1') {
          this.selectTuli = '土壤(MC)'
        } else if (item.id == '3') {
          this.selectTuli = '可燃物载量'
          // mapsqx.off('click', this.clickmap)
        } else if (item.id == '4') {
          this.selectTuli = '可燃物(MC)'
        } else if (item.id == '8') {
          // mapsqx.off('click', this.clickmap)
          this.selectTuli = '可燃物分类'
        }
        this.isShow.value = true
        this.isShow.color = true
        this.$nextTick(() => {
          if (this.tuliStatus == true) {
            try {
              this.$refs.seTimeLine.getHourlyData(1)
            } catch (error) {
              
            }
          }
        })
        this.seltype = 1

        if (item.id == this.selmenu) {
          this.topTitle = {
            label: null,
            startTime: null,
            endTime: null,
          }
          this.tuliStatus = false
          // mapsqx.off('click', this.clickmap)
          this.seltype = 1
          this.selmenu = 0
          graphicLayerFeng.clear()
          graphicLayerQx.clear()
          this.botStatus = false
          var flag = mapsqx.getLayerById('qxwd')
          if (flag) {
            flag.destroy()
          }
          return
        }
      }
      this.botStatus = false
      this.selmenu = item.id

      switch (item.id) {
        case 1:
          //土壤(MC)
          this.getImg('土壤(MC)', window._CONFIG['wd'])
          this.topLabel(this.selmenu, 1)
          break
        case 3:
          //可燃物载量
          this.getImg('可燃物载量', window._CONFIG['土壤(MC)'])
          break
        case 4:
          //可燃物(MC)
          this.getImg('可燃物(MC)', window._CONFIG['jyl'])
          this.topLabel(this.selmenu, 1)
          break
        case 8:
          //气压
          this.getImg('可燃物分类', window._CONFIG['qy'])
          break
        default:
          break
      }
    },
    getKrwRG(obj) {
      //获取可燃物人工上报数据详情
      let par = {
        id: obj.id,
      }
      getAction('/fgfws-factor-module/webCombustible/webCombustible/stationDetail', par).then((res) => {
        
        this.$refs.detailsrg.setData(res.result, 1)
      })
    },
    onMapload(map) {
      let that = this
      mapsqx = map
      mapsqx.scene.morphTo2D()
      graphicLayerQx = new mars3d.layer.GraphicLayer({})
      mapsqx.addLayer(graphicLayerQx)
      graphicLayerFeng = new mars3d.layer.GraphicLayer({})
      graphicLayerFeng.on(mars3d.EventType.click, function (event) {
        console.log('监听layer，单击了矢量对象123', event)
        let obj = event.graphic.attr.data
        if (obj) {
          if (obj.combustibleType) {
            let flag = obj
            that.botStatus = true
            that.getKrwRG(flag)
          }else{
            let param = {
              lng:obj.lng,
              lat:obj.lat
            }
            that.clickmap(param)
          }
        }
      })
      mapsqx.addLayer(graphicLayerFeng)
      graphicLayerQx.on(mars3d.EventType.click, function (event) {
        console.log('监听layer，单击了矢量对象', event)
      })
      mapsqx.on('click', function (event) {
        if(!event.graphic){
          graphicLayerQx.clear()
        }
      })
    },
    addDemoGraphic1(par) {
      graphicLayerQx.clear()
      let that = this
      const graphic = new mars3d.graphic.BillboardEntity({
        id: 'billqx',
        position: [par.lng, par.lat],
        style: {
          image: require('./qximg/bill.png'),
          horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
        },
      })
      graphicLayerQx.addGraphic(graphic) // 还可以另外一种写法: graphic.addTo(graphicLayer)

      let value
      switch (this.selmenu) {
        case 1:
          value = '土壤(MC)：' + (that.besData.dataHsl ? that.besData.dataHsl : 0) + '%'
          break
        case 3:
          value = '可燃物载量：' + (that.besData.windSpeed ? that.besData.windSpeed : 0) + 'm/s'
          break
        case 4:
          value = '可燃物(MC)：' + (that.besData.dataFzz ? that.besData.dataFzz : 0) + '%'
          break
        case 8:
          value = 0
          break
        default:
          break
      }
      if(!this.selmenu){
        switch (this.querParam.sources) {
        case '土壤(MC)':
          value = '土壤(MC)：' + (that.besData.dataHsl ? that.besData.dataHsl : 0) + '%'
          break
        case 3:
          value = '可燃物载量：' + (that.besData.windSpeed ? that.besData.windSpeed : 0) + 'm/s'
          break
        case '可燃物(MC)':
          value = '可燃物(MC)：' + (that.besData.dataFzz ? that.besData.dataFzz : 0) + '%'
          break
        case 8:
          value = 0
          break
        default:
          break
      }
      }
      if (value) {
      } else {
        value = 0
      }
      let stationId = this.besData.stationId
      const inthtml = `<div>
<div id="copystationid" style='font-size: 14px;margin-bottom:6px;cursor: pointer;'>${stationId}</div>
        <div style='font-size: 14px;margin-bottom:9px;'>${
          this.besData.addressAndOrgCodeVO.address ? this.besData.addressAndOrgCodeVO.address : '暂无数据'
        }</div>
          <div style='display:flex;width: 100%;justify-content: space-between;align-items: center;'>
            <span style='font-size: 14px;margin-right:5px;' id='typeValue'>${value}</span>
            <img id="imgselec" style='cursor: pointer;' src=${require('./qximg/jiantou.svg')} />
          </div>
        </div>`

      graphic.on(mars3d.EventType.popupOpen, function (event) {
        const container = event.container // popup对应的DOM
        const btnDetails = container.querySelector('#imgselec')
        const btnCopy =  container.querySelector('#copystationid')
        if (btnDetails) {
          btnDetails.addEventListener('click', (e) => {
            if (that.selectTuli == '可燃物(MC)') {
              that.botStatus = true
              that.$nextTick(() => {
                that.$refs.detailsrg.setData(that.besData.stationId)
              })
            } else {
              that.$message.warning('排档开发中')
            }
          })
        }
        if (btnCopy) {//复制编号到剪贴板
          btnCopy.addEventListener('click', () => {
            const textToCopy = btnCopy.textContent;
            const textarea = document.createElement('textarea');
            textarea.value = textToCopy;
            document.body.appendChild(textarea);
            textarea.select();
            try {
              document.execCommand('copy');
              console.log('内容已复制:', textToCopy);
              that.$message.info('已复制: ' + textToCopy);
            } catch (err) {
              console.error('复制失败:', err);
            }
            document.body.removeChild(textarea);
          });
        }
      })

      graphic
        .bindPopup(inthtml, {
          // offsetY: -5,
          closeOnClick: false,
          closeButton: false,
          horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          clampToGround: true,
          minWidth: 80,
        })
        .openPopup()

      // 刷新局部DOM,不影响popup面板的其他控件操作
      graphic.on(mars3d.EventType.postRender, function (event) {
        const containers = event.container // popup对应的DOM
        const tdTime = containers.querySelector('#typeValue')
        if (tdTime) {
          var values
          switch (that.selmenu) {
            case 1:
              values = '土壤(MC)：' + (that.besData.dataHsl ? that.besData.dataHsl : 0) + '%'
              break
            case 3:
              values = '可燃物载量：' + (that.besData.windSpeed ? that.besData.windSpeed : 0) + 'm/s'
              break
            case 4:
              values = '可燃物(MC)：' + (that.besData.dataFzz ? that.besData.dataFzz : 0) + '%'
              break
            case 8:
              values = 0
              break
            default:
              break
          }
          if(!that.selmenu){
        switch (that.querParam.sources) {
        case '土壤(MC)':
          values = '土壤(MC)：' + (that.besData.dataHsl ? that.besData.dataHsl : 0) + '%'
          break
        case 3:
          values = '可燃物载量：' + (that.besData.windSpeed ? that.besData.windSpeed : 0) + 'm/s'
          break
        case '可燃物(MC)':
          values = '可燃物(MC)：' + (that.besData.dataFzz ? that.besData.dataFzz : 0) + '%'
          break
        case 8:
          values = 0
          break
        default:
          break
      }
      }
          tdTime.innerHTML = values
        }
      })
    },
    performIDW(coordinates, colors) {
      const canvas = mars3d.DomUtil.create('canvas')
      canvas.width = 100
      canvas.height = 100
      // 获取Canvas的2D上下文
      const ctx = canvas.getContext('2d')
      // 使用IDW插值计算每个像素点的值
      for (let x = 0; x < canvas.width; x++) {
        for (let y = 0; y < canvas.height; y++) {
          const lat = (y / canvas.height) * 180 - 90
          const lon = (x / canvas.width) * 360 - 180
          const value = this.idwInterpolation(coordinates, { lat, lon })
          console.log(value)
          const index = Math.floor((value / 100) * colors.length)

          const color = colors[index] // 根据值选择颜色的函数
          ctx.fillStyle = color
          ctx.fillRect(x, y, 1, 1)
        }
      }
      const image = canvas.toDataURL('image/png')
      return image
    },
    // 使用IDW插值计算指定坐标点的值
    idwInterpolation(coordinates, targetCoordinate) {
      const power = 4 // IDW的幂次方
      const epsilon = 1e-6 // 避免除零错误的小值
      let weightedSum = 0
      let weightSum = 0
      for (let i = 0; i < coordinates.length; i++) {
        const distance = Math.sqrt(
          (coordinates[i].lat - targetCoordinate.lat) ** 2 + (coordinates[i].lng - targetCoordinate.lon) ** 2
        )
        const weight = 1 / Math.pow(distance + epsilon, power)
        console.log(distance, weight)
        weightedSum += weight * coordinates[i].temp
        weightSum += weight
      }

      return weightedSum / weightSum
    },
    // 根据 克里金法 插值绘制图片
    loadkriging(tempture, bounds, colors, type) {
      // let img = this.performIDW(tempture, colors)
      // return img
      const canvas = mars3d.DomUtil.create('canvas')
      canvas.width = 1000
      canvas.height = 1000
      const t = []
      const x = []
      const y = []
      let lens = tempture.length
      if (lens >= 150) {
        lens = 150
      }

      for (let i = 0, len = lens; i < len; i++) {
        switch (type) {
          case '土壤(MC)':
            t.push(tempture[i].dataHsl) // 权重值

            break
          case '可燃物载量':
            t.push(tempture[i].humidity) // 权重值
            break

          case '可燃物(MC)':
            t.push(tempture[i].dataFzz) // 权重值
            break
          case '可燃物分类':
            t.push(tempture[i].pressure) // 权重值
            break
          default:
            break
        }
        x.push(tempture[i].lng) // x
        y.push(tempture[i].lat) // y
      }
      // 1.用克里金训练一个variogram对象,exponential,spherical
      const variogram = kriging.train(t, x, y, 'spherical', 0, 100)
      const grid = kriging.grid(bounds, variogram, (32.20344237 - 28.16365812) / 500)
      kriging.plot(canvas, grid, [105.28641073, 110.19485425000001], [28.16365812, 32.20344237], colors)
      const image = canvas.toDataURL('image/png')

      return image
    },
    getNewArray(array, subGroupLength) {
      let index = 0
      let newArray = []
      while (index < array.length) {
        newArray.push(array.slice(index, (index += subGroupLength)))
      }
      return newArray
    },
    chaifen(tempture, bounds, type) {
      const t = []
      const x = []
      const y = []
      for (let i = 0, len = tempture.length; i < len; i++) {
        switch (type) {
          case '土壤(MC)':
            t.push(tempture[i].dataHsl) // 权重值

            break
          case '可燃物载量':
            t.push(tempture[i].humidity) // 权重值
            break

          case '可燃物(MC)':
            t.push(tempture[i].dataFzz) // 权重值
            break
          case '可燃物分类':
            t.push(tempture[i].pressure) // 权重值
            break
          default:
            break
        }
        x.push(tempture[i].lng) // x
        y.push(tempture[i].lat) // y
      }
      const variogram = kriging.train(t, x, y, 'spherical', 0, 100)
      const grid = kriging.grid(bounds, variogram, 0.01)
      return { grid, t, x, y }
    },
    initFeng(arr) {
      // 风场
      let that = this
      canvasWindLayer = new mars3d.layer.CanvasWindLayer({
        id: 'qxwd',
        worker: '/lib/mars3d/plugins/wind/windWorker.js', // 启用多线程模式，注释后是单线程模式(非必须)
        frameRate: 5, // 每秒刷新次数
        speedRate: 65, // 风前进速率
        particlesNumber: 10000,
        reverseY: true,
        maxAge: 120,
        lineWidth: 2,
        // 单颜色
        color: '#ffffff',
        // 多颜色
        // colors: ["rgb(0, 228, 0)", "rgb(256, 256, 0)", "rgb(256, 126, 0)", "rgb(256, 0, 0)", "rgb(153, 0, 76)", "rgb(126, 0, 35)"],
        // steps: [1.0, 2.0, 5.4, 7.9, 10.7, 13.8]
      })
      mapsqx.addLayer(canvasWindLayer)
      var dongnanWindData = that.convertWindData(arr)
      canvasWindLayer.data = dongnanWindData
    },
    convertWindData(arr) {
      const arrU = []
      const arrV = []

      let xmin = arr[0].lng
      let xmax = arr[0].lng
      let ymin = arr[0].lat
      let ymax = arr[0].lat

      // 风向是以y轴正方向为零度顺时针转，0度表示北风。90度表示东风。
      // u表示经度方向上的风，u为正，表示西风，从西边吹来的风。
      // v表示纬度方向上的风，v为正，表示南风，从南边吹来的风。
      for (let i = 0, len = arr.length; i < len; i++) {
        const item = arr[i]

        if (xmin > item.lng) {
          xmin = item.lng
        }
        if (xmax < item.lng) {
          xmax = item.lng
        }
        if (ymin > item.lat) {
          ymin = item.lat
        }
        if (ymax < item.lat) {
          ymax = item.lat
        }

        // let d = (mars3d.WindUtil.getDirection(item.windUu, item.windVv)).toFixed(1)
        // const u = mars3d.WindUtil.getU(item.windSpeed, d)
        arrU.push(item.dataWindUu)

        // const v = mars3d.WindUtil.getV(item.windSpeed, d)
        arrV.push(item.dataWindVv)
      }

      const rows = this.getKeyNumCount(arr, 'lat') // 计算 行数
      const cols = this.getKeyNumCount(arr, 'lng') // 计算 列数

      return {
        xmin: xmin,
        xmax: xmax,
        ymax: ymax,
        ymin: ymin,
        rows: 20,
        cols: 79,
        udata: arrU, // 横向风速
        vdata: arrV, // 纵向风速
      }
    },
    getKeyNumCount(arr, key) {
      const obj = {}
      arr.forEach((item) => {
        obj[item[key]] = true
      })

      let count = 0
      for (const col in obj) {
        count++
      }
      return count
    },
    addPoint(num) {
      graphicLayerFeng.clear()
      console.log(this.selectTuli)
      if (this.selectTuli == '可燃物载量' || this.selectTuli == '可燃物分类') {
        this.pointData.map((item) => {
          this.addPoints(item)
        })
      } else {
        this.pointData.map((item) => {
          if (num == 1) {
            this.addPointskrw(item)
          } else {
            this.addLabel(item)
          }
        })
      }
    },
    addLabel(obj) {
      let str
      switch (this.selectTuli) {
        case '可燃物(MC)':
          str = obj.dataFzz + '%'
          break
        case '土壤(MC)':
          str = obj.dataHsl + '%'
          break
        default:
          break
      }
      const graphics = new mars3d.graphic.LabelPrimitive({
        name: '贴地文字',
        position: new mars3d.LngLatPoint(obj.lng, obj.lat),
        style: {
          text: str,
          font_size: 12,
          font_weight: 'bold',
          color: 'black',
          outline: true,
          outlineColor: 'white',
          clampToGround: false,
          distanceDisplayCondition: true,
          distanceDisplayCondition_near: 0,
          distanceDisplayCondition_far: 109348.2,
        },
        attr:{data:obj}
      })
      graphicLayerFeng.addGraphic(graphics)
    },
    addPointskrw(obj) {
      let img
      switch (obj.wetDryLevel) {
        case '湿':
          img = require('./krwimg/shi.svg')
          break
        case '很湿':
          img = require('./krwimg/hshi.svg')
          break
        case '一般':
          img = require('./krwimg/yb.svg')
          break
        case '干':
          img = require('./krwimg/gan.svg')
          break
        case '很干':
          img = require('./krwimg/hgan.svg')
          break
        default:
          break
      }
      const graphic = new mars3d.graphic.BillboardPrimitive({
        position: new mars3d.LngLatPoint(obj.lng, obj.lat),
        style: {
          image: img,
          horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          // distanceDisplayCondition:true,
          // distanceDisplayCondition_far:80000,
          // distanceDisplayCondition_near:0,
        },
        attr: { data: obj },
      })
      graphicLayerFeng.addGraphic(graphic)
    },
    addPoints(obj) {
      let img
      switch (obj.windDir) {
        case '东风':
          img = require('./qximg/fengdir/dong.svg')
          break
        case '南风':
          img = require('./qximg/fengdir/nan.svg')
          break
        case '西风':
          img = require('./qximg/fengdir/xi.svg')
          break
        case '北风':
          img = require('./qximg/fengdir/bei.svg')
          break
        case '东南风':
          img = require('./qximg/fengdir/dn.svg')
          break
        case '东北风':
          img = require('./qximg/fengdir/db.svg')
          break
        case '西南风':
          img = require('./qximg/fengdir/xn.svg')
          break
        case '西北风':
          img = require('./qximg/fengdir/xb.svg')
          break

        default:
          break
      }
      const graphic = new mars3d.graphic.BillboardPrimitive({
        id: obj.id + Math.random(0, 10000),
        position: new mars3d.LngLatPoint(obj.lng, obj.lat),
        style: {
          image: img,
          horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          // distanceDisplayCondition:true,
          // distanceDisplayCondition_far:80000,
          // distanceDisplayCondition_near:0,
          label: {
            text: obj.windSpeed + 'm/s',
            font_size: 14,
            font_weight: 'bold',
            color: 'white',
            outline: true,
            outlineColor: 'black',
            clampToGround: false,
            pixelOffset: new Cesium.Cartesian2(0, -30), // 偏移量
            distanceDisplayCondition: true,
            distanceDisplayCondition_near: 0,
            distanceDisplayCondition_far: 20000,
          },
        },
        attr: { data: obj },
      })
      graphicLayerFeng.addGraphic(graphic)
    },
  },
  beforeDestroy(){
    layer.closeAll()
  },
  created() {},
  computed: {
    itemWidth() {
      return 100 / this.colorDiv[this.selectTuli].colors.length + '%' // 计算每个项的宽度
    },
  },
}
</script>

<style scoped lang='less'>
.sjname{
  width: 100%;
  height: 24px;
  font-size: 13px;
  color: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding:0 8px;
  margin-top: 8px;
  margin-bottom: 9px;
  background: linear-gradient(to right ,rgba(45, 91, 255, 0.35),rgba(0, 194, 255, 0));
  >img{
    cursor: pointer;
  }
}
.zhuanyeLayerStyle{
  position: absolute;
  z-index: 2;
  top: 5%;
  right: 100px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(24, 24, 24, 0.5);
  backdrop-filter: blur(15px);
  border-radius: 4px;
  width: 240px;
  height: 624px;
  &-top{
    padding: 0 8px;
    &-title{
      margin-top: 10px;
    }
    &-yz,&-ly,&-sj,&-sjfw{
      >img{
        margin-top: 16px;
        margin-bottom: 8px;
      }
    }
    &-yz,&-ly,&-sj{
      &-content{
        display: grid;
         grid-template-columns: repeat(3, 1fr);
         grid-gap: 6px;
         >span{
          height: 28px;
          display: flex;
          justify-content: center;
          align-items: center;
          cursor: pointer;
          background: rgba(45, 91, 255, 0.2);
          border: 2px;
          font-size: 14px;
          color: white;
         }
         >.activeSpan{
          background: rgb(45, 91, 255);
         }
      }
    }
    &-yz{
      &-content{
        grid-template-columns: repeat(2, 1fr);
      }
    }
    &-sjfw{
      &-content{
        ::v-deep {
      .ant-input {
        box-shadow: none !important;
        color: white !important;
        background: rgba(45, 91, 255, 0.2) !important;
        border: none;
      }
      .ant-calendar-range-picker-separator {
        color: white !important;
      }
    }
      }
    }
  }
  &-bot{
    position: absolute;
    bottom: 0;
    width: 100%;
    display: flex;
    >div{
      width: 50%;
      cursor: pointer;
      height: 30px;
      font-size: 15px;
      color: white;
      display: flex;
      justify-content: center;
      align-items: center;
      background: rgba(255, 255, 255, 0.15);
    }
    >:last-child{
      background: rgba(45, 91, 255, 0.8);
    }
  }
}
.zhuanyeKrw110{
  margin-top: 6px;
    width: 200px;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    grid-gap: 6px;
    >span{
      height: 28px;
      display: flex;
      justify-content: center;
      align-items: center;
      cursor: pointer;
      background: rgba(45, 91, 255, 0.2);
      border: 2px;
      font-size: 14px;
      color: white;
    }
    >.activeSpan{
      background: rgb(45, 91, 255);
    }
}
.zhuanyeLayer {
  width: 500px;
  max-height: 700px;
  overflow: hidden;
  overflow: auto;
  padding: 0 17px;
  &-date {
    margin-top: 10px;
    width: 100%;
    ::v-deep {
      .ant-input {
        box-shadow: none !important;
        color: white !important;
        background: rgba(255, 255, 255, 0.1) !important;
        border: none;
      }
      .ant-calendar-range-picker-separator {
        color: white !important;
      }
    }
  }
  &-title {
    color: rgb(255, 255, 255);
    font-size: 14px;
    font-weight: 500;
    margin: 14px 0;
  }
  &-content {
    padding: 17px 17px;
    border-radius: 4px;
    background: rgba(255, 255, 255, 0.1);
    display: flex;
    flex-direction: column;
    ::v-deep {
      .ant-col {
        height: 31px;
        display: flex;
        align-items: center;
      }
      .ant-radio-wrapper {
        color: white;
      }
      .ant-checkbox-wrapper {
        color: white;
      }
      .ant-checkbox + span {
        padding-left: 0px;
      }
      .dates {
        .ant-input {
          box-shadow: none !important;
          color: white !important;
          background: rgba(255, 255, 255, 0.1) !important;
          border: none;
        }
        .ant-calendar-range-picker-separator {
          color: white !important;
        }
        .ant-calendar-picker-icon {
          color: white;
        }
      }
    }
  }
  .pddlr {
    padding: 17px 17px;
  }
  &-bottom {
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 20% 0 10% 0;
    > div {
      width: 74px;
      height: 32px;
      color: white;
      font-size: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    > div:nth-child(1) {
      border: 1px solid rgb(35, 114, 176);
      margin-right: 20px;
    }
    > div:nth-child(2) {
      background: rgb(35, 114, 176);
    }
  }
}
.marsfa {
  width: 100%;
  position: relative;
  height: calc(100vh - 64px);
  &-classfy{
    position: absolute;
    z-index: 5;
    width: 148px;
    top: 17px;
    left: 50%;
    margin-left: -74px;
    height: 33px;
    background: white;
    border:2px solid white;
    border-radius: 8px;
    display: flex;
    >:first-child{
      border-radius: 8px 0 0 8px;
    }
    >:last-child{
      border-radius: 0 8px 8px 0px;
    }
    >span{
      display: flex;
      cursor: pointer;
      width: 50%;
      justify-content: center;
      align-items: center;
      font-size: 14px;
      color: #606060;
    }
    >.activespan{
      background: #2D5BFF;
      color:white;
    }
  }
  &-topContent {
    position: absolute;
    z-index: 2;
  top: 10.5%;
    left: 6%;
    text-shadow: 2px 2px rgba(0, 0, 0, 1);
    > :nth-child(1) {
      text-align: center;
      color: white;
      font-size: 28px;
      letter-spacing: 2px;
      font-weight: bold;
    }
    > :nth-child(2) {
      text-align: center;
      color: white;
      font-size: 18px;
      font-weight: bold;
    }
  }
  &-tl {
    position: absolute;
    z-index: 2;
    width: 376px;
    min-height: 82px;
    border-radius: 4px;
    background: rgba(24, 24, 24, 0.75);
    bottom: 150px;
    left: 3%;
    padding: 0 15px;
    &-top {
      color: white;
      display: flex;
      height: 43px;
      justify-content: space-between;
      align-items: center;
      > div {
        ::v-deep {
          .ant-checkbox-wrapper {
            color: white;
          }
        }
      }
    }
    &-center {
      display: flex;

      align-items: center;
      justify-content: space-between;
      > div {
        position: relative;
        height: 12px;
        > span {
          position: absolute;
          bottom: -20px;
          right: 0;
          color: white;
        }
      }
    }
    &-centers {
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: white;
      padding-bottom: 10px;
      > div {
        display: flex;
        flex-direction: column;
        > img {
          height: 22px;
        }
      }
    }
  }
  &-menu {
    position: absolute;
    z-index: 2;
    top: 5%;
    right: 26px;
    overflow: hidden;
    background: rgba(24, 24, 24, 0.75);
    border: 1px solid rgba(255, 255, 255, 0.2);
    backdrop-filter: blur(15px);
    border-radius: 8px;
    display: flex;
    width: 48px;
    flex-direction: column;
    &-item {
      // border-radius: 100px;
      width: 100%;
      height: 80px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: white;
      position: relative;
      // border-bottom: 1px dashed #D6D6D6;
      font-size: 14px;
      >img{
        width: 22px;
        height: 22px;
      }
      > span {
        text-align: center;
      }
      &-line {
        position: absolute;
        bottom: 0;
        width: 24px;
        height: 1px;
        border-bottom: 1px dashed rgba(255, 255, 255, 0.35);
      }
      &:hover {
        opacity: 0.5;
      }
    }
    > .active {
      background: rgb(45, 91, 255);
      color: rgb(255, 255, 255);
    }
  }
  &-toolbar {
    position: absolute;
    z-index: 2;
    top: calc(5% + 254px + 80px);
    right: 26px;
    background: rgba(24, 24, 24, 0.75);
    border: 1px solid rgba(255, 255, 255, 0.2);
    backdrop-filter: blur(15px);
    border-radius: 8px;
    overflow: hidden;
    display: flex;
    width: 48px;
    // height: 39px;
    flex-direction: column;
    &-item {
      // border-radius: 100px;
      width: 100%;
      height: 65px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: white;
      position: relative;
      // border-bottom: 1px dashed #D6D6D6;
      font-size: 14px;
      >img{
        width: 22px;
        height: 22px;
      }
      &-line {
        position: absolute;
        bottom: 0;
        width: 24px;
        height: 1px;
        border-bottom: 1px dashed rgba(255, 255, 255, 0.35);
      }

      &:hover {
        opacity: 0.5;
      }
    }
    > .active {
      background: rgb(45, 91, 255);
      color: rgb(255, 255, 255);
    }
  }
  .fullsceen {
    top: calc(5% + 254px + 144px + 80px);
  }
  .dx {
    top: calc(5% + 254px);
  }
  .fullsceens {
    top: calc(5% + 254px + 144px + 80px + 80px);
  }
}
</style>