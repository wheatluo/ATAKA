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
  const champGrid = document.getElementById("championsGrid");
  if (champGrid) {
    champGrid.innerHTML = (CMS.champions || [])
      .map((c) => {
        const title = isZh ? c.titleZh || c.titleEn : c.titleEn;
        const sub = isZh ? c.subZh || c.subEn : c.subEn;
        return `
          <article class="champ-card" data-lightbox="${c.img}" data-caption="${title} — ${sub}">
            <div class="champ-poster">
              <span class="champ-pill">${c.badge || "CHAMPION"}</span>
              <img src="${c.img}" alt="${title}" loading="lazy" />
            </div>
            <div class="champ-meta"><strong>${title}</strong><span>${sub}</span></div>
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
        return `
          <article class="track-card" data-lightbox="${tr.img}" data-caption="${title}">
            <img src="${tr.img}" alt="${title}" loading="lazy" />
            <div class="track-card-body"><strong>${title}</strong><span>${sub}</span></div>
          </article>`;
      })
      .join("");
  }

  const ambGrid = document.getElementById("ambassadorGrid");
  if (ambGrid) {
    ambGrid.innerHTML = (CMS.ambassadors || [])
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

  const faqList = document.getElementById("faqList");
  if (faqList) {
    faqList.innerHTML = (CMS.faqs || [])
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
}

function applyLanguage(lang) {
  state.lang = CH_I18N[lang] ? lang : "en";
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : state.lang;
  document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === state.lang));
  document.querySelectorAll("[data-i18n]").forEach((n) => {
    n.textContent = t(n.dataset.i18n);
  });
  renderChannelContent();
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

  CMS = await window.loadCMSDataAsync();
  const regInfo = await window.detectRegionAsync(CMS);
  state.region = regInfo.regionCode;
  applyLanguage(window.resolveLangForRegion(regInfo.regionCode, regInfo.source));
}

document.addEventListener("DOMContentLoaded", initChannel);
