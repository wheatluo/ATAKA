/* ==========================================================================
   ATAKA RACING × MUTAKIN — Shared Controller for racing.html & support.html
   ========================================================================== */

const CH_I18N = {
  en: {
    nav_home: "HOME",
    nav_finder: "FINDER",
    nav_products: "PRODUCTS",
    nav_racing: "RACING",
    nav_support: "SUPPORT",
    nav_stores: "STORES",
    mb_finder: "BIKES",
    mb_racing: "RACING",
    race_h1: "CHAMPIONSHIP HERITAGE & MOTO SHOWS",
    race_sub: "Track-validated across Malaysia, Thailand, Indonesia & the Philippines — national drag records, TSR Championship podiums, Buriram Chang International Circuit, and official international exhibitions.",
    champ_kicker: "NATIONAL RECORDS & FACTORY TEAMS",
    champ_title: "ASEAN CHAMPIONSHIP WALL",
    track_kicker: "ON-TRACK PRESENCE · TSR & NGO SERIES",
    track_title: "PODIUMS, STARTING GRIDS & TRACKSIDE FLAGS",
    expo_kicker: "LIVE EXHIBITION GALLERY",
    expo_title: "MOTO SHOWS & BRAND AMBASSADORS",
    sup_h1: "GENUINE VERIFICATION & RIDER SUPPORT",
    sup_sub: "How to identify authentic ATAKA RACING & MUTAKIN CNC hardware, 4V Superhead bore-to-valve sizing reference, technical FAQs, and verified regional flagship stores.",
    auth_kicker: "ANTI-COUNTERFEIT CHECKLIST",
    auth_title: "3 WAYS TO VERIFY 100% GENUINE PARTS",
    auth_1_t: "1. Precision Laser-Etched CNC Branding",
    auth_1_d: "Every genuine ATAKA & MUTAKIN CNC billet cap, shock body, and rim features crisp, permanent laser-etched markings — never blurry ink or crooked stickers.",
    auth_2_t: "2. Holographic Security Seal & Spec Print",
    auth_2_d: "Check for the iridescent holographic authenticity badge and clear spring-rate / size markings (such as 1200 LBS/IN) directly on the hardware.",
    auth_3_t: "3. Official Retail Box & Verified Flagships",
    auth_3_d: "Shipped in official ATAKA RACING / MUTAKIN color boxes with matching spanner wrenches, bearings, or bushings. Always purchase from our verified regional flagship links below.",
    size_kicker: "ENGINE BUILDER QUICK CHART",
    size_title: "ATAKA 4V SUPERHEAD VALVE & BORE MATCHING",
    sz_col1: "Cylinder Block Bore",
    sz_col2: "Recommended 4V Valve Size",
    sz_col3: "Suggested Throttle Body",
    sz_col4: "Ideal Use",
    sz_use1: "Daily Street & Touring",
    sz_use2: "Fast Street / Track Day",
    sz_use3: "Big-Bore Drag & Circuit Spec",
    faq_kicker: "RIDER SUPPORT",
    faq_title: "FREQUENTLY ASKED QUESTIONS",
    store_kicker: "OFFICIAL DIRECT STORES",
    store_title: "SHOP AUTHENTIC PARTS ACROSS SOUTHEAST ASIA",
    st_tk_t: "TikTok Shop Flagship",
    st_tk_d: "550+ live products, track clips & official bundles",
    st_sp_t: "Shopee Official Store",
    st_sp_d: "Express shipping across MY, TH, ID & PH",
    st_lz_t: "Lazada Official Mall",
    st_lz_d: "100% genuine warranty & buyer protection",
    st_wa_t: "WhatsApp Tech Desk",
    st_wa_d: "Ask about valve/block sizing & bike fitment",
    about_h1: "ENGINEERED TO WIN. CRAFTED TO LAST.",
    about_sub: "ATAKA RACING and MUTAKIN Genuine Parts unite race-proven powertrain engineering with precision CNC chassis craft — built for dedicated riders, street builders, and championship teams worldwide.",
    about_story_kicker: "DUAL-BRAND HERITAGE",
    about_story_title: "TWO SPECIALIZED BRANDS, ONE ENGINEERING STANDARD",
    about_ataka_t: "ATAKA RACING — Power, Cooling & Control",
    about_ataka_d: "Dedicated to high-output engine architecture, thermal management, programmable ignition, and adjustable nitrogen suspension. Every cylinder head, valve set, radiator, and monoshock is refined through continuous dyno and track validation.",
    about_mutakin_t: "MUTAKIN — CNC Chassis, Wheels & Braking",
    about_mutakin_d: "Focused on lightweight rolling dynamics, confident stopping power, and unmistakable billet aesthetics — producing signature CNC alloy sport rims, 3D front forks, extended swingarms, floating brake discs, and precision steering dampers.",
    about_phil_kicker: "BRAND PHILOSOPHY",
    about_phil_title: "WHAT DRIVES EVERY COMPONENT WE BUILD",
    about_p1_t: "Track-Validated Engineering",
    about_p1_d: "Before a part reaches everyday riders, it proves its durability under real race heat, high-RPM vibration, and repeated hard braking across regional drag and circuit events.",
    about_p2_t: "Precision Materials & Tolerance",
    about_p2_d: "We machine with aerospace-grade 6061-T6 and 7075 aluminum alloys, 21-4N heat-resistant valve steel, and laser-etched CNC finishes so every bolt-on fitment feels factory solid.",
    about_p3_t: "Built for Real Riders",
    about_p3_d: "From daily commuters seeking cleaner cooling and smoother suspension to custom builders chasing sharper handling, we design honest hardware backed by clear technical guidance.",
    about_std_kicker: "MANUFACTURING & QC STANDARDS",
    about_std_title: "PRECISION YOU CAN VERIFY UP CLOSE",
    about_kpi_1: "Own-Brand Parts",
    about_kpi_2: "Active Regions",
    about_kpi_3: "Proven Drag Record",
    about_kpi_4: "Laser-Etched Authentic",
    about_qc_1: "Diamond-Cut CNC Finish",
    about_qc_2: "Calibrated Rebound Control",
    about_qc_3: "Security Seal & Spec Print",
    about_qc_4: "Pressurized N₂ Architecture",
    about_cta_products: "EXPLORE PRODUCTS →",
    about_cta_racing: "RACING HERITAGE",
    about_cta_contact: "CONTACT US",
    contact_h1: "CONTACT ATAKA × MUTAKIN",
    contact_sub: "Have a question about specifications, part fitment, or your order on our official stores? Leave us a message and our support team will get back to you promptly.",
    contact_form_kicker: "ONLINE MESSAGE",
    contact_form_title: "SEND US A MESSAGE",
    cf_name_lbl: "Full Name *",
    cf_name_ph: "Your name",
    cf_email_lbl: "Email Address *",
    cf_email_ph: "you@example.com",
    cf_phone_lbl: "Phone / WhatsApp *",
    cf_phone_ph: "+66 / +62 / +63 / +84 / +55 ...",
    cf_topic_lbl: "Inquiry Topic",
    cf_topic_fitment: "Part Fitment & Specs",
    cf_topic_order: "Official Store Order Help",
    cf_topic_product: "Product Information",
    cf_topic_other: "Other Question",
    cf_msg_lbl: "Message *",
    cf_msg_ph: "Tell us your motorcycle model, year, and the part you are asking about...",
    cf_submit: "SEND MESSAGE",
    cf_sending: "SENDING...",
    cf_ok_prefix: "Thank you! Your message has been received (Ref:",
    cf_err_generic: "Failed to submit message. Please check all required fields and try again.",
    ci_kicker: "SUPPORT DESK",
    ci_title: "HOW WE CAN HELP",
    ci_desc: "Our product specialists respond directly to rider questions covering specifications, installation tips, and official store verification.",
    ci_1_t: "⏱ Typical Response Time",
    ci_1_d: "Within 1 business day (Monday – Saturday).",
    ci_2_t: "🏍 Include Bike Details",
    ci_2_d: "Share your exact bike model and part name so we can confirm compatibility faster.",
    ci_3_t: "🛡 Genuine Official Channels",
    ci_3_d: "Purchase directly from the verified regional stores listed below.",
    ci_btn_stores: "VIEW OFFICIAL STORES",
    footer_rights: "All rights reserved."
  },
  zh: {
    nav_home: "首页",
    nav_finder: "车型匹配",
    nav_products: "产品中心",
    nav_racing: "赛事摩展",
    nav_support: "防伪支持",
    nav_stores: "官方店铺",
    mb_finder: "车型",
    mb_racing: "赛事",
    race_h1: "东南亚赛事冠军与国际摩展频道",
    race_sub: "直击马来西亚 6.76 秒国家直线加速纪录、菲律宾 TSR/NGO 冠军车队、泰国武里南国际赛车场实战与国际摩展品牌展台风采。",
    champ_kicker: "国家纪录与冠军车队",
    champ_title: "东南亚赛事冠军荣誉墙",
    track_kicker: "赛场实录 · TSR 锦标赛 & NGO 联赛",
    track_title: "领奖台、发车格与赛道刀旗实拍",
    expo_kicker: "国际展会风采",
    expo_title: "国际摩展与品牌大使大片",
    sup_h1: "正品防伪鉴真与改装选型支持",
    sup_sub: "ATAKA RACING 与 MUTAKIN 官方正品辨别方法、四气门大缸头气门与缸径选型参考表、常见问题及各国官方旗舰店入口。",
    auth_kicker: "官方防伪鉴真指南",
    auth_title: "3 步快速辨别 100% 原厂正品",
    auth_1_t: "1. 精密 CNC 激光镭雕品牌标识",
    auth_1_d: "正品 CNC 铝合金顶盖、减震缸体与轮毂均采用清晰持久的激光镭雕 Logo，绝非模糊油墨印字或劣质贴纸。",
    auth_2_t: "2. 炫彩防伪贴标与清晰规格印字",
    auth_2_d: "认准产品本体上的炫彩防伪贴标及清晰弹簧磅数/规格印字（如 1200 LBS/IN）。",
    auth_3_t: "3. 专属彩盒包装与官方直营渠道",
    auth_3_d: "配备 ATAKA / MUTAKIN 专属彩盒及配套调节扳手、轴承或衬套；请认准下方本国官方认证旗舰店下单。",
    size_kicker: "动力改装速查表",
    size_title: "ATAKA 四气门大缸头缸径与气门匹配参考",
    sz_col1: "改装缸体缸径",
    sz_col2: "推荐四气门尺寸",
    sz_col3: "建议搭配节气门",
    sz_col4: "适用骑行场景",
    sz_use1: "日常街道代步 / 摩旅",
    sz_use2: "进阶街道 / 赛道日",
    sz_use3: "大排量直线加速 / 专业赛事",
    faq_kicker: "车友常见疑问",
    faq_title: "常见问题解答 (FAQ)",
    store_kicker: "官方认证直营店",
    store_title: "前往东南亚官方旗舰店选购正品",
    st_tk_t: "TikTok Shop 官方旗舰店",
    st_tk_d: "550+ 在售自有品牌改件与赛道实拍",
    st_sp_t: "Shopee 官方旗舰店",
    st_sp_d: "马/泰/印尼/菲本地仓极速直发",
    st_lz_t: "Lazada 官方商城",
    st_lz_d: "100% 原厂正品与平台售后保障",
    st_wa_t: "WhatsApp 技术咨询",
    st_wa_d: "咨询缸头气门匹配、轮毂与减震规格",
    about_h1: "为冠军而生，精工锻造持久性能",
    about_sub: "ATAKA RACING 与 MUTAKIN 原厂性能件将赛道验证的动力技术与精密 CNC 底盘工艺合二为一，专为全球摩托玩家与冠军车队打造。",
    about_story_kicker: "双品牌传承",
    about_story_title: "两大专业品牌，同一套严苛工程标准",
    about_ataka_t: "ATAKA RACING — 动力、散热与电控减震",
    about_ataka_d: "专注高输出引擎动力、高效热管理、可调点火曲线及氮气可调减震系统。每一套缸头、气门、水箱与中置减震均经过马力机与真实赛道持续验证。",
    about_mutakin_t: "MUTAKIN — CNC 轮毂、前叉与底盘制动",
    about_mutakin_d: "专注轻量化操控、线性制动与精致 CNC 质感——涵盖 511/X5/525/801 运动轮毂、3D 精密前叉、加长平叉、浮动刹车盘及转向阻尼器。",
    about_phil_kicker: "品牌理念",
    about_phil_title: "驱动每一件产品的三大核心信念",
    about_p1_t: "真实赛道验证",
    about_p1_d: "每一款改件在面向日常车友之前，均在东南亚直线加速与场地赛高温高压环境下完成耐久性验证。",
    about_p2_t: "精密材质与公差",
    about_p2_d: "甄选航空级 6061-T6 与 7075 铝合金、21-4N 耐热气门钢材与激光镭雕工艺，实现原位直装级严丝合缝。",
    about_p3_t: "为真实骑行而生",
    about_p3_d: "无论是日常通勤提升散热与舒适度，还是改装玩家追求锐利操控，我们都以扎实硬件和清晰技术指引相伴。",
    about_std_kicker: "制造与品控标准",
    about_std_title: "经得起微距审视的 CNC 工艺",
    about_kpi_1: "自有品牌产品",
    about_kpi_2: "开放国家地区",
    about_kpi_3: "国家加速纪录",
    about_kpi_4: "激光镭雕正品",
    about_qc_1: "钻石切面 CNC 工艺",
    about_qc_2: "精准回弹阻尼调节",
    about_qc_3: "防伪标识与规格印字",
    about_qc_4: "高压氮气减震结构",
    about_cta_products: "浏览全部产品 →",
    about_cta_racing: "查看赛事荣耀",
    about_cta_contact: "联系我们",
    contact_h1: "联系 ATAKA × MUTAKIN",
    contact_sub: "对产品参数、车型适配或官方店铺订单有疑问？请填写下方表单，我们的支持团队会尽快与您取得联系。",
    contact_form_kicker: "在线留言",
    contact_form_title: "给我们留言",
    cf_name_lbl: "您的姓名 *",
    cf_name_ph: "请输入姓名",
    cf_email_lbl: "电子邮箱 *",
    cf_email_ph: "example@email.com",
    cf_phone_lbl: "电话 / WhatsApp *",
    cf_phone_ph: "请输入联系电话或 WhatsApp",
    cf_topic_lbl: "咨询主题",
    cf_topic_fitment: "配件适配与参数咨询",
    cf_topic_order: "官方店铺订单协助",
    cf_topic_product: "产品信息咨询",
    cf_topic_other: "其他问题",
    cf_msg_lbl: "留言内容 *",
    cf_msg_ph: "请说明您的摩托车型号、年份以及想咨询的配件名称...",
    cf_submit: "提交留言",
    cf_sending: "正在提交...",
    cf_ok_prefix: "感谢留言！我们已收到您的信息（编号：",
    cf_err_generic: "提交失败，请检查必填项后重试。",
    ci_kicker: "官方客服支持",
    ci_title: "我们可以为您提供的帮助",
    ci_desc: "我们的产品技术顾问直接解答规格选型、安装注意事项及官方直营店铺核验等相关问题。",
    ci_1_t: "⏱ 预计回复时间",
    ci_1_d: "1 个工作日内回复（周一至周六）。",
    ci_2_t: "🏍 建议备注车辆信息",
    ci_2_d: "提供具体车型与配件名称，便于我们更快为您确认适配细节。",
    ci_3_t: "🛡 认准官方直营渠道",
    ci_3_d: "请通过下方公布的本国官方店铺购买正品。",
    ci_btn_stores: "查看官方直营店",
    footer_rights: "保留所有权利。"
  },
  id: {
    nav_home: "BERANDA",
    nav_finder: "MOTOR",
    nav_products: "PRODUK",
    nav_racing: "BALAP",
    nav_support: "BANTUAN",
    nav_stores: "TOKO",
    mb_finder: "MOTOR",
    mb_racing: "BALAP",
    race_h1: "PRESTASI BALAP & PAMERAN MOTO SHOW",
    race_sub: "Teruji di lintasan Malaysia, Thailand, Indonesia & Filipina — rekor drag nasional, podium TSR, Sirkuit Buriram & pameran resmi.",
    champ_kicker: "REKOR NASIONAL & TIM PABRIKAN",
    champ_title: "DINDING JUARA ASEAN",
    track_kicker: "AKSI LINTASAN · TSR & NGO",
    track_title: "PODIUM, STARTING GRID & BENDERA SIRKUIT",
    expo_kicker: "GALERI PAMERAN",
    expo_title: "MOTO SHOW & BRAND AMBASSADOR",
    sup_h1: "CEK KEASLIAN & PANDUAN TEKNIS",
    sup_sub: "Cara mengenali produk asli ATAKA & MUTAKIN, tabel ukuran klep Superhead 4V, FAQ & tautan toko resmi regional.",
    auth_kicker: "PANDUAN ANTI-PALSU",
    auth_title: "3 CARA CEK PRODUK 100% ASLI",
    auth_1_t: "1. Ukiran Laser CNC Presisi",
    auth_1_d: "Logo ATAKA & MUTAKIN diukir laser permanen dan tajam pada setiap komponen CNC.",
    auth_2_t: "2. Stiker Hologram & Cetak Spesifikasi",
    auth_2_d: "Periksa segel hologram keaslian dan cetak ukuran/spring rate (1200 LBS/IN) yang jelas.",
    auth_3_t: "3. Kemasan Boks Resmi & Toko Terverifikasi",
    auth_3_d: "Dikemas dalam boks resmi lengkap kunci setelan/bearing. Selalu beli melalui toko resmi di bawah.",
    size_kicker: "PANDUAN BORE-UP",
    size_title: "PANDUAN UKURAN KLEP SUPERHEAD 4V ATAKA",
    sz_col1: "Ukuran Blok Bore",
    sz_col2: "Ukuran Klep 4V Disarankan",
    sz_col3: "Throttle Body",
    sz_col4: "Penggunaan Ideal",
    sz_use1: "Harian & Touring",
    sz_use2: "Street Racing / Track Day",
    sz_use3: "Drag & Balap Kompetisi",
    faq_kicker: "BANTUAN PENGENDARA",
    faq_title: "PERTANYAAN UMUM (FAQ)",
    store_kicker: "TOKO RESMI LANGSUNG",
    store_title: "BELI PRODUK ASLI DI ASIA TENGGARA",
    st_tk_t: "TikTok Shop Resmi",
    st_tk_d: "550+ produk aktif & video pemasangan",
    st_sp_t: "Shopee Official Store",
    st_sp_d: "Pengiriman cepat MY, TH, ID & PH",
    st_lz_t: "Lazada Official Mall",
    st_lz_d: "Jaminan asli 100% & perlindungan pembeli",
    st_wa_t: "WhatsApp Teknis",
    st_wa_d: "Tanya ukuran klep, blok & kesesuaian motor",
    about_h1: "DIRANCANG UNTUK MENANG. DIBUAT TAHAN LAMA.",
    about_sub: "ATAKA RACING dan MUTAKIN menyatukan rekayasa mesin balap dengan presisi sasis CNC untuk pengendara dan tim juara.",
    about_story_kicker: "WARISAN DUA MEREK",
    about_story_title: "DUA MEREK SPESIALIS, SATU STANDAR TEKNIK",
    about_ataka_t: "ATAKA RACING — Tenaga, Pendinginan & Kontrol",
    about_ataka_d: "Berfokus pada blok/head 4V, radiator balap, CDI terprogram, dan monoshock nitrogen.",
    about_mutakin_t: "MUTAKIN — Velg CNC, Fork & Pengereman",
    about_mutakin_d: "Menghadirkan velg sport CNC ringan, fork depan 3D, swingarm, cakram floating, dan stabilizer setang.",
    about_phil_kicker: "FILOSOFI MEREK",
    about_phil_title: "TIGA PILAR SETIAP PRODUK KAMI",
    about_p1_t: "Teruji di Lintasan",
    about_p1_d: "Setiap komponen melewati pengujian panas dan getaran balap nyata sebelum dipasarkan.",
    about_p2_t: "Material Presisi",
    about_p2_d: "Aluminium 6061-T6 / 7075 dan baja klep 21-4N dengan ukiran laser CNC.",
    about_p3_t: "Untuk Pengendara Nyata",
    about_p3_d: "Dari harian hingga modifikasi performa dengan dukungan teknis jelas.",
    about_std_kicker: "STANDAR KUALITAS",
    about_std_title: "PRESISI YANG DAPAT ANDA LIHAT DEKAT",
    about_kpi_1: "Produk Resmi",
    about_kpi_2: "Wilayah Aktif",
    about_kpi_3: "Rekor Drag",
    about_kpi_4: "Ukiran Laser Asli",
    about_qc_1: "Finishing CNC Diamond-Cut",
    about_qc_2: "Setelan Rebound Presisi",
    about_qc_3: "Segel Hologram & Spesifikasi",
    about_qc_4: "Struktur Nitrogen N₂",
    about_cta_products: "LIHAT PRODUK →",
    about_cta_racing: "PRESTASI BALAP",
    about_cta_contact: "HUBUNGI KAMI",
    contact_h1: "HUBUNGI ATAKA × MUTAKIN",
    contact_sub: "Ada pertanyaan tentang spesifikasi, kecocokan motor, atau pesanan di toko resmi? Kirim pesan kepada kami.",
    contact_form_kicker: "PESAN ONLINE",
    contact_form_title: "KIRIM PESAN",
    cf_name_lbl: "Nama Lengkap *",
    cf_name_ph: "Nama Anda",
    cf_email_lbl: "Email *",
    cf_email_ph: "email@contoh.com",
    cf_phone_lbl: "Telepon / WhatsApp *",
    cf_phone_ph: "+62 ...",
    cf_topic_lbl: "Topik",
    cf_topic_fitment: "Kecocokan & Spesifikasi",
    cf_topic_order: "Bantuan Pesanan Toko Resmi",
    cf_topic_product: "Informasi Produk",
    cf_topic_other: "Lainnya",
    cf_msg_lbl: "Pesan *",
    cf_msg_ph: "Sebutkan model motor, tahun, dan produk yang ingin ditanyakan...",
    cf_submit: "KIRIM PESAN",
    cf_sending: "MENGIRIM...",
    cf_ok_prefix: "Terima kasih! Pesan Anda telah kami terima (Ref:",
    cf_err_generic: "Gagal mengirim pesan. Periksa semua kolom wajib.",
    ci_kicker: "LAYANAN DUKUNGAN",
    ci_title: "CARA KAMI MEMBANTU",
    ci_desc: "Tim produk kami siap menjawab pertanyaan teknis, pemasangan, dan informasi toko resmi.",
    ci_1_t: "⏱ Waktu Respons",
    ci_1_d: "Dalam 1 hari kerja (Senin – Sabtu).",
    ci_2_t: "🏍 Sertakan Detail Motor",
    ci_2_d: "Sebutkan tipe motor dan nama part agar konfirmasi lebih cepat.",
    ci_3_t: "🛡 Toko Resmi Terverifikasi",
    ci_3_d: "Selalu beli dari toko resmi regional di bawah ini.",
    ci_btn_stores: "LIHAT TOKO RESMI",
    footer_rights: "Hak cipta dilindungi."
  },
  my: {
    nav_home: "UTAMA",
    nav_finder: "MODEL",
    nav_products: "PRODUK",
    nav_racing: "LUMBA",
    nav_support: "SOKONGAN",
    nav_stores: "KEDAI",
    mb_finder: "MODEL",
    mb_racing: "LUMBA",
    race_h1: "WARISAN JUARA & EKSPO MOTOSIKAL",
    race_sub: "Terbukti di litar Malaysia, Thailand, Indonesia & Filipina — rekod drag kebangsaan 6.76s, podium TSR & pameran antarabangsa.",
    champ_kicker: "REKOD KEBANGSAAN & PASUKAN KILANG",
    champ_title: "DINDING JUARA ASEAN",
    track_kicker: "AKSI LITAR · TSR & NGO",
    track_title: "PODIUM, GRID PERMULAAN & BENDERA LITAR",
    expo_kicker: "GALERI EKSPO",
    expo_title: "EKSPO MOTO & DUTA JENAMA",
    sup_h1: "PENGESAHAN KETULENAN & SOKONGAN",
    sup_sub: "Cara mengenal pasti alat ganti tulen ATAKA & MUTAKIN, carta padanan saiz injap Superhead 4V, FAQ & kedai rasmi serantau.",
    auth_kicker: "SEMAKAN KETULENAN",
    auth_title: "3 CARA SAHKAN ALAT GANTI 100% TULEN",
    auth_1_t: "1. Ukiran Laser CNC Berketepatan Tinggi",
    auth_1_d: "Setiap komponen CNC tulen mempunyai ukiran laser tajam dan kekal.",
    auth_2_t: "2. Pelekat Hologram & Cetakan Spesifikasi",
    auth_2_d: "Pastikan terdapat pelekat hologram ketulenan serta cetakan kadar spring (1200 LBS/IN).",
    auth_3_t: "3. Kotak Rasmi & Kedai Flagship Disahkan",
    auth_3_d: "Didatangkan dalam kotak rasmi lengkap spanar/bearing. Beli hanya daripada saluran rasmi di bawah.",
    size_kicker: "CARTA PADANAN ENJIN",
    size_title: "PANDUAN SAIZ INJAP SUPERHEAD 4V ATAKA",
    sz_col1: "Saiz Blok Silinder",
    sz_col2: "Saiz Injap 4V Disyorkan",
    sz_col3: "Throttle Body",
    sz_col4: "Kegunaan Sesuai",
    sz_use1: "Harian & Touring",
    sz_use2: "Jalanan Pantas / Track Day",
    sz_use3: "Drag & Perlumbaan Litar",
    faq_kicker: "SOKONGAN PENUNGGANG",
    faq_title: "SOALAN LAZIM (FAQ)",
    store_kicker: "KEDAI RASMI LANGSUNG",
    store_title: "BELI ALAT GANTI TULEN DI ASIA TENGGARA",
    st_tk_t: "TikTok Shop Rasmi",
    st_tk_d: "550+ produk aktif & video litar",
    st_sp_t: "Kedai Rasmi Shopee",
    st_sp_d: "Penghantaran pantas MY, TH, ID & PH",
    st_lz_t: "Lazada Official Mall",
    st_lz_d: "Jaminan tulen 100% & perlindungan pembeli",
    st_wa_t: "Meja Teknikal WhatsApp",
    st_wa_d: "Tanya saiz injap, blok & keserasian",
    footer_rights: "Hak cipta terpelihara."
  },
  th: {
    nav_home: "หน้าแรก",
    nav_finder: "รุ่นรถ",
    nav_products: "สินค้า",
    nav_racing: "สนามแข่ง",
    nav_support: "ช่วยเหลือ",
    nav_stores: "ร้านค้า",
    mb_finder: "รุ่นรถ",
    mb_racing: "สนามแข่ง",
    race_h1: "แชมป์สนามแข่งอาเซียนและงานมอเตอร์โชว์",
    race_sub: "พิสูจน์สมรรถนะจริงในสนามแข่งไทย มาเลเซีย อินโดนีเซีย และฟิลิปปินส์ — สนามช้าง บุรีรัมย์, TSR, NGO และบูธแสดงสินค้าทางการ",
    champ_kicker: "สถิติระดับประเทศและทีมโรงงาน",
    champ_title: "ทำเนียบแชมป์อาเซียน",
    track_kicker: "ภาพจริงจากสนาม · TSR & NGO",
    track_title: "โพเดียม กริดสตาร์ท และธงแบรนด์รอบสนาม",
    expo_kicker: "แกลเลอรีนิทรรศการ",
    expo_title: "งานมอเตอร์โชว์และพรีเซนเตอร์",
    sup_h1: "วิธีเช็กของแท้และคู่มือเลือกสเปก",
    sup_sub: "วิธีสังเกตอะไหล่แท้ ATAKA & MUTAKIN ตารางจับคู่ขนาดลูกสูบ-วาล์วฝาสูบ 4V คำถามที่พบบ่อย และร้านค้าทางการ",
    auth_kicker: "คู่มือเช็กของแท้",
    auth_title: "3 วิธีสังเกตอะไหล่แท้ 100%",
    auth_1_t: "1. ยิงเลเซอร์โลโก้บนงาน CNC คมชัด",
    auth_1_d: "สินค้าแท้ทุกชิ้นยิงเลเซอร์โลโก้ ATAKA / MUTAKIN คมชัดถาวร ไม่ใช่สติกเกอร์ราคาถูก",
    auth_2_t: "2. สติกเกอร์โฮโลแกรมและสกรีนค่าสเปก",
    auth_2_d: "ตรวจสอบสติกเกอร์โฮโลแกรมกันปลอมและตัวเลขสเปก (เช่น 1200 LBS/IN) บนตัวสินค้า",
    auth_3_t: "3. กล่องแท้พร้อมอุปกรณ์และร้านค้าทางการ",
    auth_3_d: "มาพร้อมกล่องแท้ ประแจปรับ ลูกปืน หรือบูชครบชุด สั่งซื้อผ่านร้านค้าทางการด้านล่าง",
    size_kicker: "ตารางเทียบสเปกสำหรับช่าง",
    size_title: "ตารางจับคู่ขนาดเสื้อสูบและวาล์วฝาสูบ 4V ATAKA",
    sz_col1: "ขนาดลูกสูบ/เสื้อสูบ",
    sz_col2: "ขนาดวาล์ว 4V แนะนำ",
    sz_col3: "ขนาดเรือนลิ้นเร่ง",
    sz_col4: "ลักษณะการใช้งาน",
    sz_use1: "ใช้งานประจำวัน / ทัวร์ริ่ง",
    sz_use2: "สายซิ่งถนน / ลงสนามซ้อม",
    sz_use3: "แดร็ก / แข่งขันสนามจริง",
    faq_kicker: "ศูนย์ช่วยเหลือไบค์เกอร์",
    faq_title: "คำถามที่พบบ่อย (FAQ)",
    store_kicker: "ร้านค้าทางการออนไลน์",
    store_title: "สั่งซื้ออะไหล่แท้ทั่วเอเชียตะวันออกเฉียงใต้",
    st_tk_t: "TikTok Shop ทางการ",
    st_tk_d: "สินค้ากว่า 550 รายการและคลิปทดสอบจริง",
    st_sp_t: "Shopee Official Store",
    st_sp_d: "ส่งด่วนในไทย มาเลย์ อินโด และฟิลิปปินส์",
    st_lz_t: "Lazada Official Mall",
    st_lz_d: "รับประกันของแท้ 100% คุ้มครองผู้ซื้อ",
    st_wa_t: "ปรึกษาช่าง WhatsApp",
    st_wa_d: "สอบถามการจับคู่ลูกสูบ-วาล์วและรุ่นรถ",
    about_h1: "ออกแบบเพื่อชัยชนะ ผลิตให้ทนทานยาวนาน",
    about_sub: "ATAKA RACING และ MUTAKIN ผสานวิศวกรรมเครื่องยนต์จากสนามแข่งเข้ากับงาน CNC ช่วงล่างความละเอียดสูง",
    about_story_kicker: "เรื่องราวสองแบรนด์",
    about_story_title: "สองแบรนด์เฉพาะทาง หนึ่งมาตรฐานวิศวกรรม",
    about_ataka_t: "ATAKA RACING — พลังเครื่องยนต์ ระบบระบายความร้อน & โช้ค",
    about_ataka_d: "เชี่ยวชาญฝาสูบ 4V หม้อน้ำแต่ง กล่องไฟ CDI และโช้คแก๊สไนโตรเจนที่ผ่านการทดสอบในสนามจริง",
    about_mutakin_t: "MUTAKIN — ล้อแม็ก CNC ช่วงล่าง & เบรก",
    about_mutakin_d: "เน้นความเบา แข็งแรง และงาน CNC คมชัด เช่น ล้อแม็ก 511/X5/525/801 โช้คหน้า 3D สวิงอาร์ม และจานเบรกโฟลตติ้ง",
    about_phil_kicker: "ปรัชญาแบรนด์",
    about_phil_title: "หลักการเบื้องหลังอะไหล่ทุกชิ้น",
    about_p1_t: "พิสูจน์จริงในสนามแข่ง",
    about_p1_d: "ผ่านความร้อนและแรงสั่นสะเทือนจากการแข่งขันจริงก่อนส่งถึงมือผู้ใช้",
    about_p2_t: "วัสดุและค่าความคลาดเคลื่อนสูง",
    about_p2_d: "อลูมิเนียม 6061-T6 / 7075 และวาล์ว 21-4N พร้อมยิงเลเซอร์โลโก้ถาวร",
    about_p3_t: "ออกแบบเพื่อผู้ขี่จริง",
    about_p3_d: "ตอบโจทย์ทั้งรถใช้งานประจำวันและรถแต่งสมรรถนะสูง",
    about_std_kicker: "มาตรฐานการผลิต",
    about_std_title: "ความประณีตที่ตรวจสอบได้ใกล้ๆ",
    about_kpi_1: "สินค้าแบรนด์แท้",
    about_kpi_2: "ภูมิภาคที่เปิดขาย",
    about_kpi_3: "สถิติแดร็ก",
    about_kpi_4: "เลเซอร์แท้ทุกชิ้น",
    about_qc_1: "ผิว CNC คมชัด",
    about_qc_2: "ปรับรีบาวด์ละเอียด",
    about_qc_3: "สติกเกอร์กันปลอม",
    about_qc_4: "โครงสร้างแก๊สไนโตรเจน N₂",
    about_cta_products: "ดูสินค้าทั้งหมด →",
    about_cta_racing: "ทำเนียบสนามแข่ง",
    about_cta_contact: "ติดต่อเรา",
    contact_h1: "ติดต่อ ATAKA × MUTAKIN",
    contact_sub: "หากมีคำถามเรื่องสเปก การใส่รุ่นรถ หรือคำสั่งซื้อจากร้านค้าทางการ ส่งข้อความถึงเราได้เลย",
    contact_form_kicker: "ฝากข้อความออนไลน์",
    contact_form_title: "ส่งข้อความถึงเรา",
    cf_name_lbl: "ชื่อ-นามสกุล *",
    cf_name_ph: "กรอกชื่อของคุณ",
    cf_email_lbl: "อีเมล *",
    cf_email_ph: "you@example.com",
    cf_phone_lbl: "โทรศัพท์ / WhatsApp *",
    cf_phone_ph: "+66 ...",
    cf_topic_lbl: "หัวข้อ",
    cf_topic_fitment: "สอบถามรุ่นรถ & สเปก",
    cf_topic_order: "ช่วยเหลือคำสั่งซื้อร้านค้าทางการ",
    cf_topic_product: "ข้อมูลสินค้า",
    cf_topic_other: "อื่นๆ",
    cf_msg_lbl: "ข้อความ *",
    cf_msg_ph: "ระบุรุ่นรถ ปี และชื่ออะไหล่ที่ต้องการสอบถาม...",
    cf_submit: "ส่งข้อความ",
    cf_sending: "กำลังส่ง...",
    cf_ok_prefix: "ขอบคุณ! เราได้รับข้อความของคุณแล้ว (รหัส:",
    cf_err_generic: "ส่งไม่สำเร็จ กรุณาตรวจสอบข้อมูลให้ครบถ้วน",
    ci_kicker: "ทีมสนับสนุน",
    ci_title: "เราช่วยอะไรคุณได้บ้าง",
    ci_desc: "ทีมงานตอบคำถามด้านสเปก คำแนะนำการติดตั้ง และร้านค้าทางการโดยตรง",
    ci_1_t: "⏱ ระยะเวลาตอบกลับ",
    ci_1_d: "ภายใน 1 วันทำการ (จันทร์ – เสาร์)",
    ci_2_t: "🏍 ระบุรายละเอียดรถ",
    ci_2_d: "แจ้งรุ่นรถและชื่อสินค้าเพื่อความรวดเร็วในการตรวจสอบ",
    ci_3_t: "🛡 ช่องทางทางการแท้",
    ci_3_d: "สั่งซื้อผ่านร้านค้าทางการด้านล่างเท่านั้น",
    ci_btn_stores: "ดูร้านค้าทางการ",
    footer_rights: "สงวนลิขสิทธิ์"
  },
  vi: {
    nav_home: "TRANG CHỦ",
    nav_finder: "DÒNG XE",
    nav_products: "SẢN PHẨM",
    nav_racing: "ĐUA XE",
    nav_support: "HỖ TRỢ",
    nav_stores: "CỬA HÀNG",
    mb_finder: "XE",
    mb_racing: "ĐUA XE",
    race_h1: "THÀNH TÍCH ĐƯỜNG ĐUA & TRIỂN LÃM",
    race_sub: "Khẳng định trên các đường đua tại Thái Lan, Philippines, Indonesia và Việt Nam.",
    champ_kicker: "KỶ LỤC & ĐỘI ĐUA CHÍNH HÃNG",
    champ_title: "BẢNG VÀNG VÔ ĐỊCH ASEAN",
    track_kicker: "THỰC TẾ ĐƯỜNG ĐUA · TSR & NGO",
    track_title: "PODIUM, VẠCH XUẤT PHÁT & CỜ GIẢI ĐUA",
    expo_kicker: "THƯ VIỆN TRIỂN LÃM",
    expo_title: "MOTO SHOW & ĐẠI SỨ THƯƠNG HIỆU",
    sup_h1: "XÁC MINH CHÍNH HÃNG & HỖ TRỢ KỸ THUẬT",
    sup_sub: "Cách phân biệt hàng thật ATAKA & MUTAKIN, bảng chọn cỡ xupap đầu bò 4V, FAQ và cửa hàng chính hãng.",
    auth_kicker: "CHỐNG HÀNG GIẢ",
    auth_title: "3 BƯỚC NHẬN BIẾT HÀNG THẬT 100%",
    auth_1_t: "1. Khắc laser CNC sắc nét",
    auth_1_d: "Logo ATAKA & MUTAKIN được khắc laser vĩnh viễn trên mọi chi tiết CNC.",
    auth_2_t: "2. Tem hologram & thông số in rõ",
    auth_2_d: "Kiểm tra tem chống giả óng ánh và thông số (như 1200 LBS/IN).",
    auth_3_t: "3. Hộp chính hãng & đại lý xác thực",
    auth_3_d: "Đóng hộp chính hãng kèm dụng cụ. Chỉ mua tại kênh chính thức bên dưới.",
    size_kicker: "BẢNG TRA CỨU NHANH",
    size_title: "BẢNG CHỌN CỠ XUPAP ĐẦU BÒ 4V ATAKA",
    sz_col1: "Cỡ lòng (Bore)",
    sz_col2: "Cỡ xupap 4V khuyến nghị",
    sz_col3: "Họng xăng gợi ý",
    sz_col4: "Mục đích sử dụng",
    sz_use1: "Đi phố & Touring",
    sz_use2: "Chạy phố mạnh / Track Day",
    sz_use3: "Đua Drag & Sân đua",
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
    about_h1: "THIẾT KẾ ĐỂ CHIẾN THẮNG. BỀN BỈ THEO THỜI GIAN.",
    about_sub: "ATAKA RACING và MUTAKIN kết hợp công nghệ động cơ đường đua với độ chính xác CNC cho cộng đồng biker.",
    about_story_kicker: "HAI THƯƠNG HIỆU",
    about_story_title: "HAI DÒNG CHUYÊN BIỆT, MỘT TIÊU CHUẨN KỸ THUẬT",
    about_ataka_t: "ATAKA RACING — Động cơ, Tản nhiệt & Giảm xóc",
    about_ataka_d: "Chuyên đầu bò 4V, két nước, CDI lập trình và phuộc khí nitơ đã kiểm chứng trên đường đua.",
    about_mutakin_t: "MUTAKIN — Mâm CNC, Phuộc & Phanh",
    about_mutakin_d: "Mâm CNC nhẹ, phuộc trước 3D, gắp dài, đĩa phanh floating và trợ lực tay lái.",
    about_phil_kicker: "TRIẾT LÝ THƯƠNG HIỆU",
    about_phil_title: "GIÁ TRỊ CỐT LÕI TRONG TỪNG SẢN PHẨM",
    about_p1_t: "Kiểm chứng thực chiến",
    about_p1_d: "Độ bền được thử thách trong điều kiện nhiệt độ và vòng tua cao tại các giải đua.",
    about_p2_t: "Vật liệu chuẩn xác",
    about_p2_d: "Nhôm 6061-T6 / 7075, thép xupap 21-4N và khắc laser CNC sắc nét.",
    about_p3_t: "Vì người dùng thực tế",
    about_p3_d: "Từ xe đi phố hằng ngày đến xe độ hiệu năng cao đều có hỗ trợ kỹ thuật rõ ràng.",
    about_std_kicker: "TIÊU CHUẨN CHẤT LƯỢNG",
    about_std_title: "ĐỘ CHÍNH XÁC CÓ THỂ KIỂM CHỨNG",
    about_kpi_1: "Sản phẩm chính hãng",
    about_kpi_2: "Khu vực hoạt động",
    about_kpi_3: "Kỷ lục đường đua",
    about_kpi_4: "Khắc laser chính hãng",
    about_qc_1: "Bề mặt CNC sắc nét",
    about_qc_2: "Chỉnh hồi phuộc chính xác",
    about_qc_3: "Tem chống giả & thông số",
    about_qc_4: "Cấu trúc khí nitơ N₂",
    about_cta_products: "XEM SẢN PHẨM →",
    about_cta_racing: "ĐƯỜNG ĐUA",
    about_cta_contact: "LIÊN HỆ",
    contact_h1: "LIÊN HỆ ATAKA × MUTAKIN",
    contact_sub: "Bạn cần hỏi về thông số, đời xe tương thích hay đơn hàng trên cửa hàng chính hãng? Hãy gửi tin nhắn cho chúng tôi.",
    contact_form_kicker: "TIN NHẮN TRỰC TUYẾN",
    contact_form_title: "GỬI TIN NHẮN",
    cf_name_lbl: "Họ và tên *",
    cf_name_ph: "Nhập tên của bạn",
    cf_email_lbl: "Email *",
    cf_email_ph: "you@example.com",
    cf_phone_lbl: "Điện thoại / WhatsApp *",
    cf_phone_ph: "+84 ...",
    cf_topic_lbl: "Chủ đề",
    cf_topic_fitment: "Tương thích & Thông số",
    cf_topic_order: "Hỗ trợ đơn hàng cửa hàng chính hãng",
    cf_topic_product: "Thông tin sản phẩm",
    cf_topic_other: "Khác",
    cf_msg_lbl: "Nội dung *",
    cf_msg_ph: "Ghi rõ dòng xe, đời xe và phụ tùng bạn cần hỏi...",
    cf_submit: "GỬI TIN NHẮN",
    cf_sending: "ĐANG GỬI...",
    cf_ok_prefix: "Cảm ơn! Chúng tôi đã nhận tin nhắn (Mã:",
    cf_err_generic: "Gửi thất bại. Vui lòng kiểm tra lại các trường bắt buộc.",
    ci_kicker: "HỖ TRỢ KHÁCH HÀNG",
    ci_title: "CHÚNG TÔI CÓ THỂ GIÚP GÌ",
    ci_desc: "Đội ngũ kỹ thuật hỗ trợ trực tiếp về thông số, lắp đặt và kênh bán hàng chính hãng.",
    ci_1_t: "⏱ Thời gian phản hồi",
    ci_1_d: "Trong vòng 1 ngày làm việc (Thứ 2 – Thứ 7).",
    ci_2_t: "🏍 Ghi rõ thông tin xe",
    ci_2_d: "Cho biết dòng xe và tên phụ tùng để được tư vấn nhanh hơn.",
    ci_3_t: "🛡 Kênh chính hãng xác thực",
    ci_3_d: "Chỉ mua hàng tại các cửa hàng chính hãng bên dưới.",
    ci_btn_stores: "XEM CỬA HÀNG CHÍNH HÃNG",
    footer_rights: "Bảo lưu mọi quyền."
  },
  pt: {
    nav_home: "INÍCIO",
    nav_finder: "MOTOS",
    nav_products: "PRODUTOS",
    nav_racing: "CORRIDAS",
    nav_support: "SUPORTE",
    nav_stores: "LOJAS",
    mb_finder: "MOTOS",
    mb_racing: "PISTA",
    race_h1: "CONQUISTAS NAS PISTAS & EVENTOS",
    race_sub: "Validado em circuitos internacionais e exposições oficiais.",
    champ_kicker: "RECORDES & EQUIPES OFICIAIS",
    champ_title: "MURAL DE CAMPEÕES",
    track_kicker: "NAS PISTAS · TSR & NGO",
    track_title: "PÓDIOS, GRID E BANDEIRAS",
    expo_kicker: "GALERIA DE FEIRAS",
    expo_title: "MOTO SHOW & EMBAIXADORES",
    sup_h1: "AUTENTICIDADE & SUPORTE TÉCNICO",
    sup_sub: "Como identificar peças originais ATAKA & MUTAKIN, tabela de medidas 4V, FAQ e lojas oficiais.",
    auth_kicker: "GUIA ANTI-FALSIFICAÇÃO",
    auth_title: "3 FORMAS DE VERIFICAR PEÇAS 100% ORIGINAIS",
    auth_1_t: "1. Gravação a laser CNC de precisão",
    auth_1_d: "Marcação permanente e nítida em todas as peças de alumínio CNC.",
    auth_2_t: "2. Selo holográfico e especificação",
    auth_2_d: "Confira o selo holográfico e gravação de medidas (como 1200 LBS/IN).",
    auth_3_t: "3. Embalagem oficial e lojas verificadas",
    auth_3_d: "Acompanha caixa oficial e acessórios. Compre apenas nos canais abaixo.",
    size_kicker: "TABELA RÁPIDA",
    size_title: "CABEÇOTE 4V ATAKA: CILINDRO × VÁLVULAS",
    sz_col1: "Diâmetro do Cilindro",
    sz_col2: "Válvula 4V Recomendada",
    sz_col3: "Corpo de Borboleta",
    sz_col4: "Uso Ideal",
    sz_use1: "Rua & Viagem",
    sz_use2: "Rua Forte / Track Day",
    sz_use3: "Arrancada & Competição",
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
    about_h1: "FEITO PARA VENCER. CONSTRUÍDO PARA DURAR.",
    about_sub: "ATAKA RACING e MUTAKIN unem engenharia de pista com precisão CNC para motociclistas e equipes exigentes.",
    about_story_kicker: "HERANÇA DE DUAS MARCAS",
    about_story_title: "DUAS MARCAS ESPECIALISTAS, UM PADRÃO TÉCNICO",
    about_ataka_t: "ATAKA RACING — Motor, Refrigeração & Suspensão",
    about_ataka_d: "Especialista em cabeçotes 4V, radiadores, CDI programável e amortecedores a nitrogênio.",
    about_mutakin_t: "MUTAKIN — Rodas CNC, Bengalas & Freios",
    about_mutakin_d: "Rodas leves CNC, bengalas 3D, balanças, discos flutuantes e amortecedores de direção.",
    about_phil_kicker: "FILOSOFIA DA MARCA",
    about_phil_title: "NOSSOS TRÊS PILARES",
    about_p1_t: "Validado em Pista",
    about_p1_d: "Cada componente enfrenta calor e vibração reais antes de chegar às ruas.",
    about_p2_t: "Materiais de Precisão",
    about_p2_d: "Alumínio 6061-T6 / 7075, aço 21-4N e gravação a laser permanente.",
    about_p3_t: "Feito para Quem Pilota",
    about_p3_d: "Do uso diário ao projeto de alta performance com suporte técnico claro.",
    about_std_kicker: "PADRÃO DE QUALIDADE",
    about_std_title: "PRECISÃO QUE SE VÊ DE PERTO",
    about_kpi_1: "Peças Próprias",
    about_kpi_2: "Regiões Ativas",
    about_kpi_3: "Recorde de Arrancada",
    about_kpi_4: "Laser Autêntico",
    about_qc_1: "Acabamento CNC",
    about_qc_2: "Ajuste de Retorno",
    about_qc_3: "Selo Holográfico",
    about_qc_4: "Corpo de Nitrogênio N₂",
    about_cta_products: "VER PRODUTOS →",
    about_cta_racing: "CORRIDAS",
    about_cta_contact: "CONTATO",
    contact_h1: "FALE COM A ATAKA × MUTAKIN",
    contact_sub: "Tem dúvidas sobre medidas, compatibilidade ou pedidos nas lojas oficiais? Envie sua mensagem.",
    contact_form_kicker: "MENSAGEM ONLINE",
    contact_form_title: "ENVIE UMA MENSAGEM",
    cf_name_lbl: "Nome Completo *",
    cf_name_ph: "Seu nome",
    cf_email_lbl: "E-mail *",
    cf_email_ph: "voce@exemplo.com",
    cf_phone_lbl: "Telefone / WhatsApp *",
    cf_phone_ph: "+55 ...",
    cf_topic_lbl: "Assunto",
    cf_topic_fitment: "Aplicação & Medidas",
    cf_topic_order: "Ajuda com Pedido Oficial",
    cf_topic_product: "Informações de Produto",
    cf_topic_other: "Outro",
    cf_msg_lbl: "Mensagem *",
    cf_msg_ph: "Informe o modelo da moto, ano e a peça desejada...",
    cf_submit: "ENVIAR MENSAGEM",
    cf_sending: "ENVIANDO...",
    cf_ok_prefix: "Obrigado! Recebemos sua mensagem (Protocolo:",
    cf_err_generic: "Falha ao enviar. Confira todos os campos obrigatórios.",
    ci_kicker: "ATENDIMENTO",
    ci_title: "COMO PODEMOS AJUDAR",
    ci_desc: "Nossa equipe responde diretamente sobre especificações, instalação e canais oficiais.",
    ci_1_t: "⏱ Tempo de Resposta",
    ci_1_d: "Em até 1 dia útil (segunda a sábado).",
    ci_2_t: "🏍 Informe os Dados da Moto",
    ci_2_d: "Envie modelo e peça para confirmarmos a compatibilidade mais rápido.",
    ci_3_t: "🛡 Canais Oficiais",
    ci_3_d: "Compre apenas nas lojas oficiais verificadas abaixo.",
    ci_btn_stores: "VER LOJAS OFICIAIS",
    footer_rights: "Todos os direitos reservados."
  }
};

let CMS = window.loadCMSDataSync();
const state = { lang: "en", region: "GLOBAL" };

function t(k) {
  return (CH_I18N[state.lang] && CH_I18N[state.lang][k]) || CH_I18N.en[k] || k;
}

function renderChannelContent() {
  const isZh = state.lang === "zh";
  const esc = window.escapeHtml;
  const safeUrl = window.safeHttpUrl;
  const champGrid = document.getElementById("championsGrid");
  if (champGrid) {
    champGrid.innerHTML = (CMS.champions || [])
      .map((c) => {
        const title = isZh ? c.titleZh || c.titleEn : c.titleEn;
        const sub = isZh ? c.subZh || c.subEn : c.subEn;
        const img = safeUrl(c.img, true);
        return `
          <article class="champ-card" data-lightbox="${esc(img)}" data-caption="${esc(title)} — ${esc(sub)}">
            <div class="champ-poster">
              <span class="champ-pill">${esc(c.badge || "CHAMPION")}</span>
              <img src="${esc(img)}" alt="${esc(title)}" loading="lazy" />
            </div>
            <div class="champ-meta"><strong>${esc(title)}</strong><span>${esc(sub)}</span></div>
          </article>`;
      })
      .join("");
  }

  const trackGrid = document.getElementById("trackGrid");
  if (trackGrid) {
    trackGrid.innerHTML = (CMS.trackHighlights || [])
      .map((tr) => {
        const title = isZh ? tr.titleZh || tr.titleEn : tr.titleEn;
        const sub = isZh ? tr.subZh || tr.subEn : tr.subEn;
        const img = safeUrl(tr.img, true);
        return `
          <article class="track-card" data-lightbox="${esc(img)}" data-caption="${esc(title)}">
            <img src="${esc(img)}" alt="${esc(title)}" loading="lazy" />
            <div class="track-card-body"><strong>${esc(title)}</strong><span>${esc(sub)}</span></div>
          </article>`;
      })
      .join("");
  }

  const ambGrid = document.getElementById("ambassadorGrid");
  if (ambGrid) {
    ambGrid.innerHTML = (CMS.ambassadors || [])
      .map((a) => {
        const cap = isZh ? a.capZh || a.capEn : a.capEn;
        const img = safeUrl(a.img, true);
        return `
          <article class="amb-card" data-lightbox="${esc(img)}" data-caption="${esc(cap)}">
            <img src="${esc(img)}" alt="${esc(cap)}" loading="lazy" />
            <div class="amb-cap">${esc(cap)}</div>
          </article>`;
      })
      .join("");
  }

  const faqList = document.getElementById("faqList");
  if (faqList) {
    faqList.innerHTML = (CMS.faqs || [])
      .map((f, i) => {
        const q = isZh ? f.qZh || f.qEn : f.qEn;
        const a = isZh ? f.aZh || f.aEn : f.aEn;
        return `
          <div class="faq-item ${i === 0 ? "open" : ""}">
            <button class="faq-q" aria-expanded="${i === 0 ? "true" : "false"}">
              <span>${esc(q)}</span>
              <span class="faq-chevron">▾</span>
            </button>
            <div class="faq-a"><p>${esc(a)}</p></div>
          </div>`;
      })
      .join("");
  }

  // Regional store links & disabled channel states
  const cfg = window.getRegionConfig(CMS, state.region);
  const storesGrid = document.getElementById("storesGrid");
  if (storesGrid && typeof window.renderStoreCardsHtml === "function") {
    storesGrid.innerHTML = window.renderStoreCardsHtml(CMS, state.region, state.lang);
  }

  const badge = document.getElementById("storesRegionBadge");
  if (badge) {
    const rName = isZh ? cfg.nameZh : cfg.nameEn;
    badge.textContent = `${cfg.flag} ${rName} · ${cfg.currency} (${cfg.symbol.trim()})`;
  }

  const s = CMS.settings || {};
  const sp = document.getElementById("aboutStatProducts");
  if (sp && s.skuStat) sp.textContent = s.skuStat;
  const sm = document.getElementById("aboutStatMarkets");
  if (sm && s.marketsStat) sm.textContent = s.marketsStat;
  const sr = document.getElementById("aboutStatRecord");
  if (sr && s.recordStat) sr.textContent = s.recordStat;
}

function applyLanguage(lang) {
  state.lang = CH_I18N[lang] ? lang : "en";
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : state.lang;
  document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === state.lang));
  document.querySelectorAll("[data-i18n]").forEach((n) => {
    n.textContent = t(n.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((n) => {
    n.placeholder = t(n.dataset.i18nPlaceholder);
  });
  const channel = document.body.dataset.channel || "";
  if (typeof window.renderSharedHeaderUI === "function") {
    window.renderSharedHeaderUI(CMS, state.lang, channel);
  }
  renderChannelContent();
}

function bindContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;
  const feedback = document.getElementById("cfFeedback");
  const submitBtn = document.getElementById("cfSubmitBtn");
  let sending = false;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (sending) return;
    feedback.hidden = true;
    feedback.className = "cf-feedback";

    const payload = {
      name: document.getElementById("cfName").value.trim(),
      email: document.getElementById("cfEmail").value.trim(),
      phone: document.getElementById("cfPhone").value.trim(),
      topic: document.getElementById("cfTopic").value,
      message: document.getElementById("cfMessage").value.trim(),
      website: document.getElementById("cfWebsite").value,
      region: state.region
    };

    if (!payload.name || !payload.email || !payload.phone || !payload.message) {
      feedback.textContent = t("cf_err_generic");
      feedback.classList.add("is-err");
      feedback.hidden = false;
      return;
    }

    sending = true;
    submitBtn.disabled = true;
    submitBtn.textContent = t("cf_sending");
    try {
      const res = await fetch("/api/public/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      let out = {};
      try { out = await res.json(); } catch (_) {}
      if (!res.ok || !out.ok) {
        feedback.textContent = out.error || t("cf_err_generic");
        feedback.classList.add("is-err");
        feedback.hidden = false;
        return;
      }
      feedback.textContent = `${t("cf_ok_prefix")} ${out.id})`;
      feedback.classList.add("is-ok");
      feedback.hidden = false;
      form.reset();
    } catch (_) {
      feedback.textContent = t("cf_err_generic");
      feedback.classList.add("is-err");
      feedback.hidden = false;
    } finally {
      sending = false;
      submitBtn.disabled = false;
      submitBtn.textContent = t("cf_submit");
    }
  });
}

async function initChannel() {
  window.applyDeviceModeClass();
  window.addEventListener("resize", window.applyDeviceModeClass);

  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mainNav = document.getElementById("mainNav");
  if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener("click", () => {
      const open = mainNav.classList.toggle("open");
      mobileMenuBtn.setAttribute("aria-expanded", String(open));
    });
  }

  document.querySelectorAll(".lang-btn").forEach((b) =>
    b.addEventListener("click", () => {
      window.setManualLang(b.dataset.lang);
      applyLanguage(b.dataset.lang);
    })
  );

  const faqList = document.getElementById("faqList");
  if (faqList) {
    faqList.addEventListener("click", (e) => {
      const q = e.target.closest(".faq-q");
      if (!q) return;
      const open = q.parentElement.classList.toggle("open");
      q.setAttribute("aria-expanded", String(open));
    });
  }

  bindContactForm();

  // Lightbox
  const lb = document.getElementById("photoLightbox");
  const lbImg = document.getElementById("lightboxImg");
  const lbCap = document.getElementById("lightboxCaption");
  document.body.addEventListener("click", (e) => {
    const el = e.target.closest("[data-lightbox]");
    if (!el) return;
    lbImg.src = el.dataset.lightbox;
    lbCap.textContent = el.dataset.caption || "";
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
  });
  const closeLb = () => {
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
  };
  document.getElementById("lightboxClose").addEventListener("click", closeLb);
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });

  const boot = await window.loadPublicBootstrapAsync();
  if (!boot.ok) {
    const target = document.getElementById("championsGrid") || document.getElementById("faqList");
    if (target) {
      target.innerHTML = `<p style="color:#b91c1c;font-weight:700;padding:18px 0;">Failed to load data (${window.escapeHtml(boot.error || "network error")}). Please refresh to retry.</p>`;
    }
    return;
  }
  CMS = boot.cms;
  state.region = boot.regionInfo.regionCode;
  applyLanguage(window.resolveLangForRegion(boot.regionInfo.regionCode, boot.regionInfo.source));
}

document.addEventListener("DOMContentLoaded", initChannel);
