/* ==========================================================================
   ATAKA RACING × MUTAKIN — Storefront Application (v3 RCB-Inspired + Full-Stack)
   ========================================================================== */

const I18N = {
  en: {
    nav_home: "HOME",
    nav_categories: "CATEGORIES",
    nav_finder: "FINDER",
    nav_products: "PRODUCTS",
    nav_racing: "RACING",
    nav_support: "SUPPORT",
    nav_expo: "MOTO SHOW",
    nav_stores: "STORES",
    more_racing_btn: "VIEW FULL RACING & MOTO SHOW CHANNEL →",
    more_expo_btn: "OPEN MOTO SHOW GALLERY →",
    more_support_btn: "AUTHENTICITY & SIZING GUIDE →",
    hero_btn_shop: "EXPLORE PRODUCTS",
    hero_btn_finder: "PARTS FINDER",
    cat_band_title: "SHOP MOTORCYCLE PARTS BY CATEGORY",
    cat_band_sub: "Explore race-proven ATAKA engine power & MUTAKIN CNC chassis upgrades built for Southeast Asia's top platforms.",
    cat_band_btn: "VIEW ALL PRODUCTS",
    tile_superhead: "4V CNC SUPERHEADS",
    tile_valves: "21-4N RACING VALVES",
    tile_radiator: "2-ROW RACING RADIATORS",
    tile_cdi: "PROGRAMMABLE CDI / ECU",
    tile_brakes: "260MM FLOATING DISCS",
    tile_rims: "CNC SPORT ALLOY RIMS (511 / X5 / 525 / 801)",
    tile_suspension: "NITROGEN MONOSHOCKS & 3D CNC FORKS",
    tile_esp160: "PCX160 / ADV160 / CLICK160 HEADS",
    finder_kicker: "PRECISION FITMENT FINDER",
    finder_title: "SELECT YOUR MOTORCYCLE PLATFORM",
    make_all: "ALL MODELS",
    model_all: "All SEA Bikes",
    ataka_title: "POWERTRAIN, COOLING, CDI & RACING SUSPENSION",
    ataka_desc: "Engineered for track podiums and national drag records. CNC 4V superheads, 21-4N racing valves, 2-row racing radiators, programmable CDI-9D, forged connecting rods, and adjustable nitrogen monoshocks.",
    ataka_btn: "BROWSE ATAKA RACING (320+ PARTS) →",
    mutakin_title: "CNC SPORT RIMS, 3D FORKS, BRAKES & CHASSIS",
    mutakin_desc: "Built for sharp cornering control and unmistakable street presence. Signature 511, X5, 525, 801 & 303 CNC alloy sport rims, 3D machined front forks, +2\" extended alloy swingarms, floating discs, and steering dampers.",
    mutakin_btn: "BROWSE MUTAKIN PARTS (239+ PARTS) →",
    catalog_kicker: "OFFICIAL FLAGSHIP CATALOG",
    catalog_title: "ATAKA & MUTAKIN FEATURED PARTS",
    search_ph: "Search CDI, Superhead, Radiator, 511 Rim, NMAX...",
    tab_all: "ALL BRANDS",
    cat_all: "All",
    cat_engine: "Engine & 4V Heads",
    cat_wheels: "Sport Rims",
    cat_suspension: "Suspension",
    cat_brakes: "Brakes & Chassis",
    cat_cooling: "Cooling & CDI",
    cat_gear: "Touring & Gear",
    reset_btn: "RESET FILTERS",
    empty_msg: "No matching products found for this filter.",
    show_all_btn: "SHOW ALL PRODUCTS",
    view_specs: "VIEW SPECS →",
    craft_tag: "GENUINE STUDIO HARDWARE",
    sw_black: "Obsidian Black",
    sw_blue: "Cobalt Blue",
    sw_gold: "Anodized Gold",
    sw_kit: "Boxed Kit",
    craft_kicker: "CNC MACRO QUALITY INSPECTION",
    craft_title: "PRECISION YOU CAN SEE UP CLOSE",
    craft_desc: "Every ATAKA RACING & MUTAKIN component undergoes strict dimensional QC — from diamond-cut anodized caps and laser-etched branding to 1200 LBS/IN springs and CNC rebound damping clickers.",
    mc_1: "Diamond-Cut CNC Cap",
    mc_2: "Rebound Clicker (+ / −)",
    mc_3: "Hologram & 1200LBS",
    mc_4: "Pressurized N₂ Core",
    race_band_title: "CHAMPIONSHIP PROVEN ACROSS ASEAN",
    race_band_sub: "Official racing partner & national record winner across Malaysia, Thailand & Philippines — from Buriram Chang International Circuit to TSR Championship & NGO Drag Series.",
    track_kicker: "ON-TRACK PRESENCE · TSR & NGO SERIES",
    track_title: "PODIUMS, STARTING GRIDS & TRACKSIDE FLAGS",
    expo_band_title: "MOTO SHOW EXHIBITIONS & BRAND AMBASSADORS",
    expo_band_sub: "Live from our official ATAKA RACING × MUTAKIN exhibition booth — featuring custom show builds, forged gold rims, racing radiators, and community energy.",
    slogan_masked: "ENGINEERED TO WIN · CRAFTED TO LAST",
    kpi_1: "Own-Brand Performance Parts",
    kpi_2: "Core Southeast Asia Markets",
    kpi_3: "National Drag Record Proven",
    kpi_4: "Genuine Laser-Etched Parts",
    why_title: "WHY ATAKA RACING & MUTAKIN",
    w1_t: "NATIONAL RECORD PROVEN",
    w1_d: "Validated by double-champion drag & circuit teams in Malaysia, Thailand & Philippines.",
    w2_t: "CNC 6061-T6 & 7075",
    w2_d: "Aerospace-grade billet aluminum alloys machined to strict racing tolerances.",
    w3_t: "21-4N HEAT-RESISTANT",
    w3_d: "High-RPM valves, forged rods & 2-row radiators engineered for tropical heat.",
    w4_t: "DIRECT BOLT-ON FIT",
    w4_d: "Tailored specifically for Yamaha Exciter/NMAX/LC135 & Honda Click/PCX/RS150.",
    w5_t: "GENUINE HOLOGRAM QC",
    w5_d: "Laser-etched hardware, authenticity badges & boxed kits with tuning tools.",
    w6_t: "PROGRAMMABLE POWER",
    w6_d: "9-mode CDI ignition curves & 19/22 to 30/33mm superhead bore matching.",
    w7_t: "LIGHTWEIGHT FORGED RIMS",
    w7_d: "MUTAKIN 511, X5, 525, 801 & 303 rims pre-fitted with bearings and bushings.",
    w8_t: "ASEAN REGIONAL STOCK",
    w8_d: "Fast local fulfillment across MY, TH, ID, PH & VN official flagship stores.",
    w9_t: "FITMENT TECH SUPPORT",
    w9_d: "Direct WhatsApp sizing advice for valve/block pairs, rim offsets & shock lengths.",
    w10_t: "OFFICIAL DIRECT CHANNELS",
    w10_d: "100% authentic purchase via verified TikTok Shop, Shopee & Lazada storefronts.",
    faq_kicker: "RIDER SUPPORT",
    faq_title: "FREQUENTLY ASKED QUESTIONS",
    store_kicker: "OFFICIAL DIRECT STORES",
    store_title: "SHOP AUTHENTIC PARTS ACROSS SOUTHEAST ASIA",
    st_tk_t: "TikTok Shop Flagship",
    st_tk_d: "550+ live products, track clips & official bundles",
    st_sp_t: "Shopee Official Store",
    st_sp_d: "Express shipping across TH, MY, ID, PH & VN",
    st_lz_t: "Lazada Official Mall",
    st_lz_d: "100% genuine warranty & buyer protection",
    st_wa_t: "WhatsApp Tech Desk",
    st_wa_d: "Ask about valve/block sizing & bike fitment",
    footer_about: "ATAKA RACING & MUTAKIN Genuine Parts — dual-brand motorcycle performance engineering built for Southeast Asian track racers and street builders.",
    ft_nav: "EXPLORE",
    ft_lines: "PRODUCT LINES",
    ft_channels: "OFFICIAL CHANNELS",
    footer_rights: "All rights reserved.",
    modal_specs: "TECHNICAL SPECIFICATIONS",
    modal_fitment: "COMPATIBLE PLATFORMS",
    buy_tk: "BUY ON TIKTOK SHOP",
    buy_sp: "SHOPEE OFFICIAL",
    ask_wa: "WHATSAPP",
    showing_prefix: "Showing",
    showing_suffix: "matching products"
  },
  zh: {
    nav_home: "首页",
    nav_categories: "产品分类",
    nav_finder: "车型匹配",
    nav_products: "产品中心",
    nav_racing: "赛事摩展",
    nav_support: "防伪支持",
    nav_expo: "摩展大片",
    nav_stores: "官方店铺",
    more_racing_btn: "进入完整赛事与摩展频道 →",
    more_expo_btn: "查看更多摩展现场大片 →",
    more_support_btn: "查看防伪鉴真与选型指南 →",
    hero_btn_shop: "探索全系产品",
    hero_btn_finder: "按车型匹配",
    cat_band_title: "按核心改装品类选购",
    cat_band_sub: "集结 ATAKA RACING 赛道动力散热系统与 MUTAKIN CNC 轮毂底盘操控方案，专为东南亚主流车型打造。",
    cat_band_btn: "查看全部产品",
    tile_superhead: "CNC 四气门大缸头",
    tile_valves: "21-4N 竞技耐热气门",
    tile_radiator: "双排航空铝竞技水箱",
    tile_cdi: "九段可编程 CDI / ECU",
    tile_brakes: "7075 铝芯 260MM 浮动盘",
    tile_rims: "CNC 运动轮毂（511 / X5 / 525 / 801）",
    tile_suspension: "氮气可调中置减震 & 3D CNC 前叉",
    tile_esp160: "PCX160 / ADV160 / CLICK160 大缸头",
    finder_kicker: "精准车型适配查询",
    finder_title: "点击摩托车品牌，快速匹配原位改件",
    make_all: "全部车型",
    model_all: "全部东南亚热门车型",
    ataka_title: "引擎动力、双排水箱、可编程 CDI 与竞技减震",
    ataka_desc: "专为赛道登台与直线加速国家纪录而生。涵盖 CNC 四气门大缸头、21-4N 竞技气门、双排加大水箱、CDI-9D 可编程点火器、锻造连杆及氮气可调减震。",
    ataka_btn: "浏览 ATAKA RACING（320+ 型号）→",
    mutakin_title: "CNC 运动轮毂、3D 精雕前叉、浮动刹车与平叉",
    mutakin_desc: "聚焦凌厉过弯操控与街头高辨识度姿态。涵盖 511 / X5 / 525 / 801 / 303 CNC 运动轮毂、3D 全切削前避震、+2 寸铝合金平叉、浮动碟盘与钛尺稳定器。",
    mutakin_btn: "浏览 MUTAKIN 正品配件（239+ 型号）→",
    catalog_kicker: "官方主推产品库 · 实时同步后台",
    catalog_title: "ATAKA 与 MUTAKIN 旗舰产品目录",
    search_ph: "搜索 CDI、大缸头、双排水箱、511轮毂、NMAX...",
    tab_all: "全部品牌",
    cat_all: "全部",
    cat_engine: "引擎与四气门缸头",
    cat_wheels: "CNC 运动轮毂",
    cat_suspension: "前后减震",
    cat_brakes: "刹车与平叉",
    cat_cooling: "散热与 CDI 电控",
    cat_gear: "尾箱与装备",
    reset_btn: "重置筛选",
    empty_msg: "当前筛选条件下暂无匹配商品。",
    show_all_btn: "查看全部产品",
    view_specs: "查看详细参数 →",
    craft_tag: "官方实拍微距细节",
    sw_black: "曜石黑",
    sw_blue: "赛道蓝",
    sw_gold: "阳极金",
    sw_kit: "整盒全套",
    craft_kicker: "CNC 微距品控鉴赏",
    craft_title: "经得起放大镜检验的精工细节",
    craft_desc: "每一款 ATAKA RACING 与 MUTAKIN 核心部件均经过严苛尺寸品控——从钻石切面 CNC 顶盖与激光镭雕 Logo，到 1200 LBS/IN 高强弹簧与精密回弹阻尼旋钮。",
    mc_1: "钻石切面 CNC 顶盖",
    mc_2: "回弹阻尼旋钮（+ / −）",
    mc_3: "炫彩防伪标 & 1200LBS",
    mc_4: "高压氮气分离缸体",
    race_band_title: "东南亚多国赛事冠军与国家纪录认证",
    race_band_sub: "官方赞助并实战验证于马来西亚、泰国与菲律宾顶级赛场——涵盖柔佛国家加速纪录、武里南国际赛车场 NGO 联赛及 TSR 公路锦标赛。",
    track_kicker: "赛场实录 · TSR 锦标赛 & NGO 联赛",
    track_title: "冠亚军领奖台、发车格与赛道刀旗实拍",
    expo_band_title: "国际摩托车展会与品牌展台风采",
    expo_band_sub: "直击 ATAKA RACING × MUTAKIN 官方展馆现场——定制改装样车、金色阳极轮毂、双排水箱与品牌大使风采。",
    slogan_masked: "为冠军而生 · 精工锻造持久性能",
    kpi_1: "自有品牌改装配件",
    kpi_2: "东南亚核心直营市场",
    kpi_3: "国家直线加速实测纪录",
    kpi_4: "原厂激光镭雕正品保证",
    why_title: "为什么选择 ATAKA RACING 与 MUTAKIN",
    w1_t: "国家纪录与冠军车队验证",
    w1_d: "马来西亚、泰国、菲律宾双料冠军车队实战同款核心改件。",
    w2_t: "航空级 6061-T6 与 7075 铝材",
    w2_d: "精密 CNC 加工工艺，兼顾轻量化与高强度抗形变。",
    w3_t: "21-4N 耐高温核心材质",
    w3_d: "高转耐热气门、锻造连杆与双排水箱，专克热带高温。",
    w4_t: "东南亚主流车型原位直上",
    w4_d: "专车专配雅马哈 Exciter/NMAX/LC135 与本田 Click/PCX/RS150。",
    w5_t: "激光镭雕与炫彩防伪品控",
    w5_d: "每件产品带品牌防伪标与原厂礼盒，杜绝仿冒。",
    w6_t: "九段可编程电控动力",
    w6_d: "CDI-9D 九段点火曲线与 19/22 至 30/33mm 缸头全系列匹配。",
    w7_t: "轻量化 CNC 运动轮毂",
    w7_d: "MUTAKIN 511/X5/525/801/303 轮毂预装轴承衬套，省心安装。",
    w8_t: "东南亚五大市场本地发货",
    w8_d: "覆盖马/泰/印尼/菲/越官方直营仓，快速送达。",
    w9_t: "一对一车型适配技术支持",
    w9_d: "WhatsApp 技术客服协助匹配缸径气门、轮毂规格与减震长度。",
    w10_t: "官方直营渠道正品保障",
    w10_d: "认证 TikTok Shop、Shopee、Lazada 官方旗舰店直购。",
    faq_kicker: "车友常见疑问",
    faq_title: "常见问题解答 (FAQ)",
    store_kicker: "官方认证直营店",
    store_title: "前往东南亚官方旗舰店选购正品",
    st_tk_t: "TikTok Shop 官方旗舰店",
    st_tk_d: "550+ 在售自有品牌改件与赛道实拍",
    st_sp_t: "Shopee 官方旗舰店",
    st_sp_d: "泰/马/印尼/菲/越极速快递直发",
    st_lz_t: "Lazada 官方商城",
    st_lz_d: "100% 原厂正品与平台售后保障",
    st_wa_t: "WhatsApp 技术咨询",
    st_wa_d: "咨询缸头气门匹配、轮毂与减震规格",
    footer_about: "ATAKA RACING 与 MUTAKIN 正品改装配件——面向东南亚赛场与街头玩家打造的双品牌性能工程矩阵。",
    ft_nav: "快速导航",
    ft_lines: "核心产品线",
    ft_channels: "官方直营渠道",
    footer_rights: "保留所有权利。",
    modal_specs: "核心技术参数",
    modal_fitment: "适配摩托车车型",
    buy_tk: "前往 TIKTOK SHOP",
    buy_sp: "SHOPEE 官方店",
    ask_wa: "WHATSAPP 咨询",
    showing_prefix: "当前显示",
    showing_suffix: "款匹配产品"
  },
  id: {
    nav_home: "BERANDA",
    nav_categories: "KATEGORI",
    nav_finder: "MOTOR",
    nav_products: "PRODUK",
    nav_racing: "BALAP",
    nav_support: "BANTUAN",
    nav_expo: "PAMERAN",
    nav_stores: "TOKO",
    more_racing_btn: "LIHAT KANAL BALAP & EXPO →",
    more_expo_btn: "BUKA GALERI MOTO SHOW →",
    more_support_btn: "PANDUAN KEASLIAN & UKURAN →",
    hero_btn_shop: "LIHAT PRODUK",
    hero_btn_finder: "CARI SESUAI MOTOR",
    cat_band_title: "PILIH SUKU CADANG PERFORMA PER KATEGORI",
    cat_band_sub: "Komponen mesin balap ATAKA & sasis velg CNC MUTAKIN untuk motor populer Asia Tenggara.",
    cat_band_btn: "LIHAT SEMUA PRODUK",
    tile_superhead: "SUPERHEAD 4V CNC",
    tile_valves: "KLEP RACING 21-4N",
    tile_radiator: "RADIATOR RACING 2-ROW",
    tile_cdi: "CDI PROGRAMMABLE 9 MODE",
    tile_brakes: "CAKRAM 260MM ALLOY 7075",
    tile_rims: "VELG SPORT CNC (511 / X5 / 525 / 801)",
    tile_suspension: "MONOSHOCK NITROGEN & SOK 3D CNC",
    tile_esp160: "HEAD PCX160 / ADV160 / VARIO 160",
    finder_kicker: "PENCARI KOMPATIBILITAS",
    finder_title: "PILIH MEREK & MODEL MOTOR ANDA",
    make_all: "SEMUA MOTOR",
    model_all: "Semua Model ASEAN",
    ataka_title: "MESIN, RADIATOR, CDI & SUSPENSI BALAP",
    ataka_desc: "Terbukti di lintasan drag dan sirkuit Asia Tenggara: Superhead 4V CNC, klep 21-4N, radiator 2-row, CDI-9D, stang seher forged, dan monoshock nitrogen.",
    ataka_btn: "LIHAT ATAKA RACING (320+ PRODUK) →",
    mutakin_title: "VELG CNC, SOK DEPAN 3D, REM & SWINGARM",
    mutakin_desc: "Handling tajam dan tampilan agresif: Velg CNC 511, X5, 525, 801 & 303, sok depan 3D CNC, swingarm +2\", cakram floating, dan steering damper.",
    mutakin_btn: "LIHAT MUTAKIN PARTS (239+ PRODUK) →",
    catalog_kicker: "KATALOG RESMI",
    catalog_title: "PRODUK UNGGULAN ATAKA & MUTAKIN",
    search_ph: "Cari CDI, Superhead, Radiator, Velg 511, NMAX...",
    tab_all: "SEMUA MEREK",
    cat_all: "Semua",
    cat_engine: "Mesin & Head 4V",
    cat_wheels: "Velg Sport",
    cat_suspension: "Suspensi",
    cat_brakes: "Rem & Sasis",
    cat_cooling: "Radiator & CDI",
    cat_gear: "Touring & Gear",
    reset_btn: "RESET FILTER",
    empty_msg: "Tidak ada produk yang cocok.",
    show_all_btn: "TAMPILKAN SEMUA",
    view_specs: "LIHAT SPEK →",
    craft_tag: "FOTO PRODUK ASLI",
    sw_black: "Hitam Obsidian",
    sw_blue: "Biru Kobalt",
    sw_gold: "Emas Anodized",
    sw_kit: "Set Lengkap",
    craft_kicker: "INSPEKSI DETAIL MAKRO CNC",
    craft_title: "PRESISI NYATA DARI JARAK DEKAT",
    craft_desc: "Setiap komponen ATAKA & MUTAKIN melalui kontrol kualitas ketat dari tutup CNC diamond-cut, logo laser, per 1200 LBS/IN hingga kliker rebound.",
    mc_1: "Tutup CNC Diamond-Cut",
    mc_2: "Kliker Rebound (+ / −)",
    mc_3: "Hologram & 1200LBS",
    mc_4: "Tabung Gas N₂",
    race_band_title: "TERBUKTI JUARA DI SIRKUIT ASEAN",
    race_band_sub: "Rekor nasional & podium resmi di Malaysia, Thailand, dan Filipina — Buriram Chang Circuit, TSR Championship & NGO Drag.",
    track_kicker: "AKSI LINTASAN · TSR & NGO",
    track_title: "PODIUM, STARTING GRID & BENDERA SIRKUIT",
    expo_band_title: "PAMERAN MOTO SHOW & BRAND AMBASSADOR",
    expo_band_sub: "Langsung dari booth resmi ATAKA RACING × MUTAKIN menampilkan motor modifikasi, velg CNC, dan radiator balap.",
    slogan_masked: "ENGINEERED TO WIN · CRAFTED TO LAST",
    kpi_1: "Suku Cadang Merek Sendiri",
    kpi_2: "Pasar Utama ASEAN",
    kpi_3: "Rekor Drag Nasional",
    kpi_4: "Produk Asli Laser-Etched",
    why_title: "MENGAPA ATAKA RACING & MUTAKIN",
    w1_t: "TERUJI REKOR NASIONAL",
    w1_d: "Digunakan tim juara drag & road race di Malaysia, Thailand & Filipina.",
    w2_t: "CNC 6061-T6 & 7075",
    w2_d: "Aluminium billet kelas dirgantara dengan toleransi presisi.",
    w3_t: "BAJA TAHAN PANAS 21-4N",
    w3_d: "Klep RPM tinggi, stang seher forged & radiator 2-row tahan panas tropis.",
    w4_t: "PLUG & PLAY PRESISI",
    w4_d: "Dirancang khusus untuk Yamaha & Honda terpopuler di ASEAN.",
    w5_t: "SEGEL HOLOGRAM ASLI",
    w5_d: "Logo laser, stiker hologram & kemasan boks resmi.",
    w6_t: "PENGAPIAN PROGRAMMABLE",
    w6_d: "CDI 9 mode & pilihan klep superhead lengkap 19/22 hingga 30/33mm.",
    w7_t: "VELG CNC RINGAN",
    w7_d: "Seri 511, X5, 525, 801 & 303 sudah termasuk bearing & bosh.",
    w8_t: "STOK REGIONAL ASEAN",
    w8_d: "Pengiriman cepat dari toko resmi MY, TH, ID, PH & VN.",
    w9_t: "DUKUNGAN TEKNIS",
    w9_d: "Konsultasi kecocokan ukuran klep, velg & sok lewat WhatsApp.",
    w10_t: "TOKO RESMI TERVERIFIKASI",
    w10_d: "100% asli via TikTok Shop, Shopee & Lazada Official.",
    faq_kicker: "BANTUAN PENGENDARA",
    faq_title: "PERTANYAAN UMUM (FAQ)",
    store_kicker: "TOKO RESMI LANGSUNG",
    store_title: "BELI PRODUK ASLI DI ASIA TENGGARA",
    st_tk_t: "TikTok Shop Resmi",
    st_tk_d: "550+ produk aktif & video pemasangan",
    st_sp_t: "Shopee Official Store",
    st_sp_d: "Pengiriman cepat ke TH, MY, ID, PH & VN",
    st_lz_t: "Lazada Official Mall",
    st_lz_d: "Jaminan asli 100% & perlindungan pembeli",
    st_wa_t: "WhatsApp Teknis",
    st_wa_d: "Tanya ukuran klep, blok & kesesuaian motor",
    footer_about: "ATAKA RACING & MUTAKIN Genuine Parts — rekayasa performa motor untuk balap dan jalanan Asia Tenggara.",
    ft_nav: "JELAJAHI",
    ft_lines: "LINI PRODUK",
    ft_channels: "SALURAN RESMI",
    footer_rights: "Hak cipta dilindungi.",
    modal_specs: "SPESIFIKASI TEKNIS",
    modal_fitment: "MODEL MOTOR COCOK",
    buy_tk: "BELI DI TIKTOK SHOP",
    buy_sp: "SHOPEE RESMI",
    ask_wa: "WHATSAPP",
    showing_prefix: "Menampilkan",
    showing_suffix: "produk cocok"
  },
  my: {
    nav_home: "UTAMA",
    nav_categories: "KATEGORI",
    nav_finder: "MODEL",
    nav_products: "PRODUK",
    nav_racing: "LUMBA",
    nav_support: "SOKONGAN",
    nav_expo: "EKSPO MOTO",
    nav_stores: "KEDAI",
    more_racing_btn: "LIHAT SALURAN LUMBA & EKSPO →",
    more_expo_btn: "BUKA GALERI EKSPO MOTO →",
    more_support_btn: "PANDUAN KETULENAN & SAIZ →",
    hero_btn_shop: "TEROKA PRODUK",
    hero_btn_finder: "CARIAN MODEL",
    cat_band_title: "BELI ALAT GANTI PRESTASI MENGIKUT KATEGORI",
    cat_band_sub: "Kuasa enjin ATAKA & naik taraf rim/casis CNC MUTAKIN untuk model popular Malaysia & ASEAN.",
    cat_band_btn: "LIHAT SEMUA PRODUK",
    tile_superhead: "SUPERHEAD 4V CNC",
    tile_valves: "INJAP LUMBA 21-4N",
    tile_radiator: "RADIATOR LUMBA 2-BARIS",
    tile_cdi: "CDI BOLEH ATURCARA 9 MOD",
    tile_brakes: "CAKERA 260MM ALOI 7075",
    tile_rims: "SPORT RIM CNC (511 / X5 / 525 / 801)",
    tile_suspension: "MONOSHOCK NITROGEN & FORK 3D CNC",
    tile_esp160: "SUPERHEAD PCX160 / ADV160 / VARIO 160",
    finder_kicker: "CARIAN KESERASIAN TEPAT",
    finder_title: "PILIH JENAMA & MODEL MOTOSIKAL ANDA",
    make_all: "SEMUA MODEL",
    model_all: "Semua Model ASEAN",
    ataka_title: "ENJIN, RADIATOR, CDI & SUSPENSI LUMBA",
    ataka_desc: "Terbukti di litar & rekod drag kebangsaan Malaysia: Superhead 4V CNC, injap 21-4N, radiator 2-baris, CDI-9D, rod forged & monoshock nitrogen.",
    ataka_btn: "LIHAT ATAKA RACING (320+ PRODUK) →",
    mutakin_title: "SPORT RIM CNC, FORK 3D, BREK & SWINGARM",
    mutakin_desc: "Kawalan selekoh tajam & gaya mantap: Sport rim CNC 511, X5, 525, 801 & 303, fork 3D CNC, swingarm +2\", cakera floating & damper stereng.",
    mutakin_btn: "LIHAT MUTAKIN PARTS (239+ PRODUK) →",
    catalog_kicker: "KATALOG RASMI",
    catalog_title: "PRODUK UTAMA ATAKA & MUTAKIN",
    search_ph: "Cari CDI, Superhead, Radiator, Rim 511, Y15ZR...",
    tab_all: "SEMUA JENAMA",
    cat_all: "Semua",
    cat_engine: "Enjin & Superhead",
    cat_wheels: "Sport Rim",
    cat_suspension: "Suspensi",
    cat_brakes: "Brek & Casis",
    cat_cooling: "Radiator & CDI",
    cat_gear: "Touring & Pakaian",
    reset_btn: "TETAP SEMULA",
    empty_msg: "Tiada produk sepadan.",
    show_all_btn: "PAPAR SEMUA PRODUK",
    view_specs: "LIHAT SPESIFIKASI →",
    craft_tag: "FOTO PERKAKASAN ASLI",
    sw_black: "Hitam Obsidian",
    sw_blue: "Biru Kobalt",
    sw_gold: "Emas Anodized",
    sw_kit: "Set Kotak Penuh",
    craft_kicker: "PEMERIKSAAN KUALITI MAKRO CNC",
    craft_title: "KETEPATAN YANG JELAS DARI DEKAT",
    craft_desc: "Setiap komponen ATAKA & MUTAKIN melalui kawalan kualiti ketat dari penutup CNC potongan berlian, ukiran laser hingga pelaras rebound.",
    mc_1: "Penutup CNC Berlian",
    mc_2: "Kliker Rebound (+ / −)",
    mc_3: "Hologram & 1200LBS",
    mc_4: "Teras Gas N₂",
    race_band_title: "TERBUKTI JUARA DI LITAR ASEAN",
    race_band_sub: "Rakan perlumbaan rasmi & pemenang rekod kebangsaan di Malaysia, Thailand & Filipina.",
    track_kicker: "AKSI LITAR · TSR & NGO",
    track_title: "PODIUM, GRID PERMULAAN & BENDERA LITAR",
    expo_band_title: "PAMERAN EKSPO MOTO & DUTA JENAMA",
    expo_band_sub: "Langsung dari astaka rasmi ATAKA RACING × MUTAKIN menampilkan motosikal custom, sport rim emas & radiator lumba.",
    slogan_masked: "ENGINEERED TO WIN · CRAFTED TO LAST",
    kpi_1: "Alat Ganti Jenama Sendiri",
    kpi_2: "Pasaran Utama ASEAN",
    kpi_3: "Rekod Drag Kebangsaan",
    kpi_4: "Alat Ganti Tulen Laser",
    why_title: "MENGAPA ATAKA RACING & MUTAKIN",
    w1_t: "REKOD KEBANGSAAN TERBUKTI",
    w1_d: "Dipercayai pasukan juara berganda di Malaysia, Thailand & Filipina.",
    w2_t: "CNC 6061-T6 & 7075",
    w2_d: "Aloi aluminium gred aeroangkasa dengan toleransi perlumbaan.",
    w3_t: "KELULI TAHAN HABA 21-4N",
    w3_d: "Injap RPM tinggi, rod tempaan & radiator 2-baris untuk cuaca tropika.",
    w4_t: "PASANG TERUS TEPAT",
    w4_d: "Direka khusus untuk Yamaha Y15ZR/NMAX/LC135 & Honda RS150/Vario/PCX.",
    w5_t: "HOLOGRAM KETULENAN",
    w5_d: "Ukiran laser, pelekat hologram & kotak rasmi.",
    w6_t: "KUASA BOLEH ATURCARA",
    w6_d: "CDI 9 mod & pilihan injap superhead lengkap 19/22 hingga 30/33mm.",
    w7_t: "SPORT RIM CNC RINGAN",
    w7_d: "Rim 511, X5, 525, 801 & 303 lengkap dengan bearing dan bush.",
    w8_t: "STOK SERANTAU ASEAN",
    w8_d: "Penghantaran pantas dari kedai rasmi MY, TH, ID, PH & VN.",
    w9_t: "SOKONGAN TEKNIKAL",
    w9_d: "Nasihat saiz injap, rim & penyerap hentak melalui WhatsApp.",
    w10_t: "SALURAN RASMI DISAHKAN",
    w10_d: "100% tulen melalui TikTok Shop, Shopee & Lazada Rasmi.",
    faq_kicker: "SOKONGAN PENUNGGANG",
    faq_title: "SOALAN LAZIM (FAQ)",
    store_kicker: "KEDAI RASMI LANGSUNG",
    store_title: "BELI ALAT GANTI TULEN DI ASIA TENGGARA",
    st_tk_t: "TikTok Shop Rasmi",
    st_tk_d: "550+ produk aktif & video litar",
    st_sp_t: "Kedai Rasmi Shopee",
    st_sp_d: "Penghantaran pantas MY, TH, ID, PH & VN",
    st_lz_t: "Lazada Official Mall",
    st_lz_d: "Jaminan tulen 100% & perlindungan pembeli",
    st_wa_t: "Meja Teknikal WhatsApp",
    st_wa_d: "Tanya tentang saiz injap, blok & keserasian",
    footer_about: "ATAKA RACING & MUTAKIN Genuine Parts — kejuruteraan prestasi motosikal untuk pelumba dan penunggang Asia Tenggara.",
    ft_nav: "TEROKA",
    ft_lines: "BARISAN PRODUK",
    ft_channels: "SALURAN RASMI",
    footer_rights: "Hak cipta terpelihara.",
    modal_specs: "SPESIFIKASI TEKNIKAL",
    modal_fitment: "MODEL MOTOSIKAL SERASI",
    buy_tk: "BELI DI TIKTOK SHOP",
    buy_sp: "SHOPEE RASMI",
    ask_wa: "WHATSAPP",
    showing_prefix: "Memaparkan",
    showing_suffix: "produk sepadan"
  },
  th: {
    nav_home: "หน้าแรก",
    nav_categories: "หมวดหมู่",
    nav_finder: "รุ่นรถ",
    nav_products: "สินค้า",
    nav_racing: "สนามแข่ง",
    nav_support: "ช่วยเหลือ",
    nav_expo: "งานมอเตอร์โชว์",
    nav_stores: "ร้านค้า",
    more_racing_btn: "ดูหน้าสนามแข่งและงานโชว์ทั้งหมด →",
    more_expo_btn: "ดูแกลเลอรีงานมอเตอร์โชว์ →",
    more_support_btn: "วิธีเช็กของแท้และตารางสเปก →",
    hero_btn_shop: "ดูสินค้าทั้งหมด",
    hero_btn_finder: "ค้นหาตามรุ่นรถ",
    cat_band_title: "เลือกซื้ออะไหล่แต่งตามหมวดหมู่",
    cat_band_sub: "ครบเครื่องเรื่องเครื่องยนต์จาก ATAKA และล้อแม็ก/ช่วงล่าง CNC จาก MUTAKIN เพื่อรถยอดนิยมอาเซียน",
    cat_band_btn: "ดูสินค้าทั้งหมด",
    tile_superhead: "ฝาสูบ CNC 4 วาล์ว",
    tile_valves: "วาล์วแต่งทนความร้อน 21-4N",
    tile_radiator: "หม้อน้ำแต่ง 2 แถว",
    tile_cdi: "กล่องไฟ CDI 9 โหมด",
    tile_brakes: "จานเบรก 260 มม. อลูฯ 7075",
    tile_rims: "ล้อแม็กสปอร์ต CNC (511 / X5 / 525 / 801)",
    tile_suspension: "โช้คเดี่ยวไนโตรเจน & โช้คหน้า 3D CNC",
    tile_esp160: "ฝาสูบ PCX160 / ADV160 / CLICK160",
    finder_kicker: "ระบบค้นหาอะไหล่ตรงรุ่น",
    finder_title: "เลือกยี่ห้อและรุ่นรถจักรยานยนต์ของคุณ",
    make_all: "ทุกรุ่น",
    model_all: "ทุกรุ่นยอดนิยมอาเซียน",
    ataka_title: "เครื่องยนต์ หม้อน้ำ กล่องไฟ CDI และโช้คอัพสนาม",
    ataka_desc: "พิสูจน์แล้วบนโพเดียมและสถิติแดร็กระดับประเทศ ทั้งฝาสูบ CNC 4V วาล์ว 21-4N หม้อน้ำ 2 แถว กล่องไฟ CDI-9D ก้านฟอร์จ และโช้คไนโตรเจน",
    ataka_btn: "ดูสินค้า ATAKA RACING (320+ รายการ) →",
    mutakin_title: "ล้อแม็ก CNC โช้คหน้า 3D จานเบรก และสวิงอาร์ม",
    mutakin_desc: "ควบคุมโค้งคมกริบและทรงรถโดดเด่น ล้อแม็ก CNC 511, X5, 525, 801 & 303 โช้คหน้า 3D CNC สวิงอาร์ม +2 นิ้ว จานโฟลตติ้ง และกันสะบัด",
    mutakin_btn: "ดูสินค้า MUTAKIN (239+ รายการ) →",
    catalog_kicker: "แคตตาล็อกทางการ",
    catalog_title: "สินค้าเรือธง ATAKA & MUTAKIN",
    search_ph: "ค้นหา CDI, ฝาสูบ 4V, หม้อน้ำ, ล้อ 511, NMAX...",
    tab_all: "ทุกแบรนด์",
    cat_all: "ทั้งหมด",
    cat_engine: "เครื่องยนต์ & ฝาสูบ",
    cat_wheels: "ล้อแม็กสปอร์ต",
    cat_suspension: "โช้คอัพ",
    cat_brakes: "เบรก & ช่วงล่าง",
    cat_cooling: "หม้อน้ำ & กล่องไฟ",
    cat_gear: "กล่องท้าย & ชุดขี่",
    reset_btn: "ล้างตัวกรอง",
    empty_msg: "ไม่พบสินค้าที่ตรงกับตัวกรอง",
    show_all_btn: "แสดงสินค้าทั้งหมด",
    view_specs: "ดูรายละเอียด →",
    craft_tag: "ภาพถ่ายสินค้าจริง",
    sw_black: "สีดำออบซิเดียน",
    sw_blue: "สีน้ำเงินโคบอลต์",
    sw_gold: "สีทองอะโนไดซ์",
    sw_kit: "ครบชุดพร้อมกล่อง",
    craft_kicker: "ซูมงานผลิต CNC ระดับไมครอน",
    craft_title: "ความประณีตที่เห็นได้ชัดในระยะใกล้",
    craft_desc: "ทุกชิ้นส่วนของ ATAKA และ MUTAKIN ผ่านการควบคุมคุณภาพเข้มงวด ตั้งแต่หัวโช้ค CNC ลายเพชร เลเซอร์โลโก้ สปริง 1200 LBS/IN ไปจนถึงปุ่มปรับรีบาวด์",
    mc_1: "หัวโช้ค CNC ลายเพชร",
    mc_2: "ปุ่มปรับรีบาวด์ (+ / −)",
    mc_3: "โฮโลแกรม & 1200LBS",
    mc_4: "กระบอกแก๊สไนโตรเจน N₂",
    race_band_title: "พิสูจน์แชมป์ทั่วสนามแข่งอาเซียน",
    race_band_sub: "ผู้สนับสนุนอย่างเป็นทางการและแชมป์สถิติระดับประเทศทั้งไทย มาเลเซีย และฟิลิปปินส์ — สนามช้าง บุรีรัมย์, TSR และ NGO Drag",
    track_kicker: "ภาพจริงจากสนาม · TSR & NGO",
    track_title: "โพเดียมแชมป์ กริดสตาร์ท และธงแบรนด์รอบสนาม",
    expo_band_title: "นิทรรศการมอเตอร์โชว์และบูธทางการ",
    expo_band_sub: "บรรยากาศจริงจากบูธ ATAKA RACING × MUTAKIN พร้อมรถแต่งโชว์ ล้อแม็กสีทอง หม้อน้ำแต่ง และพรีเซนเตอร์",
    slogan_masked: "ENGINEERED TO WIN · CRAFTED TO LAST",
    kpi_1: "สินค้าแบรนด์แท้พร้อมส่ง",
    kpi_2: "ตลาดหลักอาเซียน",
    kpi_3: "สถิติแดร็กระดับประเทศ",
    kpi_4: "งานเลเซอร์แท้รับประกัน",
    why_title: "ทำไมต้อง ATAKA RACING & MUTAKIN",
    w1_t: "พิสูจน์สถิติระดับประเทศ",
    w1_d: "ใช้งานจริงโดยทีมแชมป์ในไทย มาเลเซีย และฟิลิปปินส์",
    w2_t: "อลูมิเนียม CNC 6061-T6 & 7075",
    w2_d: "เกรดอากาศยาน แข็งแรง น้ำหนักเบา คลาดเคลื่อนต่ำ",
    w3_t: "เหล็กทนความร้อน 21-4N",
    w3_d: "วาล์วรอบจัด ก้านฟอร์จ และหม้อน้ำ 2 แถวทนร้อนเมืองไทย",
    w4_t: "ตรงรุ่นไม่ต้องดัดแปลง",
    w4_d: "ออกแบบเฉพาะ Yamaha & Honda รุ่นยอดนิยมในอาเซียน",
    w5_t: "สติกเกอร์โฮโลแกรมแท้",
    w5_d: "ยิงเลเซอร์โลโก้ทุกชิ้นพร้อมกล่องและเครื่องมือแท้",
    w6_t: "กล่องไฟปรับได้ 9 โหมด",
    w6_d: "CDI-9D และฝาสูบครบทุกขนาดวาล์ว 19/22 ถึง 30/33 มม.",
    w7_t: "ล้อแม็ก CNC น้ำหนักเบา",
    w7_d: "รุ่น 511, X5, 525, 801 และ 303 พร้อมลูกปืนและบูชครบ",
    w8_t: "สต็อกพร้อมส่งในอาเซียน",
    w8_d: "ส่งไวจากร้านทางการในไทย มาเลย์ อินโด ฟิลิปปินส์ เวียดนาม",
    w9_t: "ทีมช่างให้คำปรึกษา",
    w9_d: "สอบถามขนาดวาล์ว เสื้อสูบ และความยาวโช้คผ่าน WhatsApp",
    w10_t: "ช่องทางจำหน่ายทางการ",
    w10_d: "มั่นใจของแท้ 100% ผ่าน TikTok Shop, Shopee และ Lazada",
    faq_kicker: "ศูนย์ช่วยเหลือไบค์เกอร์",
    faq_title: "คำถามที่พบบ่อย (FAQ)",
    store_kicker: "ร้านค้าทางการออนไลน์",
    store_title: "สั่งซื้ออะไหล่แท้ทั่วเอเชียตะวันออกเฉียงใต้",
    st_tk_t: "TikTok Shop ทางการ",
    st_tk_d: "สินค้ากว่า 550 รายการและคลิปทดสอบจริง",
    st_sp_t: "Shopee Official Store",
    st_sp_d: "ส่งด่วนทั่วไทย มาเลย์ อินโด ฟิลิปปินส์ เวียดนาม",
    st_lz_t: "Lazada Official Mall",
    st_lz_d: "รับประกันของแท้ 100% คุ้มครองผู้ซื้อ",
    st_wa_t: "ปรึกษาช่าง WhatsApp",
    st_wa_d: "สอบถามการจับคู่ลูกสูบ-วาล์วและรุ่นรถ",
    footer_about: "ATAKA RACING & MUTAKIN Genuine Parts — อะไหล่แต่งสมรรถนะสูงเพื่อนักแข่งและสายแต่งอาเซียน",
    ft_nav: "เมนูหลัก",
    ft_lines: "กลุ่มสินค้า",
    ft_channels: "ช่องทางทางการ",
    footer_rights: "สงวนลิขสิทธิ์",
    modal_specs: "ข้อมูลทางเทคนิค",
    modal_fitment: "รุ่นรถที่รองรับ",
    buy_tk: "ซื้อที่ TIKTOK SHOP",
    buy_sp: "SHOPEE ทางการ",
    ask_wa: "WHATSAPP",
    showing_prefix: "กำลังแสดง",
    showing_suffix: "รายการที่ตรงกัน"
  },
  vi: {
    nav_home: "TRANG CHỦ",
    nav_categories: "DANH MỤC",
    nav_finder: "DÒNG XE",
    nav_products: "SẢN PHẨM",
    nav_racing: "ĐUA XE",
    nav_support: "HỖ TRỢ",
    nav_expo: "TRIỂN LÃM",
    nav_stores: "CỬA HÀNG",
    more_racing_btn: "XEM TOÀN BỘ KÊNH ĐUA XE & TRIỂN LÃM →",
    more_expo_btn: "MỞ THƯ VIỆN MOTO SHOW →",
    more_support_btn: "HƯỚNG DẪN CHÍNH HÃNG & CHỌN SIZE →",
    hero_btn_shop: "XEM SẢN PHẨM",
    hero_btn_finder: "CHỌN DÒNG XE",
    cat_band_title: "MUA PHỤ TÙNG THEO DANH MỤC",
    cat_band_sub: "Phụ tùng động cơ ATAKA & mâm/dàn chân CNC MUTAKIN cho các dòng xe phổ biến tại Đông Nam Á.",
    cat_band_btn: "XEM TẤT CẢ SẢN PHẨM",
    tile_superhead: "ĐẦU LÒNG 4V CNC",
    tile_valves: "XUPAP ĐUA 21-4N",
    tile_radiator: "KÉT NƯỚC ĐUA 2 HÀNG",
    tile_cdi: "IC / CDI 9 CHẾ ĐỘ",
    tile_brakes: "ĐĨA THẮNG 260MM 7075",
    tile_rims: "MÂM CNC (511 / X5 / 525 / 801)",
    tile_suspension: "PHUỘC NITƠ & PHUỘC TRƯỚC 3D CNC",
    tile_esp160: "ĐẦU BÒ PCX160 / ADV160 / CLICK160",
    finder_kicker: "TRA CỨU TƯƠNG THÍCH",
    finder_title: "CHỌN DÒNG XE MÁY CỦA BẠN",
    make_all: "TẤT CẢ",
    model_all: "Tất cả xe ASEAN",
    ataka_title: "ĐỘNG CƠ, KÉT NƯỚC, CDI & PHUỘC ĐUA",
    ataka_desc: "Khẳng định trên đường đua Đông Nam Á: đầu bò 4V CNC, xupap 21-4N, két nước 2 hàng, CDI-9D, tay dên rèn và phuộc nitơ.",
    ataka_btn: "XEM ATAKA RACING (320+ MẪU) →",
    mutakin_title: "MÂM CNC, PHUỘC 3D, PHANH & GẮP NHÔM",
    mutakin_desc: "Điều khiển sắc bén, ngoại hình nổi bật: mâm 511/X5/525/801/303, phuộc trước 3D CNC, gắp +2\", đĩa floating và trợ lực.",
    mutakin_btn: "XEM MUTAKIN PARTS (239+ MẪU) →",
    catalog_kicker: "DANH MỤC CHÍNH HÃNG",
    catalog_title: "SẢN PHẨM NỔI BẬT ATAKA & MUTAKIN",
    search_ph: "Tìm CDI, đầu bò 4V, két nước, mâm 511, Exciter...",
    tab_all: "TẤT CẢ",
    cat_all: "Tất cả",
    cat_engine: "Động cơ & Đầu 4V",
    cat_wheels: "Mâm CNC",
    cat_suspension: "Phuộc",
    cat_brakes: "Phanh & Gắp",
    cat_cooling: "Két nước & CDI",
    cat_gear: "Thùng & Đồ bảo hộ",
    reset_btn: "ĐẶT LẠI",
    empty_msg: "Không tìm thấy sản phẩm phù hợp.",
    show_all_btn: "HIỆN TẤT CẢ",
    view_specs: "XEM CHI TIẾT →",
    craft_tag: "ẢNH CHỤP THẬT",
    sw_black: "Đen Nhám",
    sw_blue: "Xanh Cobalt",
    sw_gold: "Vàng Anodized",
    sw_kit: "Nguyên hộp",
    craft_kicker: "SOI CHI TIẾT CNC CẬN CẢNH",
    craft_title: "ĐỘ CHÍNH XÁC THẤY RÕ TỪNG CHI TIẾT",
    craft_desc: "Mỗi linh kiện ATAKA & MUTAKIN đều được kiểm định chặt chẽ từ nắp CNC khắc laser, lò xo 1200 LBS/IN đến núm chỉnh rebound.",
    mc_1: "Nắp CNC phay kim cương",
    mc_2: "Núm chỉnh rebound (+ / −)",
    mc_3: "Tem hologram & 1200LBS",
    mc_4: "Bình khí nitơ N₂",
    race_band_title: "CHỨNG MINH VÔ ĐỊCH TẠI ĐÔNG NAM Á",
    race_band_sub: "Đối tác & kỷ lục gia drag/circuit tại Thái Lan, Philippines, Indonesia và Việt Nam.",
    track_kicker: "THỰC TẾ ĐƯỜNG ĐUA · TSR & NGO",
    track_title: "PODIUM, VẠCH XUẤT PHÁT & CỜ GIẢI ĐUA",
    expo_band_title: "TRIỂN LÃM MOTO SHOW & ĐẠI SỨ",
    expo_band_sub: "Trực tiếp từ gian hàng chính hãng ATAKA RACING × MUTAKIN.",
    slogan_masked: "ENGINEERED TO WIN · CRAFTED TO LAST",
    kpi_1: "Phụ tùng chính hãng",
    kpi_2: "Thị trường trọng điểm",
    kpi_3: "Kỷ lục Drag thực tế",
    kpi_4: "Khắc laser chính hãng",
    why_title: "VÌ SAO CHỌN ATAKA RACING & MUTAKIN",
    w1_t: "CHỨNG MINH BỞI KỶ LỤC",
    w1_d: "Được các đội đua vô địch ASEAN tin dùng.",
    w2_t: "NHÔM CNC 6061-T6 & 7075",
    w2_d: "Gia công chính xác chuẩn đường đua.",
    w3_t: "THÉP CHỊU NHIỆT 21-4N",
    w3_d: "Tối ưu cho khí hậu nóng ẩm Đông Nam Á.",
    w4_t: "LẮP ZIN KHÔNG CHẾ CHÁO",
    w4_d: "Chuẩn dòng xe Yamaha & Honda phổ biến.",
    w5_t: "TEM HOLOGRAM CHỐNG GIẢ",
    w5_d: "Khắc laser sắc nét, đóng hộp chính hãng.",
    w6_t: "ĐIỆN TỬ 9 CHẾ ĐỘ",
    w6_d: "CDI-9D và đầu bò đủ cỡ xupap.",
    w7_t: "MÂM CNC SIÊU NHẸ",
    w7_d: "Lắp sẵn bạc đạn & ống chỉ.",
    w8_t: "KHO HÀNG KHU VỰC",
    w8_d: "Giao nhanh từ cửa hàng chính hãng.",
    w9_t: "HỖ TRỢ KỸ THUẬT",
    w9_d: "Tư vấn phối đồ qua WhatsApp.",
    w10_t: "KÊNH CHÍNH HÃNG",
    w10_d: "Đảm bảo 100% hàng thật.",
    faq_kicker: "HỖ TRỢ BIKER",
    faq_title: "CÂU HỎI THƯỜNG GẶP (FAQ)",
    store_kicker: "CỬA HÀNG CHÍNH HÃNG",
    store_title: "MUA PHỤ TÙNG CHÍNH HÃNG TẠI ĐỊA PHƯƠNG",
    st_tk_t: "TikTok Shop Chính Hãng",
    st_tk_d: "Hơn 550 sản phẩm & video thực tế",
    st_sp_t: "Shopee Chính Hãng",
    st_sp_d: "Giao nhanh & mã giảm giá",
    st_lz_t: "Lazada Mall",
    st_lz_d: "Bảo hành chính hãng 100%",
    st_wa_t: "Tư vấn WhatsApp",
    st_wa_d: "Hỏi size xupap & lắp đặt",
    footer_about: "ATAKA RACING & MUTAKIN Genuine Parts — phụ tùng hiệu năng cao cho đường đua và đường phố Đông Nam Á.",
    ft_nav: "KHÁM PHÁ",
    ft_lines: "DÒNG SẢN PHẨM",
    ft_channels: "KÊNH CHÍNH HÃNG",
    footer_rights: "Bảo lưu mọi quyền.",
    modal_specs: "THÔNG SỐ KỸ THUẬT",
    modal_fitment: "DÒNG XE TƯƠNG THÍCH",
    buy_tk: "MUA TRÊN TIKTOK SHOP",
    buy_sp: "SHOPEE CHÍNH HÃNG",
    ask_wa: "WHATSAPP",
    showing_prefix: "Đang hiển thị",
    showing_suffix: "sản phẩm"
  },
  pt: {
    nav_home: "INÍCIO",
    nav_categories: "CATEGORIAS",
    nav_finder: "MOTOS",
    nav_products: "PRODUTOS",
    nav_racing: "CORRIDAS",
    nav_support: "SUPORTE",
    nav_expo: "EVENTOS",
    nav_stores: "LOJAS",
    more_racing_btn: "VER CANAL DE CORRIDAS E EVENTOS →",
    more_expo_btn: "ABRIR GALERIA MOTO SHOW →",
    more_support_btn: "GUIA DE AUTENTICIDADE E MEDIDAS →",
    hero_btn_shop: "VER PRODUTOS",
    hero_btn_finder: "FILTRAR POR MOTO",
    cat_band_title: "COMPRE PEÇAS POR CATEGORIA",
    cat_band_sub: "Componentes de motor ATAKA e rodas/chassi CNC MUTAKIN comprovados nas pistas.",
    cat_band_btn: "VER TODOS OS PRODUTOS",
    tile_superhead: "CABEÇOTE 4V CNC",
    tile_valves: "VÁLVULAS RACING 21-4N",
    tile_radiator: "RADIADOR 2 FILEIRAS",
    tile_cdi: "CDI PROGRAMÁVEL 9 MODOS",
    tile_brakes: "DISCO FLUTUANTE 260MM",
    tile_rims: "RODAS CNC (511 / X5 / 525 / 801)",
    tile_suspension: "AMORTECEDORES & BENGALAS 3D CNC",
    tile_esp160: "CABEÇOTES PCX160 / ADV160 / CLICK160",
    finder_kicker: "BUSCA POR APLICAÇÃO",
    finder_title: "SELECIONE O MODELO DA SUA MOTO",
    make_all: "TODAS",
    model_all: "Todos os Modelos",
    ataka_title: "MOTOR, ARREFECIMENTO, CDI & SUSPENSÃO",
    ataka_desc: "Feito para pódios e recordes: cabeçotes 4V CNC, válvulas 21-4N, radiadores 2 fileiras, CDI-9D, bielas forjadas e monoshocks.",
    ataka_btn: "VER ATAKA RACING (320+ PEÇAS) →",
    mutakin_title: "RODAS CNC, BENGALAS 3D, FREIOS & BALANÇA",
    mutakin_desc: "Controle preciso e visual marcante: rodas 511/X5/525/801/303, bengalas 3D CNC, balança +2\", discos flutuantes e amortecedor de direção.",
    mutakin_btn: "VER MUTAKIN PARTS (239+ PEÇAS) →",
    catalog_kicker: "CATÁLOGO OFICIAL",
    catalog_title: "DESTAQUES ATAKA & MUTAKIN",
    search_ph: "Buscar CDI, cabeçote, radiador, roda 511, NMAX...",
    tab_all: "TODAS",
    cat_all: "Todos",
    cat_engine: "Motor & 4V",
    cat_wheels: "Rodas CNC",
    cat_suspension: "Suspensão",
    cat_brakes: "Freios & Balança",
    cat_cooling: "Radiador & CDI",
    cat_gear: "Baús & Acessórios",
    reset_btn: "LIMPAR",
    empty_msg: "Nenhum produto encontrado.",
    show_all_btn: "MOSTRAR TODOS",
    view_specs: "DETALHES →",
    craft_tag: "FOTOS REAIS",
    sw_black: "Preto",
    sw_blue: "Azul Cobalto",
    sw_gold: "Dourado",
    sw_kit: "Kit Completo",
    craft_kicker: "INSPEÇÃO MACRO CNC",
    craft_title: "PRECISÃO QUE SE VÊ DE PERTO",
    craft_desc: "Cada peça ATAKA & MUTAKIN passa por controle rigoroso: gravação a laser, mola 1200 LBS/IN e ajuste de retorno.",
    mc_1: "Tampa CNC diamantada",
    mc_2: "Regulador de retorno (+ / −)",
    mc_3: "Selo holográfico & 1200LBS",
    mc_4: "Cilindro de nitrogênio N₂",
    race_band_title: "CAMPEÃO NAS PISTAS INTERNACIONAIS",
    race_band_sub: "Recordes e pódios na Tailândia, Filipinas, Indonésia e Vietnã.",
    track_kicker: "NAS PISTAS · TSR & NGO",
    track_title: "PÓDIOS, GRID E BANDEIRAS",
    expo_band_title: "FEIRAS & EMBAIXADORES",
    expo_band_sub: "Direto do estande oficial ATAKA RACING × MUTAKIN.",
    slogan_masked: "ENGINEERED TO WIN · CRAFTED TO LAST",
    kpi_1: "Peças próprias",
    kpi_2: "Mercados atendidos",
    kpi_3: "Recorde comprovado",
    kpi_4: "Gravação a laser",
    why_title: "POR QUE ATAKA RACING & MUTAKIN",
    w1_t: "COMPROVADO EM RECORDES",
    w1_d: "Validado por equipes campeãs.",
    w2_t: "ALUMÍNIO 6061-T6 & 7075",
    w2_d: "Usinagem CNC de alta precisão.",
    w3_t: "AÇO 21-4N RESISTENTE",
    w3_d: "Feito para altas temperaturas.",
    w4_t: "ENCAIXE DIRETO",
    w4_d: "Plug & play para Yamaha & Honda.",
    w5_t: "SELO HOLOGRÁFICO",
    w5_d: "Autenticidade garantida.",
    w6_t: "CDI 9 MODOS",
    w6_d: "Curvas programáveis de ignição.",
    w7_t: "RODAS CNC LEVES",
    w7_d: "Rolamentos e espaçadores inclusos.",
    w8_t: "ESTOQUE REGIONAL",
    w8_d: "Envio rápido nas lojas oficiais.",
    w9_t: "SUPORTE TÉCNICO",
    w9_d: "Consultoria via WhatsApp.",
    w10_t: "CANAIS OFICIAIS",
    w10_d: "Compra 100% segura.",
    faq_kicker: "SUPORTE",
    faq_title: "PERGUNTAS FREQUENTES (FAQ)",
    store_kicker: "LOJAS OFICIAIS",
    store_title: "COMPRE PEÇAS ORIGINAIS NA SUA REGIÃO",
    st_tk_t: "TikTok Shop Oficial",
    st_tk_d: "Mais de 550 peças e vídeos reais",
    st_sp_t: "Shopee Loja Oficial",
    st_sp_d: "Envio rápido e cupons",
    st_lz_t: "Lazada Oficial",
    st_lz_d: "Garantia original",
    st_wa_t: "WhatsApp Técnico",
    st_wa_d: "Dúvidas sobre aplicação",
    footer_about: "ATAKA RACING & MUTAKIN Genuine Parts — engenharia de performance para pistas e ruas.",
    ft_nav: "EXPLORAR",
    ft_lines: "LINHAS",
    ft_channels: "CANAIS OFICIAIS",
    footer_rights: "Todos os direitos reservados.",
    modal_specs: "ESPECIFICAÇÕES TÉCNICAS",
    modal_fitment: "MOTOS COMPATÍVEIS",
    buy_tk: "TIKTOK SHOP",
    buy_sp: "SHOPEE OFICIAL",
    ask_wa: "WHATSAPP",
    showing_prefix: "Exibindo",
    showing_suffix: "produtos"
  }
};

let CMS = window.loadCMSDataSync();

const state = {
  lang: "en",
  region: "GLOBAL",
  brand: "ALL",
  category: "all",
  make: "all",
  model: "all",
  search: "",
  slide: 0,
  slideTimer: null
};

const el = {
  mobileMenuBtn: document.getElementById("mobileMenuBtn"),
  mainNav: document.getElementById("mainNav"),
  headerSearchBtn: document.getElementById("headerSearchBtn"),
  storesGrid: document.getElementById("storesGrid"),
  footerChannels: document.getElementById("footerChannels"),
  footerFlags: document.getElementById("footerFlags"),
  storesRegionBadge: document.getElementById("storesRegionBadge"),
  heroTrack: document.getElementById("heroTrack"),
  heroDots: document.getElementById("heroDots"),
  heroPrev: document.getElementById("heroPrev"),
  heroNext: document.getElementById("heroNext"),
  makeBtns: document.querySelectorAll(".make-logo-btn"),
  modelPills: document.querySelectorAll(".mpill"),
  brandTabs: document.querySelectorAll(".bf-tab"),
  catPills: document.querySelectorAll(".cf-pill"),
  searchInput: document.getElementById("catalogSearch"),
  activeFilterBar: document.getElementById("activeFilterBar"),
  activeFilterSummary: document.getElementById("activeFilterSummary"),
  resetFiltersBtn: document.getElementById("resetFiltersBtn"),
  productGrid: document.getElementById("productGrid"),
  emptyCatalog: document.getElementById("emptyCatalog"),
  emptyResetBtn: document.getElementById("emptyResetBtn"),
  craftMainImg: document.getElementById("craftMainImg"),
  craftSwatches: document.querySelectorAll(".cswatch"),
  championsGrid: document.getElementById("championsGrid"),
  trackGrid: document.getElementById("trackGrid"),
  ambassadorGrid: document.getElementById("ambassadorGrid"),
  faqList: document.getElementById("faqList"),
  backendModePill: document.getElementById("backendModePill"),
  modal: document.getElementById("productModal"),
  modalCloseBtn: document.getElementById("modalCloseBtn"),
  modalMainImg: document.getElementById("modalMainImg"),
  modalThumbs: document.getElementById("modalThumbs"),
  modalBadges: document.getElementById("modalBadges"),
  modalTitle: document.getElementById("modalTitle"),
  modalSku: document.getElementById("modalSku"),
  modalDesc: document.getElementById("modalDesc"),
  modalSpecs: document.getElementById("modalSpecs"),
  modalFitment: document.getElementById("modalFitment"),
  modalBuyTk: document.getElementById("modalBuyTk"),
  modalBuySp: document.getElementById("modalBuySp"),
  modalAskWa: document.getElementById("modalAskWa"),
  lightbox: document.getElementById("photoLightbox"),
  lightboxImg: document.getElementById("lightboxImg"),
  lightboxCaption: document.getElementById("lightboxCaption"),
  lightboxClose: document.getElementById("lightboxClose")
};

function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
}

function getCatLabel(cat) {
  const map = {
    engine: "cat_engine",
    wheels: "cat_wheels",
    suspension: "cat_suspension",
    brakes: "cat_brakes",
    cooling: "cat_cooling",
    gear: "cat_gear"
  };
  return t(map[cat] || "cat_all");
}

/* ==========================================================================
   Dynamic Renderers Powered by Backend CMS Data
   ========================================================================== */
function renderHero() {
  const slides = CMS.heroSlides || [];
  const isZh = state.lang === "zh";

  el.heroTrack.innerHTML = slides
    .map(
      (s, i) => `
      <article class="hero-slide ${i === state.slide ? "active" : ""}" data-slide="${i}">
        <div class="hero-left-panel">
          <div class="hero-copy-box">
            <div class="hero-brand-strip">
              <img src="assets/official/logos/ataka-logo.png" alt="ATAKA RACING" class="hero-mini-logo" />
              <img src="assets/official/logos/mutakin-logo.png" alt="MUTAKIN" class="hero-mini-logo" />
            </div>
            <span class="hero-kicker">${isZh ? s.kickerZh || s.kickerEn : s.kickerEn}</span>
            <h1 class="hero-h1">${isZh ? s.titleZh || s.titleEn : s.titleEn}</h1>
            <p class="hero-desc">${isZh ? s.descZh || s.descEn : s.descEn}</p>
            <div class="hero-btn-row">
              <a href="#catalog" class="btn-moto btn-red">${t("hero_btn_shop")}</a>
              <a href="#parts-finder" class="btn-moto btn-outline-white">${t("hero_btn_finder")}</a>
            </div>
          </div>
        </div>
        <div class="hero-right-visual">
          <img src="${s.img}" alt="${(s.titleEn || "").replace(/<[^>]+>/g, " ")}" />
        </div>
      </article>`
    )
    .join("");

  el.heroDots.innerHTML = slides
    .map(
      (_, i) =>
        `<button class="hero-dot ${i === state.slide ? "active" : ""}" data-goto="${i}" aria-label="Slide ${i + 1}"></button>`
    )
    .join("");
}

function goToSlide(idx) {
  const len = (CMS.heroSlides || []).length || 1;
  state.slide = (idx + len) % len;
  el.heroTrack.querySelectorAll(".hero-slide").forEach((s, i) => s.classList.toggle("active", i === state.slide));
  el.heroDots.querySelectorAll(".hero-dot").forEach((d, i) => d.classList.toggle("active", i === state.slide));
}

function startCarousel() {
  clearInterval(state.slideTimer);
  state.slideTimer = setInterval(() => goToSlide(state.slide + 1), 6500);
}

function renderChampionsAndTrack() {
  const isZh = state.lang === "zh";
  el.championsGrid.innerHTML = (CMS.champions || [])
    .map((c) => {
      const title = isZh ? c.titleZh || c.titleEn : c.titleEn;
      const sub = isZh ? c.subZh || c.subEn : c.subEn;
      return `
        <article class="champ-card" data-lightbox="${c.img}" data-caption="${title} — ${sub}">
          <div class="champ-poster">
            <span class="champ-pill">${c.badge || "CHAMPION"}</span>
            <img src="${c.img}" alt="${title}" loading="lazy" />
          </div>
          <div class="champ-meta">
            <strong>${title}</strong>
            <span>${sub}</span>
          </div>
        </article>`;
    })
    .join("");

  el.trackGrid.innerHTML = (CMS.trackHighlights || [])
    .map((tr) => {
      const title = isZh ? tr.titleZh || tr.titleEn : tr.titleEn;
      const sub = isZh ? tr.subZh || tr.subEn : tr.subEn;
      return `
        <article class="track-card" data-lightbox="${tr.img}" data-caption="${title}">
          <img src="${tr.img}" alt="${title}" loading="lazy" />
          <div class="track-card-body">
            <strong>${title}</strong>
            <span>${sub}</span>
          </div>
        </article>`;
    })
    .join("");
}

function renderAmbassadors() {
  const isZh = state.lang === "zh";
  el.ambassadorGrid.innerHTML = (CMS.ambassadors || [])
    .map((a) => {
      const cap = isZh ? a.capZh || a.capEn : a.capEn;
      return `
        <article class="amb-card" data-lightbox="${a.img}" data-caption="${cap}">
          <img src="${a.img}" alt="${cap}" loading="lazy" />
          <div class="amb-cap">${cap}</div>
        </article>`;
    })
    .join("");
}

function renderFAQs() {
  const isZh = state.lang === "zh";
  el.faqList.innerHTML = (CMS.faqs || [])
    .map((f, i) => {
      const q = isZh ? f.qZh || f.qEn : f.qEn;
      const a = isZh ? f.aZh || f.aEn : f.aEn;
      return `
        <div class="faq-item ${i === 0 ? "open" : ""}">
          <button class="faq-q" aria-expanded="${i === 0 ? "true" : "false"}">
            <span>${q}</span>
            <span class="faq-chevron">▾</span>
          </button>
          <div class="faq-a"><p>${a}</p></div>
        </div>`;
    })
    .join("");
}

function getCurrentRegionCfg() {
  return window.getRegionConfig(CMS, state.region);
}

function applyGlobalSettings() {
  const s = CMS.settings || {};
  const cfg = getCurrentRegionCfg();

  if (el.storesGrid && typeof window.renderStoreCardsHtml === "function") {
    el.storesGrid.innerHTML = window.renderStoreCardsHtml(CMS, state.region, state.lang);
  }
  if (el.footerChannels && typeof window.renderFooterChannelsHtml === "function") {
    el.footerChannels.innerHTML = window.renderFooterChannelsHtml(CMS, state.region, state.lang);
  }
  if (el.footerFlags && typeof window.getActiveRegionFlagsText === "function") {
    el.footerFlags.textContent = window.getActiveRegionFlagsText(CMS);
  }
  if (el.storesRegionBadge) {
    const rName = state.lang === "zh" ? cfg.nameZh : cfg.nameEn;
    el.storesRegionBadge.textContent = `${cfg.flag} ${rName} · ${cfg.currency} (${cfg.symbol.trim()})`;
  }

  if (s.skuStat) document.getElementById("statSkuVal").textContent = s.skuStat;
  if (s.marketsStat) document.getElementById("statMarketVal").textContent = s.marketsStat;
  if (s.recordStat) document.getElementById("statRecordVal").textContent = s.recordStat;
}

function getFilteredProducts() {
  const q = state.search.trim().toLowerCase();
  const list = (CMS.products || []).filter(
    (p) => p.published !== false && window.isProductAvailableInRegion(p, state.region)
  );
  const yamahaModels = ["exciter", "spark", "nmax"];
  const hondaModels = ["click", "pcx", "sonic", "wave"];

  return list.filter((p) => {
    if (state.brand !== "ALL") {
      if (state.brand === "ATAKA" && p.brand !== "ATAKA") return false;
      if (state.brand === "MUTAKIN" && p.brand !== "MUTAKIN" && !p.isCollab) return false;
    }
    if (state.category !== "all" && p.category !== state.category) return false;
    if (state.model !== "all") {
      if (!(p.models || []).includes(state.model)) return false;
    } else if (state.make === "yamaha") {
      if (!(p.models || []).some((m) => yamahaModels.includes(m))) return false;
    } else if (state.make === "honda") {
      if (!(p.models || []).some((m) => hondaModels.includes(m))) return false;
    }
    if (q) {
      const hay = [
        p.id,
        p.brand,
        p.badge,
        p.name?.en,
        p.name?.zh,
        (p.fitment || []).join(" "),
        Object.values(p.specs || {}).join(" ")
      ]
        .join(" ")
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function renderProducts() {
  const items = getFilteredProducts();
  const hasFilter =
    state.brand !== "ALL" ||
    state.category !== "all" ||
    state.make !== "all" ||
    state.model !== "all" ||
    state.search.trim().length > 0;

  if (hasFilter) {
    el.activeFilterBar.hidden = false;
    el.activeFilterSummary.textContent = `${t("showing_prefix")} ${items.length} ${t("showing_suffix")}`;
  } else {
    el.activeFilterBar.hidden = true;
  }

  if (items.length === 0) {
    el.productGrid.innerHTML = "";
    el.emptyCatalog.hidden = false;
    return;
  }

  el.emptyCatalog.hidden = true;
  const regionCfg = getCurrentRegionCfg();
  const isMobile = document.documentElement.classList.contains("is-mobile-device");
  const displayItems = isMobile && !hasFilter ? items.slice(0, 6) : items;
  el.productGrid.innerHTML = displayItems
    .map((p) => {
      const title = (p.name && (p.name[state.lang] || p.name.en)) || p.id;
      const bCls = p.isCollab ? "collab" : p.brand === "MUTAKIN" ? "mutakin" : "ataka";
      const bLbl = p.isCollab ? "ATAKA × MUTAKIN" : p.brand === "MUTAKIN" ? "MUTAKIN" : "ATAKA RACING";
      const fits = (p.fitment || [])
        .slice(0, 3)
        .map((f) => `<span class="fit-tag">${f}</span>`)
        .join("");
      const priceText = p.price ? window.formatPriceRange(p.price, regionCfg, p) : "";

      return `
        <article class="product-card ${p.brand === "MUTAKIN" ? "is-mutakin" : ""}" data-pid="${p.id}" tabindex="0" role="button">
          <div class="p-thumb ${p.isPoster ? "is-poster" : ""}">
            <span class="p-brand ${bCls}">${bLbl}</span>
            <img src="${p.img}" alt="${title}" loading="lazy" onerror="this.onerror=null;this.src='${p.fallback || "assets/ataka-engine.jpg"}';" />
            <span class="p-badge">${p.badge || ""}</span>
          </div>
          <div class="p-info">
            <span class="p-cat">${getCatLabel(p.category)}</span>
            <h3 class="p-name">${title}</h3>
            <div class="p-fits">${fits}</div>
            <div class="p-cta" style="display:flex;justify-content:space-between;align-items:center;">
              <strong style="font-size:0.9rem;color:#0f172a;">${priceText}</strong>
              <span>${t("view_specs")}</span>
            </div>
          </div>
        </article>`;
    })
    .join("");
}

function syncFilterUI() {
  el.brandTabs.forEach((b) => b.classList.toggle("active", b.dataset.brand === state.brand));
  el.catPills.forEach((c) => c.classList.toggle("active", c.dataset.cat === state.category));
  el.makeBtns.forEach((m) => m.classList.toggle("active", m.dataset.make === state.make));
  el.modelPills.forEach((mp) => {
    const visible = state.make === "all" || mp.dataset.make === "all" || mp.dataset.make === state.make;
    mp.hidden = !visible;
    mp.classList.toggle("active", mp.dataset.model === state.model);
  });
}

function resetFilters() {
  state.brand = "ALL";
  state.category = "all";
  state.make = "all";
  state.model = "all";
  state.search = "";
  el.searchInput.value = "";
  syncFilterUI();
  renderProducts();
}

function applyLanguage(lang) {
  state.lang = I18N[lang] ? lang : "en";
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : state.lang;

  document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === state.lang));
  document.querySelectorAll("[data-i18n]").forEach((n) => {
    const v = t(n.dataset.i18n);
    if (v.includes("<br")) n.innerHTML = v;
    else n.textContent = v;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((n) => {
    n.placeholder = t(n.dataset.i18nPlaceholder);
  });

  renderAllDynamic();
}

function renderAllDynamic() {
  renderHero();
  renderProducts();
  renderChampionsAndTrack();
  renderAmbassadors();
  renderFAQs();
  applyGlobalSettings();
}

/* ==========================================================================
   Modal & Lightbox
   ========================================================================== */
function openProductModal(pid) {
  const p = (CMS.products || []).find((x) => x.id === pid);
  if (!p) return;

  const title = (p.name && (p.name[state.lang] || p.name.en)) || p.id;
  const desc = (p.desc && (p.desc[state.lang] || p.desc.en)) || "";
  const bCls = p.isCollab ? "collab" : p.brand === "MUTAKIN" ? "mutakin" : "ataka";
  const bLbl = p.isCollab ? "ATAKA × MUTAKIN" : p.brand === "MUTAKIN" ? "MUTAKIN" : "ATAKA RACING";

  el.modalMainImg.src = p.img;
  el.modalMainImg.alt = title;
  el.modalMainImg.onerror = function () {
    this.onerror = null;
    this.src = p.fallback || "assets/ataka-engine.jpg";
  };

  const gallery = p.gallery && p.gallery.length ? p.gallery : [p.img];
  el.modalThumbs.innerHTML =
    gallery.length > 1
      ? gallery
          .map(
            (src, i) =>
              `<button class="mthumb ${i === 0 ? "active" : ""}" data-src="${src}"><img src="${src}" alt="" /></button>`
          )
          .join("")
      : "";

  el.modalBadges.innerHTML = `
    <span class="p-brand ${bCls}" style="position:static;">${bLbl}</span>
    <span class="fit-tag">${getCatLabel(p.category)}</span>
    <span class="fit-tag">${p.badge || ""}</span>
  `;
  const regionCfg = getCurrentRegionCfg();
  el.modalTitle.textContent = title;
  el.modalSku.textContent = p.price
    ? `${window.formatLocalPrice(p.price, regionCfg, p)} ${regionCfg.currency}`
    : "";
  el.modalDesc.textContent = desc;

  el.modalSpecs.innerHTML = Object.entries(p.specs || {})
    .map(([k, v]) => `<div class="spec-item"><span>${k}</span><strong>${v}</strong></div>`)
    .join("");
  el.modalFitment.innerHTML = (p.fitment || []).map((f) => `<span class="fit-tag">${f}</span>`).join("");

  const links = window.getRegionStoreLinks(CMS, state.region, p);
  el.modalBuyTk.href = links.tiktokUrl;
  el.modalBuySp.href = links.shopeeUrl;
  el.modalAskWa.href = links.whatsappUrl;

  el.modal.classList.add("open");
  el.modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  el.modal.classList.remove("open");
  el.modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function openLightbox(src, caption = "") {
  el.lightboxImg.src = src;
  el.lightboxCaption.textContent = caption;
  el.lightbox.classList.add("open");
  el.lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  el.lightbox.classList.remove("open");
  el.lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

/* ==========================================================================
   Init & Event Wiring
   ========================================================================== */
async function init() {
  // Detect mobile vs desktop device mode
  window.applyDeviceModeClass();
  window.addEventListener("resize", () => {
    const prev = document.documentElement.classList.contains("is-mobile-device");
    const curr = window.applyDeviceModeClass();
    if (prev !== curr) renderProducts();
  });

  // Apple-style frosted glass header on scroll
  const headerEl = document.getElementById("siteHeader");
  const syncHeaderGlass = () => {
    if (headerEl) headerEl.classList.toggle("scrolled", window.scrollY > 28);
  };
  window.addEventListener("scroll", syncHeaderGlass, { passive: true });
  syncHeaderGlass();

  // Mobile Nav
  el.mobileMenuBtn.addEventListener("click", () => {
    const open = el.mainNav.classList.toggle("open");
    el.mobileMenuBtn.setAttribute("aria-expanded", String(open));
  });
  el.mainNav.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      el.mainNav.classList.remove("open");
      el.mobileMenuBtn.setAttribute("aria-expanded", "false");
    })
  );

  // Header search quick jump
  el.headerSearchBtn.addEventListener("click", () => {
    document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => el.searchInput.focus(), 420);
  });

  // Language switcher
  document.querySelectorAll(".lang-btn").forEach((b) =>
    b.addEventListener("click", () => {
      window.setManualLang(b.dataset.lang);
      applyLanguage(b.dataset.lang);
    })
  );

  // Hero controls
  el.heroDots.addEventListener("click", (e) => {
    const dot = e.target.closest(".hero-dot");
    if (!dot) return;
    goToSlide(Number(dot.dataset.goto));
    startCarousel();
  });
  el.heroPrev.addEventListener("click", () => {
    goToSlide(state.slide - 1);
    startCarousel();
  });
  el.heroNext.addEventListener("click", () => {
    goToSlide(state.slide + 1);
    startCarousel();
  });

  // Bento Category Tiles & Footer Category Links
  document.querySelectorAll("[data-cat-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.category = btn.dataset.catJump;
      state.brand = "ALL";
      syncFilterUI();
      renderProducts();
      document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
    });
  });

  document.getElementById("viewAllCatsBtn").addEventListener("click", resetFilters);

  // Dual-Brand Jump CTAs
  document.querySelectorAll("[data-brand-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.brand = btn.dataset.brandJump;
      state.category = "all";
      state.make = "all";
      state.model = "all";
      syncFilterUI();
      renderProducts();
      document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
    });
  });

  // Parts Finder Make Logos (Yamaha / Honda)
  el.makeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.make = btn.dataset.make;
      state.model = "all";
      syncFilterUI();
      renderProducts();
    });
  });

  // Parts Finder Model Pills
  el.modelPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      state.model = pill.dataset.model;
      syncFilterUI();
      renderProducts();
      document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
    });
  });

  // Catalog filters
  el.brandTabs.forEach((b) =>
    b.addEventListener("click", () => {
      state.brand = b.dataset.brand;
      syncFilterUI();
      renderProducts();
    })
  );
  el.catPills.forEach((c) =>
    c.addEventListener("click", () => {
      state.category = c.dataset.cat;
      syncFilterUI();
      renderProducts();
    })
  );
  el.searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderProducts();
  });
  el.resetFiltersBtn.addEventListener("click", resetFilters);
  el.emptyResetBtn.addEventListener("click", resetFilters);

  // Product card click -> Dedicated Product Detail Page (product.html?id=...)
  el.productGrid.addEventListener("click", (e) => {
    const card = e.target.closest(".product-card");
    if (card) location.href = `product.html?id=${encodeURIComponent(card.dataset.pid)}`;
  });
  el.productGrid.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const card = e.target.closest(".product-card");
      if (card) {
        e.preventDefault();
        location.href = `product.html?id=${encodeURIComponent(card.dataset.pid)}`;
      }
    }
  });

  // Craftsmanship swatches
  el.craftSwatches.forEach((btn) => {
    btn.addEventListener("click", () => {
      el.craftSwatches.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      el.craftMainImg.style.opacity = "0.2";
      setTimeout(() => {
        el.craftMainImg.src = btn.dataset.src;
        el.craftMainImg.style.opacity = "1";
      }, 140);
    });
  });

  // FAQ Accordion delegation
  el.faqList.addEventListener("click", (e) => {
    const q = e.target.closest(".faq-q");
    if (!q) return;
    const item = q.parentElement;
    const open = item.classList.toggle("open");
    q.setAttribute("aria-expanded", String(open));
  });

  // Modal & Lightbox events
  el.modalThumbs.addEventListener("click", (e) => {
    const btn = e.target.closest(".mthumb");
    if (!btn) return;
    el.modalThumbs.querySelectorAll(".mthumb").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    el.modalMainImg.src = btn.dataset.src;
  });
  el.modalCloseBtn.addEventListener("click", closeModal);
  el.modal.addEventListener("click", (e) => {
    if (e.target === el.modal) closeModal();
  });

  document.body.addEventListener("click", (e) => {
    const lb = e.target.closest("[data-lightbox]");
    if (lb) openLightbox(lb.dataset.lightbox, lb.dataset.caption || "");
  });
  el.lightboxClose.addEventListener("click", closeLightbox);
  el.lightbox.addEventListener("click", (e) => {
    if (e.target === el.lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      closeLightbox();
    }
  });

  // Live cross-tab localStorage sync
  window.addEventListener("storage", (e) => {
    if (e.key === window.CMS_STORAGE_KEY) {
      CMS = window.loadCMSDataSync();
      renderAllDynamic();
    }
  });

  // Hydrate immediately with sync data, then fetch live Python Backend API + IP region if online
  applyLanguage("en");
  startCarousel();

  CMS = await window.loadCMSDataAsync();
  const regInfo = await window.detectRegionAsync(CMS);
  state.region = regInfo.regionCode;
  const autoLang = window.resolveLangForRegion(regInfo.regionCode, regInfo.source);
  applyLanguage(autoLang);
}

document.addEventListener("DOMContentLoaded", init);
