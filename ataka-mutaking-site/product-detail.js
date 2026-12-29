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

let CMS = window.loadCMSDataSync();
const state = { lang: "en", region: "GLOBAL", product: null };

function t(k) {
  return (PDP_I18N[state.lang] && PDP_I18N[state.lang][k]) || PDP_I18N.en[k] || k;
}

function getCatLabel(cat) {
  return t(`cat_${cat}`) || cat;
}

function renderProduct() {
  const prods = (CMS.products || []).filter(
    (p) => p.published !== false && window.isProductAvailableInRegion(p, state.region)
  );
  const allPub = (CMS.products || []).filter((p) => p.published !== false);
  const params = new URLSearchParams(location.search);
  const pid = params.get("id");
  const p = prods.find((x) => x.id === pid) || allPub.find((x) => x.id === pid) || prods[0] || allPub[0];
  if (!p) return;
  state.product = p;

  const cfg = window.getRegionConfig(CMS, state.region);
  const title = (p.name && (p.name[state.lang] || p.name.en)) || p.id;
  const desc = (p.desc && (p.desc[state.lang] || p.desc.en)) || "";
  const bCls = p.isCollab ? "collab" : p.brand === "MUTAKIN" ? "mutakin" : "ataka";
  const bLbl = p.isCollab ? "ATAKA × MUTAKIN" : p.brand === "MUTAKIN" ? "MUTAKIN" : "ATAKA RACING";

  document.title = `${title} — ATAKA RACING × MUTAKIN`;
  document.getElementById("pdpCrumbName").textContent = title;
  document.getElementById("pdpTitle").textContent = title;
  document.getElementById("pdpDesc").textContent = desc;

  const mainStage = document.getElementById("pdpMainStage");
  mainStage.classList.toggle("is-poster", !!p.isPoster);
  const mainImg = document.getElementById("pdpMainImg");
  mainImg.src = p.img;
  mainImg.alt = title;
  mainImg.onerror = function () {
    this.onerror = null;
    this.src = p.fallback || "assets/ataka-engine.jpg";
  };

  const gallery = p.gallery && p.gallery.length ? p.gallery : [p.img];
  const thumbs = document.getElementById("pdpThumbs");
  thumbs.innerHTML =
    gallery.length > 1
      ? gallery
          .map(
            (src, i) =>
              `<button class="pdp-thumb ${i === 0 ? "active" : ""}" data-src="${src}"><img src="${src}" alt="" /></button>`
          )
          .join("")
      : "";

  document.getElementById("pdpBadges").innerHTML = `
    <span class="p-brand ${bCls}" style="position:static;">${bLbl}</span>
    <span class="fit-tag">${getCatLabel(p.category)}</span>
    <span class="fit-tag">${p.badge || ""}</span>
  `;

  document.getElementById("pdpPriceRange").textContent = p.price
    ? window.formatPriceRange(p.price, cfg, p)
    : cfg.symbol + " —";
  const rName = state.lang === "zh" ? cfg.nameZh : cfg.nameEn;
  document.getElementById("pdpRegionPill").textContent = `${cfg.flag} ${rName} · ${cfg.currency}`;

  const buyGrid = document.getElementById("pdpBuyGrid");
  if (buyGrid && typeof window.renderProductBuyButtonsHtml === "function") {
    buyGrid.innerHTML = window.renderProductBuyButtonsHtml(CMS, state.region, state.lang, p);
  }

  document.getElementById("pdpSpecs").innerHTML = Object.entries(p.specs || {})
    .map(([k, v]) => `<div class="spec-item"><span>${k}</span><strong>${v}</strong></div>`)
    .join("");
  document.getElementById("pdpFitment").innerHTML = (p.fitment || [])
    .map((f) => `<span class="fit-tag">${f}</span>`)
    .join("");

  // Related products sharing bike models or category
  const pModels = new Set(p.models || []);
  const related = prods
    .filter((x) => x.id !== p.id)
    .map((x) => {
      const modelOverlap = (x.models || []).filter((m) => pModels.has(m)).length;
      const catMatch = x.category === p.category ? 1 : 0;
      return { x, score: modelOverlap * 2 + catMatch };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map((o) => o.x);

  const relSec = document.getElementById("pdpRelatedSec");
  if (related.length) {
    relSec.hidden = false;
    document.getElementById("pdpRelatedGrid").innerHTML = related
      .map((rp) => {
        const rt = (rp.name && (rp.name[state.lang] || rp.name.en)) || rp.id;
        const rCls = rp.isCollab ? "collab" : rp.brand === "MUTAKIN" ? "mutakin" : "ataka";
        const rLbl = rp.isCollab ? "ATAKA × MUTAKIN" : rp.brand === "MUTAKIN" ? "MUTAKIN" : "ATAKA RACING";
        const rPrice = rp.price ? window.formatPriceRange(rp.price, cfg, rp) : "";
        return `
          <a href="product.html?id=${encodeURIComponent(rp.id)}" class="product-card ${rp.brand === "MUTAKIN" ? "is-mutakin" : ""}">
            <div class="p-thumb ${rp.isPoster ? "is-poster" : ""}">
              <span class="p-brand ${rCls}">${rLbl}</span>
              <img src="${rp.img}" alt="${rt}" loading="lazy" onerror="this.onerror=null;this.src='${rp.fallback || "assets/ataka-engine.jpg"}';" />
              <span class="p-badge">${rp.badge || ""}</span>
            </div>
            <div class="p-info">
              <span class="p-cat">${getCatLabel(rp.category)}</span>
              <h3 class="p-name">${rt}</h3>
              <div class="p-cta" style="display:flex;justify-content:space-between;align-items:center;">
                <strong style="font-size:0.9rem;color:#0f172a;">${rPrice}</strong>
                <span>${t("view_specs")}</span>
              </div>
            </div>
          </a>`;
      })
      .join("");
  }
}

function applyLanguage(lang) {
  state.lang = PDP_I18N[lang] ? lang : "en";
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : state.lang;
  document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === state.lang));
  document.querySelectorAll("[data-i18n]").forEach((n) => {
    n.textContent = t(n.dataset.i18n);
  });
  renderProduct();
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

  // Copy link button
  document.getElementById("pdpCopyLinkBtn").addEventListener("click", async () => {
    const btn = document.getElementById("pdpCopyLinkBtn");
    try {
      await navigator.clipboard.writeText(location.href);
    } catch (_) {}
    btn.textContent = t("copied");
    setTimeout(() => { btn.textContent = t("copy_link"); }, 2200);
  });

  CMS = await window.loadCMSDataAsync();
  const regInfo = await window.detectRegionAsync(CMS);
  state.region = regInfo.regionCode;
  applyLanguage(window.resolveLangForRegion(regInfo.regionCode, regInfo.source));
}

document.addEventListener("DOMContentLoaded", initPDP);
