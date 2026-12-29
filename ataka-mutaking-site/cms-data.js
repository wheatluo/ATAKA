/* ==========================================================================
   ATAKA RACING × MUTAKIN — Full-Stack CMS Data Layer (Dual-Mode: API + Local)
   Automatically connects to Python Backend Server (/api/cms) when running on
   http://localhost:8080, and gracefully falls back to localStorage on file://.
   ========================================================================== */

window.CMS_STORAGE_KEY = "ataka_mutakin_cms_v3";
window.CMS_TOKEN_KEY = "ataka_mutakin_admin_token";
window.REGION_PREVIEW_KEY = "ataka_mutakin_preview_country";
window.REGION_PREVIEW_HIDDEN_KEY = "ataka_mutakin_preview_hidden";
window.LANG_STORAGE_KEY = "ataka_mutakin_lang_override";
window.CMS_BACKEND_ONLINE = false;

window.ALL_REGION_CODES = ["TH", "PH", "ID", "BR", "VN", "CN", "GLOBAL", "MY"];
window.ACTIVE_STOREFRONT_LANGS = ["en", "zh", "th", "id", "vi", "pt"];

window.REGION_DEFAULT_LANG = {
  TH: "th",
  PH: "en",
  ID: "id",
  BR: "pt",
  VN: "vi",
  CN: "zh",
  GLOBAL: "en",
  MY: "my"
};

window.CHANNEL_META = {
  tiktok: {
    key: "tiktok",
    badge: "TT",
    storeCls: "st-tiktok",
    btnCls: "pdp-buy-tk",
    names: {
      en: "TikTok Shop Flagship",
      zh: "TikTok Shop 官方旗舰店",
      th: "TikTok Shop ทางการ",
      id: "TikTok Shop Resmi",
      vi: "TikTok Shop Chính Hãng",
      pt: "TikTok Shop Oficial",
      my: "TikTok Shop Rasmi"
    },
    descs: {
      en: "Official products, track clips & bundles",
      zh: "官方直营改件、赛道实拍与套装",
      th: "อะไหล่แท้และคลิปทดสอบจริง",
      id: "Produk resmi & video pemasangan",
      vi: "Sản phẩm chính hãng & video thực tế",
      pt: "Peças oficiais e vídeos de pista",
      my: "Produk rasmi & video litar"
    }
  },
  shopee: {
    key: "shopee",
    badge: "SP",
    storeCls: "st-shopee",
    btnCls: "pdp-buy-sp",
    names: {
      en: "Shopee Official Store",
      zh: "Shopee 官方旗舰店",
      th: "Shopee Official Store",
      id: "Shopee Official Store",
      vi: "Shopee Chính Hãng",
      pt: "Shopee Loja Oficial",
      my: "Kedai Rasmi Shopee"
    },
    descs: {
      en: "Fast local warehouse dispatch & vouchers",
      zh: "本地仓库极速直发与优惠券",
      th: "ส่งด่วนจากคลังในไทย พร้อมโค้ดส่วนลด",
      id: "Pengiriman cepat lokal & voucher",
      vi: "Giao nhanh kho nội địa & mã giảm giá",
      pt: "Envio rápido e cupons oficiais",
      my: "Penghantaran pantas tempatan & baucar"
    }
  },
  lazada: {
    key: "lazada",
    badge: "LZ",
    storeCls: "st-lazada",
    btnCls: "pdp-buy-lz",
    names: {
      en: "Lazada Official Mall",
      zh: "Lazada 官方商城",
      th: "Lazada Official Mall",
      id: "Lazada Official Mall",
      vi: "Lazada Mall Chính Hãng",
      pt: "Lazada Oficial",
      my: "Lazada Official Mall"
    },
    descs: {
      en: "100% genuine warranty & buyer protection",
      zh: "100% 原厂正品与平台售后保障",
      th: "รับประกันของแท้ 100% คุ้มครองผู้ซื้อ",
      id: "Jaminan asli 100% & perlindungan pembeli",
      vi: "Bảo hành chính hãng 100%",
      pt: "Garantia 100% original",
      my: "Jaminan tulen 100% & perlindungan pembeli"
    }
  },
  aliexpress: {
    key: "aliexpress",
    badge: "AE",
    storeCls: "st-aliexpress",
    btnCls: "pdp-buy-ae",
    names: {
      en: "AliExpress Global Store",
      zh: "速卖通官方国际店 (AliExpress)",
      th: "AliExpress Official Global",
      id: "AliExpress Global Store",
      vi: "AliExpress Quốc Tế",
      pt: "AliExpress Loja Oficial",
      my: "AliExpress Global"
    },
    descs: {
      en: "Worldwide shipping with buyer protection",
      zh: "全球直邮与平台正品担保",
      th: "จัดส่งทั่วโลก พร้อมคุ้มครองผู้ซื้อ",
      id: "Pengiriman global terjamin",
      vi: "Giao hàng toàn cầu an toàn",
      pt: "Envio internacional com proteção",
      my: "Penghantaran seluruh dunia"
    }
  },
  taobao: {
    key: "taobao",
    badge: "TB",
    storeCls: "st-taobao",
    btnCls: "pdp-buy-tb",
    names: {
      en: "Taobao Official Store",
      zh: "淘宝官方企业店",
      th: "Taobao Official",
      id: "Taobao Resmi",
      vi: "Taobao Chính Hãng",
      pt: "Taobao Oficial",
      my: "Taobao Rasmi"
    },
    descs: {
      en: "Direct Mainland China storefront",
      zh: "中国大陆直营正品发货 · 支持售后保障",
      th: "ร้านทางการในจีน",
      id: "Toko resmi Tiongkok",
      vi: "Cửa hàng chính hãng Trung Quốc",
      pt: "Loja oficial na China",
      my: "Kedai rasmi China"
    }
  },
  pinduoduo: {
    key: "pinduoduo",
    badge: "PDD",
    storeCls: "st-pinduoduo",
    btnCls: "pdp-buy-pdd",
    names: {
      en: "Pinduoduo Official Store",
      zh: "拼多多官方旗舰店",
      th: "Pinduoduo Official",
      id: "Pinduoduo Resmi",
      vi: "Pinduoduo Chính Hãng",
      pt: "Pinduoduo Oficial",
      my: "Pinduoduo Rasmi"
    },
    descs: {
      en: "Factory-direct value in Mainland China",
      zh: "原厂直发实惠优选 · 假一赔十",
      th: "ราคาโรงงานส่งตรง",
      id: "Harga langsung pabrik",
      vi: "Giá gốc từ nhà máy",
      pt: "Direto da fábrica",
      my: "Harga terus dari kilang"
    }
  },
  douyin: {
    key: "douyin",
    badge: "DY",
    storeCls: "st-douyin",
    btnCls: "pdp-buy-dy",
    names: {
      en: "Douyin Shop Official",
      zh: "抖音小店官方号",
      th: "Douyin Official",
      id: "Douyin Resmi",
      vi: "Douyin Chính Hãng",
      pt: "Douyin Oficial",
      my: "Douyin Rasmi"
    },
    descs: {
      en: "Live demos & track testing videos",
      zh: "直播讲解与赛道实测视频同步购",
      th: "คลิปทดสอบและไลฟ์สด",
      id: "Live demo & video tes",
      vi: "Video test thực tế & livestream",
      pt: "Lives e vídeos de teste",
      my: "Demo langsung & video ujian"
    }
  },
  whatsapp: {
    key: "whatsapp",
    badge: "WA",
    storeCls: "st-wa",
    btnCls: "pdp-buy-wa",
    names: {
      en: "WhatsApp Tech Desk",
      zh: "WhatsApp 技术客服",
      th: "ปรึกษาช่าง WhatsApp",
      id: "WhatsApp Teknis",
      vi: "Tư vấn WhatsApp",
      pt: "Suporte WhatsApp",
      my: "Meja Teknikal WhatsApp"
    },
    descs: {
      en: "Ask about valve/block sizing & bike fitment",
      zh: "一对一咨询缸头气门、轮毂与减震规格",
      th: "สอบถามสเปกวาล์ว ลูกสูบ และรุ่นรถ",
      id: "Tanya ukuran klep, blok & motor",
      vi: "Tư vấn cỡ xupap, lòng & đời xe",
      pt: "Tire dúvidas de medidas e aplicação",
      my: "Tanya saiz injap, blok & keserasian"
    }
  },
  wechat: {
    key: "wechat",
    badge: "WX",
    storeCls: "st-wechat",
    btnCls: "pdp-buy-wx",
    names: {
      en: "WeChat Official Support",
      zh: "微信官方技术客服",
      th: "WeChat Support",
      id: "WeChat Resmi",
      vi: "Hỗ trợ WeChat",
      pt: "Suporte WeChat",
      my: "Sokongan WeChat"
    },
    descs: {
      en: "Direct fitment & spec consultation",
      zh: "国内车友一对一适配与装车咨询",
      th: "ติดต่อสอบถามสเปก",
      id: "Konsultasi pemasangan",
      vi: "Tư vấn lắp đặt trực tiếp",
      pt: "Consultoria de instalação",
      my: "Konsultasi pemasangan"
    }
  }
};

window.UNAVAILABLE_LABELS = {
  en: "Unavailable",
  zh: "暂未开放",
  th: "ยังไม่เปิด",
  id: "Belum tersedia",
  vi: "Chưa mở bán",
  pt: "Indisponível",
  my: "Belum tersedia"
};

window.getDefaultLangForRegion = function (regionCode) {
  return window.REGION_DEFAULT_LANG[(regionCode || "GLOBAL").toUpperCase()] || "en";
};

window.setManualLang = function (lang) {
  try {
    localStorage.setItem(window.LANG_STORAGE_KEY, lang);
  } catch (_) {}
};

window.resolveLangForRegion = function (regionCode, source) {
  if (source === "query") {
    return window.getDefaultLangForRegion(regionCode);
  }
  try {
    const manual = localStorage.getItem(window.LANG_STORAGE_KEY);
    if (manual && ["en", "zh", "th", "id", "vi", "pt", "my"].includes(manual)) {
      return manual;
    }
  } catch (_) {}
  return window.getDefaultLangForRegion(regionCode);
};

window.DEFAULT_REGIONS = {
  TH: {
    code: "TH",
    nameZh: "泰国",
    nameEn: "Thailand",
    flag: "🇹🇭",
    defaultLang: "th",
    frontendEnabled: true,
    currency: "THB",
    symbol: "฿",
    rate: 34.0,
    channelOrder: ["tiktok", "shopee", "lazada", "whatsapp"],
    channels: {
      tiktok: { enabled: true, url: "https://www.tiktok.com/" },
      shopee: { enabled: true, url: "https://shopee.co.th/" },
      lazada: { enabled: true, url: "https://www.lazada.co.th/" },
      whatsapp: { enabled: true, url: "https://wa.me/" }
    },
    tiktokUrl: "https://www.tiktok.com/",
    shopeeUrl: "https://shopee.co.th/",
    lazadaUrl: "https://www.lazada.co.th/",
    whatsappUrl: "https://wa.me/"
  },
  PH: {
    code: "PH",
    nameZh: "菲律宾",
    nameEn: "Philippines",
    flag: "🇵🇭",
    defaultLang: "en",
    frontendEnabled: true,
    currency: "PHP",
    symbol: "₱",
    rate: 57.0,
    channelOrder: ["tiktok", "shopee", "lazada", "whatsapp"],
    channels: {
      tiktok: { enabled: true, url: "https://www.tiktok.com/" },
      shopee: { enabled: true, url: "https://shopee.ph/" },
      lazada: { enabled: true, url: "https://www.lazada.com.ph/" },
      whatsapp: { enabled: true, url: "https://wa.me/" }
    },
    tiktokUrl: "https://www.tiktok.com/",
    shopeeUrl: "https://shopee.ph/",
    lazadaUrl: "https://www.lazada.com.ph/",
    whatsappUrl: "https://wa.me/"
  },
  ID: {
    code: "ID",
    nameZh: "印度尼西亚",
    nameEn: "Indonesia",
    flag: "🇮🇩",
    defaultLang: "id",
    frontendEnabled: true,
    currency: "IDR",
    symbol: "Rp ",
    rate: 16000,
    channelOrder: ["tiktok", "shopee", "lazada", "whatsapp"],
    channels: {
      tiktok: { enabled: true, url: "https://www.tiktok.com/" },
      shopee: { enabled: true, url: "https://shopee.co.id/" },
      lazada: { enabled: true, url: "https://www.lazada.co.id/" },
      whatsapp: { enabled: true, url: "https://wa.me/" }
    },
    tiktokUrl: "https://www.tiktok.com/",
    shopeeUrl: "https://shopee.co.id/",
    lazadaUrl: "https://www.lazada.co.id/",
    whatsappUrl: "https://wa.me/"
  },
  BR: {
    code: "BR",
    nameZh: "巴西",
    nameEn: "Brazil",
    flag: "🇧🇷",
    defaultLang: "pt",
    frontendEnabled: true,
    currency: "BRL",
    symbol: "R$ ",
    rate: 5.8,
    channelOrder: ["shopee", "aliexpress", "tiktok", "whatsapp"],
    channels: {
      shopee: { enabled: true, url: "https://shopee.com.br/" },
      aliexpress: { enabled: true, url: "https://www.aliexpress.com/" },
      tiktok: { enabled: true, url: "https://www.tiktok.com/" },
      whatsapp: { enabled: true, url: "https://wa.me/" }
    },
    tiktokUrl: "https://www.tiktok.com/",
    shopeeUrl: "https://shopee.com.br/",
    aliexpressUrl: "https://www.aliexpress.com/",
    whatsappUrl: "https://wa.me/"
  },
  VN: {
    code: "VN",
    nameZh: "越南",
    nameEn: "Vietnam",
    flag: "🇻🇳",
    defaultLang: "vi",
    frontendEnabled: true,
    currency: "VND",
    symbol: "₫",
    rate: 25400,
    channelOrder: ["tiktok", "shopee", "lazada", "whatsapp"],
    channels: {
      tiktok: { enabled: true, url: "https://www.tiktok.com/" },
      shopee: { enabled: true, url: "https://shopee.vn/" },
      lazada: { enabled: true, url: "https://www.lazada.vn/" },
      whatsapp: { enabled: true, url: "https://wa.me/" }
    },
    tiktokUrl: "https://www.tiktok.com/",
    shopeeUrl: "https://shopee.vn/",
    lazadaUrl: "https://www.lazada.vn/",
    whatsappUrl: "https://wa.me/"
  },
  CN: {
    code: "CN",
    nameZh: "中国大陆",
    nameEn: "Mainland China",
    flag: "🇨🇳",
    defaultLang: "zh",
    frontendEnabled: true,
    currency: "CNY",
    symbol: "¥",
    rate: 7.25,
    channelOrder: ["taobao", "pinduoduo", "douyin", "wechat"],
    channels: {
      taobao: { enabled: true, url: "https://www.taobao.com/" },
      pinduoduo: { enabled: true, url: "https://www.pinduoduo.com/" },
      douyin: { enabled: true, url: "https://www.douyin.com/" },
      wechat: { enabled: true, url: "https://weixin.qq.com/" }
    },
    taobaoUrl: "https://www.taobao.com/",
    pinduoduoUrl: "https://www.pinduoduo.com/",
    douyinUrl: "https://www.douyin.com/",
    wechatUrl: "https://weixin.qq.com/"
  },
  GLOBAL: {
    code: "GLOBAL",
    nameZh: "国际 / 其他地区",
    nameEn: "International (USD)",
    flag: "🌐",
    defaultLang: "en",
    frontendEnabled: true,
    currency: "USD",
    symbol: "$",
    rate: 1.0,
    channelOrder: ["aliexpress", "whatsapp"],
    channels: {
      aliexpress: { enabled: true, url: "https://www.aliexpress.com/" },
      whatsapp: { enabled: true, url: "https://wa.me/" }
    },
    aliexpressUrl: "https://www.aliexpress.com/",
    whatsappUrl: "https://wa.me/"
  },
  MY: {
    code: "MY",
    nameZh: "马来西亚（代理预留）",
    nameEn: "Malaysia (Reserved)",
    flag: "🇲🇾",
    defaultLang: "my",
    frontendEnabled: false,
    currency: "MYR",
    symbol: "RM ",
    rate: 4.45,
    channelOrder: ["tiktok", "shopee", "lazada", "whatsapp"],
    channels: {
      tiktok: { enabled: true, url: "https://www.tiktok.com/" },
      shopee: { enabled: true, url: "https://shopee.com.my/" },
      lazada: { enabled: true, url: "https://www.lazada.com.my/" },
      whatsapp: { enabled: true, url: "https://wa.me/" }
    },
    tiktokUrl: "https://www.tiktok.com/",
    shopeeUrl: "https://shopee.com.my/",
    lazadaUrl: "https://www.lazada.com.my/",
    whatsappUrl: "https://wa.me/"
  }
};

window.DEFAULT_CMS_DATA = {
  updatedAt: "2026-12-28 09:50",
  settings: {
    tiktokUrl: "https://www.tiktok.com/",
    shopeeUrl: "https://shopee.com/",
    lazadaUrl: "https://www.lazada.com/",
    whatsappUrl: "https://wa.me/",
    skuStat: "550+",
    marketsStat: "5",
    recordStat: "6.76s"
  },
  heroSlides: [
    {
      id: "slide-1",
      img: "assets/official/racing-posters/racing-poster-12.jpg",
      kickerEn: "ENGINEERED TO WIN · CRAFTED TO LAST",
      kickerZh: "为冠军而生 · 精工锻造持久性能",
      titleEn: "ATAKA & MUTAKIN<br/>BUILT FOR SPEED",
      titleZh: "ATAKA × MUTAKIN<br/>东南亚赛道级改装双品牌",
      descEn: "Championship-proven CNC 4V superheads, 2-row racing radiators, programmable CDI-9D, forged sport rims & adjustable nitrogen suspension across ASEAN.",
      descZh: "实战验证的 CNC 四气门大缸头、双排竞技水箱、九段可调 CDI、CNC 运动轮毂与氮气可调减震——深受马来西亚、泰国、菲律宾与印尼车队信赖。"
    },
    {
      id: "slide-2",
      img: "assets/official/racing-posters/racing-poster-06.jpg",
      kickerEn: "TSR CHAMPIONSHIP & NGO ASEAN OFFICIAL SPONSOR",
      kickerZh: "TSR 锦标赛 & NGO 东南亚联赛官方赞助品牌",
      titleEn: "TRACK VALIDATED.<br/>PODIUM PROVEN.",
      titleZh: "国际赛场直击<br/>用冠亚军奖杯验证实力",
      descEn: "From Tarlac Circuit Hill & Carmona Race Track in the Philippines to Buriram Chang International Circuit & Johor National Drag Records.",
      descZh: "从马来西亚柔佛双料国家纪录（6.760 秒），到泰国武里南国际赛车场 NGO 联赛与菲律宾 TSR 锦标赛领奖台，全程硬核实测。"
    },
    {
      id: "slide-3",
      img: "assets/hero-street-builds.jpg",
      kickerEn: "YAMAHA EXCITER / NMAX · HONDA CLICK / PCX / RS150",
      kickerZh: "覆盖雅马哈 & 本田东南亚全系热门车型",
      titleEn: "PRECISION STREET<br/>BOLT-ON UPGRADES",
      titleZh: "原位无损升级<br/>展车级街头操控体验",
      descEn: "Over 320 ATAKA performance components and 239 MUTAKIN wheel, fork & brake upgrades ready for immediate dispatch across 5 Southeast Asian markets.",
      descZh: "超过 320 款 ATAKA 动力/散热/减震件与 239 款 MUTAKIN 轮毂/前叉/刹车改装件，覆盖东南亚五大核心市场官方直营速发。"
    }
  ],
  champions: [
    {
      id: "champ-1",
      img: "assets/official/racing-posters/racing-poster-05.jpg",
      badge: "🇲🇾 NATIONAL RECORD",
      titleEn: "DOUBLE CHAMPION · JOHOR",
      titleZh: "马来西亚双料冠军 · 两项国家纪录",
      subEn: "6.760s (King 72mm) & 7.612s (King 63mm) · Bottol Garage",
      subZh: "6.760秒 (72mm) & 7.612秒 (63mm) · 8座冠军奖杯"
    },
    {
      id: "champ-2",
      img: "assets/official/racing-posters/racing-poster-10.jpg",
      badge: "🇵🇭 NGO PHILIPPINES",
      titleEn: "ATAKA RACING TEAM 2026",
      titleZh: "2026 NGO 菲律宾 ATAKA 厂队",
      subEn: "Leg 4 Champion · Leg 3 & 5 1st Runner Up",
      subZh: "第四站总冠军 · 第三/五站亚军 · 五站全登台"
    },
    {
      id: "champ-3",
      img: "assets/official/racing-posters/racing-poster-11.jpg",
      badge: "🇵🇭 THE FINALS 2026",
      titleEn: "RAIDER 25G CHAMPION",
      titleZh: "2026 克拉克总决赛 RAIDER 25G 冠军",
      subEn: "Clark International · Raider PCC Masters 1st Runner Up",
      subZh: "克拉克国际赛道 · Raider PCC 大师组亚军"
    },
    {
      id: "champ-4",
      img: "assets/official/racing-posters/racing-poster-09.jpg",
      badge: "🇹🇭 BURIRAM CIRCUIT",
      titleEn: "NGO ASEAN SUPER FAST",
      titleZh: "泰国武里南国际赛车场 NGO 东盟联赛",
      subEn: "Chang International Circuit · TH / MY / VN / ID / PH",
      subZh: "泰国 · 马来西亚 · 越南 · 印尼 · 菲律宾五国争霸"
    }
  ],
  trackHighlights: [
    {
      id: "trk-1",
      img: "assets/official/racing-posters/racing-poster-02.jpg",
      titleEn: "TSR Championship Round 1 Podium",
      titleZh: "TSR 锦标赛第一站领奖台（卡莫纳赛道）",
      subEn: "Carmona Race Track · Official ATAKA Partner",
      subZh: "ATAKA RACING 官方合作赛事领奖台"
    },
    {
      id: "trk-2",
      img: "assets/official/racing-posters/racing-poster-06.jpg",
      titleEn: "Tarlac Circuit Hill Starting Grid",
      titleZh: "TSR 第四站塔拉克赛道发车格实景",
      subEn: "TSR Championship Round 4 · ATAKA Grid Banner",
      subZh: "赛场发车格 ATAKA 官方主视觉亮相"
    },
    {
      id: "trk-3",
      img: "assets/official/racing-posters/racing-poster-01.jpg",
      titleEn: "NGO Thailand Trackside Flags",
      titleZh: "NGO 泰国联赛赛道沿线 ATAKA 品牌刀旗",
      subEn: "Official Trackside Sponsor Presence",
      subZh: "泰国专业赛道全场赞助视觉"
    },
    {
      id: "trk-4",
      img: "assets/official/racing-posters/racing-poster-03.jpg",
      titleEn: "Official TSR 2025 Season Sponsor",
      titleZh: "TSR 2025 赛季官方合作伙伴认证",
      subEn: "Proudly Supporting ASEAN Road Racing",
      subZh: "全力支持东南亚公路摩托车锦标赛"
    }
  ],
  ambassadors: [
    {
      id: "amb-1",
      img: "assets/official/models/model-01.jpg",
      capEn: "ATAKA × MUTAKIN Show Bike",
      capZh: "ATAKA × MUTAKIN 展馆定制样车"
    },
    {
      id: "amb-2",
      img: "assets/official/models/model-05.jpg",
      capEn: "Forged Gold Alloy Rim Showcase",
      capZh: "阳极金色轮毂现场展示"
    },
    {
      id: "amb-3",
      img: "assets/official/models/model-02.jpg",
      capEn: "2-Row Radiator & Hardware Wall",
      capZh: "双排竞技水箱与零件展示墙"
    },
    {
      id: "amb-4",
      img: "assets/official/models/model-04.jpg",
      capEn: "ATAKA Racing CNC Oil Pump Kit",
      capZh: "ATAKA 竞技机油泵与精工包装"
    },
    {
      id: "amb-5",
      img: "assets/official/models/model-03.jpg",
      capEn: "ATAKA Booth Live Exhibition",
      capZh: "国际摩展 ATAKA 蓝红主题展台"
    },
    {
      id: "amb-6",
      img: "assets/official/models/model-06.jpg",
      capEn: "Performance Chassis Display",
      capZh: "高性能改装车架与传动展示"
    }
  ],
  faqs: [
    {
      qEn: "How do I verify authentic ATAKA RACING & MUTAKIN Genuine Parts?",
      qZh: "如何辨别 ATAKA RACING 与 MUTAKIN 官方正品？",
      aEn: "Genuine components feature precision laser-etched brand marks on CNC aluminum surfaces, iridescent holographic authenticity stickers, and official retail packaging. Always purchase through our verified TikTok Shop, Shopee, or Lazada flagship storefronts.",
      aZh: "官方正品在 CNC 铝合金件上均带有清晰激光镭雕 Logo、炫彩防伪贴标以及专属彩盒包装。建议始终通过页面下方认证的 TikTok Shop、Shopee 或 Lazada 官方旗舰店购买。"
    },
    {
      qEn: "How do I choose the right 4V Superhead valve size for my cylinder block?",
      qZh: "ATAKA 四气门大缸头应该如何根据缸径选择气门尺寸？",
      aEn: "For 60–62mm blocks we recommend 19/22mm or 20/23mm; for 63–66mm blocks choose 22/25mm; for 66–70mm+ big-bore builds select 23/26mm and above. Message our WhatsApp Tech Desk for exact cam & piston pairing advice.",
      aZh: "60–62mm 缸体建议配 19/22mm 或 20/23mm 气门；63–66mm 缸体推荐 22/25mm；66–70mm 及以上大改方案请选 23/26mm 及更大规格。您也可以随时点击 WhatsApp 咨询技术人员配对建议。"
    },
    {
      qEn: "Are MUTAKIN sport rims and 3D CNC front forks direct bolt-on?",
      qZh: "MUTAKIN CNC 运动轮毂和 3D 前减震是原位直装吗？",
      aEn: "Yes. MUTAKIN 511, X5, 525, 801 & 303 rims ship pre-fitted with bearings and spacer bushings for their listed Yamaha and Honda platforms, and 3D CNC front forks slide directly into stock triple clamps without cutting.",
      aZh: "是的。MUTAKIN 511 / X5 / 525 / 801 / 303 系列轮毂出厂已预装对应车型的轴承与衬套，3D CNC 前减震也可直接原位装入原厂三星台，无需切割焊接。"
    },
    {
      qEn: "Which Southeast Asian countries do your official flagship stores ship to?",
      qZh: "官方直营店支持配送到哪些东南亚国家？",
      aEn: "We maintain regional warehouse dispatch across Malaysia, Thailand, Indonesia, the Philippines, and Vietnam via our official TikTok Shop, Shopee, and Lazada stores.",
      aZh: "我们在马来西亚、泰国、印尼、菲律宾和越南五大东南亚核心市场均设有官方直营渠道与本地仓发货，配送快速且售后有保障。"
    }
  ],
  products: [
  {
    id: "ATAKA-CDI-9D",
    brand: "ATAKA",
    category: "cooling",
    isPoster: true,
    badge: "CDI-9D · 9 Modes",
    price: 42,
    name: {
      en: "ATAKA RACING CDI-9D Programmable Ignition Unit (AC / DC)",
      zh: "ATAKA RACING CDI-9D 九段可编程竞技点火器（AC / DC）",
      id: "ATAKA RACING CDI-9D Programmable 9 Mode (AC / DC)",
      my: "ATAKA RACING CDI-9D Boleh Aturcara 9 Mod (AC / DC)",
      th: "ATAKA RACING กล่องไฟ CDI-9D ปรับได้ 9 โหมด (AC / DC)"
    },
    desc: {
      en: "Microprocessor-controlled 9-mode programmable racing CDI delivering faster throttle response, wider RPM ceiling, precise ignition timing, and AC/DC platform compatibility.",
      zh: "微处理器精准控火的 9 段可调竞技 CDI（1–3 省油稳态 / 4–6 街道平衡 / 7–9 赛道暴力输出），全面提升油门响应与高转极限。",
      id: "CDI racing 9 mode berbasis mikroprosesor untuk respon gas lebih cepat dan limit RPM lebih tinggi.",
      my: "CDI perlumbaan 9 mod boleh laras dengan mikropemproses untuk pecutan pantas dan had RPM tinggi.",
      th: "กล่องไฟแต่ง CDI ปรับได้ 9 โหมด คุมองศาไฟแม่นยำ รอบจัดขึ้น ตอบสนองคันเร่งไว"
    },
    img: "assets/official/product-posters/product-poster-04.jpg",
    gallery: [
      "assets/official/product-posters/product-poster-04.jpg",
      "assets/official/product-posters/product-poster-01.jpg"
    ],
    fallback: "assets/official/product-posters/product-poster-04.jpg",
    models: ["spark", "wave", "exciter", "click"],
    fitment: ["LC135 / Sniper 135", "Wave 110/125", "Beat / Mio", "Raider 150"],
    specs: {
      "Modes": "9 Programmable Ignition Curves",
      "Versions": "DC & AC Multi-Model Spec",
      "Control": "High-Speed Microprocessor",
      "Benefits": "Higher RPM + Faster Throttle"
    },
    published: true
  },
  {
    id: "ATAKA-RAD-2ROW",
    brand: "ATAKA",
    category: "cooling",
    isPoster: true,
    badge: "2-Row · 350ML Alloy",
    price: 68,
    name: {
      en: "ATAKA RACING 2-Row Aerospace Aluminum Radiator Upgrade",
      zh: "ATAKA RACING 双排加厚航空铝竞技水箱（350ML 大容量）",
      id: "ATAKA RACING Radiator Racing 2-Row Aluminium 350ML",
      my: "ATAKA RACING Radiator Perlumbaan 2-Baris Aloi 350ML",
      th: "ATAKA RACING หม้อน้ำแต่ง 2 แถว อลูมิเนียมเกรดอากาศยาน 350ML"
    },
    desc: {
      en: "Hand-welded 2-row aerospace aluminum core with 350ML enlarged coolant capacity and high-pressure sealing — built for extreme tropical riding and competition.",
      zh: "手工鱼鳞焊接双排航空铝合金水箱，350ML 黄金扩容水道与高压抗震密封工艺，专克东南亚酷热长途与高强度赛事。",
      id: "Radiator 2-row las tangan kapasitas 350ML dengan pendinginan cepat untuk harian ekstrem dan balap.",
      my: "Radiator 2-baris kimpalan tangan kapasiti 350ML untuk penyejukan pantas dalam cuaca panas.",
      th: "หม้อน้ำแต่ง 2 แถว เชื่อมมืออย่างประณีต ความจุ 350ML ระบายความร้อนไว ทนแรงดันสูง"
    },
    img: "assets/official/product-posters/product-poster-03.jpg",
    fallback: "assets/official/product-posters/product-poster-03.jpg",
    models: ["nmax", "pcx", "click", "wave"],
    fitment: ["NMAX V1/V2", "Aerox V1/V2", "PCX 160 / Giorno", "Click 125/150", "Raider 150"],
    specs: {
      "Core": "2-Row Aerospace Aluminum",
      "Capacity": "350ML High-Flow Volume",
      "Craft": "Hand-Welded Sheet Fabrication",
      "Testing": "High-Pressure Leak Sealed"
    },
    published: true
  },
  {
    id: "ATAKA-VALVE-214N",
    brand: "ATAKA",
    category: "engine",
    isPoster: true,
    badge: "21-4N · Grade A Steel",
    price: 24,
    name: {
      en: "ATAKA RACING 21-4N Heat-Resistant Modified Valve Kit (24/29 – 26/31mm)",
      zh: "ATAKA RACING 21-4N 耐高温钢竞技大尺寸气门套装（24/29–26/31mm）",
      id: "ATAKA RACING Klep Racing 21-4N Tahan Panas (24/29 – 26/31mm)",
      my: "ATAKA RACING Injap Perlumbaan 21-4N Tahan Haba (24/29 – 26/31mm)",
      th: "ATAKA RACING วาล์วแต่งทนความร้อน 21-4N (24/29 – 26/31 มม.)"
    },
    desc: {
      en: "Grade 5–7 (A-Grade) 21-4N heat-resistant steel valves engineered to ultra-tight tolerances for maximum combustion sealing and extreme high-RPM durability.",
      zh: "精选 A 级 21-4N 耐热合金钢精密制造，严苛公差确保气密性与高转抗烧蚀寿命，提供 24/29、25/30、26/31mm 规格可选。",
      id: "Klep baja tahan panas 21-4N Grade A dengan toleransi presisi untuk tenaga stabil di RPM tinggi.",
      my: "Injap keluli tahan haba 21-4N Gred A berketepatan tinggi untuk kuasa konsisten pada RPM tinggi.",
      th: "วาล์วเหล็กทนความร้อนเกรด A (21-4N) แข็งแรง ทนรอบจัด ปิดสนิท เพิ่มกำลังเครื่องยนต์"
    },
    img: "assets/official/product-posters/product-poster-05.jpg",
    fallback: "assets/official/product-posters/product-poster-05.jpg",
    models: ["click", "spark", "exciter"],
    fitment: ["Vario / Click 125", "LC135 / Exciter", "Big-Bore Builds"],
    specs: {
      "Material": "21-4N Heat-Resistant Steel",
      "Grade": "5–7 Grade (A-Grade Spec)",
      "Sizes": "24/29 · 25/30 · 26/31mm",
      "Stem": "4.97mm Precision Machined"
    },
    published: true
  },
  {
    id: "ATAKA-DISC-7075-260",
    brand: "ATAKA",
    category: "brakes",
    isPoster: true,
    badge: "7075 Alloy · 260MM",
    price: 38,
    name: {
      en: "ATAKA RACING 260mm Modified Floating Disc Brake (7075 Alloy Inner)",
      zh: "ATAKA RACING 7075 航空铝内盘 260mm 改装浮动刹车盘",
      id: "ATAKA RACING Piringan Cakram 260mm Inner Alloy 7075",
      my: "ATAKA RACING Cakera Brek 260mm Teras Aloi 7075",
      th: "ATAKA RACING จานเบรกแต่ง 260 มม. ไส้กลางอลูมิเนียม 7075"
    },
    desc: {
      en: "Exclusive 7075 aluminum alloy inner carrier paired with precision-drilled 260mm outer rotor — lighter unsprung weight, faster heat conduction, and quiet emergency braking.",
      zh: "独家研发 7075 航空铝合金内盘搭配多孔散热 260mm 外盘，兼顾超高刚性、轻量化操控与无异响紧急制动。",
      id: "Inner disc aluminium 7075 eksklusif lebih ringan dan kuat dengan pelepasan panas lebih cepat.",
      my: "Teras dalam aloi 7075 eksklusif yang lebih ringan, kuat dan cepat menyejukkan haba brek.",
      th: "ไส้กลางอลูมิเนียม 7075 แข็งแกร่ง น้ำหนักเบา ระบายความร้อนไว เบรกนุ่มเงียบมั่นใจ"
    },
    img: "assets/official/product-posters/product-poster-06.jpg",
    fallback: "assets/official/product-posters/product-poster-06.jpg",
    models: ["click", "exciter", "wave"],
    fitment: ["Honda Beat", "Click 125/150", "Yamaha Sniper / Exciter", "Honda Wave"],
    specs: {
      "Inner Carrier": "7075 Aerospace Aluminum",
      "Diameter": "260mm Oversize Rotor",
      "Cooling": "Heatsink Fin Architecture",
      "Performance": "Smooth, Noiseless Braking"
    },
    published: true
  },
{
    id: "ATAKA-MONO-203-230",
    brand: "ATAKA",
    category: "suspension",
    badge: "1200 LBS/IN · Rebound",
    price: 65,
    name: {
      en: "ATAKA RACING Adjustable Nitrogen Monoshock (203mm / 230mm)",
      zh: "ATAKA RACING 可调氮气中置减震器（203mm / 230mm）",
      id: "ATAKA RACING Monoshock Nitrogen Adjustable (203mm / 230mm)",
      my: "ATAKA RACING Monoshock Gas Nitrogen Boleh Laras (203mm / 230mm)",
      th: "ATAKA RACING โช้คเดี่ยวแก๊สไนโตรเจน ปรับรีบาวด์ (203/230 มม.)"
    },
    desc: {
      en: "Flagship diamond-cut CNC monoshock absorber with high-pressure nitrogen core, +/− rebound damping clicker, 1200 LBS/IN heavy-duty spring, spanner wrench, and holographic authenticity seal.",
      zh: "旗舰级钻石切面 CNC 顶盖中置减震，采用高压氮气核心、+/− 档位回弹阻尼旋钮与 1200 LBS/IN 高强度弹簧，附原厂调节扳手及防伪炫彩贴标。",
      id: "Monoshock CNC diamond-cut dengan tabung nitrogen tekanan tinggi, kliker rebound +/−, per 1200 LBS/IN, dan kunci setelan resmi.",
      my: "Monoshock CNC potongan berlian dengan gas nitrogen tekanan tinggi, pelaras rebound +/−, spring 1200 LBS/IN dan spanar pelaras.",
      th: "โช้คเดี่ยวงาน CNC ลายเพชร แก๊สไนโตรเจนแรงดันสูง ปรับรีบาวด์ได้จริง สปริง 1200 LBS/IN พร้อมประแจปรับในกล่อง"
    },
    img: "assets/brand/ataka-monoshock-black.jpg",
    gallery: [
      "assets/brand/ataka-monoshock-black.jpg",
      "assets/brand/ataka-monoshock-blue.jpg",
      "assets/brand/ataka-monoshock-gold.jpg",
      "assets/brand/ataka-monoshock-poster.jpg",
      "assets/brand/ataka-cnc-cap-detail.jpg",
      "assets/brand/ataka-rebound-dial-detail.jpg"
    ],
    fallback: "assets/ataka-engine.jpg",
    models: ["sonic", "spark", "exciter"],
    fitment: ["Honda RS150", "Sonic 125/150", "Yamaha LC135", "Exciter 150"],
    specs: {
      "Lengths": "203mm (LC135) / 230mm (RS150)",
      "Spring Rate": "1200 LBS/IN Heavy-Duty",
      "Damping": "Rebound Clicker (+ / −)",
      "Finishes": "Black · Cobalt Blue · Gold"
    }
  },
  {
    id: "1729725650789436063",
    brand: "ATAKA",
    category: "engine",
    badge: "CNC Golf 4V · 22/25",
    price: 148,
    name: {
      en: "ATAKA Golf CNC 4V Superhead Cylinder Head (22/25mm)",
      zh: "ATAKA Golf 高尔夫纹路 CNC 四气门大缸头（22/25mm）",
      id: "ATAKA Cylinder Head 4V CNC Golf (22/25mm)",
      my: "ATAKA Superhead 4V CNC Corak Golf (22/25mm)",
      th: "ATAKA ฝาสูบวาล์วโต CNC ลายกอล์ฟ 4 วาล์ว (22/25 มม.)"
    },
    desc: {
      en: "Precision CNC-ported 4-valve superhead featuring signature golf-dimple intake port texture for enhanced air-fuel atomization and top-end power.",
      zh: "经典高尔夫球面气道 CNC 精雕四气门大缸头，优化进气雾化效率与高转马力输出，专为东南亚 135/150cc 弯梁高阶动力打造。",
      id: "Cylinder head 4-klep porting CNC motif golf untuk aliran udara lebih efisien dan tenaga RPM atas maksimal.",
      my: "Superhead 4-injap CNC corak golf untuk aliran udara optimum dan kuasa RPM tinggi.",
      th: "ฝาสูบ CNC 4 วาล์ว ลายกอล์ฟ ช่วยเพิ่มการไหลเวียนไอดีและแรงม้ารอบสูง"
    },
    img: "https://p16-oec-va.ibyteimg.com/tos-maliva-i-o3syd03w52-us/107cabf3d3854a49b0c56c51a83a10c4~tplv-o3syd03w52-origin-jpeg.jpeg?from=476444299",
    fallback: "assets/ataka-engine.jpg",
    models: ["exciter", "spark"],
    fitment: ["Exciter 150", "Y15ZR", "Spark 135", "R15", "M-Slaz"],
    specs: {
      "Valve Spec": "22 / 25mm Oversize",
      "Porting": "CNC Golf-Dimple Finish",
      "Configuration": "4-Valve Superhead",
      "Origin": "ATAKA Malaysia Spec"
    }
  },
  {
    id: "1730299046083267231",
    brand: "ATAKA",
    category: "engine",
    badge: "SEAWAVE CNC · 23/26",
    price: 165,
    name: {
      en: "ATAKA SEAWAVE CNC 4V Superhead (22/25 & 23/26mm)",
      zh: "ATAKA SEAWAVE 海浪纹 CNC 四气门大缸头（22/25 & 23/26mm）",
      id: "ATAKA Superhead 4V CNC SEAWAVE (22/25 & 23/26mm)",
      my: "ATAKA Superhead 4V CNC SEAWAVE (22/25 & 23/26mm)",
      th: "ATAKA ฝาสูบ CNC ลายคลื่น SEAWAVE 4 วาล์ว (22/25 & 23/26)"
    },
    desc: {
      en: "Signature SEAWAVE CNC-machined 4-valve superhead engineered for big-bore 65–70mm blocks on Yamaha VVA platforms.",
      zh: "海浪纹 CNC 加工四气门大缸头，22/25 适配 65–66mm 缸体，23/26 适配 66–70mm 大排量强化方案。",
      id: "Head silinder CNC motif SEAWAVE untuk bore-up 65–70mm pada mesin Yamaha 155 VVA.",
      my: "Superhead CNC SEAWAVE untuk blok 65–70mm bagi platform Yamaha 155 VVA.",
      th: "ฝาสูบ CNC ลายคลื่น SEAWAVE รองรับเสื้อสูบขนาด 65–70 มม. สำหรับเครื่อง Yamaha 155 VVA"
    },
    img: "https://p16-oec-va.ibyteimg.com/tos-maliva-i-o3syd03w52-us/93e7889ac7214055b55e1cd1c3a4ce95~tplv-o3syd03w52-origin-jpeg.jpeg?from=476444299",
    fallback: "assets/ataka-engine.jpg",
    models: ["nmax", "exciter"],
    fitment: ["NMAX 155", "Aerox 155", "Exciter 155 VVA", "Y16ZR"],
    specs: {
      "22/25 Spec": "Fits 65mm & 66mm Block",
      "23/26 Spec": "Fits 66mm / 68mm / 70mm",
      "Machining": "SEAWAVE CNC Porting",
      "Valves": "4-Valve Racing Kit"
    }
  },
  {
    id: "1729848199811861151",
    brand: "ATAKA",
    category: "engine",
    badge: "Honda DOHC · 20–26mm",
    price: 155,
    name: {
      en: "ATAKA CNC 4V Cylinder Head Kit (20/23 – 23/26mm)",
      zh: "ATAKA 本田 DOHC CNC 四气门大缸头套装（20/23–23/26mm）",
      id: "ATAKA Kit Cylinder Head 4V CNC Honda (20/23 – 23/26mm)",
      my: "ATAKA Kit Superhead 4V CNC RS150 / Sonic (20/23 – 23/26mm)",
      th: "ATAKA ชุดคิทฝาสูบ CNC 4 วาล์ว Sonic/RS150 (20/23–23/26)"
    },
    desc: {
      en: "Complete CNC 4-valve head upgrade for Honda 150 DOHC engines with full valve sizing options matched to 60mm–70mm cylinder kits.",
      zh: "专为 Honda RS150 / Sonic 150 / CBR150 DOHC 发动机研发的全系列大缸头，涵盖 20/23 至 23/26mm 气门组合。",
      id: "Paket head silinder 4V CNC untuk mesin Honda DOHC 150cc dengan pilihan klep 20/23 hingga 23/26mm.",
      my: "Set superhead 4V CNC lengkap untuk enjin Honda RS150 / CBR150 dengan pilihan saiz injap penuh.",
      th: "ชุดคิทฝาสูบ CNC 4 วาล์ว ตรงรุ่น Honda 150 DOHC มีครบทุกขนาดวาล์ว"
    },
    img: "https://p16-oec-va.ibyteimg.com/tos-maliva-i-o3syd03w52-us/7ffef8c273de43d5aa91d11b896b6cd8~tplv-o3syd03w52-origin-jpeg.jpeg?from=476444299",
    fallback: "assets/ataka-engine.jpg",
    models: ["sonic"],
    fitment: ["Honda RS150", "Sonic 150", "CBR150", "CB150R"],
    specs: {
      "Valve Sizes": "20/23 · 22/25 · 23/26mm",
      "Block Match": "60 / 62 / 63mm+",
      "Architecture": "4-Valve CNC Billet Port",
      "Brand": "ATAKA RACING"
    }
  },
  {
    id: "1730933037854722719",
    brand: "ATAKA",
    category: "engine",
    badge: "eSP+ 160 · 19–25mm",
    price: 158,
    name: {
      en: "ATAKA CNC 4V Cylinder Head Set for Click / PCX / ADV 160",
      zh: "ATAKA 本田 160 eSP+ 四气门 CNC 大缸头总成",
      id: "ATAKA Cylinder Head 4V CNC Vario 160 / PCX 160 / ADV 160",
      my: "ATAKA Superhead 4V CNC Vario 160 / PCX 160 / ADV 160",
      th: "ATAKA ฝาสูบ 4 วาล์ว CNC สำหรับ Click 160 / PCX 160 / ADV 160"
    },
    desc: {
      en: "High-flow CNC 4-valve cylinder head engineered specifically for Honda 160cc eSP+ scooters across 60mm to 66mm+ bore specs.",
      zh: "专为 Honda Click 160 / Vario 160 / PCX 160 / ADV 160 打造的 CNC 四气门大缸头，精准匹配 60–66mm 缸径升级。",
      id: "Cylinder head 4-klep CNC aliran tinggi khusus skutik Honda 160cc eSP+ dari 60mm hingga 66mm.",
      my: "Superhead 4V CNC aliran tinggi khas untuk skuter Honda 160cc eSP+.",
      th: "ฝาสูบ 4 วาล์ว CNC เพิ่มอัตราการไหลสำหรับตระกูล Honda 160 eSP+ รองรับลูกสูบ 60–66 มม."
    },
    img: "https://p16-oec-va.ibyteimg.com/tos-maliva-i-o3syd03w52-us/4ab05840511c4d6dae983513122c14c3~tplv-o3syd03w52-origin-jpeg.jpeg?from=476444299",
    fallback: "assets/ataka-engine.jpg",
    models: ["click", "pcx"],
    fitment: ["Click 160", "Vario 160", "PCX 160", "ADV 160"],
    specs: {
      "19/22 Spec": "60 / 61 / 62mm Block",
      "20/23–21/24": "62 / 63 / 65 / 66mm",
      "22/25 Spec": "65 / 66mm+ Big Bore",
      "Platform": "Honda 160 eSP+"
    }
  },
  {
    id: "1730299075320711839",
    brand: "MUTAKIN",
    category: "wheels",
    badge: "511 CNC · 14\"",
    name: {
      en: "MUTAKIN 511 CNC Sport Alloy Rim 14\" (1.60 / 1.85×14)",
      zh: "MUTAKIN 511 经典 CNC 运动铝合金轮毂 14寸（1.60/1.85×14）",
      id: "MUTAKIN Velg Sport CNC 511 Ring 14 (1.60 / 1.85×14)",
      my: "MUTAKIN Sport Rim CNC 511 14\" (1.60 / 1.85×14)",
      th: "MUTAKIN ล้อแม็ก 511 CNC ขอบ 14 (1.60 / 1.85×14)"
    },
    desc: {
      en: "Lightweight 14-inch CNC-finished sport alloy wheel set supplied complete with pre-installed bearings and spacer bushings for direct bolt-on fitment.",
      zh: "畅销东南亚的 511 款 14 寸 CNC 运动轮毂，轻量化高刚性结构，出厂预装轴承与衬套，原位直上 Honda Click / Vario / PCX。",
      id: "Velg alloy CNC 14 inci ringan lengkap dengan bearing dan bosh untuk pemasangan plug & play pada Vario / PCX.",
      my: "Sport rim aloi CNC 14 inci ringan lengkap dengan bearing dan bush untuk pemasangan terus.",
      th: "ล้อแม็ก CNC ขอบ 14 น้ำหนักเบา มาพร้อมลูกปืนและบูช ใส่ตรงรุ่น Click / Vario / PCX"
    },
    img: "https://p16-oec-va.ibyteimg.com/tos-maliva-i-o3syd03w52-us/5bbdce77071e4108951ddec1f6483d51~tplv-o3syd03w52-origin-jpeg.jpeg?from=476444299",
    fallback: "assets/mutaking-chassis.jpg",
    models: ["click", "pcx"],
    fitment: ["Click 125/150", "Vario 125/150", "PCX 125/150"],
    specs: {
      "Wheel Size": "1.60×14 (F) / 1.85×14 (R)",
      "Series": "MUTAKIN 511 CNC",
      "Included": "Bearings & Spacer Bushings",
      "Fitment": "Direct Bolt-On"
    }
  },
  {
    id: "1730409624178690719",
    brand: "MUTAKIN",
    category: "wheels",
    badge: "X5 CNC · Adapter",
    price: 145,
    name: {
      en: "MUTAKIN X5 CNC Sport Rim 17\" Removable Adapter (1.60×17)",
      zh: "MUTAKIN X5 可拆卸法兰 CNC 运动轮毂 17寸（1.60×17）",
      id: "MUTAKIN Velg X5 CNC 17\" Adapter Lepas-Pasang (1.60×17)",
      my: "MUTAKIN Sport Rim X5 CNC 17\" Adapter Boleh Tanggal (1.60×17)",
      th: "MUTAKIN ล้อแม็ก X5 CNC ขอบ 17 ชุดแปลง Adapter ถอดได้"
    },
    desc: {
      en: "Modular CNC sport rim engineered with removable front & rear hub adapters, delivering crisp spoke geometry and racing weight reduction.",
      zh: "创新前后可拆卸转接法兰设计的 X5 CNC 17寸轮毂，兼具赛车级轻量化与高强度支撑，专为 Exciter 150/155 VVA 打造。",
      id: "Velg sport CNC modular dengan adapter depan & belakang yang dapat dilepas untuk MX King / Exciter 155.",
      my: "Sport rim CNC modular dengan adapter depan & belakang boleh tanggal khas untuk Y15ZR / Y16ZR.",
      th: "ล้อแม็ก X5 CNC มาพร้อมชุดแปลงอะแดปเตอร์หน้า-หลังแบบถอดได้ ตรงรุ่น Exciter 150/155 VVA"
    },
    img: "https://p16-oec-va.ibyteimg.com/tos-maliva-i-o3syd03w52-us/449bb2c2f34549f9be486840f7831bba~tplv-o3syd03w52-origin-jpeg.jpeg?from=476444299",
    fallback: "assets/mutaking-chassis.jpg",
    models: ["exciter"],
    fitment: ["Exciter 150", "Exciter 155 VVA", "Y15ZR", "Y16ZR"],
    specs: {
      "Wheel Size": "1.60 × 17 Inch",
      "Design": "X5 Removable Hub Adapter",
      "Included": "Bearings & Bushings",
      "Finish": "Precision CNC Cut"
    }
  },
  {
    id: "1730014969287576223",
    brand: "MUTAKIN",
    category: "wheels",
    badge: "525 5-Spoke · 17\"",
    name: {
      en: "MUTAKIN 525 CNC 5-Spoke Sport Rim 17\" (1.60×17)",
      zh: "MUTAKIN 525 五直辐 CNC 运动轮毂 17寸（1.60×17）",
      id: "MUTAKIN Velg 525 CNC 5-Palang 17\" (1.60×17)",
      my: "MUTAKIN Sport Rim 525 CNC 5-Batang 17\" (1.60×17)",
      th: "MUTAKIN ล้อแม็ก 525 CNC 5 ก้านตรง ขอบ 17 (1.60×17)"
    },
    desc: {
      en: "Iconic straight 5-spoke CNC sport wheel set with 4-bolt front rotor hub, engineered for responsive turn-in and everyday durability.",
      zh: "经典直五辐 525 造型 CNC 运动轮毂，前轮 4 孔碟盘安装位，兼顾弯道灵动转向与日常高强耐用表现。",
      id: "Velg CNC 5 palang lurus ikonik dengan dudukan cakram depan 4 baut untuk handling tajam.",
      my: "Sport rim CNC 5-batang lurus ikonik dengan hab cakera depan 4 lubang.",
      th: "ล้อแม็ก CNC ลาย 525 5 ก้านตรง ล้อหน้า 4 รู แข็งแรง ทนทาน สวยคมทุกมุมมอง"
    },
    img: "https://p16-oec-va.ibyteimg.com/tos-maliva-i-o3syd03w52-us/9e2fd1bedc1b4d8cbcffb89e0d4a6404~tplv-o3syd03w52-origin-jpeg.jpeg?from=476444299",
    fallback: "assets/mutaking-chassis.jpg",
    models: ["exciter", "spark"],
    fitment: ["Exciter 150/155", "Y15ZR", "Spark 135"],
    specs: {
      "Wheel Size": "1.60 × 17 Inch",
      "Spoke Style": "525 Straight 5-Spoke",
      "Front Hub": "4-Bolt Disc Mount",
      "Material": "CNC Alloy"
    }
  },
  {
    id: "1730287108510747295",
    brand: "MUTAKIN",
    category: "wheels",
    badge: "801 Wide · 14\"",
    name: {
      en: "MUTAKIN 801 Wide Sport Rim 14\" (1.80 / 2.15×14)",
      zh: "MUTAKIN 801 加宽运动轮毂 14寸（1.80/2.15×14）",
      id: "MUTAKIN Velg Lebar 801 Ring 14 (1.80 / 2.15×14)",
      my: "MUTAKIN Sport Rim Lebar 801 14\" (1.80 / 2.15×14)",
      th: "MUTAKIN ล้อแม็ก 801 หน้ากว้าง ขอบ 14 (1.80 / 2.15×14)"
    },
    desc: {
      en: "Wider 1.80 / 2.15×14 rim profile designed to support performance radial tires and planted high-speed scooter stability.",
      zh: "前 1.80 / 后 2.15 加宽 14 寸轮辋规格，完美匹配宽幅性能轮胎，显著提升高速巡航与压弯抓地稳定性。",
      id: "Profil velg lebih lebar 1.80 / 2.15×14 untuk ban performa dan kestabilan kecepatan tinggi.",
      my: "Profil rim lebar 1.80 / 2.15×14 untuk cengkaman tayar prestasi dan kestabilan tinggi.",
      th: "ล้อแม็กขอบ 14 หน้ากว้าง 1.80/2.15 รองรับยางสมรรถนะสูง เพิ่มความนิ่งในการขับขี่"
    },
    img: "https://p16-oec-va.ibyteimg.com/tos-maliva-i-o3syd03w52-us/9abfeffcf6f043ea93dffa6b115af842~tplv-o3syd03w52-origin-jpeg.jpeg?from=476444299",
    fallback: "assets/mutaking-chassis.jpg",
    models: ["click", "pcx"],
    fitment: ["Click 125/150", "Vario 125/150", "PCX 150"],
    specs: {
      "Wheel Size": "1.80×14 (F) / 2.15×14 (R)",
      "Series": "MUTAKIN 801 Wide",
      "Tire Profile": "Wide Tubeless Ready",
      "Fitment": "Honda Scooter 14\""
    }
  },
  {
    id: "1730183282126391967",
    brand: "MUTAKIN",
    category: "wheels",
    badge: "303 Classic · 17\"",
    name: {
      en: "MUTAKIN 303 Classic 3-Spoke Sport Rim 17\" (1.40 / 1.60×17)",
      zh: "MUTAKIN 303 复古三辐运动轮毂 17寸（1.40/1.60×17）",
      id: "MUTAKIN Velg 303 Palang 3 Klasik 17\" (1.40 / 1.60×17)",
      my: "MUTAKIN Sport Rim 303 3-Batang Klasik 17\" (1.40 / 1.60×17)",
      th: "MUTAKIN ล้อแม็ก 303 ลาย 3 ก้านคลาสสิก ขอบ 17 (1.4/1.6×17)"
    },
    desc: {
      en: "Timeless Southeast Asian 3-spoke street racing silhouette with lightweight 1.40/1.60×17 dimensions for underbone enthusiasts.",
      zh: "致敬东南亚经典三辐街头竞速美学，轻量 1.40/1.60×17 窄宽搭配，深受弯梁玩家追捧。",
      id: "Desain palang 3 klasik ikonik Asia Tenggara dengan ukuran ringan 1.40/1.60×17.",
      my: "Rekaan 3-batang klasik ikonik Asia Tenggara dengan saiz ringan 1.40/1.60×17.",
      th: "ล้อแม็กลาย 3 ก้านคลาสสิกยอดนิยม น้ำหนักเบา ขอบ 17 สำหรับสายซิ่ง"
    },
    img: "https://p16-oec-va.ibyteimg.com/tos-maliva-i-o3syd03w52-us/40795232664b43b78e9e961d994285f2~tplv-o3syd03w52-origin-jpeg.jpeg?from=476444299",
    fallback: "assets/mutaking-chassis.jpg",
    models: ["exciter", "wave"],
    fitment: ["Exciter 150/155", "Y15ZR", "Y16ZR", "Wave 125i"],
    specs: {
      "Wheel Size": "1.40×17 (F) / 1.60×17 (R)",
      "Spoke Style": "303 Classic 3-Spoke",
      "Weight Class": "Lightweight Street Spec",
      "Brand": "MUTAKIN"
    }
  },
  {
    id: "1730848305641196191",
    brand: "MUTAKIN",
    category: "suspension",
    badge: "100% 3D CNC Fork",
    price: 115,
    name: {
      en: "MUTAKIN 3D CNC Front Fork Shock Set (Pair)",
      zh: "MUTAKIN 全CNC 3D精雕前减震总成（一对）",
      id: "MUTAKIN Shock Depan 3D CNC Full Set (Sepasang)",
      my: "MUTAKIN Fork Hadapan 3D CNC Set Penuh (Sepasang)",
      th: "MUTAKIN โช้คหน้างาน 3D CNC 100% ตรงรุ่น (1 คู่)"
    },
    desc: {
      en: "100% precision-machined 3D CNC front fork set with polished finish and anodized black top caps — direct plug-and-play installation into stock triple clamps.",
      zh: "100% 精雕 3D CNC 前避震整套，高亮精车外筒搭配黑化顶盖，无需改件直接插入原厂三星台，装车质感拉满。",
      id: "Shock depan 100% CNC 3D dengan finishing kilap dan tutup hitam — langsung pasang tanpa ubahan.",
      my: "Set fork hadapan 100% 3D CNC kemasan kilat dengan kepala hitam — terus pasang tanpa ubah suai.",
      th: "โช้คหน้างานกลึงเงา CNC 100% หัวดำ ตรงรุ่นไม่ต้องดัดแปลง ใส่แผงคอเดิมได้ทันที"
    },
    img: "https://p16-oec-va.ibyteimg.com/tos-maliva-i-o3syd03w52-us/0640e6f02f194cff9c442467ec1fb66e~tplv-o3syd03w52-origin-jpeg.jpeg?from=476444299",
    fallback: "assets/mutaking-chassis.jpg",
    models: ["pcx", "nmax", "exciter"],
    fitment: ["Honda ADV 150/160", "NMAX 155", "Aerox 155", "Exciter 150"],
    specs: {
      "Machining": "100% 3D CNC Billet",
      "Contents": "Complete Left + Right Pair",
      "Installation": "Plug & Play Triple Tree",
      "Finish": "Polished + Anodized Black"
    }
  },
  {
    id: "1731036641579797151",
    brand: "MUTAKIN",
    category: "suspension",
    badge: "320mm Gas Rear",
    price: 78,
    name: {
      en: "MUTAKIN 320mm Gas & Oil Dual Rear Shock Absorbers",
      zh: "MUTAKIN 320mm 油气混合双后减震器",
      id: "MUTAKIN Shock Belakang Gas 320mm (Sepasang)",
      my: "MUTAKIN Absorber Belakang Gas 320mm (Sepasang)",
      th: "MUTAKIN โช้คหลังแต่ง 320 มม. ระบบน้ำมัน-แก๊ส"
    },
    desc: {
      en: "320mm Malaysian-spec performance rear suspension engineered for plush urban comfort and confident cornering composure across popular SEA scooters.",
      zh: "320mm 马来西亚规格油气后减震，滤震柔和不颠簸，高速过弯支撑稳健，适配 NMAX / Aerox / PCX / Giorno 等多款热门踏板。",
      id: "Suspensi belakang 320mm nyaman dan stabil untuk harian maupun touring skutik Asia Tenggara.",
      my: "Suspensi belakang 320mm lembut namun mantap di selekoh untuk skuter popular.",
      th: "โช้คหลังแต่ง 320 มม. สเปกมาเลเซีย นุ่มหนึบไม่กระด้าง รองรับสกู๊ตเตอร์หลากหลายรุ่น"
    },
    img: "https://p16-oec-va.ibyteimg.com/tos-maliva-i-o3syd03w52-us/df9c269dc22446719cac7dc572cc65fa~tplv-o3syd03w52-origin-jpeg.jpeg?from=476444299",
    fallback: "assets/mutaking-chassis.jpg",
    models: ["nmax", "pcx", "wave"],
    fitment: ["NMAX 155", "Aerox 155", "PCX 150", "Giorno 125", "Lead 125"],
    specs: {
      "Length": "320mm Eye-to-Eye",
      "System": "Gas-Charged Hydraulic",
      "Spec": "Malaysia Performance Spec",
      "Fitment": "Universal 320mm Scooters"
    }
  },
  {
    id: "1729714908370274975",
    brand: "ATAKA",
    category: "suspension",
    badge: "305mm Gas · NMAX/NVX",
    price: 72,
    name: {
      en: "ATAKA 305mm Nitrogen Gas Rear Shock Set",
      zh: "ATAKA 305mm 油气氮气后减震套装（Aerox / NMAX）",
      id: "ATAKA Shock Belakang Gas 305mm Aerox / NMAX",
      my: "ATAKA Absorber Belakang Gas 305mm NVX / NMAX V2",
      th: "ATAKA โช้คหลังแก๊ส 305 มม. สำหรับ Aerox 155 / NVX / NMAX V2"
    },
    desc: {
      en: "305mm nitrogen-assisted hydraulic rear shock pair calibrated specifically for Yamaha Aerox 155 / NVX 155 and NMAX V2 geometry.",
      zh: "专为 Yamaha Aerox 155 / NVX 155 与 NMAX V2 调校的 305mm 氮气后减震，软硬适中、吸震细腻。",
      id: "Shock belakang 305mm sistem gas untuk kenyamanan dan kestabilan Aerox 155 / NMAX V2.",
      my: "Absorber belakang 305mm sistem gas khusus untuk Yamaha NVX 155 dan NMAX V2.",
      th: "โช้คหลัง 305 มม. ระบบแก๊ส นุ่มหนึบ ตรงรุ่น Aerox 155 / NVX 155 / NMAX V2"
    },
    img: "https://p16-oec-va.ibyteimg.com/tos-maliva-i-o3syd03w52-us/3a26bfd00ee245f09dd393afa86ee022~tplv-o3syd03w52-origin-jpeg.jpeg?from=476444299",
    fallback: "assets/ataka-engine.jpg",
    models: ["nmax"],
    fitment: ["Aerox 155 V1/V2", "NVX 155", "NMAX V2"],
    specs: {
      "Length": "305mm Direct Fit",
      "Damping": "Gas-Assisted Hydraulic",
      "Finish": "Heavy-Duty Corrosion Coat",
      "Brand": "ATAKA Malaysia"
    }
  },
  {
    id: "1730183456719080095",
    brand: "MUTAKIN",
    category: "brakes",
    badge: "+2\" Alloy CNC",
    name: {
      en: "MUTAKIN CNC +2\" Extended Aluminum Swingarm",
      zh: "MUTAKIN CNC 加长 2 寸铝合金竞技后平叉",
      id: "MUTAKIN Swingarm Alloy CNC +2 Inci",
      my: "MUTAKIN Swingarm Aloi CNC +2 Inci",
      th: "MUTAKIN สวิงอาร์มอลูมิเนียม CNC ยืด 2 นิ้ว"
    },
    desc: {
      en: "High-rigidity CNC-machined extended aluminum alloy swingarm (+2 inches) reducing unsprung mass while enhancing straight-line launch stability.",
      zh: "高刚性 CNC 切削加长 2 寸铝合金后平叉，大幅降低簧下质量并提升弹射起步与高速巡航稳定性。",
      id: "Swingarm aluminium CNC lebih panjang 2 inci untuk mengurangi bobot dan meningkatkan stabilitas akselerasi.",
      my: "Swingarm aloi CNC panjang +2 inci yang ringan dan teguh untuk kestabilan pecutan.",
      th: "สวิงอาร์มอลูมิเนียม CNC ยืด 2 นิ้ว น้ำหนักเบา แข็งแรง เพิ่มความนิ่งขณะออกตัว"
    },
    img: "https://p16-oec-va.ibyteimg.com/tos-maliva-i-o3syd03w52-us/36e67691557a4c4698271372895393ca~tplv-o3syd03w52-origin-jpeg.jpeg?from=476444299",
    fallback: "assets/mutaking-chassis.jpg",
    models: ["exciter", "spark"],
    fitment: ["Exciter 150/155 VVA", "Y15ZR", "Spark 135", "X-1R"],
    specs: {
      "Extension": "+2 Inches Racing Spec",
      "Material": "CNC Billet Aluminum",
      "Hardware": "Chain Adjusters Included",
      "Brand": "MUTAKIN"
    }
  },
  {
    id: "1730115281886218911",
    brand: "MUTAKIN",
    category: "brakes",
    badge: "260mm · 10-Pin Float",
    price: 46,
    name: {
      en: "MUTAKIN 260mm 10-Pin Floating Front Brake Disc",
      zh: "MUTAKIN 260mm 十铆钉浮动前刹车碟盘",
      id: "MUTAKIN Cakram Depan Floating 260mm (10-Pin)",
      my: "MUTAKIN Cakera Brek Depan Floating 260mm (10-Pin)",
      th: "MUTAKIN จานเบรกหน้าโฟลตติ้ง 260 มม. (10 หมุด)"
    },
    desc: {
      en: "Oversize 260mm stainless steel outer rotor paired with CNC-anodized 10-pin floating carrier for fade-free stopping power under repeated hard braking.",
      zh: "260mm 加大高碳不锈钢外盘配 CNC 阳极 10 铆钉浮动内盘，有效抑制高温热衰减，带来线性强劲制动力。",
      id: "Piringan cakram oversize 260mm 10-pin floating tahan panas untuk pengereman pakem dan konsisten.",
      my: "Cakera brek besar 260mm 10-pin terapung untuk kuasa membrek mantap tanpa pudar haba.",
      th: "จานเบรกแต่งโฟลตติ้ง 260 มม. 10 หมุด ระบายความร้อนดีเยี่ยม เบรกมั่นใจทุกจังหวะ"
    },
    img: "https://p16-oec-va.ibyteimg.com/tos-maliva-i-o3syd03w52-us/faee2cd37dc9486280f7aa1f007ce467~tplv-o3syd03w52-origin-jpeg.jpeg?from=476444299",
    fallback: "assets/mutaking-chassis.jpg",
    models: ["nmax"],
    fitment: ["Yamaha NMAX 155", "Aerox 155 / NVX"],
    specs: {
      "Diameter": "260mm Oversize Rotor",
      "Construction": "10-Pin Full Floating",
      "Carrier": "Anodized CNC Alloy",
      "Position": "Front Brake"
    }
  },
  {
    id: "1730115916725914271",
    brand: "MUTAKIN",
    category: "brakes",
    badge: "CNC Master Pump",
    price: 52,
    name: {
      en: "MUTAKIN CNC Master Brake & Clutch Lever Pump Set",
      zh: "MUTAKIN CNC 锻造直推上泵与离合拉杆套装",
      id: "MUTAKIN Master Rem & Kopling CNC Set",
      my: "MUTAKIN Pam Brek Master & Tuil Klac CNC",
      th: "MUTAKIN ชุดปั๊มเบรกบนและมือคลัตช์ CNC"
    },
    desc: {
      en: "Ergonomic CNC-machined hydraulic master brake pump and matching clutch perch for crisp lever modulation and cockpit upgrade.",
      zh: "人体工学 CNC 精工直推刹车上泵与匹配离合手把，刹车手感清晰线性，全面升级车把驾驶舱质感。",
      id: "Master rem hidrolik CNC ergonomis dan tuas kopling untuk kontrol pengereman yang presisi.",
      my: "Pam brek hidraulik CNC ergonomik untuk kawalan tuil yang tepat dan responsif.",
      th: "ชุดปั๊มเบรกบนและมือคลัตช์งาน CNC ให้สัมผัสการเบรกนุ่มนวลและแม่นยำ"
    },
    img: "https://p16-oec-va.ibyteimg.com/tos-maliva-i-o3syd03w52-us/d3df9fdb256746698a43e25c49fc0059~tplv-o3syd03w52-origin-jpeg.jpeg?from=476444299",
    fallback: "assets/mutaking-chassis.jpg",
    models: ["exciter", "spark", "wave"],
    fitment: ["Exciter 150/155", "Spark 135", "Wave 110/125i"],
    specs: {
      "Machining": "CNC Billet Alloy",
      "Feel": "Progressive Hydraulic",
      "Kit": "Brake Master + Clutch Lever",
      "Fitment": "Universal 22mm Bar"
    }
  },
  {
    id: "1730183589430200991",
    brand: "MUTAKIN",
    category: "brakes",
    badge: "6061-T6 Stabilizer",
    price: 48,
    name: {
      en: "MUTAKIN T6061-T6 CNC Steering Damper Stabilizer",
      zh: "MUTAKIN 6061-T6 航空铝 CNC 竞技钛尺方向阻尼器",
      id: "MUTAKIN Steering Damper Stabilizer CNC T6061-T6",
      my: "MUTAKIN Penstabil Stereng Damper CNC T6061-T6",
      th: "MUTAKIN กันสะบัด CNC อลูมิเนียม 6061-T6 สากล"
    },
    desc: {
      en: "Multi-click adjustable steering stabilizer CNC-milled from 6061-T6 aircraft aluminum to eliminate high-speed handlebar headshake.",
      zh: "采用 6061-T6 航空铝合金 CNC 铣削，多段阻尼可调，有效抑制高速骑行与颠簸路面的车头死亡摇摆。",
      id: "Steering damper CNC aluminium 6061-T6 dengan setelan klik untuk mencegah stang goyang di kecepatan tinggi.",
      my: "Damper stereng CNC 6061-T6 boleh laras untuk mengelak gegaran hendal pada kelajuan tinggi.",
      th: "กันสะบัดงาน CNC 6061-T6 ปรับหนืดได้หลายระดับ ลดอาการหน้าส่ายที่ความเร็วสูง"
    },
    img: "https://p16-oec-va.ibyteimg.com/tos-maliva-i-o3syd03w52-us/2ad09f27b0f84cf092e9e9114769610~tplv-o3syd03w52-origin-jpeg.jpeg?from=476444299",
    fallback: "assets/mutaking-chassis.jpg",
    models: ["exciter", "spark", "wave", "click"],
    fitment: ["Exciter 150/155", "Spark 135", "Wave", "Click / Universal"],
    specs: {
      "Alloy": "6061-T6 Aircraft Aluminum",
      "Adjustment": "Multi-Click Damping Dial",
      "Purpose": "Anti-Headshake Control",
      "Fitment": "Universal Bracket Ready"
    }
  },
  {
    id: "1730579705600576159",
    brand: "ATAKA",
    category: "engine",
    badge: "CNC Forged Rod",
    price: 58,
    name: {
      en: "ATAKA CNC Forged Connecting Rod Kit (95–100mm)",
      zh: "ATAKA CNC 锻造竞技连杆套装（95–100mm）",
      id: "ATAKA Stang Seher CNC Forged (95–100mm)",
      my: "ATAKA Connecting Rod CNC Forged (95–100mm)",
      th: "ATAKA ก้านสูบฟอร์จ CNC Forged (95–100 มม.)"
    },
    desc: {
      en: "High-tensile CNC-forged connecting rod engineered to withstand extreme compression ratios and sustained 12,000+ RPM race loads.",
      zh: "高抗拉强度 CNC 锻造强化连杆，轻松承受高压缩比与 12,000+ 转持续赛道高负荷运转。",
      id: "Stang seher forged CNC berkekuatan tinggi untuk rasio kompresi tinggi dan putaran mesin 12.000+ RPM.",
      my: "Rod penyambung tempaan CNC berdaya tahan tinggi untuk mampatan tinggi dan RPM ekstrem.",
      th: "ก้านสูบฟอร์จ CNC แข็งแกร่งพิเศษ รองรับกำลังอัดสูงและรอบจัดระดับแข่งขัน"
    },
    img: "https://p16-oec-va.ibyteimg.com/tos-maliva-i-o3syd03w52-us/f11a65cd0e7844348acb443451b036ad~tplv-o3syd03w52-origin-jpeg.jpeg?from=476444299",
    fallback: "assets/ataka-engine.jpg",
    models: ["exciter", "spark"],
    fitment: ["Exciter 150", "R15", "M-Slaz", "Spark 135", "X-1R"],
    specs: {
      "Spec": "35 / 14 / 100mm & 95mm",
      "Process": "CNC Forged Alloy Steel",
      "Certification": "ATAKA Malaysia Spec",
      "Use": "Street & Drag / Circuit"
    }
  },
  {
    id: "1730596035830254239",
    brand: "ATAKA",
    category: "cooling",
    badge: "Dual-Fan Curved",
    price: 88,
    name: {
      en: "ATAKA Double-Fan Curved Racing Radiator + Silicone Hose Kit",
      zh: "ATAKA 双风扇加大曲面竞技水箱（含硅胶水管套装）",
      id: "ATAKA Radiator Racing Lengkung Dual-Fan + Selang",
      my: "ATAKA Radiator Perlumbaan Melengkung 2 Kipas + Hos",
      th: "ATAKA หม้อน้ำแต่งโค้งใบใหญ่ 2 พัดลม + ชุดสายยาง"
    },
    desc: {
      en: "High-capacity curved black aluminum racing radiator equipped with dual high-CFM cooling fans and full hose clamp kit for Exciter 155 VVA.",
      zh: "大容量黑化加大曲面铝合金竞技水箱，标配双大风量强力风扇及全套耐高温水管卡箍，彻底解决高转热衰问题。",
      id: "Radiator balap aluminium melengkung kapasitas besar dengan 2 kipas pendingin kuat untuk Exciter 155 VVA.",
      my: "Radiator melengkung berkapasiti tinggi dengan 2 kipas penyejuk kuat untuk Y16ZR / Exciter 155.",
      th: "หม้อน้ำแต่งทรงโค้งใบใหญ่สีดำ พร้อมพัดลม 2 ตัวและชุดสายยาง ตรงรุ่น Exciter 155 VVA"
    },
    img: "https://p16-oec-va.ibyteimg.com/tos-maliva-i-o3syd03w52-us/c4df9af54d494d10aa58b37831bfb101~tplv-o3syd03w52-origin-jpeg.jpeg?from=476444299",
    fallback: "assets/ataka-engine.jpg",
    models: ["exciter"],
    fitment: ["Exciter 155 VVA", "Y16ZR", "Exciter 150"],
    specs: {
      "Cooling": "Dual High-CFM Electric Fans",
      "Core": "Curved High-Volume Alloy",
      "Finish": "Stealth Matte Black",
      "Included": "Radiator + 2 Fans + Hoses"
    }
  },
  {
    id: "1730115600639298207",
    brand: "ATAKA",
    category: "engine",
    badge: "32 – 40mm Bore",
    price: 45,
    name: {
      en: "ATAKA CNC Racing Throttle Body (32 / 34 / 36 / 38 / 40mm)",
      zh: "ATAKA 竞技大口径节气门（32/34/36/38/40mm 全规格）",
      id: "ATAKA Throttle Body Racing (32 / 34 / 36 / 38 / 40mm)",
      my: "ATAKA Throttle Body Perlumbaan (32 / 34 / 36 / 38 / 40mm)",
      th: "ATAKA เรือนลิ้นเร่งแต่งขนาดใหญ่ (32/34/36/38/40 มม.)"
    },
    desc: {
      en: "Precision-bored performance throttle body lineup delivering razor-sharp throttle response and unrestricted airflow for tuned fuel-injected engines.",
      zh: "32 至 40mm 全尺寸精密镗孔竞技节气门，油门响应凌厉直接，充分释放电喷改装引擎进气潜力。",
      id: "Throttle body performa berbagai ukuran untuk respons gas instan dan suplai udara maksimal.",
      my: "Throttle body berketepatan tinggi untuk tindak balas pendikit pantas dan aliran udara optimum.",
      th: "เรือนลิ้นเร่งแต่งหลายขนาด ตอบสนองคันเร่งฉับไว เพิ่มปริมาณอากาศเข้าเครื่องยนต์"
    },
    img: "https://p16-oec-va.ibyteimg.com/tos-maliva-i-o3syd03w52-us/b14bf62418b84fe181a0b1a5f759f88f~tplv-o3syd03w52-origin-jpeg.jpeg?from=476444299",
    fallback: "assets/ataka-engine.jpg",
    models: ["exciter", "nmax", "sonic", "spark"],
    fitment: ["Exciter 150/155", "Y15ZR", "RS150", "NMAX 155", "Aerox 155"],
    specs: {
      "Sizes": "32 · 34 · 36 · 38 · 40mm",
      "Venturi": "Precision CNC Bored",
      "Response": "Instant EFI Airflow",
      "Brand": "ATAKA RACING"
    }
  },
  {
    id: "1729743883389012639",
    brand: "ATAKA",
    category: "cooling",
    badge: "7-Color · 15K RPM",
    price: 39,
    name: {
      en: "ATAKA 7-Color Digital LCD Speedometer (0–15,000 RPM)",
      zh: "ATAKA 七彩背光数字液晶仪表（0–15,000 RPM）",
      id: "ATAKA Speedometer Digital LCD 7 Warna (15.000 RPM)",
      my: "ATAKA Meter Digital LCD 7 Warna (0–15,000 RPM)",
      th: "ATAKA เรือนไมล์ดิจิตอล LCD 7 สี (0–15,000 รอบ)"
    },
    desc: {
      en: "High-visibility 7-color backlit digital cockpit gauge integrating tachometer up to 15,000 RPM, gear indicator, and real-time speed readout.",
      zh: "高亮七彩背光全数字液晶仪表，集成高达 15,000 RPM 转速显示、档位指示与精准车速读数，夜间骑行清晰夺目。",
      id: "Panel instrumen LCD digital 7 warna lengkap dengan takometer 15.000 RPM dan indikator gigi.",
      my: "Meter digital LCD 7 warna dengan takometer sehingga 15,000 RPM dan penunjuk gear.",
      th: "เรือนไมล์ดิจิตอล LCD เปลี่ยนไฟได้ 7 สี พร้อมวัดรอบ 15,000 RPM และไฟบอกเกียร์"
    },
    img: "https://p16-oec-va.ibyteimg.com/tos-maliva-i-o3syd03w52-us/5de0f007112746bca1443ffb13482847~tplv-o3syd03w52-origin-jpeg.jpeg?from=476444299",
    fallback: "assets/ataka-engine.jpg",
    models: ["spark"],
    fitment: ["Yamaha Spark 135", "LC135"],
    specs: {
      "Tachometer": "0 – 15,000 RPM Digital",
      "Backlight": "7-Color Switchable LCD",
      "Features": "Gear Indicator + Odometer",
      "Fitment": "Spark 135 / LC135"
    }
  },
  {
    id: "1730016204493261471",
    brand: "MUTAKIN",
    category: "gear",
    badge: "55L Alloy Touring",
    price: 138,
    name: {
      en: "MUTAKIN 55L Heavy-Duty Aluminum Touring Top Box",
      zh: "MUTAKIN 55L 航空铝合金摩旅尾箱（含快拆底板）",
      id: "MUTAKIN Box Belakang Aluminium Touring 55L",
      my: "MUTAKIN Kotak Belakang Aloi Aluminium 55L",
      th: "MUTAKIN ปี๊บอลูมิเนียมติดท้ายรถ 55 ลิตร พร้อมถาดยึด"
    },
    desc: {
      en: "Weather-sealed 55L expedition-grade aluminum alloy top case with reinforced corner bumpers and quick-release mounting baseplate.",
      zh: "55L 大容量防雨密封铝合金摩旅尾箱，四角防撞护角加固，附快拆安装底板与内衬，轻松收纳全盔与长途装备。",
      id: "Top box aluminium 55L tahan air dengan pelindung sudut dan baseplate pemasangan cepat.",
      my: "Kotak belakang aluminium 55L kalis cuaca dengan pelindung bucu dan tapak pemasangan pantas.",
      th: "ปี๊บหลังอลูมิเนียมความจุ 55 ลิตร กันน้ำ แข็งแรง พร้อมถาดยึดสำหรับสายทัวร์ริ่ง"
    },
    img: "https://p16-oec-va.ibyteimg.com/tos-maliva-i-o3syd03w52-us/1836778011ba4149a765d914fc916282~tplv-o3syd03w52-origin-jpeg.jpeg?from=476444299",
    fallback: "assets/mutaking-chassis.jpg",
    models: ["nmax", "pcx", "click", "wave", "exciter"],
    fitment: ["Universal Scooter", "ADV 150/160", "NMAX / PCX", "Touring Bikes"],
    specs: {
      "Capacity": "55 Liters (Full-Face Ready)",
      "Body": "Reinforced Aluminum Alloy",
      "Mount": "Quick-Release Baseplate",
      "Weatherproof": "Sealed Gasket Lid"
    }
  },
  {
    id: "1729717650165828255",
    brand: "ATAKA",
    category: "gear",
    badge: "A9 Monsoon Proof",
    price: 28,
    name: {
      en: "ATAKA A9 Waterproof Racing Raincoat Set (S–6XL)",
      zh: "ATAKA A9 竞技双层防暴雨骑行雨衣套装（S–6XL）",
      id: "ATAKA A9 Jas Hujan Racing Tahan Air (S–6XL)",
      my: "ATAKA A9 Baju Hujan Racing Kalis Air (S–6XL)",
      th: "ATAKA A9 ชุดกันฝนขับขี่มอเตอร์ไซค์กันน้ำ 2 ชั้น (S–6XL)"
    },
    desc: {
      en: "Built for tropical Southeast Asian monsoons: dual storm-flap zipper closure, breathable mesh lining, back ventilation panel, and S–6XL sizing.",
      zh: "专为东南亚热带暴雨气候研发：双层防渗拉链+魔术贴门襟、透气网眼内衬与背部导流散热口，覆盖 S 至 6XL 全尺码。",
      id: "Dirancang untuk hujan tropis ASEAN: resleting lapis ganda, furing jaring bernapas, dan ukuran S–6XL.",
      my: "Direka untuk hujan lebat tropika: zip dwi-lapisan, lapisan jaring bernafas dan saiz S–6XL.",
      th: "ชุดกันฝนปิด 2 ชั้น ซิปพร้อมตีนตุ๊กแก ซับในตาข่ายระบายอากาศ เหมาะกับฝนเมืองร้อน"
    },
    img: "https://p16-oec-va.ibyteimg.com/tos-maliva-i-o3syd03w52-us/9af0468b15c140c8b7588a97cb7b6563~tplv-o3syd03w52-origin-jpeg.jpeg?from=476444299",
    fallback: "assets/ataka-engine.jpg",
    models: ["exciter", "spark", "nmax", "click", "pcx", "sonic", "wave"],
    fitment: ["Universal Rider Gear", "S – 6XL Sizes"],
    specs: {
      "Protection": "Dual Storm-Flap Zipper",
      "Lining": "Breathable Mesh + Back Vent",
      "Sizes": "S / M / L / XL – 6XL",
      "Series": "ATAKA A9 Racing"
    }
  },
  {
    id: "1729813724142144159",
    brand: "ATAKA",
    isCollab: true,
    category: "gear",
    badge: "ATAKA × MUTAKIN",
    price: 22,
    name: {
      en: "ATAKA × MUTAKIN Official Team Riding Jersey (M–2XL)",
      zh: "ATAKA × MUTAKIN 双品牌联名车队速干骑行服（M–2XL）",
      id: "ATAKA × MUTAKIN Jersey Tim Resmi Cepat Kering (M–2XL)",
      my: "ATAKA × MUTAKIN Jersi Pasukan Rasmi Cepat Kering (M–2XL)",
      th: "ATAKA × MUTAKIN เสื้อทีมขี่รถแห้งเร็วระบายอากาศ (M–2XL)"
    },
    desc: {
      en: "Official dual-brand team jersey made from 100% quick-dry high-elasticity polyester — breathable comfort for track days, group rides, and moto meets.",
      zh: "官方双品牌联名车队队服，采用 100% 高弹速干透气聚酯纤维面料，专为赛道日、摩旅聚会与东南亚炎热骑行打造。",
      id: "Jersey tim resmi dua merek berbahan poliester 100% cepat kering dan elastis untuk riding harian maupun komunitas.",
      my: "Jersi pasukan rasmi dwi-jenama fabrik poliester 100% cepat kering dan selesa.",
      th: "เสื้อทีมแท้ร่วมสองแบรนด์ ผ้าโพลีเอสเตอร์ 100% แห้งเร็ว ระบายอากาศเยี่ยม ยืดหยุ่นสูง"
    },
    img: "https://p16-oec-va.ibyteimg.com/tos-maliva-i-o3syd03w52-us/c61e586928914999b7d4e104610ec3c8~tplv-o3syd03w52-origin-jpeg.jpeg?from=476444299",
    fallback: "assets/hero-track-racing.jpg",
    models: ["exciter", "spark", "nmax", "click", "pcx", "sonic", "wave"],
    fitment: ["Universal Rider Apparel", "M · L · XL · 2XL"],
    specs: {
      "Fabric": "100% Quick-Dry Polyester",
      "Fit": "High-Elasticity Athletic Cut",
      "Sizes": "M / L / XL / 2XL",
      "Edition": "ATAKA × MUTAKIN Official"
    }
  }
  ]
};

function normalizeRegions(savedSettings) {
  const savedRegions = (savedSettings && savedSettings.regions) || {};
  const merged = {};
  const flatMap = {
    tiktok: "tiktokUrl",
    shopee: "shopeeUrl",
    lazada: "lazadaUrl",
    aliexpress: "aliexpressUrl",
    taobao: "taobaoUrl",
    pinduoduo: "pinduoduoUrl",
    douyin: "douyinUrl",
    whatsapp: "whatsappUrl",
    wechat: "wechatUrl"
  };

  Object.keys(window.DEFAULT_REGIONS).forEach((code) => {
    const def = JSON.parse(JSON.stringify(window.DEFAULT_REGIONS[code]));
    const savedCfg = savedRegions[code] && typeof savedRegions[code] === "object" ? savedRegions[code] : {};
    Object.keys(savedCfg).forEach((k) => {
      if (k !== "channels" && savedCfg[k] !== null && typeof savedCfg[k] !== "undefined") {
        def[k] = savedCfg[k];
      }
    });
    if (code === "GLOBAL") {
      def.frontendEnabled = true;
    } else if (typeof savedCfg.frontendEnabled === "undefined") {
      def.frontendEnabled = !!window.DEFAULT_REGIONS[code].frontendEnabled;
    }

    const savedChannels = savedCfg.channels && typeof savedCfg.channels === "object" ? savedCfg.channels : {};
    const channelsOut = {};
    Object.keys(window.DEFAULT_REGIONS[code].channels || {}).forEach((chKey) => {
      const chDef = window.DEFAULT_REGIONS[code].channels[chKey];
      const chSaved = savedChannels[chKey] && typeof savedChannels[chKey] === "object" ? savedChannels[chKey] : {};
      const flatKey = flatMap[chKey];
      let url = chSaved.url || (flatKey && savedCfg[flatKey]) || chDef.url;
      if (code === "GLOBAL" && chKey === "whatsapp" && savedSettings && savedSettings.whatsappUrl && !chSaved.url) {
        url = savedSettings.whatsappUrl;
      }
      channelsOut[chKey] = {
        enabled: typeof chSaved.enabled === "boolean" ? chSaved.enabled : !!chDef.enabled,
        url
      };
      if (flatKey) def[flatKey] = url;
    });
    def.channels = channelsOut;
    def.channelOrder = [...(window.DEFAULT_REGIONS[code].channelOrder || [])];
    merged[code] = def;
  });
  return merged;
}

function normalizeCMSData(saved) {
  const base = JSON.parse(JSON.stringify(window.DEFAULT_CMS_DATA));
  base.products.forEach((p) => {
    if (typeof p.published === "undefined") p.published = true;
  });
  base.settings.regions = normalizeRegions(base.settings);
  if (!saved || typeof saved !== "object") return base;
  const mergedSettings = { ...base.settings, ...(saved.settings || {}) };
  mergedSettings.regions = normalizeRegions(mergedSettings);
  return {
    ...base,
    ...saved,
    settings: mergedSettings,
    heroSlides: Array.isArray(saved.heroSlides) && saved.heroSlides.length ? saved.heroSlides : base.heroSlides,
    champions: Array.isArray(saved.champions) && saved.champions.length ? saved.champions : base.champions,
    trackHighlights: Array.isArray(saved.trackHighlights) && saved.trackHighlights.length ? saved.trackHighlights : base.trackHighlights,
    ambassadors: Array.isArray(saved.ambassadors) && saved.ambassadors.length ? saved.ambassadors : base.ambassadors,
    faqs: Array.isArray(saved.faqs) && saved.faqs.length ? saved.faqs : base.faqs,
    products: Array.isArray(saved.products) && saved.products.length ? saved.products : base.products
  };
}

window.getRegionConfig = function (cmsData, regionCode) {
  const regions = (cmsData && cmsData.settings && cmsData.settings.regions) || window.DEFAULT_REGIONS;
  const code = (regionCode || "GLOBAL").toUpperCase();
  return regions[code] || regions.GLOBAL || window.DEFAULT_REGIONS.GLOBAL;
};

window.isProductAvailableInRegion = function (product, regionCode) {
  if (!product) return false;
  const code = (regionCode || "GLOBAL").toUpperCase();
  const marketCfg = product.markets && product.markets[code];
  if (marketCfg && marketCfg.enabled === false) return false;
  return true;
};

window.getProductLocalBasePrice = function (product, regionCfg) {
  const cfg = regionCfg || window.DEFAULT_REGIONS.GLOBAL;
  if (!product) return 0;
  const mCfg = product.markets && product.markets[cfg.code];
  if (mCfg && Number(mCfg.price) > 0) return Number(mCfg.price);
  const override = product.prices && product.prices[cfg.code];
  if (typeof override === "number" && override > 0) return override;
  return window.convertPrice(product.price, cfg);
};

window.convertPrice = function (usdPrice, regionCfg) {
  const base = Number(usdPrice || 0);
  if (!base) return 0;
  const rate = Number((regionCfg && regionCfg.rate) || 1);
  const raw = base * rate;
  if (regionCfg && (regionCfg.currency === "IDR" || regionCfg.currency === "VND")) {
    return Math.round(raw / 1000) * 1000;
  }
  return Math.round(raw);
};

window.formatLocalPrice = function (usdPrice, regionCfg, product) {
  const cfg = regionCfg || window.DEFAULT_REGIONS.GLOBAL;
  const val = product ? window.getProductLocalBasePrice(product, cfg) : window.convertPrice(usdPrice, cfg);
  if (!val) return "";
  return `${cfg.symbol}${val.toLocaleString("en-US")}`;
};

window.roundNicePrice = function (val, currency) {
  if (!val || val <= 0) return 0;
  if (currency === "IDR" || currency === "VND") return Math.max(10000, Math.round(val / 25000) * 25000);
  if (currency === "THB" || currency === "PHP") return Math.max(50, Math.round(val / 50) * 50);
  if (currency === "CNY" || currency === "MYR" || currency === "BRL") return Math.max(10, Math.round(val / 10) * 10);
  return Math.max(5, Math.round(val / 5) * 5);
};

window.formatPriceRange = function (usdPrice, regionCfg, product) {
  const cfg = regionCfg || window.DEFAULT_REGIONS.GLOBAL;
  const baseVal = product ? window.getProductLocalBasePrice(product, cfg) : window.convertPrice(usdPrice, cfg);
  if (!baseVal) return "";
  const low = window.roundNicePrice(baseVal * 0.9, cfg.currency);
  const high = window.roundNicePrice(baseVal * 1.12, cfg.currency);
  if (low >= high) {
    return `~${cfg.symbol}${baseVal.toLocaleString("en-US")}`;
  }
  return `${cfg.symbol}${low.toLocaleString("en-US")} – ${cfg.symbol}${high.toLocaleString("en-US")}`;
};

window.buildWhatsAppProductUrl = function (baseWaUrl, productName, badge) {
  const base = (baseWaUrl || "https://wa.me/").trim();
  const msg = `Hi! I'm interested in ${productName}${badge ? ` (${badge})` : ""}. Could you confirm fitment and price for my bike?`;
  const sep = base.includes("?") ? "&" : "?";
  return `${base}${sep}text=${encodeURIComponent(msg)}`;
};

window.initMobileNavExtras = function () {
  const nav = document.getElementById("mainNav");
  const menuBtn = document.getElementById("mobileMenuBtn");
  const origSwitcher = document.querySelector(".header-right > .lang-switcher");
  if (!nav || nav.dataset.mobileEnhanced === "1") return;
  nav.dataset.mobileEnhanced = "1";

  if (origSwitcher) {
    const wrap = document.createElement("div");
    wrap.className = "mobile-drawer-lang";
    const clone = origSwitcher.cloneNode(true);
    clone.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = origSwitcher.querySelector(`.lang-btn[data-lang="${btn.dataset.lang}"]`);
        if (target) target.click();
        nav.classList.remove("open");
        if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
      });
    });
    wrap.appendChild(clone);
    nav.appendChild(wrap);
  }

  nav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      nav.classList.remove("open");
      if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", (e) => {
    if (!nav.classList.contains("open")) return;
    if (nav.contains(e.target) || (menuBtn && menuBtn.contains(e.target))) return;
    nav.classList.remove("open");
    if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
  });
};

window.applyDeviceModeClass = function () {
  const isTouchMobile =
    /Android|iPhone|iPad|iPod|Mobile|Windows Phone/i.test(navigator.userAgent || "") ||
    window.innerWidth <= 820;
  document.documentElement.classList.toggle("is-mobile-device", isTouchMobile);
  document.documentElement.classList.toggle("is-desktop-device", !isTouchMobile);
  if (typeof window.initMobileNavExtras === "function") {
    window.initMobileNavExtras();
  }
  return isTouchMobile;
};

window.getRegionChannelsList = function (cmsData, regionCode, product) {
  const cfg = window.getRegionConfig(cmsData, regionCode);
  const order = cfg.channelOrder || Object.keys(cfg.channels || {});
  const channels = cfg.channels || {};
  return order
    .filter((key) => window.CHANNEL_META[key])
    .map((key) => {
      const ch = channels[key] || { enabled: false, url: "" };
      let url = ch.url || "";
      if (product && key === "tiktok" && product.tiktokUrl) url = product.tiktokUrl;
      if (product && key === "shopee" && product.shopeeUrl) url = product.shopeeUrl;
      return {
        key,
        enabled: ch.enabled !== false,
        url,
        meta: window.CHANNEL_META[key]
      };
    });
};

window.getActiveRegionFlagsText = function (cmsData) {
  const regions = (cmsData && cmsData.settings && cmsData.settings.regions) || window.DEFAULT_REGIONS;
  const active = ["TH", "PH", "ID", "BR", "VN", "CN", "MY"].filter(
    (code) => regions[code] && regions[code].frontendEnabled !== false
  );
  return active.map((code) => `${regions[code].flag} ${code}`).join(" · ");
};

window.renderStoreCardsHtml = function (cmsData, regionCode, lang) {
  const l = lang || "en";
  const offLabel = window.UNAVAILABLE_LABELS[l] || window.UNAVAILABLE_LABELS.en;
  return window.getRegionChannelsList(cmsData, regionCode).map(({ key, enabled, url, meta }) => {
    const title = (meta.names && (meta.names[l] || meta.names.en)) || key;
    const desc = (meta.descs && (meta.descs[l] || meta.descs.en)) || "";
    if (!enabled) {
      return `
        <div class="store-card ${meta.storeCls} is-channel-disabled" aria-disabled="true">
          <span class="st-badge">${meta.badge}</span>
          <div>
            <h3>${title}</h3>
            <p>${desc}</p>
          </div>
          <span class="st-off-tag">${offLabel}</span>
        </div>`;
    }
    const safeUrl = url || "#";
    return `
      <a href="${safeUrl}" target="_blank" rel="noopener noreferrer" class="store-card ${meta.storeCls}">
        <span class="st-badge">${meta.badge}</span>
        <div>
          <h3>${title}</h3>
          <p>${desc}</p>
        </div>
        <span class="st-go">↗</span>
      </a>`;
  }).join("");
};

window.renderFooterChannelsHtml = function (cmsData, regionCode, lang) {
  const l = lang || "en";
  const offLabel = window.UNAVAILABLE_LABELS[l] || window.UNAVAILABLE_LABELS.en;
  return window.getRegionChannelsList(cmsData, regionCode).map(({ key, enabled, url, meta }) => {
    const title = (meta.names && (meta.names[l] || meta.names.en)) || key;
    if (!enabled) {
      return `<span class="ft-channel-disabled" aria-disabled="true">${title} (${offLabel})</span>`;
    }
    return `<a href="${url || "#"}" target="_blank" rel="noopener noreferrer">${title}</a>`;
  }).join("");
};

window.renderProductBuyButtonsHtml = function (cmsData, regionCode, lang, product) {
  const l = lang || "en";
  const offLabel = window.UNAVAILABLE_LABELS[l] || window.UNAVAILABLE_LABELS.en;
  const pName = (product && product.name && (product.name.en || product.name[l])) || "";
  const pBadge = (product && product.badge) || "";
  return window.getRegionChannelsList(cmsData, regionCode, product).map(({ key, enabled, url, meta }) => {
    const title = (meta.names && (meta.names[l] || meta.names.en)) || key;
    if (!enabled) {
      return `<span class="pdp-buy-btn ${meta.btnCls} is-channel-disabled" aria-disabled="true">${title} · ${offLabel}</span>`;
    }
    const finalUrl = key === "whatsapp"
      ? window.buildWhatsAppProductUrl(url, pName, pBadge)
      : (url || "#");
    return `<a href="${finalUrl}" target="_blank" rel="noopener noreferrer" class="pdp-buy-btn ${meta.btnCls}">${title} ↗</a>`;
  }).join("");
};

window.getRegionStoreLinks = function (cmsData, regionCode, product) {
  const cfg = window.getRegionConfig(cmsData, regionCode);
  const chs = cfg.channels || {};
  return {
    tiktokUrl: (product && product.tiktokUrl) || (chs.tiktok && chs.tiktok.url) || cfg.tiktokUrl || "https://www.tiktok.com/",
    shopeeUrl: (product && product.shopeeUrl) || (chs.shopee && chs.shopee.url) || cfg.shopeeUrl || "https://shopee.com/",
    lazadaUrl: (product && product.lazadaUrl) || (chs.lazada && chs.lazada.url) || cfg.lazadaUrl || "https://www.lazada.com/",
    whatsappUrl: (chs.whatsapp && chs.whatsapp.url) || cfg.whatsappUrl || "https://wa.me/"
  };
};

window.detectRegionAsync = async function (cmsData) {
  const params = new URLSearchParams(location.search);
  const rawQueryCountry = (params.get("country") || "").trim().toUpperCase();
  const queryPreviewHidden = params.get("preview_hidden") === "1";

  if (rawQueryCountry === "AUTO") {
    try {
      sessionStorage.removeItem(window.REGION_PREVIEW_KEY);
      sessionStorage.removeItem(window.REGION_PREVIEW_HIDDEN_KEY);
    } catch (_) {}
  } else if (rawQueryCountry) {
    try {
      sessionStorage.setItem(window.REGION_PREVIEW_KEY, rawQueryCountry);
      if (queryPreviewHidden) sessionStorage.setItem(window.REGION_PREVIEW_HIDDEN_KEY, "1");
      else sessionStorage.removeItem(window.REGION_PREVIEW_HIDDEN_KEY);
    } catch (_) {}
  }

  let effectiveQuery = "";
  let effectivePreviewHidden = false;
  try {
    effectiveQuery = (sessionStorage.getItem(window.REGION_PREVIEW_KEY) || "").toUpperCase();
    effectivePreviewHidden = sessionStorage.getItem(window.REGION_PREVIEW_HIDDEN_KEY) === "1";
  } catch (_) {}

  const regions = (cmsData && cmsData.settings && cmsData.settings.regions) || window.DEFAULT_REGIONS;

  if (effectiveQuery) {
    const cfg = regions[effectiveQuery];
    const allowed = cfg && (cfg.frontendEnabled !== false || effectivePreviewHidden);
    const code = allowed ? effectiveQuery : "GLOBAL";
    return {
      regionCode: code,
      source: rawQueryCountry ? "query" : "preview",
      config: window.getRegionConfig(cmsData, code)
    };
  }

  if (location.protocol === "http:" || location.protocol === "https:") {
    try {
      const res = await fetch("/api/region", { cache: "no-store" });
      if (res.ok) {
        const info = await res.json();
        const code = window.ALL_REGION_CODES.includes(info.regionCode) ? info.regionCode : "GLOBAL";
        return {
          regionCode: code,
          source: info.source || "ip",
          config: window.getRegionConfig(cmsData, code)
        };
      }
    } catch (_) {}
  }

  return { regionCode: "GLOBAL", source: "fallback", config: window.getRegionConfig(cmsData, "GLOBAL") };
};

window.loadCMSDataSync = function () {
  try {
    const raw = localStorage.getItem(window.CMS_STORAGE_KEY);
    return normalizeCMSData(raw ? JSON.parse(raw) : null);
  } catch (e) {
    return normalizeCMSData(null);
  }
};

window.loadCMSDataAsync = async function () {
  if (location.protocol === "http:" || location.protocol === "https:") {
    try {
      const res = await fetch("/api/cms", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        window.CMS_BACKEND_ONLINE = true;
        return normalizeCMSData(data);
      }
    } catch (e) {
      // Fallback gracefully to localStorage when backend isn't running
    }
  }
  window.CMS_BACKEND_ONLINE = false;
  return window.loadCMSDataSync();
};

window.saveCMSDataAsync = async function (data) {
  data.updatedAt = new Date().toLocaleString("zh-CN", { hour12: false });
  if (window.CMS_BACKEND_ONLINE && (location.protocol === "http:" || location.protocol === "https:")) {
    const token = sessionStorage.getItem(window.CMS_TOKEN_KEY) || "";
    const res = await fetch("/api/cms", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "X-Admin-Token": token
      },
      body: JSON.stringify(data)
    });
    if (res.status === 401) {
      const err = new Error("UNAUTHORIZED");
      err.code = 401;
      throw err;
    }
    if (!res.ok) throw new Error("Backend save failed");
    const saved = await res.json();
    try { localStorage.setItem(window.CMS_STORAGE_KEY, JSON.stringify(saved)); } catch (_) {}
    return saved;
  }
  localStorage.setItem(window.CMS_STORAGE_KEY, JSON.stringify(data));
  return data;
};

window.uploadImageAsync = async function (file) {
  // If real Python backend is online, upload directly to /api/upload -> saves physical file to assets/uploads/
  if (window.CMS_BACKEND_ONLINE && (location.protocol === "http:" || location.protocol === "https:")) {
    const dataUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
    const token = sessionStorage.getItem(window.CMS_TOKEN_KEY) || "";
    const res = await fetch("/api/upload", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Admin-Token": token
      },
      body: JSON.stringify({ filename: file.name, dataUrl })
    });
    if (res.status === 401) {
      const err = new Error("UNAUTHORIZED");
      err.code = 401;
      throw err;
    }
    if (res.ok) {
      const out = await res.json();
      return out.url;
    }
  }
  // Offline fallback: compress into base64 dataUrl for localStorage preview
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 1100;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        canvas.getContext("2d").drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
};
