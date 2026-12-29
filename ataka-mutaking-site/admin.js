/* ==========================================================================
   ATAKA RACING × MUTAKIN — Full-Stack CMS Admin Studio Logic
   Supports BOTH Real Python Backend API (/api/cms, /api/upload, /api/auth)
   AND zero-server localStorage fallback!
   ========================================================================== */

const CAT_LABELS = {
  engine: "引擎与四气门缸头",
  wheels: "CNC 运动轮毂",
  suspension: "前后减震系统",
  brakes: "刹车与底盘平叉",
  cooling: "散热与 CDI 电控",
  gear: "尾箱与骑行装备"
};

const PANEL_TITLES = {
  overview: "后台总览",
  products: "产品库管理",
  hero: "首页轮播海报",
  racing: "赛事冠军与赛场",
  ambassadors: "摩展模特大片",
  settings: "店铺链接与 FAQ"
};

let cmsData = window.loadCMSDataSync();
let activeSettingsRegion = "TH";
let pendingImportPayload = null;

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("show"), 2800);
}

function openLoginModal() {
  const m = document.getElementById("loginModal");
  m.classList.add("open");
  m.setAttribute("aria-hidden", "false");
}

function closeLoginModal() {
  const m = document.getElementById("loginModal");
  m.classList.remove("open");
  m.setAttribute("aria-hidden", "true");
}

function updateBackendBadge() {
  const dot = document.getElementById("backendDot");
  const title = document.getElementById("backendStatusTitle");
  const desc = document.getElementById("backendStatusDesc");
  const loginBtn = document.getElementById("openLoginBtn");

  if (window.CMS_BACKEND_ONLINE) {
    dot.classList.add("online");
    const hasToken = !!sessionStorage.getItem(window.CMS_TOKEN_KEY);
    title.textContent = hasToken ? "后端 API 已连接（已登录）" : "后端 API 已连接（待登录）";
    desc.innerHTML = "修改将真实写入服务器 <code>data/cms.json</code>，上传图片保存至 <code>assets/uploads/</code>。";
    loginBtn.hidden = hasToken;
  } else {
    dot.classList.remove("online");
    title.textContent = "本地离线预览模式";
    desc.innerHTML = "双击 <code>start-server.bat</code> 启动 Python 后端即可开启持久化数据库与真实文件上传。";
    loginBtn.hidden = true;
  }
}

function switchPanel(name) {
  document.querySelectorAll(".nav-item").forEach((b) => b.classList.toggle("active", b.dataset.panel === name));
  document.querySelectorAll(".panel").forEach((p) => p.classList.toggle("active", p.id === `panel-${name}`));
  document.getElementById("panelTitle").textContent = PANEL_TITLES[name] || "CMS 后台";
}

function renderKPIs() {
  const prods = cmsData.products || [];
  const pub = prods.filter((p) => p.published !== false);
  document.getElementById("kpiPublished").textContent = pub.length;
  document.getElementById("kpiAtaka").textContent = prods.filter((p) => p.brand === "ATAKA").length;
  document.getElementById("kpiMutakin").textContent = prods.filter((p) => p.brand === "MUTAKIN").length;
  document.getElementById("kpiDraft").textContent = prods.length - pub.length;

  document.getElementById("navProdCount").textContent = prods.length;
  document.getElementById("navHeroCount").textContent = (cmsData.heroSlides || []).length;
  document.getElementById("navRaceCount").textContent =
    (cmsData.champions || []).length + (cmsData.trackHighlights || []).length;
  document.getElementById("navAmbCount").textContent = (cmsData.ambassadors || []).length;
  document.getElementById("lastSavedText").textContent = `上次发布：${cmsData.updatedAt || "默认初始版"}`;
}

function renderProductsTable() {
  const q = document.getElementById("adminProdSearch").value.trim().toLowerCase();
  const brandF = document.getElementById("adminBrandFilter").value;
  const catF = document.getElementById("adminCatFilter").value;
  const modelF = document.getElementById("adminModelFilter").value;
  const priceF = document.getElementById("adminPriceFilter").value;
  const marketF = document.getElementById("adminMarketFilter").value;
  const tbody = document.getElementById("adminProdTbody");
  const regions = (cmsData.settings && cmsData.settings.regions) || window.DEFAULT_REGIONS;
  const activeRegionCodes = window.ALL_REGION_CODES || ["TH", "PH", "ID", "BR", "VN", "CN", "GLOBAL", "MY"];

  const rows = (cmsData.products || [])
    .map((p, idx) => ({ p, idx }))
    .filter(({ p }) => {
      if (brandF !== "ALL" && p.brand !== brandF) return false;
      if (catF !== "all" && p.category !== catF) return false;
      if (modelF !== "all" && !(p.models || []).includes(modelF)) return false;
      if (marketF !== "all" && !window.isProductAvailableInRegion(p, marketF)) return false;
      if (priceF !== "all") {
        const [mn, mx] = priceF.split("-").map(Number);
        const pr = Number(p.price || 0);
        if (pr < mn || pr > mx) return false;
      }
      if (q) {
        const hay = `${p.id} ${p.name?.zh || ""} ${p.name?.en || ""} ${(p.fitment || []).join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

  tbody.innerHTML = rows
    .map(({ p, idx }) => {
      const isPub = p.published !== false;
      const bCls = p.isCollab ? "tag-collab" : p.brand === "MUTAKIN" ? "tag-mutakin" : "tag-ataka";
      const bTxt = p.isCollab ? "ATAKA × MUTAKIN" : p.brand === "MUTAKIN" ? "MUTAKIN" : "ATAKA RACING";
      const fits = (p.fitment || []).slice(0, 2).map((f) => `<span class="tag-fit">${f}</span>`).join("");

      const enabledCodes = activeRegionCodes.filter((c) => window.isProductAvailableInRegion(p, c));
      const marketTags =
        enabledCodes.length === activeRegionCodes.length
          ? `<span class="tag-mk">全站 8 区</span>`
          : enabledCodes.length === 0
            ? `<span class="tag-mk" style="background:#fef2f2;color:#b91c1c;border-color:#fecaca;">未分配国家</span>`
            : enabledCodes
                .slice(0, 6)
                .map((c) => `<span class="tag-mk ${c === "MY" ? "is-my" : ""}">${c}</span>`)
                .join("") + (enabledCodes.length > 6 ? `<span class="tag-mk">+${enabledCodes.length - 6}</span>` : "");

      const displayPrice =
        marketF !== "all" && regions[marketF]
          ? window.formatLocalPrice(p.price, regions[marketF], p)
          : `$${p.price || 0}`;

      return `
        <tr class="${isPub ? "" : "is-draft"}">
          <td><img class="tbl-thumb" src="${p.img}" alt="" onerror="this.src='${p.fallback || "assets/ataka-engine.jpg"}'" /></td>
          <td>
            <span class="tbl-name-zh">${p.name?.zh || p.name?.en || p.id}</span>
            <span class="tbl-name-en">${p.name?.en || ""}</span>
            <span class="tbl-sku">#${p.id} · ${p.badge || ""}</span>
          </td>
          <td><span class="tag-brand ${bCls}">${bTxt}</span></td>
          <td>${CAT_LABELS[p.category] || p.category}</td>
          <td><strong style="color:#0f172a;">${displayPrice}</strong></td>
          <td>${marketTags}</td>
          <td>${fits}</td>
          <td>
            <label class="switch">
              <input type="checkbox" class="toggle-pub" data-idx="${idx}" ${isPub ? "checked" : ""} />
              <span class="slider"></span>
            </label>
          </td>
          <td>
            <div class="row-actions">
              <button class="act-btn edit-prod" data-idx="${idx}">编辑</button>
              <button class="act-btn del del-prod" data-idx="${idx}">删除</button>
            </div>
          </td>
        </tr>`;
    })
    .join("");
}

function renderHeroEditors() {
  document.getElementById("heroEditorList").innerHTML = (cmsData.heroSlides || [])
    .map(
      (s, i) => `
      <div class="media-editor-card">
        <div class="media-editor-grid">
          <div>
            <div class="media-preview-box"><img src="${s.img}" id="heroPrev_${i}" alt="" /></div>
            <div class="field">
              <label>海报路径 / URL</label>
              <input type="text" class="hero-f" data-idx="${i}" data-key="img" value="${s.img}" />
            </div>
            <label class="upload-btn">📁 上传新海报<input type="file" class="hero-up" data-idx="${i}" accept="image/*" hidden /></label>
          </div>
          <div>
            <h3 style="margin:0 0 10px;">首屏轮播 #${i + 1}</h3>
            <div class="form-grid-2">
              <div class="field"><label>中文角标</label><input type="text" class="hero-f" data-idx="${i}" data-key="kickerZh" value="${s.kickerZh || ""}" /></div>
              <div class="field"><label>英文角标</label><input type="text" class="hero-f" data-idx="${i}" data-key="kickerEn" value="${s.kickerEn || ""}" /></div>
              <div class="field"><label>中文主标题（可用 &lt;br/&gt;）</label><input type="text" class="hero-f" data-idx="${i}" data-key="titleZh" value="${(s.titleZh || "").replace(/"/g, "&quot;")}" /></div>
              <div class="field"><label>英文主标题（可用 &lt;br/&gt;）</label><input type="text" class="hero-f" data-idx="${i}" data-key="titleEn" value="${(s.titleEn || "").replace(/"/g, "&quot;")}" /></div>
            </div>
            <div class="field"><label>中文副标题</label><textarea rows="2" class="hero-f" data-idx="${i}" data-key="descZh">${s.descZh || ""}</textarea></div>
            <div class="field"><label>英文副标题</label><textarea rows="2" class="hero-f" data-idx="${i}" data-key="descEn">${s.descEn || ""}</textarea></div>
          </div>
        </div>
      </div>`
    )
    .join("");
}

function renderRacingEditors() {
  document.getElementById("champEditorList").innerHTML = (cmsData.champions || [])
    .map(
      (c, i) => `
      <div class="media-editor-card">
        <div class="media-editor-grid">
          <div>
            <div class="media-preview-box portrait"><img src="${c.img}" id="champPrev_${i}" alt="" /></div>
            <div class="field"><label>海报路径</label><input type="text" class="champ-f" data-idx="${i}" data-key="img" value="${c.img}" /></div>
            <div class="upload-row">
              <label class="upload-btn">📁 上传新海报<input type="file" class="champ-up" data-idx="${i}" accept="image/*" hidden /></label>
              <button type="button" class="act-btn del del-champ" data-idx="${i}">删除</button>
            </div>
          </div>
          <div>
            <div class="form-grid-2">
              <div class="field"><label>顶部红色徽章（如 🇲🇾 NATIONAL RECORD）</label><input type="text" class="champ-f" data-idx="${i}" data-key="badge" value="${c.badge || ""}" /></div>
              <div class="field"><label>中文标题</label><input type="text" class="champ-f" data-idx="${i}" data-key="titleZh" value="${c.titleZh || ""}" /></div>
              <div class="field"><label>英文标题</label><input type="text" class="champ-f" data-idx="${i}" data-key="titleEn" value="${c.titleEn || ""}" /></div>
              <div class="field"><label>中文副标题</label><input type="text" class="champ-f" data-idx="${i}" data-key="subZh" value="${c.subZh || ""}" /></div>
            </div>
            <div class="field"><label>英文副标题</label><input type="text" class="champ-f" data-idx="${i}" data-key="subEn" value="${c.subEn || ""}" /></div>
          </div>
        </div>
      </div>`
    )
    .join("");

  document.getElementById("trackEditorList").innerHTML = (cmsData.trackHighlights || [])
    .map(
      (tr, i) => `
      <div class="media-editor-card">
        <div class="media-editor-grid">
          <div>
            <div class="media-preview-box"><img src="${tr.img}" id="trkPrev_${i}" alt="" /></div>
            <div class="field"><label>图片路径</label><input type="text" class="trk-f" data-idx="${i}" data-key="img" value="${tr.img}" /></div>
            <div class="upload-row">
              <label class="upload-btn">📁 上传赛场图<input type="file" class="trk-up" data-idx="${i}" accept="image/*" hidden /></label>
              <button type="button" class="act-btn del del-trk" data-idx="${i}">删除</button>
            </div>
          </div>
          <div>
            <div class="form-grid-2">
              <div class="field"><label>中文标题</label><input type="text" class="trk-f" data-idx="${i}" data-key="titleZh" value="${tr.titleZh || ""}" /></div>
              <div class="field"><label>英文标题</label><input type="text" class="trk-f" data-idx="${i}" data-key="titleEn" value="${tr.titleEn || ""}" /></div>
              <div class="field"><label>中文说明</label><input type="text" class="trk-f" data-idx="${i}" data-key="subZh" value="${tr.subZh || ""}" /></div>
              <div class="field"><label>英文说明</label><input type="text" class="trk-f" data-idx="${i}" data-key="subEn" value="${tr.subEn || ""}" /></div>
            </div>
          </div>
        </div>
      </div>`
    )
    .join("");
}

function renderAmbEditors() {
  document.getElementById("ambEditorList").innerHTML = (cmsData.ambassadors || [])
    .map(
      (a, i) => `
      <div class="media-editor-card">
        <div class="media-preview-box portrait"><img src="${a.img}" id="ambPrev_${i}" alt="" /></div>
        <div class="field"><label>图片路径</label><input type="text" class="amb-f" data-idx="${i}" data-key="img" value="${a.img}" /></div>
        <div class="field"><label>中文标题</label><input type="text" class="amb-f" data-idx="${i}" data-key="capZh" value="${a.capZh || ""}" /></div>
        <div class="field"><label>英文标题</label><input type="text" class="amb-f" data-idx="${i}" data-key="capEn" value="${a.capEn || ""}" /></div>
        <div class="upload-row">
          <label class="upload-btn">📁 替换图片<input type="file" class="amb-up" data-idx="${i}" accept="image/*" hidden /></label>
          <button type="button" class="act-btn del del-amb" data-idx="${i}">删除</button>
        </div>
      </div>`
    )
    .join("");
}

const CH_BADGE_COLORS = {
  tiktok: "#111827",
  shopee: "#ee4d2d",
  lazada: "#0f146d",
  aliexpress: "#e62e04",
  taobao: "#ff5000",
  pinduoduo: "#e02e24",
  douyin: "#111827",
  whatsapp: "#16a34a",
  wechat: "#07c160"
};

function renderRegionEditor(code) {
  activeSettingsRegion = code || activeSettingsRegion || "TH";
  const regions = (cmsData.settings && cmsData.settings.regions) || window.DEFAULT_REGIONS;
  const cfg = regions[activeSettingsRegion] || window.DEFAULT_REGIONS.GLOBAL;

  document.querySelectorAll(".region-tab").forEach((b) =>
    b.classList.toggle("active", b.dataset.region === activeSettingsRegion)
  );
  document.getElementById("regionEditorTitle").textContent = `${cfg.flag} ${cfg.nameZh}（${cfg.currency} · ${cfg.symbol.trim()}）`;

  const feCb = document.getElementById("regFrontendEnabled");
  const isGlobal = activeSettingsRegion === "GLOBAL";
  feCb.checked = isGlobal ? true : cfg.frontendEnabled !== false;
  feCb.disabled = isGlobal;
  document.getElementById("regReservedNote").hidden = !(activeSettingsRegion === "MY" || (!isGlobal && !feCb.checked));

  const qsCode = isGlobal ? "US" : activeSettingsRegion;
  const extra = !isGlobal && !feCb.checked ? "&preview_hidden=1" : "";
  document.getElementById("regionTestHomeLink").href = `index.html?country=${qsCode}${extra}`;
  document.getElementById("regionTestShopLink").href = `products.html?country=${qsCode}${extra}`;

  document.getElementById("regCurrency").value = cfg.currency || "";
  document.getElementById("regSymbol").value = cfg.symbol || "";
  document.getElementById("regRate").value = cfg.rate ?? 1;

  const order = cfg.channelOrder || Object.keys(cfg.channels || {});
  const chs = cfg.channels || {};
  document.getElementById("regChannelsEditor").innerHTML = order
    .map((key) => {
      const meta = window.CHANNEL_META[key] || { badge: key.toUpperCase(), names: { zh: key } };
      const ch = chs[key] || { enabled: true, url: "" };
      const enabled = ch.enabled !== false;
      const bg = CH_BADGE_COLORS[key] || "#0f172a";
      return `
        <div class="reg-ch-row ${enabled ? "" : "is-off"}" data-ch-key="${key}">
          <div class="reg-ch-brand">
            <span class="reg-ch-badge" style="background:${bg};">${meta.badge}</span>
            <span>${meta.names?.zh || meta.names?.en || key}</span>
          </div>
          <label class="reg-ch-switch">
            <input type="checkbox" class="reg-ch-toggle" data-ch-key="${key}" ${enabled ? "checked" : ""} />
            <span>${enabled ? "已开启" : "已关闭"}</span>
          </label>
          <input type="url" class="reg-ch-url" data-ch-key="${key}" value="${ch.url || ""}" placeholder="填写该平台官方店铺链接..." />
        </div>`;
    })
    .join("");
}

function saveCurrentRegionInputsToState() {
  if (!cmsData.settings) cmsData.settings = {};
  if (!cmsData.settings.regions) {
    cmsData.settings.regions = JSON.parse(JSON.stringify(window.DEFAULT_REGIONS));
  }
  const prev = cmsData.settings.regions[activeSettingsRegion] || window.DEFAULT_REGIONS[activeSettingsRegion] || {};
  const channels = JSON.parse(JSON.stringify(prev.channels || {}));

  document.querySelectorAll("#regChannelsEditor .reg-ch-row").forEach((row) => {
    const key = row.dataset.chKey;
    const toggle = row.querySelector(".reg-ch-toggle");
    const urlInp = row.querySelector(".reg-ch-url");
    if (!key) return;
    channels[key] = {
      enabled: toggle ? toggle.checked : true,
      url: urlInp ? urlInp.value.trim() : ""
    };
  });

  const feCb = document.getElementById("regFrontendEnabled");
  const updated = {
    ...prev,
    frontendEnabled: activeSettingsRegion === "GLOBAL" ? true : (feCb ? feCb.checked : true),
    currency: document.getElementById("regCurrency").value.trim().toUpperCase() || prev.currency || "USD",
    symbol: document.getElementById("regSymbol").value || prev.symbol || "$",
    rate: Number(document.getElementById("regRate").value) || prev.rate || 1,
    channels
  };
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
  Object.keys(channels).forEach((k) => {
    if (flatMap[k]) updated[flatMap[k]] = channels[k].url;
  });
  cmsData.settings.regions[activeSettingsRegion] = updated;
  if (activeSettingsRegion === "GLOBAL") {
    cmsData.settings.whatsappUrl = updated.whatsappUrl || "https://wa.me/";
  }
}

function renderSettingsAndFaqs() {
  const s = cmsData.settings || {};
  renderRegionEditor(activeSettingsRegion);
  document.getElementById("setSkuStat").value = s.skuStat || "550+";
  document.getElementById("setMarketsStat").value = s.marketsStat || "5";
  document.getElementById("setRecordStat").value = s.recordStat || "6.76s";

  document.getElementById("faqEditorList").innerHTML = (cmsData.faqs || [])
    .map(
      (f, i) => `
      <div class="media-editor-card">
        <div class="subsec-bar">
          <strong>FAQ #${i + 1}</strong>
          <button type="button" class="act-btn del del-faq" data-idx="${i}">删除</button>
        </div>
        <div class="form-grid-2">
          <div class="field"><label>中文问题</label><input type="text" class="faq-f" data-idx="${i}" data-key="qZh" value="${f.qZh || ""}" /></div>
          <div class="field"><label>英文问题</label><input type="text" class="faq-f" data-idx="${i}" data-key="qEn" value="${f.qEn || ""}" /></div>
          <div class="field"><label>中文回答</label><textarea rows="2" class="faq-f" data-idx="${i}" data-key="aZh">${f.aZh || ""}</textarea></div>
          <div class="field"><label>英文回答</label><textarea rows="2" class="faq-f" data-idx="${i}" data-key="aEn">${f.aEn || ""}</textarea></div>
        </div>
      </div>`
    )
    .join("");
}

function renderAllAdmin() {
  renderKPIs();
  renderProductsTable();
  renderHeroEditors();
  renderRacingEditors();
  renderAmbEditors();
  renderSettingsAndFaqs();
  updateBackendBadge();
}

/* Product Drawer */
function openProductDrawer(idx) {
  const drawer = document.getElementById("prodDrawer");
  const isNew = idx === -1;
  document.getElementById("drawerTitle").textContent = isNew ? "新增产品" : "编辑产品";
  document.getElementById("pfIndex").value = idx;

  const p = isNew
    ? {
        id: `NEW-${Date.now().toString().slice(-6)}`,
        brand: "ATAKA",
        isCollab: false,
        isPoster: false,
        category: "engine",
        badge: "CNC Racing",
        name: { zh: "", en: "" },
        desc: { zh: "", en: "" },
        img: "assets/ataka-engine.jpg",
        fallback: "assets/ataka-engine.jpg",
        models: ["exciter"],
        fitment: ["Exciter 150/155"],
        specs: { Material: "6061-T6 CNC Alloy", Fitment: "Direct Bolt-On" },
        tiktokUrl: "",
        shopeeUrl: "",
        published: true
      }
    : cmsData.products[idx];

  document.getElementById("pfImgPreview").src = p.img;
  document.getElementById("pfImgUrl").value = p.img;
  document.getElementById("pfIsPoster").checked = !!p.isPoster;
  document.getElementById("pfBrand").value = p.isCollab ? "COLLAB" : p.brand;
  document.getElementById("pfCategory").value = p.category;
  document.getElementById("pfId").value = p.id;
  document.getElementById("pfPrice").value = p.price || 59;
  document.getElementById("pfBadge").value = p.badge || "";
  document.getElementById("pfNameZh").value = p.name?.zh || "";
  document.getElementById("pfNameEn").value = p.name?.en || "";
  document.getElementById("pfDescZh").value = p.desc?.zh || "";
  document.getElementById("pfDescEn").value = p.desc?.en || "";
  document.getElementById("pfFitment").value = (p.fitment || []).join(", ");
  document.getElementById("pfSpecs").value = Object.entries(p.specs || {})
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");
  document.getElementById("pfTiktok").value = p.tiktokUrl || "";
  document.getElementById("pfShopee").value = p.shopeeUrl || "";
  document.getElementById("pfPublished").checked = p.published !== false;

  const mset = new Set(p.models || []);
  document.querySelectorAll("#pfModelsGrid input[type=checkbox]").forEach((cb) => {
    cb.checked = mset.has(cb.value);
  });

  // Render per-country availability & independent price inputs
  const regions = (cmsData.settings && cmsData.settings.regions) || window.DEFAULT_REGIONS;
  const codes = window.ALL_REGION_CODES || ["TH", "PH", "ID", "BR", "VN", "CN", "GLOBAL", "MY"];
  document.getElementById("pfMarketsGrid").innerHTML = codes
    .map((code) => {
      const rc = regions[code] || window.DEFAULT_REGIONS[code];
      const mk = (p.markets && p.markets[code]) || {};
      const enabled = mk.enabled !== false;
      const localPrice = mk.price && Number(mk.price) > 0 ? mk.price : "";
      const label = code === "MY" ? "🇲🇾 马来西亚 (预留)" : `${rc.flag} ${rc.nameZh.replace(/（.*）/, "")}`;
      return `
        <div class="pf-mk-row ${code === "MY" ? "is-reserved" : ""}" data-mk-code="${code}">
          <label class="pf-mk-check">
            <input type="checkbox" class="pf-mk-cb" value="${code}" ${enabled ? "checked" : ""} />
            <span>${label}</span>
          </label>
          <div class="pf-mk-price-wrap">
            <span>${rc.symbol.trim()}</span>
            <input type="number" class="pf-mk-price" data-mk-code="${code}" min="0" step="1" placeholder="自动折算" value="${localPrice}" />
          </div>
        </div>`;
    })
    .join("");

  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
}

function closeProductDrawer() {
  const drawer = document.getElementById("prodDrawer");
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
}

async function publishAll() {
  saveCurrentRegionInputsToState();
  const gCfg = (cmsData.settings.regions && cmsData.settings.regions.GLOBAL) || window.DEFAULT_REGIONS.GLOBAL;
  cmsData.settings = {
    ...(cmsData.settings || {}),
    tiktokUrl: gCfg.tiktokUrl || "https://www.tiktok.com/",
    shopeeUrl: gCfg.shopeeUrl || "https://shopee.com/",
    lazadaUrl: gCfg.lazadaUrl || "https://www.lazada.com/",
    whatsappUrl: gCfg.whatsappUrl || "https://wa.me/",
    skuStat: document.getElementById("setSkuStat").value.trim() || "550+",
    marketsStat: document.getElementById("setMarketsStat").value.trim() || "5",
    recordStat: document.getElementById("setRecordStat").value.trim() || "6.76s"
  };

  try {
    cmsData = await window.saveCMSDataAsync(cmsData);
    renderKPIs();
    showToast(
      window.CMS_BACKEND_ONLINE
        ? "✅ 已写入服务器 data/cms.json，官网实时生效！"
        : "✅ 已保存至本地预览，刷新官网即可查看！"
    );
  } catch (err) {
    if (err.code === 401) {
      showToast("🔐 请先登录管理员账号再发布");
      openLoginModal();
    } else {
      showToast("⚠️ 保存失败：" + err.message);
    }
  }
}

async function handleImageUpload(file, onSuccess) {
  if (!file) return;
  try {
    showToast("⏳ 正在处理图片...");
    const url = await window.uploadImageAsync(file);
    onSuccess(url);
    showToast(
      window.CMS_BACKEND_ONLINE
        ? "✅ 图片已真实上传至服务器 assets/uploads/"
        : "✅ 图片已载入预览，点「保存并发布」生效"
    );
  } catch (err) {
    if (err.code === 401) {
      showToast("🔐 请先登录后再上传文件");
      openLoginModal();
    } else {
      showToast("⚠️ 上传失败：" + err.message);
    }
  }
}

async function initAdmin() {
  // Load from real backend if running on http://localhost:8080, else localStorage
  cmsData = await window.loadCMSDataAsync();
  renderAllAdmin();

  // Check backend auth session
  if (window.CMS_BACKEND_ONLINE) {
    const token = sessionStorage.getItem(window.CMS_TOKEN_KEY) || "";
    try {
      const res = await fetch("/api/auth/check", { headers: { "X-Admin-Token": token } });
      const data = await res.json();
      if (!data.authenticated) {
        sessionStorage.removeItem(window.CMS_TOKEN_KEY);
        updateBackendBadge();
        openLoginModal();
      }
    } catch (_) {}
  }

  // Login form
  document.getElementById("openLoginBtn").addEventListener("click", openLoginModal);
  document.getElementById("loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const errEl = document.getElementById("loginErr");
    errEl.hidden = true;
    const username = document.getElementById("loginUser").value.trim();
    const password = document.getElementById("loginPass").value.trim();
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });
      const out = await res.json();
      if (!res.ok || !out.ok) {
        errEl.textContent = out.error || "登录失败";
        errEl.hidden = false;
        return;
      }
      sessionStorage.setItem(window.CMS_TOKEN_KEY, out.token);
      closeLoginModal();
      updateBackendBadge();
      showToast("🔓 管理员登录成功");
    } catch (err) {
      errEl.textContent = "无法连接后端服务器";
      errEl.hidden = false;
    }
  });

  // Nav switching
  document.querySelectorAll(".nav-item").forEach((b) =>
    b.addEventListener("click", () => switchPanel(b.dataset.panel))
  );
  document.querySelectorAll("[data-goto-panel]").forEach((b) =>
    b.addEventListener("click", () => switchPanel(b.dataset.gotoPanel))
  );

  // Topbar actions
  document.getElementById("publishAllBtn").addEventListener("click", publishAll);

  document.getElementById("exportJsonBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(cmsData, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "ataka-mutakin-cms.json";
    a.click();
    showToast("📦 已导出完整 JSON 数据");
  });

  document.getElementById("resetDefaultBtn").addEventListener("click", async () => {
    if (!confirm("确定重置为默认初始数据吗？")) return;
    if (window.CMS_BACKEND_ONLINE) {
      const token = sessionStorage.getItem(window.CMS_TOKEN_KEY) || "";
      const res = await fetch("/api/reset", { method: "POST", headers: { "X-Admin-Token": token } });
      if (res.status === 401) {
        openLoginModal();
        return;
      }
      if (res.ok) cmsData = await res.json();
    } else {
      localStorage.removeItem(window.CMS_STORAGE_KEY);
      cmsData = window.loadCMSDataSync();
    }
    renderAllAdmin();
    showToast("↺ 已恢复默认初始数据");
  });

  // Products controls
  document.getElementById("adminProdSearch").addEventListener("input", renderProductsTable);
  document.getElementById("adminBrandFilter").addEventListener("change", renderProductsTable);
  document.getElementById("adminCatFilter").addEventListener("change", renderProductsTable);
  document.getElementById("adminModelFilter").addEventListener("change", renderProductsTable);
  document.getElementById("adminPriceFilter").addEventListener("change", renderProductsTable);
  document.getElementById("adminMarketFilter").addEventListener("change", renderProductsTable);
  document.getElementById("addNewProdBtn").addEventListener("click", () => openProductDrawer(-1));

  // Quick market selection buttons inside product drawer
  document.getElementById("mkSelectAllBtn").addEventListener("click", () => {
    document.querySelectorAll("#pfMarketsGrid .pf-mk-cb").forEach((cb) => { cb.checked = true; });
  });
  document.getElementById("mkSelectSeaBtn").addEventListener("click", () => {
    const sea = new Set(["TH", "PH", "ID", "BR", "VN"]);
    document.querySelectorAll("#pfMarketsGrid .pf-mk-cb").forEach((cb) => { cb.checked = sea.has(cb.value); });
  });
  document.getElementById("mkClearAllBtn").addEventListener("click", () => {
    document.querySelectorAll("#pfMarketsGrid .pf-mk-cb").forEach((cb) => { cb.checked = false; });
  });

  document.getElementById("adminProdTbody").addEventListener("change", (e) => {
    if (e.target.classList.contains("toggle-pub")) {
      cmsData.products[Number(e.target.dataset.idx)].published = e.target.checked;
      publishAll();
      renderProductsTable();
    }
  });

  document.getElementById("adminProdTbody").addEventListener("click", (e) => {
    const ed = e.target.closest(".edit-prod");
    if (ed) openProductDrawer(Number(ed.dataset.idx));
    const dl = e.target.closest(".del-prod");
    if (dl) {
      const idx = Number(dl.dataset.idx);
      if (confirm(`确认删除产品「${cmsData.products[idx].name?.zh || cmsData.products[idx].id}」？`)) {
        cmsData.products.splice(idx, 1);
        publishAll();
        renderProductsTable();
      }
    }
  });

  // Product Drawer
  document.getElementById("drawerCloseBtn").addEventListener("click", closeProductDrawer);
  document.getElementById("drawerCancelBtn").addEventListener("click", closeProductDrawer);
  document.getElementById("prodDrawer").addEventListener("click", (e) => {
    if (e.target.id === "prodDrawer") closeProductDrawer();
  });
  document.getElementById("pfImgUrl").addEventListener("input", (e) => {
    if (e.target.value.trim()) document.getElementById("pfImgPreview").src = e.target.value.trim();
  });
  document.getElementById("pfImgFile").addEventListener("change", (e) => {
    handleImageUpload(e.target.files[0], (url) => {
      document.getElementById("pfImgUrl").value = url;
      document.getElementById("pfImgPreview").src = url;
    });
  });

  document.getElementById("prodForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const idx = Number(document.getElementById("pfIndex").value);
    const bVal = document.getElementById("pfBrand").value;
    const isCollab = bVal === "COLLAB";
    const brand = isCollab ? "ATAKA" : bVal;
    const models = Array.from(document.querySelectorAll("#pfModelsGrid input:checked")).map((c) => c.value);
    const fitment = document
      .getElementById("pfFitment")
      .value.split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const specs = {};
    document
      .getElementById("pfSpecs")
      .value.split("\n")
      .forEach((l) => {
        const i = l.indexOf(":");
        if (i > 0) specs[l.slice(0, i).trim()] = l.slice(i + 1).trim();
      });

    const ex = idx >= 0 ? cmsData.products[idx] : null;
    const nameEn = document.getElementById("pfNameEn").value.trim();
    const nameZh = document.getElementById("pfNameZh").value.trim();
    const descEn = document.getElementById("pfDescEn").value.trim();
    const descZh = document.getElementById("pfDescZh").value.trim();

    const markets = {};
    document.querySelectorAll("#pfMarketsGrid .pf-mk-row").forEach((row) => {
      const code = row.dataset.mkCode;
      const cb = row.querySelector(".pf-mk-cb");
      const pr = row.querySelector(".pf-mk-price");
      const pVal = pr && pr.value.trim() !== "" ? Number(pr.value) : null;
      markets[code] = {
        enabled: cb ? cb.checked : true,
        price: pVal && pVal > 0 ? pVal : null
      };
    });

    const item = {
      ...(ex || {}),
      id: document.getElementById("pfId").value.trim(),
      price: Number(document.getElementById("pfPrice").value) || 0,
      brand,
      isCollab,
      isPoster: document.getElementById("pfIsPoster").checked,
      category: document.getElementById("pfCategory").value,
      badge: document.getElementById("pfBadge").value.trim(),
      name: { ...(ex?.name || {}), en: nameEn || nameZh, zh: nameZh || nameEn },
      desc: { ...(ex?.desc || {}), en: descEn || descZh, zh: descZh || descEn },
      markets,
      img: document.getElementById("pfImgUrl").value.trim() || "assets/ataka-engine.jpg",
      fallback: brand === "MUTAKIN" ? "assets/mutaking-chassis.jpg" : "assets/ataka-engine.jpg",
      models: models.length ? models : ["exciter"],
      fitment: fitment.length ? fitment : ["Universal SEA"],
      specs,
      tiktokUrl: document.getElementById("pfTiktok").value.trim(),
      shopeeUrl: document.getElementById("pfShopee").value.trim(),
      published: document.getElementById("pfPublished").checked
    };

    if (idx >= 0) cmsData.products[idx] = item;
    else cmsData.products.unshift(item);

    closeProductDrawer();
    publishAll();
    renderProductsTable();
  });

  // Hero editors
  document.getElementById("heroEditorList").addEventListener("input", (e) => {
    if (!e.target.classList.contains("hero-f")) return;
    const i = Number(e.target.dataset.idx);
    cmsData.heroSlides[i][e.target.dataset.key] = e.target.value;
    if (e.target.dataset.key === "img") document.getElementById(`heroPrev_${i}`).src = e.target.value;
  });
  document.getElementById("heroEditorList").addEventListener("change", (e) => {
    if (!e.target.classList.contains("hero-up")) return;
    const i = Number(e.target.dataset.idx);
    handleImageUpload(e.target.files[0], (url) => {
      cmsData.heroSlides[i].img = url;
      document.getElementById(`heroPrev_${i}`).src = url;
      document.querySelector(`.hero-f[data-idx="${i}"][data-key="img"]`).value = url;
    });
  });

  // Champions & Track editors
  document.getElementById("addChampBtn").addEventListener("click", () => {
    cmsData.champions.push({
      id: `champ-${Date.now()}`,
      img: "assets/official/racing-posters/racing-poster-07.jpg",
      badge: "🏆 CHAMPION",
      titleEn: "NEW RACING CHAMPIONSHIP",
      titleZh: "新增赛事荣誉海报",
      subEn: "Southeast Asia Official Partner",
      subZh: "东南亚官方赛事赞助"
    });
    renderRacingEditors();
    renderKPIs();
  });
  document.getElementById("addTrackBtn").addEventListener("click", () => {
    cmsData.trackHighlights.push({
      id: `trk-${Date.now()}`,
      img: "assets/official/racing-posters/racing-poster-01.jpg",
      titleEn: "Trackside Highlight",
      titleZh: "新增赛场实拍",
      subEn: "ASEAN Motorsport Series",
      subZh: "东南亚摩托车赛事"
    });
    renderRacingEditors();
    renderKPIs();
  });

  document.getElementById("panel-racing").addEventListener("input", (e) => {
    if (e.target.classList.contains("champ-f")) {
      const i = Number(e.target.dataset.idx);
      cmsData.champions[i][e.target.dataset.key] = e.target.value;
      if (e.target.dataset.key === "img") document.getElementById(`champPrev_${i}`).src = e.target.value;
    } else if (e.target.classList.contains("trk-f")) {
      const i = Number(e.target.dataset.idx);
      cmsData.trackHighlights[i][e.target.dataset.key] = e.target.value;
      if (e.target.dataset.key === "img") document.getElementById(`trkPrev_${i}`).src = e.target.value;
    }
  });
  document.getElementById("panel-racing").addEventListener("change", (e) => {
    if (e.target.classList.contains("champ-up")) {
      const i = Number(e.target.dataset.idx);
      handleImageUpload(e.target.files[0], (url) => {
        cmsData.champions[i].img = url;
        document.getElementById(`champPrev_${i}`).src = url;
        document.querySelector(`.champ-f[data-idx="${i}"][data-key="img"]`).value = url;
      });
    } else if (e.target.classList.contains("trk-up")) {
      const i = Number(e.target.dataset.idx);
      handleImageUpload(e.target.files[0], (url) => {
        cmsData.trackHighlights[i].img = url;
        document.getElementById(`trkPrev_${i}`).src = url;
        document.querySelector(`.trk-f[data-idx="${i}"][data-key="img"]`).value = url;
      });
    }
  });
  document.getElementById("panel-racing").addEventListener("click", (e) => {
    const dc = e.target.closest(".del-champ");
    if (dc) {
      cmsData.champions.splice(Number(dc.dataset.idx), 1);
      renderRacingEditors();
      renderKPIs();
    }
    const dt = e.target.closest(".del-trk");
    if (dt) {
      cmsData.trackHighlights.splice(Number(dt.dataset.idx), 1);
      renderRacingEditors();
      renderKPIs();
    }
  });

  // Ambassadors editors
  document.getElementById("addAmbBtn").addEventListener("click", () => {
    cmsData.ambassadors.push({
      id: `amb-${Date.now()}`,
      img: "assets/official/models/model-01.jpg",
      capEn: "Moto Show Exhibition",
      capZh: "摩展现场实拍"
    });
    renderAmbEditors();
    renderKPIs();
  });
  document.getElementById("ambEditorList").addEventListener("input", (e) => {
    if (!e.target.classList.contains("amb-f")) return;
    const i = Number(e.target.dataset.idx);
    cmsData.ambassadors[i][e.target.dataset.key] = e.target.value;
    if (e.target.dataset.key === "img") document.getElementById(`ambPrev_${i}`).src = e.target.value;
  });
  document.getElementById("ambEditorList").addEventListener("change", (e) => {
    if (!e.target.classList.contains("amb-up")) return;
    const i = Number(e.target.dataset.idx);
    handleImageUpload(e.target.files[0], (url) => {
      cmsData.ambassadors[i].img = url;
      document.getElementById(`ambPrev_${i}`).src = url;
      document.querySelector(`.amb-f[data-idx="${i}"][data-key="img"]`).value = url;
    });
  });
  document.getElementById("ambEditorList").addEventListener("click", (e) => {
    const da = e.target.closest(".del-amb");
    if (da) {
      cmsData.ambassadors.splice(Number(da.dataset.idx), 1);
      renderAmbEditors();
      renderKPIs();
    }
  });

  // FAQ editors
  document.getElementById("addFaqBtn").addEventListener("click", () => {
    cmsData.faqs.push({ qZh: "新问题标题", qEn: "New FAQ Question", aZh: "请输入回答内容", aEn: "Answer text here" });
    renderSettingsAndFaqs();
  });
  document.getElementById("faqEditorList").addEventListener("input", (e) => {
    if (!e.target.classList.contains("faq-f")) return;
    cmsData.faqs[Number(e.target.dataset.idx)][e.target.dataset.key] = e.target.value;
  });
  document.getElementById("faqEditorList").addEventListener("click", (e) => {
    const df = e.target.closest(".del-faq");
    if (df) {
      cmsData.faqs.splice(Number(df.dataset.idx), 1);
      renderSettingsAndFaqs();
    }
  });

  // Multi-Region Settings Tabs & Channel Switches
  document.getElementById("regionTabs").addEventListener("click", (e) => {
    const tab = e.target.closest(".region-tab");
    if (!tab) return;
    saveCurrentRegionInputsToState();
    renderRegionEditor(tab.dataset.region);
  });
  ["regCurrency", "regSymbol", "regRate"].forEach((id) => {
    const inp = document.getElementById(id);
    if (inp) inp.addEventListener("input", saveCurrentRegionInputsToState);
  });
  document.getElementById("regFrontendEnabled").addEventListener("change", () => {
    saveCurrentRegionInputsToState();
    renderRegionEditor(activeSettingsRegion);
  });
  document.getElementById("regChannelsEditor").addEventListener("change", (e) => {
    if (e.target.classList.contains("reg-ch-toggle")) {
      const row = e.target.closest(".reg-ch-row");
      if (row) {
        row.classList.toggle("is-off", !e.target.checked);
        const span = e.target.nextElementSibling;
        if (span) span.textContent = e.target.checked ? "已开启" : "已关闭";
      }
      saveCurrentRegionInputsToState();
    }
  });
  document.getElementById("regChannelsEditor").addEventListener("input", (e) => {
    if (e.target.classList.contains("reg-ch-url")) {
      saveCurrentRegionInputsToState();
    }
  });

  // Bulk Excel / CSV Product Import Modal
  const importModal = document.getElementById("importModal");
  const importFileInput = document.getElementById("importFileInput");
  const importStatusHint = document.getElementById("importStatusHint");
  const importResultArea = document.getElementById("importResultArea");
  const importCommitBtn = document.getElementById("importCommitBtn");

  function openImportModal() {
    pendingImportPayload = null;
    importFileInput.value = "";
    importStatusHint.textContent = "";
    importResultArea.hidden = true;
    importCommitBtn.disabled = true;
    importModal.classList.add("open");
    importModal.setAttribute("aria-hidden", "false");
  }
  function closeImportModal() {
    importModal.classList.remove("open");
    importModal.setAttribute("aria-hidden", "true");
  }

  document.getElementById("openImportBtn").addEventListener("click", openImportModal);
  document.getElementById("importCloseBtn").addEventListener("click", closeImportModal);
  document.getElementById("importCancelBtn").addEventListener("click", closeImportModal);
  importModal.addEventListener("click", (e) => {
    if (e.target === importModal) closeImportModal();
  });

  document.getElementById("downloadSampleCsvBtn").addEventListener("click", () => {
    const sample = [
      "product_id,brand,product_name,category,price,main_image,product_description,fitment",
      "ATAKA-DEMO-01,ATAKA,ATAKA RACING 4V CNC Superhead 22/25mm Exciter 150 Y15ZR,Engine,150,assets/ataka-engine.jpg,High-flow 4V CNC cylinder head for 63-66mm blocks,Exciter 150 / Y15ZR",
      "MUTAKIN-DEMO-02,MUTAKIN,MUTAKIN 511 CNC Sport Rim 14 inch Click 125 Vario,Wheels,125,assets/mutaking-chassis.jpg,Lightweight CNC alloy wheel set with bearings,Click 125 / Vario 150",
      "THIRD-PARTY-99,YSS,YSS G-Sport Rear Shock Absorber (Will Be Auto-Filtered),Suspension,110,,Third party brand sample to verify auto filter,NMAX 155"
    ].join("\n");
    const blob = new Blob(["\uFEFF" + sample], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "ataka-mutakin-import-template.csv";
    a.click();
    showToast("📄 已下载标准 CSV 导入模板");
  });

  async function runBulkImport(mode) {
    if (!window.CMS_BACKEND_ONLINE) {
      showToast("⚠️ 批量导入表格需要先运行 start-server.bat 启动 Python 后端");
      return;
    }
    const file = importFileInput.files && importFileInput.files[0];
    if (!file && !pendingImportPayload) {
      showToast("请先选择一个 .xlsx 或 .csv 文件");
      return;
    }

    let payload = pendingImportPayload;
    if (mode === "preview" || !payload) {
      const contentBase64 = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
      payload = {
        filename: file.name,
        contentBase64,
        sourceCurrency: document.getElementById("importCurrency").value,
        duplicateStrategy: document.getElementById("importDupStrategy").value
      };
      pendingImportPayload = payload;
    }

    importStatusHint.textContent = mode === "commit" ? "⏳ 正在写入产品库..." : "⏳ 正在解析并过滤杂牌...";
    const token = sessionStorage.getItem(window.CMS_TOKEN_KEY) || "";
    try {
      const res = await fetch("/api/products/import", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Admin-Token": token
        },
        body: JSON.stringify({ ...payload, mode })
      });
      if (res.status === 401) {
        importStatusHint.textContent = "🔐 请先登录管理员账号";
        openLoginModal();
        return;
      }
      const data = await res.json();
      if (!res.ok || !data.ok) {
        importStatusHint.textContent = "❌ " + (data.error || "解析失败");
        return;
      }

      const s = data.summary;
      if (mode === "commit") {
        cmsData = await window.loadCMSDataAsync();
        renderAllAdmin();
        closeImportModal();
        showToast(`✅ 成功导入 ${s.createdCount} 款新品，更新 ${s.updatedCount} 款（已自动过滤 ${s.skippedBrandCount} 条杂牌）`);
        return;
      }

      importStatusHint.textContent = `解析完成：共扫描 ${s.totalRows} 行数据`;
      importResultArea.hidden = false;
      importCommitBtn.disabled = s.readyCount === 0;

      document.getElementById("importKpiRow").innerHTML = `
        <div class="import-kpi ok"><span>可导入自有品牌</span><strong>${s.readyCount}</strong></div>
        <div class="import-kpi"><span>ATAKA / MUTAKIN</span><strong>${s.atakaCount} / ${s.mutakinCount}</strong></div>
        <div class="import-kpi warn"><span>已自动拦截杂牌</span><strong>${s.skippedBrandCount}</strong></div>
        <div class="import-kpi"><span>跳过重复 / 合并行</span><strong>${s.skippedDupCount}</strong></div>
      `;

      document.getElementById("importPreviewTbody").innerHTML = (data.preview || [])
        .map((p) => {
          const bCls = p.isCollab ? "tag-collab" : p.brand === "MUTAKIN" ? "tag-mutakin" : "tag-ataka";
          const bTxt = p.isCollab ? "ATAKA × MUTAKIN" : p.brand;
          return `
            <tr>
              <td><img class="tbl-thumb" style="width:40px;height:40px;" src="${p.img}" alt="" onerror="this.src='${p.fallback}'" /></td>
              <td>
                <div style="font-weight:700;color:#0f172a;">${p.name?.en || p.id}</div>
                <div style="font-size:0.7rem;color:#64748b;">#${p.id} · ${p.badge || ""}</div>
              </td>
              <td><span class="tag-brand ${bCls}">${bTxt}</span></td>
              <td>${CAT_LABELS[p.category] || p.category}</td>
              <td><strong>$${p.price || 0}</strong></td>
              <td>${(p.fitment || []).slice(0, 2).join(", ")}</td>
            </tr>`;
        })
        .join("") || `<tr><td colspan="6" style="text-align:center;color:#64748b;padding:18px;">未检测到符合条件的 ATAKA / MUTAKIN 自有品牌产品</td></tr>`;

      const skipped = data.skippedBrands || [];
      const skipBox = document.getElementById("importSkippedDetails");
      skipBox.hidden = skipped.length === 0;
      document.getElementById("importSkippedSummary").textContent = `🚫 查看已自动拦截的杂牌/非自有品牌明细（${s.skippedBrandCount} 条）`;
      document.getElementById("importSkippedList").innerHTML = skipped
        .map((x) => `<li><strong>${x.name}</strong> — <span>${x.reason}</span></li>`)
        .join("");
    } catch (err) {
      importStatusHint.textContent = "❌ 请求失败：" + err.message;
    }
  }

  document.getElementById("importPreviewBtn").addEventListener("click", () => runBulkImport("preview"));
  importCommitBtn.addEventListener("click", () => runBulkImport("commit"));
}

document.addEventListener("DOMContentLoaded", initAdmin);
