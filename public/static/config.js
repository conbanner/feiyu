/**
 * 存放配置常量(当值不为空时会覆盖env配置)
 */
window._CONFIG = {
  isNeiWang: false,
  //接口父路径
  // VUE_APP_API_BASE_URL: 'http://192.168.2.240:19999',  //本地
  // VUE_APP_API_BASE_URL: 'http://jyy.ddns.net:19999', //本地
  VUE_APP_API_BASE_URL: 'http://58.144.147.215:90/wxapi', //线上
  // VUE_APP_API_BASE_URL: 'http://10.110.35.161:19999', //线上
 

  //单点登录地址
  VUE_APP_CAS_BASE_URL: '',
  //文件预览路径
  VUE_APP_ONLINE_BASE_URL: '',
  //等级预报
  djyb:["#ffffff","#fcfeff","#f9fdff","#f6fdff","#f3fcff","#f0fbff","#edfaff","#eaf9ff","#e6f9ff","#e3f8ff","#e0f7ff","#ddf6ff","#daf5ff","#d7f5ff","#d3f4ff","#d0f3ff","#cdf2ff","#c9f1ff","#c6f0ff","#c3f0ff","#bfefff","#bceeff","#b8edff","#b5ecff","#b1ecff","#adebfe","#aaeafe","#a6e9fe","#a2e8fe","#9ee7fe","#9ae7fe","#96e6fe","#92e5fe","#8ee4fe","#8ae3fe","#85e2fe","#81e2fe","#7ce1fe","#77e0fe","#72dffe","#72dffe","#69e1ff","#60e3ff","#57e5ff","#4ce8fe","#41eafd","#34ecfc","#24eefa","#0cf0f7","#00f2f5","#00f3f2","#00f5ee","#00f7ea","#00f8e6","#00fae1","#00fbdc","#00fdd7","#00fed1","#0bffcb","#24ffc4","#35ffbe","#42ffb7","#4fffb0","#5affa8","#66ffa1","#70ff99","#7bff91","#85ff89","#8fff80","#99ff78","#a3ff6f","#adff66","#b7ff5d","#c1ff54","#cbff4a","#d6ff40","#e0ff35","#eaff29","#f5ff1a","#ffff00","#ffff00","#fffd00","#fffa00","#fff800","#fff500","#fff300","#fff100","#ffee00","#ffec00","#ffea00","#ffe700","#ffe500","#ffe200","#ffe000","#ffde00","#ffdb00","#ffd900","#ffd700","#ffd400","#ffd200","#ffd000","#ffcd00","#ffcb00","#ffc900","#ffc600","#ffc400","#ffc200","#ffbf00","#ffbd00","#ffbb00","#ffb800","#ffb600","#ffb400","#ffb200","#ffaf00","#ffad00","#ffab00","#ffa900","#ffa600","#ffa400","#ffa400","#ffa100","#ff9f00","#ff9c00","#ff9a00","#ff9700","#ff9500","#ff9200","#ff8f00","#ff8d00","#ff8a00","#ff8700","#ff8400","#ff8100","#ff7f00","#ff7c00","#ff7900","#ff7600","#ff7300","#ff7000","#ff6c00","#ff6900","#ff6600","#ff6300","#ff5f00","#ff5c00","#ff5800","#ff5400","#ff5000","#ff4c00","#ff4800","#ff4300","#ff3f00","#ff3900","#ff3400","#ff2e00","#ff2700","#ff1e00","#fe1300","#fe0000"],
  //降雨量
  jyl:["#ffffff","#fefffd","#fcfffb","#fbfefa","#fafef8","#f8fef6","#f7fef4","#f5fef2","#f4fdf1","#f3fdef","#f1fded","#f0fdeb","#effce9","#edfce8","#ecfce6","#eafce4","#e9fce2","#e8fbe0","#e6fbdf","#e5fbdd","#e3fbdb","#e2fad9","#e1fad7","#dffad6","#defad4","#dcf9d2","#dbf9d0","#daf9ce","#d8f9cd","#d7f9cb","#d5f8c9","#d4f8c7","#d2f8c6","#d1f8c4","#cff7c2","#cef7c0","#ccf7be","#cbf7bd","#c9f6bb","#c8f6b9","#c8f6b9","#c6f5b7","#c4f5b5","#c2f4b3","#c1f4b1","#bff3af","#bdf3ad","#bbf2ab","#b9f1a9","#b7f1a8","#b5f0a6","#b3f0a4","#b1efa2","#afeea0","#adee9e","#abed9c","#a9ed9a","#a7ec98","#a5ec96","#a3eb94","#a1ea93","#9fea91","#9de98f","#9be98d","#99e88b","#97e789","#94e787","#92e685","#90e684","#8ee582","#8be480","#89e47e","#87e37c","#85e37a","#82e278","#80e176","#7de175","#7be073","#79e071","#76df6f"],
  //气压
  qy:["#006794","#006994","#006b95","#026e95","#057095","#097295","#0e7495","#137695","#187895","#1d7a95","#217c95","#267e95","#2a8095","#2f8294","#338394","#388594","#3c8794","#408994","#448b94","#498d94","#4d8e94","#519094","#559294","#599394","#5d9594","#619794","#659895","#699a95","#6d9c95","#719d96","#759f97","#79a197","#7da298","#81a499","#85a59a","#88a79b","#8ca89c","#90aa9d","#93ab9f","#97ada0","#97ada0","#96ac9e","#96ac9d","#95ab9b","#95aa99","#94a997","#94a895","#94a893","#94a792","#93a690","#93a58e","#93a48c","#93a38a","#93a288","#94a286","#94a184","#94a082","#949f80","#959e7e","#959d7d","#969c7b","#969b79","#979a77","#979975","#989774","#989672","#999570","#9a946e","#9a936d","#9b926b","#9c916a","#9d8f68","#9d8e67","#9e8d66","#9f8c64","#a08a63","#a18962","#a18861","#a28660","#a3855f","#a3855f","#a3845d","#a3835c","#a3825a","#a38159","#a27f57","#a27e56","#a27d54","#a27c53","#a27b52","#a27a50","#a2794f","#a2774d","#a2764c","#a2754b","#a27449","#a17348","#a17147","#a17045","#a16f44","#a16e43","#a16d41","#a16b40","#a16a3f","#a1693e","#a1683d","#a1663b","#a1653a","#a16439","#a16238","#a16137","#a06036","#a05f35","#a05d34","#a05c33","#a05a32","#a05931","#a05830","#a0562f","#a0552e"],
  //湿度
  sd:["#ae7238","#ad7337","#ac7536","#ab7635","#aa7734","#a97934","#a87a33","#a77c32","#a57d32","#a47e32","#a38031","#a18131","#a08231","#9e8431","#9d8531","#9b8631","#9a8831","#988931","#968b32","#948c32","#938d33","#918e34","#8f9035","#8d9136","#8b9237","#899438","#879539","#84963b","#82973c","#80983e","#7d9a3f","#7b9b41","#799c43","#769d45","#739e47","#71a049","#6ea14b","#6ba24d","#68a350","#65a452","#65a452","#63a454","#61a556","#5fa559","#5ea55b","#5ca65d","#5aa65f","#58a661","#56a663","#55a766","#53a768","#51a76a","#4fa76c","#4ea86e","#4ca870","#4aa872","#49a874","#47a876","#46a978","#44a97a","#43a97c","#41a97e","#40a980","#3fa982","#3ea984","#3ca986","#3baa88","#3aaa89","#39aa8b","#39aa8d","#38aa8f","#37aa90","#37aa92","#37aa94","#36aa95","#36aa97","#36aa99","#36aa9a","#37aa9c","#37aa9d","#37aa9d","#33a99e","#2fa79f","#2ba69f","#26a5a0","#22a3a1","#1da2a2","#19a1a2","#139fa3","#0e9ea4","#079ca4","#019ba5","#0099a5","#0098a5","#0097a6","#0095a6","#0094a6","#0092a6","#0091a7","#008fa7","#008ea7","#008ca7","#008aa6","#0089a6","#0087a6","#0486a6","#0984a5","#0f83a5","#1381a4","#187fa4","#1b7ea3","#1f7ca3","#227ba2","#2579a1","#2977a0","#2b769f","#2e749e","#31729d","#34719c","#366f9b"],
  //土壤,可燃物含水率
  hsl:["#ad441d","#ae471e","#af4a1f","#b04d20","#b15021","#b25322","#b35623","#b45824","#b45b25","#b55e27","#b66128","#b76329","#b8662b","#b9692c","#ba6b2e","#ba6e30","#bb7031","#bc7333","#bd7635","#be7836","#be7b38","#bf7d3a","#c0803c","#c1823e","#c28540","#c28842","#c38a44","#c48d46","#c58f49","#c5924b","#c6944d","#c7964f","#c89952","#c89b54","#c99e56","#caa059","#cba35b","#cba55e","#cca860","#cdaa63","#cdaa63","#caaa63","#c6ab63","#c3ab63","#bfab63","#bcab63","#b8ab64","#b5ac64","#b2ac65","#aeac66","#abac66","#a8ac67","#a4ac68","#a1ac69","#9eab6a","#9bab6c","#97ab6d","#94ab6e","#91ab6f","#8eaa71","#8baa72","#88aa74","#86aa75","#83a977","#80a978","#7da87a","#7ba87b","#78a77d","#76a77e","#73a680","#71a681","#6fa582","#6da584","#6ba485","#69a387","#67a388","#65a289","#64a18b","#62a18c","#61a08d","#61a08d","#5e9f8e","#5b9e8e","#579d8f","#549c8f","#519b90","#4e9a90","#4a9991","#479892","#449792","#409693","#3d9594","#399495","#369395","#329296","#2f9197","#2b9097","#278f98","#238e99","#1f8c9a","#1b8b9a","#178a9b","#12899b","#0d889c","#07869d","#02859d","#00849e","#00839e","#00819f","#00809f","#007f9f","#007da0","#007ca0","#007ba0","#0079a0","#0078a0","#0476a0","#0975a0","#0e73a0","#1372a0"],
  //温度
  wd:["#94a9d4","#8ea9d4","#88a9d5","#82a9d5","#7ba9d4","#74a9d4","#6da9d3","#65a9d2","#5daad1","#55aad0","#4caace","#43aacc","#3aa9c9","#2fa9c6","#23a9c3","#14a9c0","#00a9bc","#00a8b8","#00a8b4","#00a8b0","#00a7ab","#00a6a6","#00a6a1","#00a59b","#00a496","#00a390","#00a28a","#00a284","#0fa07e","#1d9f77","#279e71","#309d6b","#379c64","#3e9a5e","#459957","#4b9751","#51954a","#579444","#5d923d","#629037","#629037","#659337","#689637","#6b9937","#6e9c37","#719f37","#74a136","#78a436","#7ba736","#7eaa35","#82ad35","#85b035","#89b334","#8db634","#90b933","#94bc32","#98be32","#9cc131","#9fc430","#a3c72f","#a7ca2e","#abcd2d","#afd02c","#b4d32b","#b8d52a","#bcd829","#c0db27","#c5de26","#c9e124","#cee322","#d2e620","#d7e91e","#dbec1c","#e0ef1a","#e5f117","#e9f414","#eef710","#f3fa0b","#f8fc06","#fdff00","#fdff00","#fdfc00","#fefa00","#fef700","#fef500","#fef200","#feef00","#ffed00","#ffea00","#ffe800","#ffe500","#ffe200","#fee000","#fedd00","#fedb00","#fed800","#fed600","#fed300","#fdd100","#fdce00","#fdcc00","#fcc900","#fcc700","#fbc400","#fbc200","#fabf00","#fabd00","#f9ba00","#f9b800","#f8b500","#f7b300","#f7b000","#f6ae00","#f5ab00","#f4a900","#f4a700","#f3a400","#f2a200","#f19f00","#f09d00","#f09d00","#f09b00","#f19800","#f19600","#f19400","#f19100","#f18f00","#f28c00","#f28a00","#f28700","#f28500","#f38200","#f37f00","#f37d00","#f37a00","#f37700","#f37500","#f47200","#f46f00","#f46c00","#f46900","#f46600","#f46300","#f46000","#f45d00","#f55900","#f55600","#f55300","#f54f00","#f54b00","#f54700","#f54300","#f53f00","#f53a00","#f53500","#f43000","#f42a00","#f42300","#f41a02","#f40e04"],

  wds:["#9589d3","#958ad3","#948bd4","#948cd4","#938dd4","#938ed4","#938fd4","#928fd5","#9290d5","#9291d5","#9192d5","#9193d5","#9194d5","#9195d5","#9196d5","#9096d6","#9097d6","#9098d6","#9099d6","#909ad6","#909bd6","#909bd6","#909cd6","#909dd6","#909ed6","#909fd6","#909fd6","#90a0d5","#91a1d5","#91a2d5","#91a2d5","#91a3d5","#91a4d5","#92a5d5","#92a5d5","#92a6d5","#93a7d4","#93a8d4","#94a8d4","#94a9d4","#94a9d4","#8ea9d4","#88a9d5","#82a9d5","#7ba9d4","#74a9d4","#6da9d3","#65a9d2","#5daad1","#55aad0","#4caace","#43aacc","#3aa9c9","#2fa9c6","#23a9c3","#14a9c0","#00a9bc","#00a8b8","#00a8b4","#00a8b0","#00a7ab","#00a6a6","#00a6a1","#00a59b","#00a496","#00a390","#00a28a","#00a284","#0fa07e","#1d9f77","#279e71","#309d6b","#379c64","#3e9a5e","#459957","#4b9751","#51954a","#579444","#5d923d","#629037","#629037","#659337","#689637","#6b9937","#6e9c37","#719f37","#74a136","#78a436","#7ba736","#7eaa35","#82ad35","#85b035","#89b334","#8db634","#90b933","#94bc32","#98be32","#9cc131","#9fc430","#a3c72f","#a7ca2e","#abcd2d","#afd02c","#b4d32b","#b8d52a","#bcd829","#c0db27","#c5de26","#c9e124","#cee322","#d2e620","#d7e91e","#dbec1c","#e0ef1a","#e5f117","#e9f414","#eef710","#f3fa0b","#f8fc06","#fdff00"],
  waiWangHttps: [
    { wai: 'http://183.66.176.62:8950', nei: 'https://bkyuying.aifanghuobk.com:20443/jinyunshan_vstreaming' },//缙云山视频流播放
    { wai: 'http://183.230.159.88:11333', nei: 'https://bkyuying.aifanghuobk.com:20443/zhongx_suanfa' },//忠县算法识别视频
    { wai: 'http://36.133.109.100:19999', nei: 'https://bkyuying.aifanghuobk.com:20443/pro' },
    { wai: 'http://www.aifanghuobk.com:19999', nei: 'https://bkyuying.aifanghuobk.com:20443/pro' },//系统上传图片地址
    { wai: 'http://www.aifanghuobk.com/img_tag', nei: 'https://bkyuying.aifanghuobk.com/img_tag' },//系统物防tag图标
    { wai: 'http://36.133.109.100:41344', nei: 'https://bkyuying.aifanghuobk.com:20443/qij_video' },//綦江视频回放
    { wai: 'http://36.133.109.100:11332', nei: 'https://bkyuying.aifanghuobk.com:20443/jiangj_img' },//江津视频回放15s
    { wai: 'http://36.133.109.100:41340', nei: 'https://bkyuying.aifanghuobk.com:20443/jiangj_video' },//江津视频回放15s
    { wai: 'http://36.133.109.100:41338', nei: 'https://bkyuying.aifanghuobk.com:20443/jiangb_video' },//江北视频回放
    { wai: 'http://36.133.109.100:41334', nei: 'https://bkyuying.aifanghuobk.com:20443/zhongx_img' },//忠县视频回放
    { wai: 'http://36.133.109.100:41347', nei: 'https://bkyuying.aifanghuobk.com:20443/zhongx_video' },//忠县视频回放
    { wai: 'http://222.179.91.50:11332', nei: 'https://bkyuying.aifanghuobk.com:20443/yongc_video' },//永川视频回放
    { wai: 'http://222.179.91.50:41351', nei: 'https://bkyuying.aifanghuobk.com:20443/yongc_img' },//永川视频回放
    // { wai: 'http://222.179.91.50:8950', nei: 'https://222.179.91.50:28501' },//永川直连视频流转发1
    { wai: 'http://222.179.91.50:8950', nei: 'https://bkyuying.aifanghuobk.com:20443/yongc_vstreaming' },//永川直连视频流转发2
    { wai: 'http://36.133.109.100:41339', nei: 'https://bkyuying.aifanghuobk.com:20443/shiz_video' },//石柱视频回放
    { wai: 'http://36.133.109.100:41358', nei: 'https://bkyuying.aifanghuobk.com:20443/shiz_videot' },//石柱视频回放组2
    { wai: 'http://36.133.109.100:41349', nei: 'https://bkyuying.aifanghuobk.com:20443/yuny_video' },//云阳视频回放
    { wai: 'http://36.133.109.100:41333', nei: 'https://bkyuying.aifanghuobk.com:20443/yuny_img' },//云阳视频回放
    { wai: 'http://36.133.109.100:41356', nei: 'https://bkyuying.aifanghuobk.com:20443/yuny_imgt' },//云阳视频回放组2
    { wai: 'http://36.133.109.100:41336', nei: 'https://bkyuying.aifanghuobk.com:20443/nanc_video' },//南川视频回放1

    { wai: 'http://36.133.109.100:41359', nei: 'https://bkyuying.aifanghuobk.com:20443/nanc2_video' },//南川视频回放2

    { wai: 'http://36.133.109.100:41337', nei: 'https://bkyuying.aifanghuobk.com:20443/hec_video' },//合川 视频回放
    { wai: 'http://183.230.142.120:8001', nei: 'https://bkyuying.aifanghuobk.com:20443/hec_pho' },//合川 一期图片数据
    { wai: 'http://36.133.109.100:41335', nei: 'https://bkyuying.aifanghuobk.com:20443/ban_video' },//巴南视频回放
    { wai: 'http://36.133.109.100:41341', nei: 'https://bkyuying.aifanghuobk.com:20443/gaox_video' },//高新区视频回放
    { wai: 'http://36.133.109.100:41342', nei: 'https://bkyuying.aifanghuobk.com:20443/shapb_video' },//沙坪坝视频回放
    { wai: 'http://36.133.109.100:41350', nei: 'https://bkyuying.aifanghuobk.com:20443/wul_video' },//武隆视频回放
    { wai: 'http://36.133.109.100:41355', nei: 'https://bkyuying.aifanghuobk.com:20443/wul_videot' },//武隆视频回放组2
    { wai: 'http://36.133.109.100:41348', nei: 'https://bkyuying.aifanghuobk.com:20443/wanz_video' },//万州视频回放
    { wai: 'http://36.133.109.100:41343', nei: 'https://bkyuying.aifanghuobk.com:20443/changs_video' },//长寿视频回放15s
    { wai: 'http://36.133.109.100:41345', nei: 'https://bkyuying.aifanghuobk.com:20443/wans_video' },//万盛视频回放
    { wai: 'http://36.133.109.100:41346', nei: 'https://bkyuying.aifanghuobk.com:20443/tongn_video' },//潼南视频回放
    { wai: 'http://36.133.109.100:41352', nei: 'https://bkyuying.aifanghuobk.com:20443/liangp_video' },//梁平视频回放
    { wai: 'http://183.230.44.80:11332', nei: 'https://bkyuying.aifanghuobk.com:20443/jiulp_video' },//九龙坡视频回放15s
    { wai: 'http://36.133.109.100:8950', nei: 'https://bkyuying.aifanghuobk.com:28501' },//视频播放端口
    { wai: 'http://36.133.109.100:8951', nei: 'https://bkyuying.aifanghuobk.com:28511' },//视频播放端口
    { wai: 'http://36.133.109.100:8952', nei: 'https://bkyuying.aifanghuobk.com:28521' },//视频播放端口
    { wai: 'http://218.201.35.180:8950', nei: 'https://bkyuying.aifanghuobk.com:20443/ddk_videostream' },//大渡口视频播放端口
    { wai: 'http://218.201.35.180:11332', nei: 'https://bkyuying.aifanghuobk.com:20443/ddk_video' },//大渡口视频回放15s
    { wai: 'http://www.digitalcq.com', nei: 'https://bkyuying.aifanghuobk.com:20443/img_d' },//内网放开/外网注释 天地图服务
    { wai: 'http://36.133.109.100:18060', nei: 'https://bkyuying.aifanghuobk.com/geoserver' },//geoserver服务地址

    { wai: 'http://219.152.90.230:19999', nei: 'https://www.kaizhouly.com:20443/pro' },
    { wai: 'http://219.152.90.54:11332', nei: 'https://www.kaizhouly.com:20443/kaiz_video' },//视频回放//开州
    { wai: 'http://219.152.90.230:11332', nei: 'https://www.kaizhouly.com:20443/kaiz_img' },//图片//开州
    { wai: 'http://219.152.90.230:23509', nei: 'https://www.kaizhouly.com:20443/kaiz_video' },//视频回放//开州
    { wai: 'http://219.152.91.145:8950', nei: 'https://www.kaizhouly.com:28505' },//视频播放端口//开州
    { wai: 'http://219.152.90.230:8950', nei: 'https://www.kaizhouly.com:28505' },//视频播放端口//开州

    { wai: 'http://219.153.81.21:11332', nei: 'https://www.kaizhouly.com:20443/qianj_video' },//视频回放//黔江
    { wai: 'http://219.153.81.21:8950', nei: 'https://www.qjslfh.cn:28504' },//视频播放端口//黔江

    { wai: 'http://219.153.239.14:11332', nei: 'https://www.kaizhouly.com:20443/chengk_video' },//视频回放//城口
    { wai: 'http://219.153.239.13:8950', nei: 'https://www.chengkouly.com:28503' },//视频播放端口//城口

    { wai: 'http://219.153.215.12:11332', nei: 'https://www.kaizhouly.com:20443/wux_video' },//视频回放//巫溪1
    { wai: 'http://219.153.215.12:8950', nei: 'https://www.cqwxxly.com:28502' },//视频播放端口//巫溪
    { wai: 'http://219.153.215.12:23509', nei: 'https://www.kaizhouly.com:20443/wux_videot' },//视频回放//巫溪2

    { wai: 'http://219.152.54.222:11332', nei: 'https://www.kaizhouly.com:20443/fengj_img' },//视频回放//奉节
    { wai: 'http://219.152.54.222:8950', nei: 'https://www.fjxlinye.com:28501' },//视频播放端口//奉节
    { wai: 'http://219.152.54.222:23509', nei: 'https://www.kaizhouly.com:20443/fengj_video' },//视频回放//奉节

    { wai: 'http://219.152.54.227:11332', nei: 'https://www.kaizhouly.com:20443/fengj_img' },//视频回放//奉节
    { wai: 'http://219.152.54.227:23509', nei: 'https://www.kaizhouly.com:20443/fengj_video' },//视频回放//奉节

    { wai: 'http://219.153.214.6:11332', nei: 'https://www.kaizhouly.com:20443/ful_fl' },//视频回放//涪陵
    { wai: 'http://219.153.214.6:8950', nei: 'https://www.flqslfh.com:28501' },//视频播放端口//涪陵
    { wai: 'http://219.153.214.6:23509', nei: 'https://www.kaizhouly.com:20443/ful_video' },//视频回放//涪陵

    { wai: 'http://219.153.214.6:11332', nei: 'https://www.kaizhouly.com:20443/ful_fl' },//视频回放//涪陵

    { wai: 'http://222.179.91.50:41351', nei: 'https://www.kaizhouly.com:20443/wenz_wz' },//视频回放//温州

  ],
}
