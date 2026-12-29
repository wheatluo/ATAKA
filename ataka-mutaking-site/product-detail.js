/* ==========================================================================
   ATAKA RACING × MUTAKIN — Dedicated Product Detail Page (product-detail.js)
   ========================================================================== */

const PDP_I18N = {
  en: {
    nav_home: "HOME",
    nav_finder: "FINDER",
    nav_products: "PRODUCTS",
    nav_racing: "RACING",
    nav_support: "SUPPORT",
    nav_stores: "STORES",
    mb_finder: "BIKES",
    mb_racing: "RACING",
    price_note: "Estimated reference range · Visit official store for exact variant & voucher price",
    buy_tk: "BUY ON TIKTOK SHOP ↗",
    buy_sp: "SHOPEE OFFICIAL ↗",
    buy_lz: "LAZADA OFFICIAL ↗",
    ask_wa: "WHATSAPP TECH DESK ↗",
    back_catalog: "← Back to All Products",
    copy_link: "🔗 Copy Product Link",
    copied: "✅ Link Copied!",
    modal_specs: "TECHNICAL SPECIFICATIONS",
    modal_fitment: "COMPATIBLE MOTORCYCLE PLATFORMS",
    rel_kicker: "RECOMMENDED PAIRINGS",
    rel_title: "MORE PARTS FOR YOUR BUILD",
    view_specs: "DETAILS →",
    footer_rights: "All rights reserved.",
    cat_engine: "Engine & 4V Heads",
    cat_wheels: "Sport Rims",
    cat_suspension: "Suspension & Forks",
    cat_brakes: "Brakes & Chassis",
    cat_cooling: "Cooling & CDI",
    cat_gear: "Touring & Gear"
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
    price_note: "参考价格区间 · 具体规格与优惠价以本国官方旗舰店为准",
    buy_tk: "前往 TIKTOK SHOP ↗",
    buy_sp: "SHOPEE 官方店 ↗",
    buy_lz: "LAZADA 官方商城 ↗",
    ask_wa: "WHATSAPP 咨询适配 ↗",
    back_catalog: "← 返回全部产品",
    copy_link: "🔗 复制单品分享链接",
    copied: "✅ 链接已复制！",
    modal_specs: "核心技术参数",
    modal_fitment: "适配摩托车车型",
    rel_kicker: "同车型改装推荐",
    rel_title: "车友常一起搭配的改件",
    view_specs: "查看详情 →",
    footer_rights: "保留所有权利。",
    cat_engine: "引擎与四气门缸头",
    cat_wheels: "CNC 运动轮毂",
    cat_suspension: "前后减震系统",
    cat_brakes: "刹车与底盘平叉",
    cat_cooling: "散热与 CDI 电控",
    cat_gear: "尾箱与骑行装备"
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
    price_note: "Kisaran harga referensi · Cek toko resmi untuk varian & promo",
    buy_tk: "BELI DI TIKTOK SHOP ↗",
    buy_sp: "SHOPEE RESMI ↗",
    buy_lz: "LAZADA RESMI ↗",
    ask_wa: "TANYA WHATSAPP ↗",
    back_catalog: "← Kembali ke Katalog",
    copy_link: "🔗 Salin Tautan Produk",
    copied: "✅ Tautan Disalin!",
    modal_specs: "SPESIFIKASI TEKNIS",
    modal_fitment: "MODEL MOTOR COCOK",
    rel_kicker: "REKOMENDASI PASANGAN",
    rel_title: "PART LAIN UNTUK MOTOR ANDA",
    view_specs: "DETAIL →",
    footer_rights: "Hak cipta dilindungi.",
    cat_engine: "Mesin & Head 4V",
    cat_wheels: "Velg Sport CNC",
    cat_suspension: "Suspensi & Sok",
    cat_brakes: "Rem & Sasis",
    cat_cooling: "Radiator & CDI",
    cat_gear: "Touring & Gear"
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
    price_note: "Julat harga rujukan · Semak kedai rasmi untuk varian & baucar",
    buy_tk: "BELI DI TIKTOK SHOP ↗",
    buy_sp: "SHOPEE RASMI ↗",
    buy_lz: "LAZADA RASMI ↗",
    ask_wa: "TANYA WHATSAPP ↗",
    back_catalog: "← Kembali ke Semua Produk",
    copy_link: "🔗 Salin Pautan Produk",
    copied: "✅ Pautan Disalin!",
    modal_specs: "SPESIFIKASI TEKNIKAL",
    modal_fitment: "MODEL MOTOSIKAL SERASI",
    rel_kicker: "CADANGAN PADANAN",
    rel_title: "ALAT GANTI LAIN UNTUK MODEL INI",
    view_specs: "BUTIRAN →",
    footer_rights: "Hak cipta terpelihara.",
    cat_engine: "Enjin & Superhead 4V",
    cat_wheels: "Sport Rim CNC",
    cat_suspension: "Suspensi & Fork",
    cat_brakes: "Brek & Casis",
    cat_cooling: "Radiator & CDI",
    cat_gear: "Touring & Pakaian"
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
    price_note: "ช่วงราคาอ้างอิง · ตรวจสอบราคาและโค้ดส่วนลดจริงได้ที่ร้านค้าทางการ",
    buy_tk: "ซื้อที่ TIKTOK SHOP ↗",
    buy_sp: "SHOPEE ทางการ ↗",
    buy_lz: "LAZADA ทางการ ↗",
    ask_wa: "ปรึกษาช่าง WHATSAPP ↗",
    back_catalog: "← กลับไปหน้าสินค้าทั้งหมด",
    copy_link: "🔗 คัดลอกลิงก์สินค้า",
    copied: "✅ คัดลอกลิงก์แล้ว!",
    modal_specs: "ข้อมูลทางเทคนิค",
    modal_fitment: "รุ่นรถจักรยานยนต์ที่รองรับ",
    rel_kicker: "อะไหล่แนะนำสำหรับรุ่นนี้",
    rel_title: "สินค้าอื่นที่เข้าชุดกับรถคุณ",
    view_specs: "ดูรายละเอียด →",
    footer_rights: "สงวนลิขสิทธิ์",
    cat_engine: "เครื่องยนต์ & ฝาสูบ 4V",
    cat_wheels: "ล้อแม็กสปอร์ต CNC",
    cat_suspension: "โช้คอัพหน้า-หลัง",
    cat_brakes: "เบรก & ช่วงล่าง",
    cat_cooling: "หม้อน้ำ & กล่องไฟ CDI",
    cat_gear: "กล่องท้าย & อุปกรณ์ขี่"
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
    price_note: "Khoảng giá tham khảo · Xem giá chính xác và ưu đãi tại cửa hàng chính hãng",
    buy_tk: "TIKTOK SHOP ↗",
    buy_sp: "SHOPEE ↗",
    buy_lz: "LAZADA ↗",
    ask_wa: "WHATSAPP ↗",
    back_catalog: "← Quay lại danh mục",
    copy_link: "🔗 Sao chép link sản phẩm",
    copied: "✅ Đã sao chép!",
    modal_specs: "THÔNG SỐ KỸ THUẬT",
    modal_fitment: "DÒNG XE TƯƠNG THÍCH",
    rel_kicker: "GỢI Ý PHỐI ĐỒ",
    rel_title: "PHỤ TÙNG KHÁC CHO XE CỦA BẠN",
    view_specs: "CHI TIẾT →",
    footer_rights: "Bảo lưu mọi quyền.",
    cat_engine: "Động cơ & Đầu 4V",
    cat_wheels: "Mâm CNC",
    cat_suspension: "Phuộc trước/sau",
    cat_brakes: "Phanh & Gắp",
    cat_cooling: "Két nước & CDI",
    cat_gear: "Thùng & Đồ bảo hộ"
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
    price_note: "Faixa de preço estimada · Confira o valor exato e cupons na loja oficial",
    buy_tk: "TIKTOK SHOP ↗",
    buy_sp: "SHOPEE ↗",
    buy_lz: "LAZADA ↗",
    ask_wa: "WHATSAPP ↗",
    back_catalog: "← Voltar ao Catálogo",
    copy_link: "🔗 Copiar Link do Produto",
    copied: "✅ Link Copiado!",
    modal_specs: "ESPECIFICAÇÕES TÉCNICAS",
    modal_fitment: "MOTOS COMPATÍVEIS",
    rel_kicker: "COMBINAÇÕES RECOMENDADAS",
    rel_title: "MAIS PEÇAS PARA SUA MOTO",
    view_specs: "DETALHES →",
    footer_rights: "Todos os direitos reservados.",
    cat_engine: "Motor & Cabeçotes 4V",
    cat_wheels: "Rodas CNC",
    cat_suspension: "Suspensão & Bengalas",
    cat_brakes: "Freios & Balança",
    cat_cooling: "Radiador & CDI",
    cat_gear: "Baús & Acessórios"
  }
};

let CMS = { settings: { regions: window.DEFAULT_REGIONS }, products: [] };
const state = {
  lang: "en",
  region: "GLOBAL",
  product: null,
  availableInRegion: true,
  buyChannels: [],
  related: [],
  status: "loading",
  errorMsg: ""
};

function t(k) {
  return (PDP_I18N[state.lang] && PDP_I18N[state.lang][k]) || PDP_I18N.en[k] || k;
}

function getCatLabel(cat) {
  return window.getCategoryLabel(CMS, cat, state.lang);
}

function getStateTexts(kind) {
  const map = {
    not_found: {
      en: ["Product Not Found", "This part does not exist or is no longer published."],
      zh: ["未找到该产品", "该配件不存在或已下架，请返回产品中心浏览其他在售配件。"],
      th: ["ไม่พบสินค้านี้", "สินค้านี้ไม่มีอยู่ในระบบหรือถูกถอดออกแล้ว"],
      id: ["Produk Tidak Ditemukan", "Produk ini tidak ada atau sudah tidak ditayangkan."],
      vi: ["Không tìm thấy sản phẩm", "Sản phẩm này không tồn tại hoặc đã ngừng hiển thị."],
      pt: ["Produto Não Encontrado", "Este produto não existe ou não está mais disponível."],
      my: ["Produk Tidak Ditemui", "Produk ini tidak wujud atau telah dinyahaktifkan."]
    },
    error: {
      en: ["Unable to Load Product", "Connection failed. Please retry in a moment."],
      zh: ["加载失败", "无法连接到服务器获取商品信息，请稍后重试。"],
      th: ["โหลดข้อมูลไม่สำเร็จ", "ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้ กรุณาลองใหม่"],
      id: ["Gagal Memuat Produk", "Koneksi gagal. Silakan coba lagi."],
      vi: ["Không thể tải sản phẩm", "Kết nối thất bại. Vui lòng thử lại."],
      pt: ["Erro ao Carregar Produto", "Falha na conexão. Tente novamente."],
      my: ["Gagal Memuatkan Produk", "Sambungan gagal. Sila cuba semula."]
    }
  };
  return (map[kind] && map[kind][state.lang]) || map[kind].en;
}

function copyTextFallback(text) {
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch (_) {
    return false;
  }
}

function renderProduct() {
  const esc = window.escapeHtml;
  const safeUrl = window.safeHttpUrl;
  const statePanel = document.getElementById("pdpStatePanel");
  const contentEl = document.getElementById("pdpContent");
  const relSec = document.getElementById("pdpRelatedSec");
  const retryBtn = document.getElementById("pdpStateRetryBtn");

  if (state.status === "loading") {
    if (statePanel) statePanel.hidden = true;
    if (relSec) relSec.hidden = true;
    return;
  }

  if (state.status === "not_found" || state.status === "error" || !state.product) {
    const kind = state.status === "error" ? "error" : "not_found";
    const [stTitle, stDesc] = getStateTexts(kind);
    if (contentEl) contentEl.hidden = true;
    if (relSec) relSec.hidden = true;
    if (statePanel) {
      statePanel.hidden = false;
      document.getElementById("pdpStateTitle").textContent = stTitle;
      document.getElementById("pdpStateDesc").textContent = stDesc;
      if (retryBtn) retryBtn.hidden = kind !== "error";
    }
    document.getElementById("pdpCrumbName").textContent = stTitle;
    document.title = `${stTitle} — ATAKA RACING × MUTAKIN`;
    return;
  }

  if (statePanel) statePanel.hidden = true;
  if (contentEl) contentEl.hidden = false;

  const p = state.product;
  const cfg = window.getRegionConfig(CMS, state.region);
  const title = (p.name && (p.name[state.lang] || p.name.en)) || p.id;
  const desc = (p.desc && (p.desc[state.lang] || p.desc.en)) || "";
  const bCls = p.isCollab ? "collab" : p.brand === "MUTAKIN" ? "mutakin" : "ataka";
  const bLbl = p.isCollab ? "ATAKA × MUTAKIN" : p.brand === "MUTAKIN" ? "MUTAKIN" : "ATAKA RACING";
  const fbSrc = safeUrl(p.fallback || "assets/ataka-engine.jpg", true) || "assets/ataka-engine.jpg";
  const mainSrc = safeUrl(p.img || fbSrc, true) || fbSrc;

  document.title = `${title} — ATAKA RACING × MUTAKIN`;
  document.getElementById("pdpCrumbName").textContent = title;
  document.getElementById("pdpTitle").textContent = title;
  document.getElementById("pdpDesc").textContent = desc;

  const mainStage = document.getElementById("pdpMainStage");
  mainStage.classList.toggle("is-poster", !!p.isPoster);
  const mainImg = document.getElementById("pdpMainImg");
  mainImg.src = mainSrc;
  mainImg.alt = title;
  mainImg.onerror = function () {
    this.onerror = null;
    this.src = fbSrc;
  };

  const gallery = Array.isArray(p.gallery) && p.gallery.length
    ? p.gallery.map((g) => safeUrl(g, true)).filter(Boolean)
    : [mainSrc];
  const thumbs = document.getElementById("pdpThumbs");
  thumbs.innerHTML =
    gallery.length > 1
      ? gallery
          .map(
            (src, i) =>
              `<button class="pdp-thumb ${i === 0 ? "active" : ""}" data-src="${esc(src)}"><img src="${esc(src)}" alt="" /></button>`
          )
          .join("")
      : "";

  document.getElementById("pdpBadges").innerHTML = `
    <span class="p-brand ${bCls}" style="position:static;">${esc(bLbl)}</span>
    <span class="fit-tag">${esc(getCatLabel(p.category))}</span>
    ${p.badge ? `<span class="fit-tag">${esc(p.badge)}</span>` : ""}
  `;

  const localBasePrice = window.getProductLocalBasePrice(p, cfg);
  document.getElementById("pdpPriceRange").textContent = localBasePrice > 0
    ? window.formatPriceRange(p.price, cfg, p)
    : cfg.symbol + " —";
  const rName = state.lang === "zh" ? cfg.nameZh : cfg.nameEn;
  document.getElementById("pdpRegionPill").textContent = `${cfg.flag} ${rName} · ${cfg.currency}`;

  const buyGrid = document.getElementById("pdpBuyGrid");
  if (buyGrid && typeof window.renderProductBuyButtonsHtml === "function") {
    buyGrid.innerHTML = window.renderProductBuyButtonsHtml(
      CMS,
      state.region,
      state.lang,
      p,
      state.availableInRegion ? state.buyChannels : []
    );
  }

  document.getElementById("pdpSpecs").innerHTML = Object.entries(p.specs || {})
    .map(([k, v]) => `<div class="spec-item"><span>${esc(k)}</span><strong>${esc(v)}</strong></div>`)
    .join("");
  document.getElementById("pdpFitment").innerHTML = (p.fitment || [])
    .map((f) => `<span class="fit-tag">${esc(f)}</span>`)
    .join("");

  const related = Array.isArray(state.related) ? state.related : [];
  if (related.length) {
    relSec.hidden = false;
    document.getElementById("pdpRelatedGrid").innerHTML = related
      .map((rp) => {
        const rt = (rp.name && (rp.name[state.lang] || rp.name.en)) || rp.id;
        const rCls = rp.isCollab ? "collab" : rp.brand === "MUTAKIN" ? "mutakin" : "ataka";
        const rLbl = rp.isCollab ? "ATAKA × MUTAKIN" : rp.brand === "MUTAKIN" ? "MUTAKIN" : "ATAKA RACING";
        const rpBase = window.getProductLocalBasePrice(rp, cfg);
        const rPrice = rpBase > 0 ? window.formatPriceRange(rp.price, cfg, rp) : "";
        const rFb = safeUrl(rp.fallback || "assets/ataka-engine.jpg", true) || "assets/ataka-engine.jpg";
        const rImg = safeUrl(rp.img || rFb, true) || rFb;
        return `
          <a href="product.html?id=${encodeURIComponent(rp.id)}" class="product-card ${rp.brand === "MUTAKIN" ? "is-mutakin" : ""}">
            <div class="p-thumb ${rp.isPoster ? "is-poster" : ""}">
              <span class="p-brand ${rCls}">${esc(rLbl)}</span>
              <img src="${esc(rImg)}" alt="${esc(rt)}" loading="lazy" onerror="this.onerror=null;this.src='${esc(rFb)}';" />
              <span class="p-badge">${esc(rp.badge || "")}</span>
            </div>
            <div class="p-info">
              <span class="p-cat">${esc(getCatLabel(rp.category))}</span>
              <h3 class="p-name">${esc(rt)}</h3>
              <div class="p-cta" style="display:flex;justify-content:space-between;align-items:center;">
                <strong style="font-size:0.9rem;color:#0f172a;">${esc(rPrice)}</strong>
                <span>${esc(t("view_specs"))}</span>
              </div>
            </div>
          </a>`;
      })
      .join("");
  } else {
    relSec.hidden = true;
  }
}

function applyLanguage(lang) {
  state.lang = PDP_I18N[lang] ? lang : "en";
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : state.lang;
  document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === state.lang));
  document.querySelectorAll("[data-i18n]").forEach((n) => {
    n.textContent = t(n.dataset.i18n);
  });
  if (typeof window.renderSharedHeaderUI === "function") {
    window.renderSharedHeaderUI(CMS, state.lang, "products");
  }
  renderProduct();
}

async function loadAndRenderPDP() {
  const pid = new URLSearchParams(location.search).get("id") || "";
  const res = await window.loadPublicProductAsync(pid);
  if (res.regionInfo) {
    state.region = res.regionInfo.regionCode;
    CMS = {
      settings: { regions: res.regionInfo.regions || window.DEFAULT_REGIONS },
      categories: res.categories || window.DEFAULT_CATEGORIES,
      products: []
    };
  }
  if (!res.ok) {
    state.product = null;
    state.buyChannels = [];
    state.related = [];
    state.status = res.status === "error" ? "error" : "not_found";
    applyLanguage(window.resolveLangForRegion(state.region, res.regionInfo ? res.regionInfo.source : "fallback"));
    return;
  }
  state.status = "ok";
  state.product = res.product;
  state.availableInRegion = res.availableInRegion !== false;
  state.buyChannels = res.buyChannels || [];
  state.related = res.related || [];
  applyLanguage(window.resolveLangForRegion(state.region, res.regionInfo.source));
}

async function initPDP() {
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

  document.getElementById("pdpThumbs").addEventListener("click", (e) => {
    const btn = e.target.closest(".pdp-thumb");
    if (!btn) return;
    document.querySelectorAll(".pdp-thumb").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("pdpMainImg").src = btn.dataset.src;
  });

  // Lightbox zoom on main image
  const lb = document.getElementById("photoLightbox");
  const lbImg = document.getElementById("lightboxImg");
  const lbCap = document.getElementById("lightboxCaption");
  document.getElementById("pdpMainStage").addEventListener("click", () => {
    lbImg.src = document.getElementById("pdpMainImg").src;
    lbCap.textContent = document.getElementById("pdpTitle").textContent;
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
  });
  const closeLb = () => {
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
  };
  document.getElementById("lightboxClose").addEventListener("click", closeLb);
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });

  const retryBtn = document.getElementById("pdpStateRetryBtn");
  if (retryBtn) {
    retryBtn.addEventListener("click", () => loadAndRenderPDP());
  }

  // Copy link button (only report success when copy actually succeeds)
  document.getElementById("pdpCopyLinkBtn").addEventListener("click", async () => {
    const btn = document.getElementById("pdpCopyLinkBtn");
    let copied = false;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(location.href);
        copied = true;
      } catch (_) {}
    }
    if (!copied) {
      copied = copyTextFallback(location.href);
    }
    if (copied) {
      btn.textContent = t("copied");
    } else {
      btn.textContent = state.lang === "zh" ? "⚠️ 复制失败，请手动复制地址栏" : "⚠️ Copy failed — copy URL manually";
    }
    setTimeout(() => { btn.textContent = t("copy_link"); }, 2200);
  });

  await loadAndRenderPDP();
}

document.addEventListener("DOMContentLoaded", initPDP);
