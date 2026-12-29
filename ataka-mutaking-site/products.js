/* ==========================================================================
   ATAKA RACING × MUTAKIN — Dedicated E-Commerce Catalog Logic (products.js)
   Left Faceted Filters (Brand, Bike Model, Category, Price) + 4/Row + 24/Page
   ========================================================================== */

const PAGE_SIZE = 24;

const SHOP_I18N = {
  en: {
    nav_home: "HOME",
    nav_categories: "CATEGORIES",
    nav_finder: "FINDER",
    nav_products: "PRODUCTS",
    nav_racing: "RACING",
    nav_support: "SUPPORT",
    nav_expo: "MOTO SHOW",
    nav_stores: "STORES",
    shop_title: "PERFORMANCE PARTS CATALOG",
    shop_sub: "Filter genuine ATAKA RACING & MUTAKIN components by motorcycle model, parts category, and price range.",
    shop_stores_lbl: "OFFICIAL STORES",
    store_kicker: "OFFICIAL DIRECT STORES",
    store_title: "SHOP AUTHENTIC PARTS IN YOUR REGION",
    btn_filters: "Filters & Bike Model",
    sidebar_title: "FILTER PARTS",
    clear_all: "Reset All",
    fg_brand: "BRAND",
    fg_model: "MOTORCYCLE MODEL",
    fg_category: "PARTS CATEGORY",
    fg_price: "PRICE RANGE (USD)",
    tab_all: "All Brands",
    cat_engine: "Engine & 4V Heads",
    cat_wheels: "Sport Rims",
    cat_suspension: "Suspension & Forks",
    cat_brakes: "Brakes & Chassis",
    cat_cooling: "Cooling & CDI",
    cat_gear: "Touring & Gear",
    price_all: "All Prices",
    price_u45: "Under $45",
    price_140p: "$140+",
    btn_go: "OK",
    search_ph: "Search Superhead, 511 Rim, Radiator, CDI, NMAX...",
    sort_featured: "Sort: Featured",
    sort_asc: "Price: Low to High",
    sort_desc: "Price: High to Low",
    empty_msg: "No matching products found for your current filters.",
    view_specs: "DETAILS →",
    modal_specs: "TECHNICAL SPECIFICATIONS",
    modal_fitment: "COMPATIBLE PLATFORMS",
    buy_tk: "BUY ON TIKTOK SHOP",
    buy_sp: "SHOPEE OFFICIAL",
    ask_wa: "WHATSAPP",
    footer_rights: "All rights reserved.",
    back_home: "← Back to Brand Home",
    prev_page: "← Prev",
    next_page: "Next →",
    meta_fmt: (s, e, tot) => (tot ? `Showing ${s}–${e} of ${tot} products` : "0 products found")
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
    shop_title: "全系性能改装产品中心",
    shop_sub: "支持按摩托车型号、配件大类、品牌及价格区间快速筛选 ATAKA RACING 与 MUTAKIN 正品改件。",
    shop_stores_lbl: "官方直营平台",
    store_kicker: "官方认证直营店",
    store_title: "前往官方旗舰店选购正品",
    btn_filters: "筛选车型与配件",
    sidebar_title: "筛选条件",
    clear_all: "重置全部",
    fg_brand: "品牌筛选",
    fg_model: "摩托车型号",
    fg_category: "配件大类",
    fg_price: "价格区间 (USD)",
    tab_all: "全部品牌",
    cat_engine: "引擎与四气门缸头",
    cat_wheels: "CNC 运动轮毂",
    cat_suspension: "前后减震系统",
    cat_brakes: "刹车与底盘平叉",
    cat_cooling: "散热与 CDI 电控",
    cat_gear: "尾箱与骑行装备",
    price_all: "全部价格",
    price_u45: "$45 以下",
    price_140p: "$140 以上",
    btn_go: "确定",
    search_ph: "搜索大缸头、511轮毂、双排水箱、CDI、NMAX...",
    sort_featured: "默认推荐",
    sort_asc: "价格：从低到高",
    sort_desc: "价格：从高到低",
    empty_msg: "当前筛选条件下暂无匹配商品，请尝试放宽筛选。",
    view_specs: "查看详情 →",
    modal_specs: "核心技术参数",
    modal_fitment: "适配摩托车车型",
    buy_tk: "前往 TIKTOK SHOP",
    buy_sp: "SHOPEE 官方店",
    ask_wa: "WHATSAPP 咨询",
    footer_rights: "保留所有权利。",
    back_home: "← 返回品牌首页",
    prev_page: "← 上一页",
    next_page: "下一页 →",
    meta_fmt: (s, e, tot) => (tot ? `显示第 ${s}–${e} 款，共 ${tot} 款产品` : "共找到 0 款产品")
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
    shop_title: "KATALOG SUKU CADANG PERFORMA",
    shop_sub: "Saring suku cadang asli ATAKA RACING & MUTAKIN berdasarkan model motor, kategori & harga.",
    shop_stores_lbl: "TOKO RESMI",
    store_kicker: "TOKO RESMI LANGSUNG",
    store_title: "BELI PRODUK ASLI DI WILAYAH ANDA",
    btn_filters: "Filter & Model Motor",
    sidebar_title: "FILTER PRODUK",
    clear_all: "Reset Semua",
    fg_brand: "MEREK",
    fg_model: "MODEL MOTOR",
    fg_category: "KATEGORI PART",
    fg_price: "RENTANG HARGA (USD)",
    tab_all: "Semua Merek",
    cat_engine: "Mesin & Head 4V",
    cat_wheels: "Velg Sport CNC",
    cat_suspension: "Suspensi & Sok",
    cat_brakes: "Rem & Sasis",
    cat_cooling: "Radiator & CDI",
    cat_gear: "Touring & Gear",
    price_all: "Semua Harga",
    price_u45: "Di bawah $45",
    price_140p: "$140+",
    btn_go: "OK",
    search_ph: "Cari Superhead, Velg 511, Radiator, CDI, NMAX...",
    sort_featured: "Urutkan: Unggulan",
    sort_asc: "Harga: Termurah",
    sort_desc: "Harga: Termahal",
    empty_msg: "Tidak ada produk yang cocok dengan filter ini.",
    view_specs: "DETAIL →",
    modal_specs: "SPESIFIKASI TEKNIS",
    modal_fitment: "MODEL MOTOR COCOK",
    buy_tk: "BELI DI TIKTOK SHOP",
    buy_sp: "SHOPEE RESMI",
    ask_wa: "WHATSAPP",
    footer_rights: "Hak cipta dilindungi.",
    back_home: "← Kembali ke Beranda",
    prev_page: "← Sebelumnya",
    next_page: "Berikutnya →",
    meta_fmt: (s, e, tot) => (tot ? `Menampilkan ${s}–${e} dari ${tot} produk` : "0 produk ditemukan")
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
    shop_title: "KATALOG ALAT GANTI PRESTASI",
    shop_sub: "Tapis alat ganti tulen ATAKA RACING & MUTAKIN mengikut model motosikal, kategori & harga.",
    shop_stores_lbl: "KEDAI RASMI",
    store_kicker: "KEDAI RASMI LANGSUNG",
    store_title: "BELI ALAT GANTI TULEN DI WILAYAH ANDA",
    btn_filters: "Penapis & Model",
    sidebar_title: "PENAPIS PRODUK",
    clear_all: "Tetap Semula",
    fg_brand: "JENAMA",
    fg_model: "MODEL MOTOSIKAL",
    fg_category: "KATEGORI ALAT GANTI",
    fg_price: "JULAT HARGA (USD)",
    tab_all: "Semua Jenama",
    cat_engine: "Enjin & Superhead 4V",
    cat_wheels: "Sport Rim CNC",
    cat_suspension: "Suspensi & Fork",
    cat_brakes: "Brek & Casis",
    cat_cooling: "Radiator & CDI",
    cat_gear: "Touring & Pakaian",
    price_all: "Semua Harga",
    price_u45: "Bawah $45",
    price_140p: "$140+",
    btn_go: "OK",
    search_ph: "Cari Superhead, Rim 511, Radiator, CDI, Y15ZR...",
    sort_featured: "Susun: Pilihan",
    sort_asc: "Harga: Rendah ke Tinggi",
    sort_desc: "Harga: Tinggi ke Rendah",
    empty_msg: "Tiada produk sepadan dengan penapis semasa.",
    view_specs: "BUTIRAN →",
    modal_specs: "SPESIFIKASI TEKNIKAL",
    modal_fitment: "MODEL MOTOSIKAL SERASI",
    buy_tk: "BELI DI TIKTOK SHOP",
    buy_sp: "SHOPEE RASMI",
    ask_wa: "WHATSAPP",
    footer_rights: "Hak cipta terpelihara.",
    back_home: "← Kembali ke Utama",
    prev_page: "← Sebelum",
    next_page: "Seterusnya →",
    meta_fmt: (s, e, tot) => (tot ? `Memaparkan ${s}–${e} daripada ${tot} produk` : "0 produk ditemui")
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
    shop_title: "แคตตาล็อกอะไหล่แต่งสมรรถนะสูง",
    shop_sub: "กรองสินค้าแท้ ATAKA RACING & MUTAKIN ตามรุ่นรถจักรยานยนต์ หมวดหมู่อะไหล่ และช่วงราคา",
    shop_stores_lbl: "ร้านค้าทางการ",
    store_kicker: "ร้านค้าทางการออนไลน์",
    store_title: "สั่งซื้ออะไหล่แท้จากร้านค้าทางการในพื้นที่ของคุณ",
    btn_filters: "ตัวกรอง & รุ่นรถ",
    sidebar_title: "ตัวกรองสินค้า",
    clear_all: "ล้างทั้งหมด",
    fg_brand: "แบรนด์",
    fg_model: "รุ่นรถจักรยานยนต์",
    fg_category: "หมวดหมู่อะไหล่",
    fg_price: "ช่วงราคา (USD)",
    tab_all: "ทุกแบรนด์",
    cat_engine: "เครื่องยนต์ & ฝาสูบ 4V",
    cat_wheels: "ล้อแม็กสปอร์ต CNC",
    cat_suspension: "โช้คอัพหน้า-หลัง",
    cat_brakes: "เบรก & ช่วงล่าง",
    cat_cooling: "หม้อน้ำ & กล่องไฟ CDI",
    cat_gear: "กล่องท้าย & อุปกรณ์ขี่",
    price_all: "ทุกราคา",
    price_u45: "ต่ำกว่า $45",
    price_140p: "$140 ขึ้นไป",
    btn_go: "ตกลง",
    search_ph: "ค้นหา ฝาสูบ 4V, ล้อ 511, หม้อน้ำ, CDI, NMAX...",
    sort_featured: "เรียงตาม: แนะนำ",
    sort_asc: "ราคา: ต่ำไปสูง",
    sort_desc: "ราคา: สูงไปต่ำ",
    empty_msg: "ไม่พบสินค้าที่ตรงกับตัวกรองของคุณ",
    view_specs: "ดูสเปก →",
    modal_specs: "ข้อมูลทางเทคนิค",
    modal_fitment: "รุ่นรถที่รองรับ",
    buy_tk: "ซื้อที่ TIKTOK SHOP",
    buy_sp: "SHOPEE ทางการ",
    ask_wa: "WHATSAPP",
    footer_rights: "สงวนลิขสิทธิ์",
    back_home: "← กลับหน้าแรก",
    prev_page: "← ก่อนหน้า",
    next_page: "ถัดไป →",
    meta_fmt: (s, e, tot) => (tot ? `แสดง ${s}–${e} จากทั้งหมด ${tot} รายการ` : "ไม่พบสินค้า")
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
    shop_title: "DANH MỤC PHỤ TÙNG HIỆU NĂNG CAO",
    shop_sub: "Lọc phụ tùng chính hãng ATAKA RACING & MUTAKIN theo dòng xe, danh mục và khoảng giá.",
    shop_stores_lbl: "CỬA HÀNG CHÍNH HÃNG",
    store_kicker: "CỬA HÀNG CHÍNH HÃNG",
    store_title: "MUA PHỤ TÙNG CHÍNH HÃNG TẠI KHU VỰC CỦA BẠN",
    btn_filters: "Bộ lọc & Dòng xe",
    sidebar_title: "BỘ LỌC SẢN PHẨM",
    clear_all: "Đặt lại",
    fg_brand: "THƯƠNG HIỆU",
    fg_model: "DÒNG XE MÁY",
    fg_category: "DANH MỤC PHỤ TÙNG",
    fg_price: "KHOẢNG GIÁ",
    tab_all: "Tất cả",
    cat_engine: "Động cơ & Đầu 4V",
    cat_wheels: "Mâm CNC",
    cat_suspension: "Phuộc trước/sau",
    cat_brakes: "Phanh & Gắp",
    cat_cooling: "Két nước & CDI",
    cat_gear: "Thùng & Đồ bảo hộ",
    price_all: "Mọi mức giá",
    price_u45: "Dưới $45",
    price_140p: "$140+",
    btn_go: "Lọc",
    search_ph: "Tìm đầu bò 4V, mâm 511, két nước, CDI, Exciter...",
    sort_featured: "Sắp xếp: Nổi bật",
    sort_asc: "Giá: Thấp đến Cao",
    sort_desc: "Giá: Cao đến Thấp",
    empty_msg: "Không có sản phẩm phù hợp tại khu vực này.",
    view_specs: "CHI TIẾT →",
    modal_specs: "THÔNG SỐ KỸ THUẬT",
    modal_fitment: "DÒNG XE TƯƠNG THÍCH",
    buy_tk: "MUA TRÊN TIKTOK SHOP",
    buy_sp: "SHOPEE CHÍNH HÃNG",
    ask_wa: "WHATSAPP",
    footer_rights: "Bảo lưu mọi quyền.",
    back_home: "← Về trang chủ",
    prev_page: "← Trước",
    next_page: "Sau →",
    meta_fmt: (s, e, tot) => (tot ? `Hiển thị ${s}–${e} / ${tot} sản phẩm` : "0 sản phẩm")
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
    shop_title: "CATÁLOGO DE PEÇAS DE PERFORMANCE",
    shop_sub: "Filtre peças originais ATAKA RACING & MUTAKIN por modelo de moto, categoria e faixa de preço.",
    shop_stores_lbl: "LOJAS OFICIAIS",
    store_kicker: "LOJAS OFICIAIS",
    store_title: "COMPRE PEÇAS ORIGINAIS NA SUA REGIÃO",
    btn_filters: "Filtros & Moto",
    sidebar_title: "FILTRAR PEÇAS",
    clear_all: "Limpar Tudo",
    fg_brand: "MARCA",
    fg_model: "MODELO DA MOTO",
    fg_category: "CATEGORIA",
    fg_price: "FAIXA DE PREÇO",
    tab_all: "Todas",
    cat_engine: "Motor & Cabeçotes 4V",
    cat_wheels: "Rodas CNC",
    cat_suspension: "Suspensão & Bengalas",
    cat_brakes: "Freios & Balança",
    cat_cooling: "Radiador & CDI",
    cat_gear: "Baús & Acessórios",
    price_all: "Todos os Preços",
    price_u45: "Abaixo de $45",
    price_140p: "$140+",
    btn_go: "OK",
    search_ph: "Buscar cabeçote, roda 511, radiador, CDI, NMAX...",
    sort_featured: "Ordenar: Destaques",
    sort_asc: "Preço: Menor para Maior",
    sort_desc: "Preço: Maior para Menor",
    empty_msg: "Nenhum produto disponível para este filtro na sua região.",
    view_specs: "DETALHES →",
    modal_specs: "ESPECIFICAÇÕES TÉCNICAS",
    modal_fitment: "MOTOS COMPATÍVEIS",
    buy_tk: "TIKTOK SHOP",
    buy_sp: "SHOPEE OFICIAL",
    ask_wa: "WHATSAPP",
    footer_rights: "Todos os direitos reservados.",
    back_home: "← Voltar ao Início",
    prev_page: "← Anterior",
    next_page: "Próxima →",
    meta_fmt: (s, e, tot) => (tot ? `Exibindo ${s}–${e} de ${tot} produtos` : "0 produtos")
  }
};

let CMS = window.loadCMSDataSync();

const state = {
  lang: "en",
  region: "GLOBAL",
  brand: "ALL",
  models: new Set(),
  categories: new Set(),
  minPrice: null,
  maxPrice: null,
  search: "",
  sort: "featured",
  page: 1
};

const el = {
  mobileMenuBtn: document.getElementById("mobileMenuBtn"),
  mainNav: document.getElementById("mainNav"),
  fgPriceTitle: document.getElementById("fgPriceTitle"),
  mobileFilterToggle: document.getElementById("mobileFilterToggle"),
  shopSidebar: document.getElementById("shopSidebar"),
  sidebarClearBtn: document.getElementById("sidebarClearBtn"),
  brandOpts: document.querySelectorAll(".brand-pill-opt"),
  modelChecks: document.querySelectorAll('input[name="model"]'),
  catChecks: document.querySelectorAll('input[name="category"]'),
  pricePresets: document.querySelectorAll(".price-chip"),
  priceMin: document.getElementById("priceMin"),
  priceMax: document.getElementById("priceMax"),
  priceApplyBtn: document.getElementById("priceApplyBtn"),
  shopSearch: document.getElementById("shopSearch"),
  shopSort: document.getElementById("shopSort"),
  resultMeta: document.getElementById("resultMeta"),
  activeChips: document.getElementById("activeChips"),
  shopGrid: document.getElementById("shopGrid"),
  shopEmpty: document.getElementById("shopEmpty"),
  shopEmptyReset: document.getElementById("shopEmptyReset"),
  paginationBar: document.getElementById("paginationBar"),
  modal: document.getElementById("productModal"),
  modalCloseBtn: document.getElementById("modalCloseBtn"),
  modalMainImg: document.getElementById("modalMainImg"),
  modalThumbs: document.getElementById("modalThumbs"),
  modalBadges: document.getElementById("modalBadges"),
  modalTitle: document.getElementById("modalTitle"),
  modalPrice: document.getElementById("modalPrice"),
  modalDesc: document.getElementById("modalDesc"),
  modalSpecs: document.getElementById("modalSpecs"),
  modalFitment: document.getElementById("modalFitment"),
  modalBuyTk: document.getElementById("modalBuyTk"),
  modalBuySp: document.getElementById("modalBuySp"),
  modalAskWa: document.getElementById("modalAskWa")
};

function t(k) {
  return (SHOP_I18N[state.lang] && SHOP_I18N[state.lang][k]) || SHOP_I18N.en[k] || k;
}

function getCatLabel(cat) {
  return window.getCategoryLabel(CMS, cat, state.lang);
}

function renderCategoryCheckboxes() {
  const wrap = document.getElementById("catFilterList");
  if (!wrap) return;
  const esc = window.escapeHtml;
  const cats = window.getCMSCategories(CMS);
  wrap.innerHTML = cats
    .map((c) => {
      const slug = String(c.slug || "");
      const label = window.getCategoryLabel(CMS, slug, state.lang);
      const checked = state.categories.has(slug) ? "checked" : "";
      return `
        <label class="chk-row">
          <input type="checkbox" name="category" value="${esc(slug)}" ${checked} />
          <span>${esc(label)}</span>
        </label>`;
    })
    .join("");
  el.catChecks = wrap.querySelectorAll('input[name="category"]');
}

window.applyHeaderSearchQuery = function (q) {
  state.search = String(q || "");
  if (el.shopSearch) el.shopSearch.value = state.search;
  const hInp = document.getElementById("headerSearchInput");
  if (hInp) hInp.value = state.search;
  state.page = 1;
  renderCatalog();
  window.scrollTo({ top: 0, behavior: "smooth" });
};

function updateBrandCounts() {
  const pub = (CMS.products || []).filter(
    (p) => p.published !== false && window.isProductAvailableInRegion(p, state.region)
  );
  document.getElementById("cntBrandAll").textContent = pub.length;
  document.getElementById("cntBrandAtaka").textContent = pub.filter((p) => p.brand === "ATAKA").length;
  document.getElementById("cntBrandMutakin").textContent = pub.filter((p) => p.brand === "MUTAKIN" || p.isCollab).length;
}

function getCurrentRegionCfg() {
  return window.getRegionConfig(CMS, state.region);
}

function updatePriceFilterLabels() {
  const cfg = getCurrentRegionCfg();
  const baseLabel = t("fg_price").replace(/\s*\([^)]*\)/, "");
  if (el.fgPriceTitle) {
    el.fgPriceTitle.textContent = `${baseLabel} (${cfg.currency})`;
  }
  el.priceMin.placeholder = `Min ${cfg.symbol.trim()}`;
  el.priceMax.placeholder = `Max ${cfg.symbol.trim()}`;

  const fmt = (usd) => window.formatLocalPrice(usd, cfg);
  el.pricePresets.forEach((btn) => {
    const mn = btn.dataset.min;
    const mx = btn.dataset.max;
    if (mn === "" && mx === "") {
      btn.textContent = t("price_all");
    } else if (mn === "0" && mx === "45") {
      btn.textContent = state.lang === "zh" ? `${fmt(45)} 以下` : `< ${fmt(45)}`;
    } else if (mn === "45" && mx === "90") {
      btn.textContent = `${fmt(45)} – ${fmt(90)}`;
    } else if (mn === "90" && mx === "140") {
      btn.textContent = `${fmt(90)} – ${fmt(140)}`;
    } else if (mn === "140" && mx === "") {
      btn.textContent = state.lang === "zh" ? `${fmt(140)} 以上` : `${fmt(140)}+`;
    }
  });
}

function getFilteredProducts() {
  const q = state.search.trim().toLowerCase();
  const cfg = getCurrentRegionCfg();
  const rate = Number(cfg.rate || 1);
  let list = (CMS.products || []).filter(
    (p) => p.published !== false && window.isProductAvailableInRegion(p, state.region)
  );

  list = list.filter((p) => {
    if (state.brand !== "ALL") {
      if (state.brand === "ATAKA" && p.brand !== "ATAKA") return false;
      if (state.brand === "MUTAKIN" && p.brand !== "MUTAKIN" && !p.isCollab) return false;
    }
    if (state.models.size > 0) {
      const pModels = p.models || [];
      if (!Array.from(state.models).some((m) => pModels.includes(m))) return false;
    }
    if (state.categories.size > 0 && !state.categories.has(p.category)) return false;

    const localPrice = window.getProductLocalBasePrice(p, cfg);
    const usdEquiv = rate > 0 ? localPrice / rate : Number(p.price || 0);
    if (state.minPrice !== null && usdEquiv < state.minPrice) return false;
    if (state.maxPrice !== null && usdEquiv > state.maxPrice) return false;

    if (q && !window.productMatchesSearch(p, q)) return false;
    return true;
  });

  if (state.sort === "price_asc") {
    list = [...list].sort((a, b) => window.getProductLocalBasePrice(a, cfg) - window.getProductLocalBasePrice(b, cfg));
  } else if (state.sort === "price_desc") {
    list = [...list].sort((a, b) => window.getProductLocalBasePrice(b, cfg) - window.getProductLocalBasePrice(a, cfg));
  }

  return list;
}

function renderActiveChips() {
  const chips = [];
  if (state.brand !== "ALL") {
    chips.push({ label: state.brand, clear: () => { state.brand = "ALL"; } });
  }
  state.models.forEach((m) => {
    chips.push({ label: m.toUpperCase(), clear: () => { state.models.delete(m); } });
  });
  state.categories.forEach((c) => {
    chips.push({ label: getCatLabel(c), clear: () => { state.categories.delete(c); } });
  });
  if (state.minPrice !== null || state.maxPrice !== null) {
    const cfg = getCurrentRegionCfg();
    const minLbl = state.minPrice !== null ? window.formatLocalPrice(state.minPrice, cfg) : `${cfg.symbol}0`;
    const maxLbl = state.maxPrice !== null ? window.formatLocalPrice(state.maxPrice, cfg) : "∞";
    const lbl = `${minLbl} – ${maxLbl}`;
    chips.push({
      label: lbl,
      clear: () => {
        state.minPrice = null;
        state.maxPrice = null;
        el.priceMin.value = "";
        el.priceMax.value = "";
      }
    });
  }

  if (!chips.length) {
    el.activeChips.hidden = true;
    el.activeChips.innerHTML = "";
    return;
  }

  el.activeChips.hidden = false;
  el.activeChips.innerHTML = chips
    .map((c, i) => `<span class="achip">${window.escapeHtml(c.label)} <button data-chip-idx="${i}" aria-label="Remove">×</button></span>`)
    .join("");

  el.activeChips.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      chips[Number(btn.dataset.chipIdx)].clear();
      state.page = 1;
      syncSidebarUI();
      renderCatalog();
    });
  });
}

function renderPagination(totalItems) {
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
  if (state.page > totalPages) state.page = totalPages;

  if (totalPages <= 1) {
    el.paginationBar.innerHTML = "";
    return;
  }

  let html = `<button class="page-btn" data-p="${state.page - 1}" ${state.page <= 1 ? "disabled" : ""}>${t("prev_page")}</button>`;
  for (let p = 1; p <= totalPages; p++) {
    html += `<button class="page-btn ${p === state.page ? "active" : ""}" data-p="${p}">${p}</button>`;
  }
  html += `<button class="page-btn" data-p="${state.page + 1}" ${state.page >= totalPages ? "disabled" : ""}>${t("next_page")}</button>`;
  el.paginationBar.innerHTML = html;
}

function renderCatalog() {
  const all = getFilteredProducts();
  const total = all.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  if (state.page > totalPages) state.page = 1;

  const startIdx = (state.page - 1) * PAGE_SIZE;
  const pageItems = all.slice(startIdx, startIdx + PAGE_SIZE);

  const fmt = SHOP_I18N[state.lang]?.meta_fmt || SHOP_I18N.en.meta_fmt;
  el.resultMeta.textContent = fmt(total ? startIdx + 1 : 0, Math.min(startIdx + PAGE_SIZE, total), total);

  renderActiveChips();
  renderPagination(total);

  if (!pageItems.length) {
    el.shopGrid.innerHTML = "";
    el.shopEmpty.hidden = false;
    return;
  }

  el.shopEmpty.hidden = true;
  const esc = window.escapeHtml;
  const safeUrl = window.safeHttpUrl;
  const regionCfg = getCurrentRegionCfg();
  el.shopGrid.innerHTML = pageItems
    .map((p) => {
      const title = (p.name && (p.name[state.lang] || p.name.en)) || p.id;
      const bCls = p.isCollab ? "collab" : p.brand === "MUTAKIN" ? "mutakin" : "ataka";
      const bLbl = p.isCollab ? "ATAKA × MUTAKIN" : p.brand === "MUTAKIN" ? "MUTAKIN" : "ATAKA RACING";
      const fits = (p.fitment || [])
        .slice(0, 2)
        .map((f) => `<span class="fit-tag">${esc(f)}</span>`)
        .join("");
      const localBasePrice = window.getProductLocalBasePrice(p, regionCfg);
      const priceText = localBasePrice > 0 ? window.formatPriceRange(p.price, regionCfg, p) : "";
      const fbSrc = safeUrl(p.fallback || "assets/ataka-engine.jpg", true) || "assets/ataka-engine.jpg";
      const imgSrc = safeUrl(p.img || fbSrc, true) || fbSrc;

      return `
        <article class="product-card ${p.brand === "MUTAKIN" ? "is-mutakin" : ""}" data-pid="${esc(p.id)}" tabindex="0" role="button">
          <div class="p-thumb ${p.isPoster ? "is-poster" : ""}">
            <span class="p-brand ${bCls}">${esc(bLbl)}</span>
            <img src="${esc(imgSrc)}" alt="${esc(title)}" loading="lazy" onerror="this.onerror=null;this.src='${esc(fbSrc)}';" />
            <span class="p-badge">${esc(p.badge || "")}</span>
          </div>
          <div class="p-info">
            <span class="p-cat">${esc(getCatLabel(p.category))}</span>
            <h3 class="p-name">${esc(title)}</h3>
            <div class="p-fits">${fits}</div>
            <div class="p-price-row">
              <strong class="p-price-val">${esc(priceText)}</strong>
              <span class="p-view-lbl">${esc(t("view_specs"))}</span>
            </div>
          </div>
        </article>`;
    })
    .join("");
}

function syncSidebarUI() {
  el.brandOpts.forEach((b) => b.classList.toggle("active", b.dataset.brand === state.brand));
  el.modelChecks.forEach((c) => { c.checked = state.models.has(c.value); });
  el.catChecks.forEach((c) => { c.checked = state.categories.has(c.value); });
  el.pricePresets.forEach((btn) => {
    const mn = btn.dataset.min === "" ? null : Number(btn.dataset.min);
    const mx = btn.dataset.max === "" ? null : Number(btn.dataset.max);
    btn.classList.toggle("active", mn === state.minPrice && mx === state.maxPrice);
  });
}

function resetAll() {
  state.brand = "ALL";
  state.models.clear();
  state.categories.clear();
  state.minPrice = null;
  state.maxPrice = null;
  state.search = "";
  state.sort = "featured";
  state.page = 1;
  el.shopSearch.value = "";
  el.shopSort.value = "featured";
  el.priceMin.value = "";
  el.priceMax.value = "";
  syncSidebarUI();
  renderCatalog();
}

function renderShopStoreChannels() {
  const cfg = getCurrentRegionCfg();
  const rName = window.getPublicRegionName(cfg, state.lang);

  const pillEl = document.getElementById("shopStoresRegionPill");
  if (pillEl) {
    pillEl.textContent = `${cfg.flag} ${rName} · ${cfg.currency}`;
  }
  const pillsWrap = document.getElementById("shopStorePills");
  if (pillsWrap && typeof window.renderStoreQuickPillsHtml === "function") {
    pillsWrap.innerHTML = window.renderStoreQuickPillsHtml(CMS, state.region, state.lang);
  }
  const badge = document.getElementById("storesRegionBadge");
  if (badge) {
    badge.textContent = `${cfg.flag} ${rName} · ${cfg.currency} (${cfg.symbol.trim()})`;
  }
  const storesGrid = document.getElementById("storesGrid");
  if (storesGrid && typeof window.renderStoreCardsHtml === "function") {
    storesGrid.innerHTML = window.renderStoreCardsHtml(CMS, state.region, state.lang);
  }
}

function applyLanguage(lang) {
  state.lang = SHOP_I18N[lang] ? lang : "en";
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : state.lang;
  document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === state.lang));
  document.querySelectorAll("[data-i18n]").forEach((n) => {
    n.textContent = t(n.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((n) => {
    n.placeholder = t(n.dataset.i18nPlaceholder);
  });
  if (typeof window.renderSharedHeaderUI === "function") {
    window.renderSharedHeaderUI(CMS, state.lang, "products");
  }
  renderCategoryCheckboxes();
  updatePriceFilterLabels();
  renderShopStoreChannels();
  renderCatalog();
}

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
          .map((src, i) => `<button class="mthumb ${i === 0 ? "active" : ""}" data-src="${src}"><img src="${src}" alt="" /></button>`)
          .join("")
      : "";

  el.modalBadges.innerHTML = `
    <span class="p-brand ${bCls}" style="position:static;">${bLbl}</span>
    <span class="fit-tag">${getCatLabel(p.category)}</span>
    <span class="fit-tag">${p.badge || ""}</span>
  `;
  const regionCfg = getCurrentRegionCfg();
  const localBase = window.getProductLocalBasePrice(p, regionCfg);
  el.modalTitle.textContent = title;
  el.modalPrice.textContent = localBase > 0
    ? `${window.formatLocalPrice(p.price, regionCfg, p)} ${regionCfg.currency}`
    : "";
  el.modalDesc.textContent = desc;

  const esc = window.escapeHtml;
  el.modalSpecs.innerHTML = Object.entries(p.specs || {})
    .map(([k, v]) => `<div class="spec-item"><span>${esc(k)}</span><strong>${esc(v)}</strong></div>`)
    .join("");
  el.modalFitment.innerHTML = (p.fitment || []).map((f) => `<span class="fit-tag">${esc(f)}</span>`).join("");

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

async function initShop() {
  window.applyDeviceModeClass();
  window.addEventListener("resize", window.applyDeviceModeClass);

  // Parse optional URL params (?brand=ATAKA&cat=wheels&model=nmax&q=...)
  const params = new URLSearchParams(location.search);
  if (params.get("brand")) state.brand = params.get("brand").toUpperCase();
  if (params.get("cat")) state.categories.add(params.get("cat"));
  if (params.get("model")) state.models.add(params.get("model"));
  if (params.get("q")) {
    state.search = params.get("q");
    el.shopSearch.value = state.search;
    const hInp = document.getElementById("headerSearchInput");
    if (hInp) hInp.value = state.search;
  }

  el.mobileFilterToggle.addEventListener("click", () => {
    el.shopSidebar.classList.toggle("open");
  });

  // Language switcher (delegated across desktop bar & mobile drawer)
  window.bindLanguageSwitchers(applyLanguage);
  const savedLang = window.getManualLang();
  if (savedLang) applyLanguage(savedLang);

  // Brand filter
  el.brandOpts.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.brand = btn.dataset.brand;
      state.page = 1;
      syncSidebarUI();
      renderCatalog();
    });
  });

  // Model checkboxes
  el.modelChecks.forEach((cb) => {
    cb.addEventListener("change", () => {
      if (cb.checked) state.models.add(cb.value);
      else state.models.delete(cb.value);
      state.page = 1;
      renderCatalog();
    });
  });

  // Category checkboxes (delegated for dynamically added categories)
  const catWrap = document.getElementById("catFilterList");
  if (catWrap) {
    catWrap.addEventListener("change", (e) => {
      if (e.target.name !== "category") return;
      if (e.target.checked) state.categories.add(e.target.value);
      else state.categories.delete(e.target.value);
      state.page = 1;
      renderCatalog();
    });
  }

  // Price presets
  el.pricePresets.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.minPrice = btn.dataset.min === "" ? null : Number(btn.dataset.min);
      state.maxPrice = btn.dataset.max === "" ? null : Number(btn.dataset.max);
      const cfg = getCurrentRegionCfg();
      el.priceMin.value = state.minPrice !== null ? window.convertPrice(state.minPrice, cfg) : "";
      el.priceMax.value = state.maxPrice !== null ? window.convertPrice(state.maxPrice, cfg) : "";
      state.page = 1;
      syncSidebarUI();
      renderCatalog();
    });
  });

  el.priceApplyBtn.addEventListener("click", () => {
    const cfg = getCurrentRegionCfg();
    const rate = Number(cfg.rate || 1);
    state.minPrice = el.priceMin.value.trim() === "" ? null : Number(el.priceMin.value) / rate;
    state.maxPrice = el.priceMax.value.trim() === "" ? null : Number(el.priceMax.value) / rate;
    state.page = 1;
    syncSidebarUI();
    renderCatalog();
  });

  // Search & Sort
  el.shopSearch.addEventListener("input", (e) => {
    state.search = e.target.value;
    state.page = 1;
    renderCatalog();
  });
  el.shopSort.addEventListener("change", (e) => {
    state.sort = e.target.value;
    state.page = 1;
    renderCatalog();
  });

  el.sidebarClearBtn.addEventListener("click", resetAll);
  el.shopEmptyReset.addEventListener("click", resetAll);

  // Pagination
  el.paginationBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".page-btn");
    if (!btn || btn.disabled) return;
    state.page = Number(btn.dataset.p);
    renderCatalog();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Product click -> Dedicated Product Detail Page (product.html?id=...)
  el.shopGrid.addEventListener("click", (e) => {
    const card = e.target.closest(".product-card");
    if (card) location.href = `product.html?id=${encodeURIComponent(card.dataset.pid)}`;
  });
  el.shopGrid.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const card = e.target.closest(".product-card");
      if (card) {
        e.preventDefault();
        location.href = `product.html?id=${encodeURIComponent(card.dataset.pid)}`;
      }
    }
  });

  el.modalThumbs.addEventListener("click", (e) => {
    const btn = e.target.closest(".mthumb");
    if (!btn) return;
    el.modalThumbs.querySelectorAll(".mthumb").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    el.modalMainImg.src = btn.dataset.src;
  });
  el.modalCloseBtn.addEventListener("click", closeModal);
  el.modal.addEventListener("click", (e) => { if (e.target === el.modal) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  window.addEventListener("storage", (e) => {
    if (e.key === window.CMS_STORAGE_KEY) {
      CMS = window.loadCMSDataSync();
      updateBrandCounts();
      renderShopStoreChannels();
      renderCatalog();
    }
  });

  syncSidebarUI();

  // Fetch filtered public storefront bootstrap (single request, no stale seed fallback on error)
  const boot = await window.loadPublicBootstrapAsync();
  if (!boot.ok) {
    el.shopEmpty.hidden = true;
    el.resultMeta.textContent = state.lang === "zh" ? "加载失败" : "Failed to load";
    el.shopGrid.innerHTML = `
      <div style="grid-column:1 / -1;padding:42px 20px;text-align:center;background:#fff;border:1px solid var(--border);border-radius:14px;">
        <p style="margin:0 0 14px;color:#b91c1c;font-weight:700;">Failed to load catalog (${window.escapeHtml(boot.error || "network error")})</p>
        <button type="button" class="btn-moto btn-red" id="shopRetryBtn">Retry</button>
      </div>`;
    const retryBtn = document.getElementById("shopRetryBtn");
    if (retryBtn) retryBtn.addEventListener("click", () => location.reload());
    return;
  }
  CMS = boot.cms;
  state.region = boot.regionInfo.regionCode;
  updateBrandCounts();
  applyLanguage(window.resolveLangForRegion(boot.regionInfo.regionCode, boot.regionInfo.source));
}

document.addEventListener("DOMContentLoaded", initShop);
