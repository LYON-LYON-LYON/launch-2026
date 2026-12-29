/**
 * 共享目录（跨年度，不含某一年的发射事件）
 * 浏览器先加载本文件，再加载 data-YYYY.js。
 * 年度文件暴露与原来相同的全局名：YEAR、DATA_ASOF、EVENTS、MILESTONES。
 * AVAILABLE_YEARS 列出已提供的年度；当前只有 2026，页面不切换年份。
 */
const AVAILABLE_YEARS = [2026];

/* 厂家分组表 —— 一级大类（国家队/民营/国际），二级厂家，三级型号 */
const VENDORS = {
  rocket: {
    /* 中国火箭厂家 */
    "casc": {
      name: "中国航天科技集团",
      short: "CASC·航天科技",
      type: "国家队",
      founded: "1999年",
      hq: "北京",
      site: "酒泉/太原/西昌/文昌/海上",
      intro: "中国航天主力军，运载火箭与航天器研制的国家队。长征系列火箭全部出自其下属一院、六院、八院等，承担神舟载人、嫦娥探月、天宫空间站等全部国家重大航天工程。",
      models: ["cz2c","cz2d","cz2f","cz3b","cz4b","cz4c","cz5","cz6","cz6a","cz6c","cz7","cz7a","cz8","cz8a","cz12","cz12h","cz12a","cz12b","cz10b","jl3"]
    },
    "casic": {
      name: "中国航天科工集团",
      short: "CASIC·航天科工",
      type: "国家队",
      founded: "1999年",
      hq: "北京",
      site: "酒泉/太原/海上",
      intro: "前身为航天工业部，以导弹武器系统见长，快舟系列固体运载火箭实现快速发射能力，主打「一周内完成测试出厂」的快响应模式。",
      models: ["kz1a","kz11"]
    },
    "landspace": {
      name: "蓝箭航天",
      short: "蓝箭",
      type: "民营",
      founded: "2015年",
      hq: "北京·亦庄",
      site: "酒泉·蓝箭工位",
      intro: "中国民营火箭第一梯队，国内首家实现液体火箭入轨的民营企业。朱雀二号是全球首款成功入轨的液氧甲烷火箭，朱雀三号瞄准可复用不锈钢箭体，对标SpaceX猎鹰9。",
      models: ["zq2","zq3","zq2e"]
    },
    "cas-space": {
      name: "中科宇航",
      short: "中科宇航",
      type: "民营",
      founded: "2018年",
      hq: "广州·南沙",
      site: "酒泉/海上",
      intro: "中科院力学所背景，力箭一号是当前国内运力最大的民营固体火箭，力箭二号转向液体可复用路线。",
      models: ["lz1","lz2"]
    },
    "galactic-energy": {
      name: "星河动力",
      short: "星河动力",
      type: "民营",
      founded: "2018年",
      hq: "北京",
      site: "酒泉/海上",
      intro: "民营火箭头部，谷神星一号已实现连续成功与海上发射商业化交付，累计发射次数民营第一。智神星一号为液氧煤油可复用构型，在研中。",
      models: ["gsc1","gsc2","zs1"]
    },
    "orienspace": {
      name: "东方空间",
      short: "东方空间",
      type: "民营",
      founded: "2020年",
      hq: "烟台",
      site: "海上",
      intro: "山东烟台起家，主打海上发射。引力一号是全球最大固体运载火箭（LEO 6.5t），原力-85/87系列液体火箭在研。",
      models: ["yyl1"]
    },
    /* 国际火箭厂家 */
    "spacex": {
      name: "SpaceX",
      short: "SpaceX",
      type: "美国商业",
      founded: "2002年",
      hq: "美国·加州Hawthorne",
      site: "卡角/肯尼迪/范登堡/Starbase",
      intro: "全球商业航天霸主。猎鹰9一级复用创造单枚20+次复飞纪录，占全球年度发射总量的70%以上；星舰（Starship）为完全可复用超重型运载工具，瞄准火星殖民。",
      models: ["falcon9","falconH","starship"]
    },
    "ula": {
      name: "ULA(联合发射联盟)",
      short: "ULA",
      type: "美国传统",
      founded: "2006年",
      hq: "美国·科罗拉多州",
      site: "卡角/范登堡",
      intro: "波音与洛马合资，长期垄断美国国家安全载荷发射。Atlas V功勋卓著，Vulcan Centaur为新一代主力。",
      models: ["atlasV","vulcan"]
    },
    "arianespace": {
      name: "ArianeSpace",
      short: "ArianeSpace",
      type: "欧洲",
      founded: "1980年",
      hq: "法国· Evry",
      site: "库鲁（法属圭亚那）",
      intro: "全球首家商业发射服务商，阿丽亚娜系列曾统治商业GTO市场。阿丽亚娜6为现役主力，与SpaceX价格竞争中转型。",
      models: ["ariane6","vegac"]
    },
    "roscosmos": {
      name: "俄罗斯航天局",
      short: "俄航局",
      type: "国营",
      founded: "1992年",
      hq: "俄罗斯·莫斯科",
      site: "拜科努尔/普列谢茨克/东方港",
      intro: "继承苏联航天衣钵，联盟号是人类发射频次最高的火箭系列。国际制裁后转向本国军用载荷与OneWeb以外的商业合作。",
      models: ["soyuz","proton"]
    },
    "jaxa": {
      name: "日本JAXA·三菱重工",
      short: "JAXA",
      type: "国营",
      founded: "2003年",
      hq: "日本·筑波/东京",
      site: "种子岛/内之浦",
      intro: "H3为日本新一代主力火箭，接替H-IIA，目标是发射成本减半，与SpaceX争夺国际商业订单。",
      models: ["h3"]
    },
    "isro": {
      name: "印度ISRO",
      short: "ISRO",
      type: "国营",
      founded: "1969年",
      hq: "印度·班加罗尔",
      site: "萨迪什·达万",
      intro: "以极高性价比著称，一箭104星世界纪录保持者。GSLV MK III（LVM3）为重型主力，月船三号即由其发射。",
      models: ["gslv"]
    },
    "rocketlab": {
      name: "Rocket Lab",
      short: "Rocket Lab",
      type: "商业",
      founded: "2006年",
      hq: "美国·加州Long Beach",
      site: "新西兰玛希亚/瓦勒普斯",
      intro: "小型发射市场龙头，Electron为全球发射频次第二高的现役火箭。Neutron中大型可复用火箭瞄准星座组网市场，直接对标猎鹰9。",
      models: ["electron","neutron"]
    },
    "abl": {
      name: "ABL Space",
      short: "ABL",
      type: "商业",
      founded: "2017年",
      hq: "美国·加州El Segundo",
      site: "卡角LC-46等",
      intro: "低成本小型液体火箭RS1，主打快速部署。2023年首飞失利后处于调整期。",
      models: ["rs1"]
    }
  },
  operator: {
    /* 中国卫星运营商 */
    "cn-satnet": {
      name: "中国星网",
      short: "星网",
      type: "国网星座",
      founded: "2021年",
      hq: "北京·雄安",
      key: "satnet",
      intro: "中国卫星互联网国家工程，统筹GW星座建设，规划约1.3万颗低轨卫星，对标美国星链，保障国家空间网络主权。"
    },
    "cn-yuanxin": {
      name: "垣信卫星",
      short: "垣信",
      type: "千帆星座",
      founded: "2018年",
      hq: "上海",
      key: "yuanxin",
      intro: "上海国资背景，千帆（G60星链）星座运营方，规划1.4万余颗低轨卫星，2024年起以18星/批的节奏快速组网，2026年进入密集发射期。"
    },
    "cn-cmcc": {
      name: "中国移动",
      short: "移动",
      type: "手机直连",
      founded: "—",
      hq: "北京",
      key: "cmcc",
      intro: "「天地一体」战略，星上基站试验卫星已入轨，瞄准普通手机无需改装直接连卫星的通信服务。"
    },
    "cn-tianqi": {
      name: "国电高科",
      short: "天启",
      type: "物联网",
      founded: "2015年",
      hq: "北京",
      key: "tianqi",
      intro: "首张卫星物联网牌照持有者，天启星座38颗规划、41颗在轨（含补网），服务物流、电网、海洋等物联场景。"
    },
    "cn-starcdo": {
      name: "时空道宇",
      short: "道宇",
      type: "遥感+通信",
      founded: "2018年",
      hq: "浙江·台州",
      key: "starcdo",
      intro: "吉利科技集团旗下，第二张卫星物联网牌照。自建台州卫星超级工厂，星座规划与汽车生态联动（车载卫星通信）。"
    },
    "cn-weili": {
      name: "微厘空间",
      short: "微厘",
      type: "导航增强",
      founded: "—",
      hq: "北京",
      key: "weili",
      intro: "低轨导航增强星座，为北斗系统提供高精度增强服务，定位精度可达分米/厘米级。"
    },
    "cn-human": {
      name: "中国载人航天工程",
      short: "载人",
      type: "空间站",
      founded: "1992年",
      hq: "北京",
      key: "human",
      intro: "「三步走」战略已进入空间站运营阶段。天宫空间站常态化驻留乘组，神舟载人、天舟货运按需发射，年发射约2次载人+2次货运。"
    },
    "cn-moon": {
      name: "月球探测工程",
      short: "探月",
      type: "深空",
      founded: "2004年",
      hq: "北京",
      key: "moon",
      intro: "嫦娥系列月球探测工程。嫦娥七号原定2026年发射，因台风推迟至2027年，将执行月球南极环境与资源勘察。"
    },
    /* 国际卫星运营商 */
    "spacex-starlink": {
      name: "SpaceX·星链",
      short: "星链",
      type: "低轨星座",
      founded: "2015年",
      hq: "美国·华盛顿州",
      key: "starlink",
      intro: "全球最大低轨宽带星座，在轨超7700颗，服务100+国家500万+用户。V3卫星单颗容量1Tbps，星间激光组网。"
    },
    "amazon-kuiper": {
      name: "亚马逊·Kuiper",
      short: "Kuiper",
      type: "低轨星座",
      founded: "2019年",
      hq: "美国·华盛顿州",
      key: "kuiper",
      intro: "贝索斯旗下星座计划，规划3236颗，2026年进入大规模部署阶段，是星链最直接的竞争对手。"
    },
    "oneweb": {
      name: "OneWeb",
      short: "OneWeb",
      type: "低轨星座",
      founded: "2012年",
      hq: "英国·伦敦",
      key: "oneweb",
      intro: "一代星座648颗已完成组网，Gen2验证批次发射中。后被法国Eutelsat并购，主打政府与企业市场。"
    }
  }
};

/* 火箭型号表 —— 用于火箭专属页跳转与统计 */
const ROCKETS = {
  "cz2c":     {name:"长征二号丙",       vendor:"中国航天科技集团一院",      type:"液体", fuel:"常温推进剂", leo:"约700km·2.4t", note:"长征系列老牌火箭"},
  "cz2d":     {name:"长征二号丁",       vendor:"中国航天科技集团八院",      type:"液体", fuel:"常温推进剂", leo:"SSO 700km·1.5t", note:""},
  "cz2f":     {name:"长征二号F",        vendor:"中国航天科技集团一院",      type:"液体", fuel:"常温推进剂", leo:"近地轨道·8.4t", note:"载人飞船专用"},
  "cz3b":     {name:"长征三号乙",       vendor:"中国航天科技集团一院",      type:"液体", fuel:"常温推进剂", geo:"GTO·5.5t", note:"高轨主力"},
  "cz4b":     {name:"长征四号乙",       vendor:"中国航天科技集团八院",      type:"液体", fuel:"常温推进剂", leo:"SSO·2.8t", note:""},
  "cz4c":     {name:"长征四号丙",       vendor:"中国航天科技集团八院",      type:"液体", fuel:"常温推进剂", leo:"SSO·3t", note:""},
  "cz5":      {name:"长征五号",         vendor:"中国航天科技集团一院",      type:"液体", fuel:"液氧液氢+煤油", leo:"25t", note:"重型火箭"},
  "cz6":      {name:"长征六号",         vendor:"中国航天科技集团八院",      type:"液体", fuel:"液氧煤油", leo:"1t", note:"小型快速发射"},
  "cz6a":     {name:"长征六号改/甲",    vendor:"中国航天科技集团八院",      type:"液体+固体", fuel:"液氧煤油+固体助推", leo:"4t", note:""},
  "cz6c":     {name:"长征六号丙",       vendor:"中国航天科技集团八院",      type:"液体", fuel:"液氧煤油", leo:"2t", note:""},
  "cz7":      {name:"长征七号",         vendor:"中国航天科技集团一院",      type:"液体", fuel:"液氧煤油", leo:"13.5t", note:"货运飞船"},
  "cz7a":     {name:"长征七号甲",      vendor:"中国航天科技集团一院",      type:"液体", fuel:"液氧煤油+液氢", geo:"GTO·7t", note:"高轨型"},
  "cz8":      {name:"长征八号",         vendor:"中国航天科技集团一院",      type:"液体", fuel:"液氧煤油", leo:"SSO·4.5t", note:""},
  "cz8a":     {name:"长征八号甲/改进型",vendor:"中国航天科技集团一院",      type:"液体", fuel:"液氧煤油", leo:"SSO·7t", note:"改进型一箭多星"},
  "cz12":     {name:"长征十二号",      vendor:"中国航天科技集团六院",      type:"液体", fuel:"液氧煤油", leo:"LEO·10t", note:"商业发射"},
  "cz12h":    {name:"长征十二号（海射型）", vendor:"中国航天科技集团六院",   type:"液体", fuel:"液氧煤油", leo:"LEO·待披露", note:"海射型·2026首飞计划"},
  "cz12a":    {name:"长征十二号甲",    vendor:"中国航天科技集团六院",      type:"液体", fuel:"液氧煤油", leo:"LEO·10t", note:"可复用验证"},
  "cz12b":    {name:"长征十二号乙",    vendor:"中国航天科技集团六院",      type:"液体", fuel:"液氧煤油", leo:"LEO·10t", note:"2026首飞"},
  "cz10b":    {name:"长征十号乙",      vendor:"中国航天科技集团一院",      type:"液体", fuel:"液氧液氢+煤油", leo:"70t(未来载人登月)", note:"2026首飞·海上回收"},
  "kz1a":     {name:"快舟一号甲",      vendor:"中国航天科工集团",          type:"固体", fuel:"固体", leo:"SSO 700km·0.3t", note:"快响应·商业发射"},
  "kz11":     {name:"快舟十一号",      vendor:"中国航天科工集团",          type:"固体", fuel:"固体", leo:"1.5t", note:"快响应"},
  "jl3":      {name:"捷龙三号",        vendor:"中国航天科技集团一院",      type:"固体", fuel:"固体", leo:"LEO·1.5t", note:"海上发射"},
  "lz1":      {name:"力箭一号",        vendor:"中科宇航",                  type:"固体", fuel:"固体", leo:"LEO·2t", note:"商业固体"},
  "lz2":      {name:"力箭二号",        vendor:"中科宇航",                  type:"液体", fuel:"液氧煤油", leo:"LEO·6t", note:"2026首飞"},
  "zq2":      {name:"朱雀二号改进型",  vendor:"蓝箭航天",                  type:"液体", fuel:"液氧甲烷", leo:"LEO·4t(改进型)", note:"民营液体"},
  "zq3":      {name:"朱雀三号",        vendor:"蓝箭航天",                  type:"液体", fuel:"液氧甲烷", leo:"LEO·6.5t(可复用)", note:"可复用验证"},
  "zq2e":     {name:"朱雀二号E",      vendor:"蓝箭航天",                  type:"液体", fuel:"液氧甲烷", leo:"LEO·6t", note:"民营液体·算力卫星"},
  "gsc1":     {name:"谷神星一号",      vendor:"星河动力",                  type:"固体", fuel:"固体", leo:"LEO·0.5t", note:""},
  "gsc2":     {name:"谷神星二号",      vendor:"星河动力",                  type:"液体", fuel:"液氧甲烷", leo:"LEO·2.8t", note:"2026首飞"},
  "yyl1":     {name:"引力一号",        vendor:"东方空间",                  type:"固体", fuel:"固体", leo:"LEO·6.5t", note:"全球最大固体"},
  "zs1":      {name:"智神星一号",      vendor:"星河动力",                  type:"液体", fuel:"液氧煤油", leo:"LEO·7t(可复用)", note:"2026首飞"},
  "tl3":      {name:"天龙三号",         vendor:"天兵科技",                  type:"液体", fuel:"液氧煤油", leo:"LEO·17t", note:"2026-04首飞失利·遥2归零后复飞"},
  "sqx3":     {name:"双曲线三号",       vendor:"星际荣耀",                  type:"液体", fuel:"液氧甲烷", leo:"LEO·8.5t", note:"2026首飞计划"},
  "zh1":      {name:"致航一号",         vendor:"致航科技",                  type:"液体", fuel:"液氧煤油", leo:"LEO·4t", note:"2026首飞计划"},
  "cz10a":    {name:"长征十号甲",      vendor:"中国航天科技集团一院",      type:"液体", fuel:"液氧液氢+煤油", leo:"70t(载人飞船发射)", note:"梦舟载人飞船发射载具·2026首飞"},
  /* === 国际火箭 === */
  "falcon9":  {name:"Falcon 9",        vendor:"SpaceX",                    type:"液体", fuel:"液氧煤油", leo:"LEO·22.8t(可复用)", note:"全球复用标杆"},
  "falconH":  {name:"Falcon Heavy",   vendor:"SpaceX",                    type:"液体", fuel:"液氧煤油", leo:"LEO·63.8t", note:"重型"},
  "starship": {name:"Starship",        vendor:"SpaceX",                    type:"液体", fuel:"液氧甲烷", leo:"LEO·150t(可复用)", note:"超重型·2026验证期·火星运输"},
  "atlasV":   {name:"Atlas V",        vendor:"ULA(联合发射联盟)",         type:"液体", fuel:"液氧煤油+固体", leo:"LEO·18.8t", note:"传统中型"},
  "vulcan":   {name:"Vulcan Centaur", vendor:"ULA(联合发射联盟)",         type:"液体", fuel:"液氧甲烷", leo:"LEO·27.2t", note:"替代Atlas V"},
  "ariane6":  {name:"Ariane 6",       vendor:"欧洲航天局·ArianeSpace",     type:"液体", fuel:"液氧液氢+固体", leo:"LEO·21.6t", note:"欧洲新型"},
  "vegac":    {name:"Vega-C",        vendor:"欧洲航天局·ArianeSpace",     type:"固体", fuel:"固体+液体上面级", leo:"LEO·2.3t", note:"欧洲中型固体火箭"},
  "soyuz":    {name:"Soyuz-2",        vendor:"俄罗斯航天局·Progress",      type:"液体", fuel:"液氧煤油", leo:"LEO·8.2t", note:"联盟系列"},
  "proton":   {name:"Proton-M",       vendor:"俄罗斯航天局·赫鲁尼切夫",    type:"液体", fuel:"常温推进剂", geo:"GTO·6.9t", note:"重型"},
  "h3":       {name:"H3",             vendor:"日本JAXA·三菱重工",          type:"液体", fuel:"液氧液氢", leo:"LEO·6.5t", note:"日本新型"},
  "gslv":     {name:"GSLV Mark III",  vendor:"印度ISRO",                  type:"液体", fuel:"液氧液氢+固体", geo:"GTO·4t", note:"印度重型"},
  "neutron":  {name:"Neutron",        vendor:"Rocket Lab",                type:"液体", fuel:"液氧甲烷", leo:"LEO·13t(可复用)", note:"2026验证期"},
  "electron": {name:"Electron",       vendor:"Rocket Lab",                type:"液体", fuel:"液氧煤油", leo:"LEO·0.3t", note:"小型快速"},
  "rs1":      {name:"RS1",            vendor:"ABL Space",                  type:"液体", fuel:"液氧煤油", leo:"LEO·1.3t", note:"商业小型"},
};

/* 卫星运营方表 —— 用于运营方专属页跳转与统计
   在轨数口径（B5 派生计算）：带 inOrbitBase/inOrbitBaseDate 的可计数星座，
   页面展示 inOrbitNow = inOrbitBase + Σ(opKey 匹配且 st=done 且 s>基准日 事件的 satCount)；
   inOrbit 为旧静态快照，仅作无基准运营方的回退文案。
   归口规则：星链任务（sx-*）opKey=starlink；Kuiper 任务（kp-*）opKey=kuiper；
   Starship 试飞（ss-*）保留 opKey=spacex（厂家兜底），amazon 条目同为厂家兜底。
   事件卡片显示名（op 字段）不受归口影响。 */
const OPERATORS = {
  "satnet":   {name:"中国星网",          short:"星网",      type:"低轨宽带星座",  plan:"国网星座·1.3万颗",  inOrbit:"组网中", note:"卫星互联网国家工程"},
  "yuanxin":  {name:"垣信卫星",          short:"垣信",      type:"低轨宽带星座",  plan:"千帆星座·1.4万颗",  inOrbit:"238颗(截至7/5)", inOrbitBase:238, inOrbitBaseDate:"2026-07-05", note:"B轮估值500亿"},
  "cmcc":     {name:"中国移动",          short:"移动",      type:"手机直连卫星",  plan:"试验组网",          inOrbit:"2颗", inOrbitBase:2, inOrbitBaseDate:"2026-06-09", note:"星上基站试验"},
  "tianqi":   {name:"国电高科·天启星座",short:"天启",      type:"物联网星座",    plan:"38颗",              inOrbit:"41颗", inOrbitBase:41, inOrbitBaseDate:"2026-05-07", note:"首张卫星物联网牌照"},
  "starcdo":  {name:"时空道宇",          short:"道宇",      type:"遥感+通信",     plan:"吉利星座",          inOrbit:"组网中", note:"第二张物联网牌照"},
  "weili":    {name:"微厘空间",          short:"微厘",      type:"导航增强星座",  plan:"低轨导航增强",      inOrbit:"组网中", note:""},
  "dfhy":     {name:"东方慧眼",          short:"慧眼",      type:"高光谱遥感",    plan:"星座",              inOrbit:"2颗", inOrbitBase:2, inOrbitBaseDate:"2026-08-05", note:""},
  "human":    {name:"中国载人航天工程",  short:"载人航天",  type:"空间站",        plan:"空间站运营",        inOrbit:"天宫·3舱+神舟", note:""},
  "moon":     {name:"月球探测工程",      short:"探月",      type:"深空探测",      plan:"嫦娥七号→2027",     inOrbit:"—", note:"四期工程"},
  "weather":  {name:"国家气象卫星",      short:"气象",      type:"气象卫星",      plan:"风云系列",          inOrbit:"多颗", note:""},
  "geo":      {name:"国家遥感任务",      short:"遥感",      type:"遥感卫星",      plan:"遥感五十号系列",    inOrbit:"—", note:""},
  "comm":     {name:"通信技术试验",      short:"通技",      type:"通信技术验证",  plan:"试验卫星",          inOrbit:"—", note:""},
  "tianlian": {name:"天链中继卫星",      short:"天链",      type:"数据中继",      plan:"第三代组网",        inOrbit:"多颗", note:""},
  "cn_satcom":{name:"中国卫通",          short:"卫通",      type:"高轨通信",      plan:"中星系列",          inOrbit:"多颗", note:""},
  /* === 国际运营方 === */
  "starlink": {name:"SpaceX·星链",      short:"星链",      type:"低轨宽带星座",  plan:"4.2万颗",            inOrbit:"7700+(截至8月)", inOrbitBase:7700, inOrbitBaseDate:"2026-08-25", note:"全球最大星座"},
  "kuiper":   {name:"亚马逊·Kuiper",    short:"Kuiper",    type:"低轨宽带星座",  plan:"3236颗",             inOrbit:"首批81颗", inOrbitBase:81, inOrbitBaseDate:"2026-08-12", note:"卫星互联网"},
  "oneweb":   {name:"OneWeb",           short:"OneWeb",    type:"低轨宽带星座",  plan:"648颗",              inOrbit:"648颗(2022完成一阶段)", inOrbitBase:648, inOrbitBaseDate:"2022-12-31", note:"已与Eutelsat合并"},
  "intl":     {name:"国际商业任务",      short:"国际",      type:"国际发射",      plan:"—",                 inOrbit:"—", note:""},
  "multi":    {name:"多任务拼车",        short:"拼车",      type:"拼车发射",      plan:"—",                 inOrbit:"—", note:""},
  /* === 国际厂家 === */
  "spacex":   {name:"SpaceX",           short:"SpaceX",   type:"商业航天",      plan:"星链·4.2万颗(已批1.2万)", inOrbit:"7000+颗(截至8月)", note:"Falcon 9可复用·星链主导"},
  "amazon":   {name:"亚马逊 Kuiper",     short:"Kuiper",   type:"低轨宽带星座",  plan:"3236颗",             inOrbit:"2颗(2023首批·2026加速)", note:"Project Kuiper·对标星链"},
};

/**
 * 火箭key -> 实际发射时的展示名映射
 * EVENTS中rk字段写实际名称，JS通过findRocket匹配ROCKETS表的key
 */
function findRocketKey(rkName) {
  if (!rkName) return "";
  // 精确匹配
  for (const [k, v] of Object.entries(ROCKETS)) {
    if (rkName.includes(v.name) || v.name.includes(rkName)) return k;
  }
  return "";
}

/**
 * 运营方key -> 实际运营方展示名映射
 */
function findOperatorKey(opName) {
  if (!opName) return "";
  const map = {
    "星网": "satnet", "垣信": "yuanxin", "中国移动": "cmcc",
    "天启": "tianqi", "国电高科": "tianqi", "时空道宇": "starcdo",
    "微厘": "weili", "东方慧眼": "dfhy", "载人": "human", "神舟": "human",
    "嫦娥": "moon", "探月": "moon", "气象": "weather", "遥感五十号": "geo",
    "通信技术试验": "comm", "天链": "tianlian", "中星": "cn_satcom",
    "中国卫通": "cn_satcom", "国际": "intl", "商业": "intl",
    "拼车": "multi", "多任务": "multi",
    "星链": "starlink", "SpaceX": "spacex", "Falcon": "spacex",
    "Kuiper": "kuiper", "亚马逊": "kuiper",
    "OneWeb": "oneweb"
  };
  for (const [kw, key] of Object.entries(map)) {
    if (opName.includes(kw)) return key;
  }
  return "";
}

/* 发射场表 */
const SITES = {
  "文昌":   {name:"文昌航天发射场",      loc:"海南文昌"},
  "海南商发":{name:"海南商业航天发射场", loc:"海南文昌·商业"},
  "西昌":   {name:"西昌卫星发射中心",    loc:"四川凉山"},
  "太原":   {name:"太原卫星发射中心",    loc:"山西岢岚"},
  "酒泉":   {name:"酒泉卫星发射中心",    loc:"内蒙古/甘肃"},
  "东风":   {name:"东风商业航天创新试验区", loc:"酒泉·商业"},
  "海上":   {name:"海上发射",            loc:"海域动态"},
};

/* 来源库 —— 事件 src 字段引用此表。DATA_ASOF 在对应年度文件里。 */
const SOURCES = {
  xinhua:  {label:"新华社·航天", url:"https://www.news.cn/aerospace/", note:"中国已执行任务的权威媒体报道汇编"},
  spacechina: {label:"中国航天科技集团", url:"http://www.spacechina.com/", note:"国家任务官方发布"},
  landspace: {label:"蓝箭航天官网", url:"https://www.landspace.com/", note:""},
  "cas-space": {label:"中科宇航官网", url:"https://www.cas-space.com/", note:""},
  "galactic-energy": {label:"星河动力官网", url:"https://www.galactic-energy.cn/", note:""},
  orienspace: {label:"东方空间官网", url:"https://www.orienspace.com/", note:""},
  spacex: {label:"SpaceX Launches", url:"https://www.spacex.com/launches/", note:""},
  launchlib: {label:"Launch Library 2（自动同步）", url:"https://launchlibrary.net/", note:"GitHub Actions 定时抓取，经字段合并后入库"},
  est: {label:"按公开计划与历史节奏整理（估算）", url:"https://launchlibrary.net/", note:"历史整理值专用；国际数据已由 launchlib 流水线接管"},
  tbd: {label:"待官方公布", url:"", note:"排期未定任务"}
};

const CATS = {
  xingwang:{label:"中国星网", hex:"#3b82f6", dark:"#1d4ed8"},
  yuanxin :{label:"垣信卫星", hex:"#22c55e", dark:"#0f8a4c"},
  other   :{label:"其他卫星", hex:"#eab308", dark:"#9a6b00"},
  verify  :{label:"火箭验证", hex:"#a855f7", dark:"#7e22ce"},
  major   :{label:"重大工程", hex:"#f97316", dark:"#c2410c"},
  spacex  :{label:"SpaceX·星链", hex:"#0c4a8c", dark:"#082a5e"},
  amazon  :{label:"亚马逊·Kuiper", hex:"#b45309", dark:"#78350f"},
  oneweb  :{label:"OneWeb", hex:"#475569", dark:"#1e293b"},
};
const ST_ICON = {done:"✓", fail:"✗", delay:"⏸", plan:"◌"};
const ST_TXT  = {done:"已完成", fail:"发射失利", delay:"已推迟", plan:"计划中"};
const MNAME = ["","1月","2月","3月","4月","5月","6月","7月","8月","9月","10月","11月","12月"];
