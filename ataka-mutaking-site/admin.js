/* ==========================================================================
   ATAKA RACING × MUTAKIN — Full-Stack CMS Admin Studio Logic (v5.1)
   - Strict auth-first flow (no unauthenticated /api/cms fetch)
   - Optimistic locking (If-Match version) on full publish
   - Single-product atomic CRUD endpoints (safe for concurrent editors & 500+/country)
   - 50/page product table pagination + cross-language search
   - Bound previewId bulk import with auto-invalidation on option changes
   - Strict error feedback (never fakes success or drops user edits on failure)
   ========================================================================== */

const PANEL_TITLES = {
  overview: "后台总览",
  products: "产品库管理",
  hero: "首页轮播海报",
  racing: "赛事冠军与赛场",
  ambassadors: "摩展模特大片",
  settings: "店铺链接与 FAQ",
  inquiries: "客户留言"
};

const INQ_TOPIC_LABELS = {
  fitment: "适配与参数",
  order: "官方订单",
  product: "产品咨询",
  other: "其他问题"
};

const INQ_STATUS_LABELS = {
  unread: "未读",
  read: "已读",
  replied: "已回复"
};

const ADMIN_PAGE_SIZE = 50;

let cmsData = { settings: { regions: window.DEFAULT_REGIONS }, categories: JSON.parse(JSON.stringify(window.DEFAULT_CATEGORIES)), heroSlides: [], champions: [], trackHighlights: [], ambassadors: [], faqs: [], products: [], version: 1 };
let inquiriesList = [];
let activeSettingsRegion = "TH";

function getCatLabel(slug) {
  return window.getCategoryLabel(cmsData, slug, "zh");
}

function syncCategorySelects() {
  const cats = window.getCMSCategories(cmsData);
  const filterEl = document.getElementById("adminCatFilter");
  if (filterEl) {
    const prev = filterEl.value || "all";
    filterEl.innerHTML = [
      `<option value="all">全部分类</option>`,
      ...cats.map((c) => `<option value="${esc(c.slug)}">${esc(c.nameZh || c.nameEn || c.slug)}</option>`)
    ].join("");
    filterEl.value = cats.some((c) => c.slug === prev) ? prev : "all";
  }
  const pfEl = document.getElementById("pfCategory");
  if (pfEl) {
    const prev = pfEl.value || (cats[0] && cats[0].slug) || "engine";
    pfEl.innerHTML = cats
      .map((c) => `<option value="${esc(c.slug)}">${esc(c.nameZh || c.nameEn || c.slug)}</option>`)
      .join("");
    if (cats.some((c) => c.slug === prev)) pfEl.value = prev;
  }
}

function renderCatManagerTable() {
  const tbody = document.getElementById("catMgrTbody");
  if (!tbody) return;
  const cats = window.getCMSCategories(cmsData);
  const counts = {};
  (cmsData.products || []).forEach((p) => {
    const k = String(p.category || "").toLowerCase();
    counts[k] = (counts[k] || 0) + 1;
  });
  tbody.innerHTML = cats
    .map((c) => {
      const cnt = counts[String(c.slug || "").toLowerCase()] || 0;
      return `
        <tr>
          <td><code>${esc(c.slug)}</code></td>
          <td><strong>${esc(c.nameZh || "")}</strong></td>
          <td>${esc(c.nameEn || "")}</td>
          <td>${cnt}</td>
          <td style="text-align:right;">
            <button type="button" class="act-btn del del-cat-btn" data-slug="${esc(c.slug)}" ${cnt > 0 ? 'title="仍有产品使用该分类"' : ""}>删除</button>
          </td>
        </tr>`;
    })
    .join("");
}

function renderInquiriesTable() {
  const tbody = document.getElementById("adminInqTbody");
  const countBadge = document.getElementById("navInqCount");
  const unreadCnt = inquiriesList.filter((x) => x.status === "unread").length;
  if (countBadge) countBadge.textContent = unreadCnt || inquiriesList.length;
  if (!tbody) return;

  const filterEl = document.getElementById("inqStatusFilter");
  const statusF = filterEl ? filterEl.value : "all";
  const rows = inquiriesList.filter((x) => statusF === "all" || x.status === statusF);

  if (!rows.length) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;color:#64748b;padding:28px;">暂无客户留言</td></tr>`;
    return;
  }

  tbody.innerHTML = rows
    .map((x) => {
      const st = x.status || "unread";
      const stCls = st === "replied" ? "inq-status-replied" : st === "read" ? "inq-status-read" : "inq-status-unread";
      return `
        <tr>
          <td>
            <div style="font-size:0.78rem;font-weight:700;">${esc(x.createdAt || "")}</div>
            <div style="font-size:0.68rem;color:#64748b;">${esc(x.id || "")}</div>
          </td>
          <td>
            <div style="font-weight:700;">${esc(x.name || "")}</div>
            <div style="font-size:0.72rem;color:#64748b;">${esc(x.region || "GLOBAL")}</div>
          </td>
          <td>
            <div style="font-size:0.78rem;">${esc(x.email || "")}</div>
            <div style="font-size:0.74rem;color:#475569;">${esc(x.phone || "")}</div>
          </td>
          <td><span class="tag-mk">${esc(INQ_TOPIC_LABELS[x.topic] || x.topic || "general")}</span></td>
          <td class="inq-msg-cell">${esc(x.message || "")}</td>
          <td><span class="inq-status-badge ${stCls}">${esc(INQ_STATUS_LABELS[st] || st)}</span></td>
          <td>
            <div class="row-actions" style="flex-wrap:wrap;justify-content:flex-end;">
              ${st !== "replied" ? `<button type="button" class="act-btn mark-inq" data-id="${esc(x.id)}" data-status="replied">标已回复</button>` : ""}
              ${st === "unread" ? `<button type="button" class="act-btn mark-inq" data-id="${esc(x.id)}" data-status="read">标已读</button>` : ""}
              <button type="button" class="act-btn del del-inq" data-id="${esc(x.id)}">删除</button>
            </div>
          </td>
        </tr>`;
    })
    .join("");
}

async function loadInquiriesFromServer() {
  if (!window.CMS_BACKEND_ONLINE) {
    inquiriesList = [];
    renderInquiriesTable();
    return;
  }
  const token = sessionStorage.getItem(window.CMS_TOKEN_KEY) || "";
  try {
    const res = await fetch("/api/admin/inquiries", {
      headers: { "X-Admin-Token": token },
      cache: "no-store"
    });
    if (res.status === 401) return;
    if (!res.ok) return;
    const out = await res.json();
    inquiriesList = Array.isArray(out.inquiries) ? out.inquiries : [];
    renderInquiriesTable();
  } catch (_) {}
}
let adminProdPage = 1;
let editingOrigProductId = null;
let pendingPreviewId = null;
let isPublishing = false;
let isSubmittingProduct = false;
let isImporting = false;

const esc = (v) => window.escapeHtml(v);
const safeImg = (v, fb = "assets/ataka-engine.jpg") => window.safeHttpUrl(v, true) || fb;

function showToast(msg, isError = false) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.style.background = isError ? "#b91c1c" : "#0a0d14";
  el.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("show"), isError ? 4200 : 3000);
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
  const logoutBtn = document.getElementById("logoutBtn");

  if (window.CMS_BACKEND_ONLINE) {
    dot.classList.add("online");
    const hasToken = !!sessionStorage.getItem(window.CMS_TOKEN_KEY);
    title.textContent = hasToken ? "后端 API 已连接（已登录）" : "后端 API 已连接（待登录）";
    desc.innerHTML = "修改将写入服务器 <code>data/cms.json</code>（自动快照备份），图片保存至 <code>assets/uploads/</code>。";
    loginBtn.hidden = hasToken;
    if (logoutBtn) logoutBtn.hidden = !hasToken;
  } else {
    dot.classList.remove("online");
    title.textContent = "本地离线预览模式";
    desc.innerHTML = "运行 <code>start-server.bat</code> 启动 Python 后端即可开启持久化与鉴权。";
    loginBtn.hidden = true;
    if (logoutBtn) logoutBtn.hidden = true;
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
  const verStr = cmsData.version ? ` · v${cmsData.version}` : "";
  document.getElementById("lastSavedText").textContent = `上次发布：${cmsData.updatedAt || "未发布"}${verStr}`;
}

function renderProductsTable() {
  const q = document.getElementById("adminProdSearch").value.trim();
  const brandF = document.getElementById("adminBrandFilter").value;
  const catF = document.getElementById("adminCatFilter").value;
  const modelF = document.getElementById("adminModelFilter").value;
  const priceF = document.getElementById("adminPriceFilter").value;
  const marketF = document.getElementById("adminMarketFilter").value;
  const tbody = document.getElementById("adminProdTbody");
  const pagEl = document.getElementById("adminProdPagination");
  const regions = (cmsData.settings && cmsData.settings.regions) || window.DEFAULT_REGIONS;
  const activeRegionCodes = window.ALL_REGION_CODES || ["TH", "PH", "ID", "BR", "VN", "CN", "GLOBAL", "MY"];

  const filtered = (cmsData.products || []).filter((p) => {
    if (brandF !== "ALL" && p.brand !== brandF) return false;
    if (catF !== "all" && p.category !== catF) return false;
    if (modelF !== "all" && !(p.models || []).includes(modelF)) return false;
    if (marketF !== "all" && !window.isProductAvailableInRegion(p, marketF)) return false;
    if (priceF !== "all") {
      const [mn, mx] = priceF.split("-").map(Number);
      const pr = Number(p.price || 0);
      if (pr < mn || pr > mx) return false;
    }
    if (q && !window.productMatchesSearch(p, q)) return false;
    return true;
  });

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / ADMIN_PAGE_SIZE));
  if (adminProdPage > totalPages) adminProdPage = totalPages;
  const start = (adminProdPage - 1) * ADMIN_PAGE_SIZE;
  const pageRows = filtered.slice(start, start + ADMIN_PAGE_SIZE);

  if (!pageRows.length) {
    tbody.innerHTML = `<tr><td colspan="9" style="text-align:center;color:#64748b;padding:28px;">没有匹配的产品</td></tr>`;
  } else {
    tbody.innerHTML = pageRows
      .map((p) => {
        const isPub = p.published !== false;
        const bCls = p.isCollab ? "tag-collab" : p.brand === "MUTAKIN" ? "tag-mutakin" : "tag-ataka";
        const bTxt = p.isCollab ? "ATAKA × MUTAKIN" : p.brand === "MUTAKIN" ? "MUTAKIN" : "ATAKA RACING";
        const fits = (p.fitment || []).length
          ? (p.fitment || []).slice(0, 2).map((f) => `<span class="tag-fit">${esc(f)}</span>`).join("")
          : `<span class="tag-mk" style="background:#fef2f2;color:#b91c1c;border-color:#fecaca;">适配待核实</span>`;

        const enabledCodes = activeRegionCodes.filter((c) => window.isProductAvailableInRegion(p, c));
        const marketTags =
          enabledCodes.length === activeRegionCodes.length
            ? `<span class="tag-mk">全站 8 区</span>`
            : enabledCodes.length === 0
              ? `<span class="tag-mk" style="background:#fef2f2;color:#b91c1c;border-color:#fecaca;">未分配国家</span>`
              : enabledCodes
                  .slice(0, 6)
                  .map((c) => `<span class="tag-mk ${c === "MY" ? "is-my" : ""}">${esc(c)}</span>`)
                  .join("") + (enabledCodes.length > 6 ? `<span class="tag-mk">+${enabledCodes.length - 6}</span>` : "");

        const displayPrice =
          marketF !== "all" && regions[marketF]
            ? (window.formatLocalPrice(p.price, regions[marketF], p) || "—")
            : `$${Number(p.price || 0)}`;
        const fb = safeImg(p.fallback || "assets/ataka-engine.jpg");
        const img = safeImg(p.img || fb, fb);
        const pidEsc = esc(p.id);

        return `
          <tr class="${isPub ? "" : "is-draft"}">
            <td><img class="tbl-thumb" src="${esc(img)}" alt="" onerror="this.onerror=null;this.src='${esc(fb)}'" /></td>
            <td>
              <span class="tbl-name-zh">${esc(p.name?.zh || p.name?.en || p.id)}</span>
              <span class="tbl-name-en">${esc(p.name?.en || "")}</span>
              <span class="tbl-sku">#${pidEsc} · ${esc(p.badge || "")}</span>
            </td>
            <td><span class="tag-brand ${bCls}">${esc(bTxt)}</span></td>
            <td>${esc(getCatLabel(p.category))}</td>
            <td><strong style="color:#0f172a;">${esc(displayPrice)}</strong></td>
            <td>${marketTags}</td>
            <td>${fits}</td>
            <td>
              <label class="switch">
                <input type="checkbox" class="toggle-pub" data-id="${pidEsc}" ${isPub ? "checked" : ""} />
                <span class="slider"></span>
              </label>
            </td>
            <td>
              <div class="row-actions">
                <button class="act-btn edit-prod" data-id="${pidEsc}">编辑</button>
                <button class="act-btn del del-prod" data-id="${pidEsc}">删除</button>
              </div>
            </td>
          </tr>`;
      })
      .join("");
  }

  if (pagEl) {
    const end = Math.min(start + ADMIN_PAGE_SIZE, total);
    let btns = `<button type="button" class="admin-page-btn" data-p="${adminProdPage - 1}" ${adminProdPage <= 1 ? "disabled" : ""}>上一页</button>`;
    const winStart = Math.max(1, adminProdPage - 2);
    const winEnd = Math.min(totalPages, winStart + 4);
    for (let i = winStart; i <= winEnd; i++) {
      btns += `<button type="button" class="admin-page-btn ${i === adminProdPage ? "active" : ""}" data-p="${i}">${i}</button>`;
    }
    btns += `<button type="button" class="admin-page-btn" data-p="${adminProdPage + 1}" ${adminProdPage >= totalPages ? "disabled" : ""}>下一页</button>`;
    pagEl.innerHTML = `
      <span>共 ${total} 款产品，当前显示 ${total ? start + 1 : 0} – ${end}</span>
      <div class="admin-page-btns">${totalPages > 1 ? btns : ""}</div>
    `;
  }
}

function renderHeroEditors() {
  document.getElementById("heroEditorList").innerHTML = (cmsData.heroSlides || [])
    .map(
      (s, i) => `
      <div class="media-editor-card">
        <div class="media-editor-grid">
          <div>
            <div class="media-preview-box"><img src="${esc(safeImg(s.img))}" id="heroPrev_${i}" alt="" /></div>
            <div class="field">
              <label>海报路径 / URL</label>
              <input type="text" class="hero-f" data-idx="${i}" data-key="img" value="${esc(s.img || "")}" />
            </div>
            <label class="upload-btn">📁 上传新海报<input type="file" class="hero-up" data-idx="${i}" accept="image/*" hidden /></label>
          </div>
          <div>
            <h3 style="margin:0 0 10px;">首屏轮播 #${i + 1}</h3>
            <div class="form-grid-2">
              <div class="field"><label>中文角标</label><input type="text" class="hero-f" data-idx="${i}" data-key="kickerZh" value="${esc(s.kickerZh || "")}" /></div>
              <div class="field"><label>英文角标</label><input type="text" class="hero-f" data-idx="${i}" data-key="kickerEn" value="${esc(s.kickerEn || "")}" /></div>
              <div class="field"><label>中文主标题（可用 &lt;br/&gt;）</label><input type="text" class="hero-f" data-idx="${i}" data-key="titleZh" value="${esc(s.titleZh || "")}" /></div>
              <div class="field"><label>英文主标题（可用 &lt;br/&gt;）</label><input type="text" class="hero-f" data-idx="${i}" data-key="titleEn" value="${esc(s.titleEn || "")}" /></div>
            </div>
            <div class="field"><label>中文副标题</label><textarea rows="2" class="hero-f" data-idx="${i}" data-key="descZh">${esc(s.descZh || "")}</textarea></div>
            <div class="field"><label>英文副标题</label><textarea rows="2" class="hero-f" data-idx="${i}" data-key="descEn">${esc(s.descEn || "")}</textarea></div>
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
            <div class="media-preview-box portrait"><img src="${esc(safeImg(c.img))}" id="champPrev_${i}" alt="" /></div>
            <div class="field"><label>海报路径</label><input type="text" class="champ-f" data-idx="${i}" data-key="img" value="${esc(c.img || "")}" /></div>
            <div class="upload-row">
              <label class="upload-btn">📁 上传新海报<input type="file" class="champ-up" data-idx="${i}" accept="image/*" hidden /></label>
              <button type="button" class="act-btn del del-champ" data-idx="${i}">删除</button>
            </div>
          </div>
          <div>
            <div class="form-grid-2">
              <div class="field"><label>顶部红色徽章</label><input type="text" class="champ-f" data-idx="${i}" data-key="badge" value="${esc(c.badge || "")}" /></div>
              <div class="field"><label>中文标题</label><input type="text" class="champ-f" data-idx="${i}" data-key="titleZh" value="${esc(c.titleZh || "")}" /></div>
              <div class="field"><label>英文标题</label><input type="text" class="champ-f" data-idx="${i}" data-key="titleEn" value="${esc(c.titleEn || "")}" /></div>
              <div class="field"><label>中文副标题</label><input type="text" class="champ-f" data-idx="${i}" data-key="subZh" value="${esc(c.subZh || "")}" /></div>
            </div>
            <div class="field"><label>英文副标题</label><input type="text" class="champ-f" data-idx="${i}" data-key="subEn" value="${esc(c.subEn || "")}" /></div>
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
            <div class="media-preview-box"><img src="${esc(safeImg(tr.img))}" id="trkPrev_${i}" alt="" /></div>
            <div class="field"><label>图片路径</label><input type="text" class="trk-f" data-idx="${i}" data-key="img" value="${esc(tr.img || "")}" /></div>
            <div class="upload-row">
              <label class="upload-btn">📁 上传赛场图<input type="file" class="trk-up" data-idx="${i}" accept="image/*" hidden /></label>
              <button type="button" class="act-btn del del-trk" data-idx="${i}">删除</button>
            </div>
          </div>
          <div>
            <div class="form-grid-2">
              <div class="field"><label>中文标题</label><input type="text" class="trk-f" data-idx="${i}" data-key="titleZh" value="${esc(tr.titleZh || "")}" /></div>
              <div class="field"><label>英文标题</label><input type="text" class="trk-f" data-idx="${i}" data-key="titleEn" value="${esc(tr.titleEn || "")}" /></div>
              <div class="field"><label>中文说明</label><input type="text" class="trk-f" data-idx="${i}" data-key="subZh" value="${esc(tr.subZh || "")}" /></div>
              <div class="field"><label>英文说明</label><input type="text" class="trk-f" data-idx="${i}" data-key="subEn" value="${esc(tr.subEn || "")}" /></div>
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
        <div class="media-preview-box portrait"><img src="${esc(safeImg(a.img))}" id="ambPrev_${i}" alt="" /></div>
        <div class="field"><label>图片路径</label><input type="text" class="amb-f" data-idx="${i}" data-key="img" value="${esc(a.img || "")}" /></div>
        <div class="field"><label>中文标题</label><input type="text" class="amb-f" data-idx="${i}" data-key="capZh" value="${esc(a.capZh || "")}" /></div>
        <div class="field"><label>英文标题</label><input type="text" class="amb-f" data-idx="${i}" data-key="capEn" value="${esc(a.capEn || "")}" /></div>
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
  document.getElementById("regionTestHomeLink").href = `index.html?country=${encodeURIComponent(qsCode)}${extra}`;
  document.getElementById("regionTestShopLink").href = `products.html?country=${encodeURIComponent(qsCode)}${extra}`;

  document.getElementById("regCurrency").value = cfg.currency || "";
  document.getElementById("regSymbol").value = cfg.symbol || "";
  document.getElementById("regRate").value = cfg.rate ?? 1;

  const order = cfg.channelOrder || Object.keys(cfg.channels || {});
  const chs = cfg.channels || {};
  document.getElementById("regChannelsEditor").innerHTML = order
    .map((key) => {
      const meta = window.CHANNEL_META[key] || { badge: key.toUpperCase(), names: { zh: key } };
      const ch = chs[key] || { enabled: false, url: "" };
      const enabled = ch.enabled === true && !window.isPlaceholderChannelUrl(ch.url || "");
      const bg = CH_BADGE_COLORS[key] || "#0f172a";
      return `
        <div class="reg-ch-row ${enabled ? "" : "is-off"}" data-ch-key="${esc(key)}">
          <div class="reg-ch-brand">
            <span class="reg-ch-badge" style="background:${bg};">${esc(meta.badge)}</span>
            <span>${esc(meta.names?.zh || meta.names?.en || key)}</span>
          </div>
          <label class="reg-ch-switch">
            <input type="checkbox" class="reg-ch-toggle" data-ch-key="${esc(key)}" ${enabled ? "checked" : ""} />
            <span>${enabled ? "已开启" : "已关闭"}</span>
          </label>
          <input type="url" class="reg-ch-url" data-ch-key="${esc(key)}" value="${esc(ch.url || "")}" placeholder="填写真实官方店铺链接（留空或仅填平台首页不可开启）" />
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
      enabled: toggle ? toggle.checked : false,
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
  cmsData.settings.regions[activeSettingsRegion] = updated;
}

function validateAllChannelsBeforePublish() {
  const regions = (cmsData.settings && cmsData.settings.regions) || {};
  for (const [code, rc] of Object.entries(regions)) {
    const chs = rc && rc.channels;
    if (!chs) continue;
    for (const [chKey, ch] of Object.entries(chs)) {
      if (ch && ch.enabled) {
        const clean = window.safeHttpUrl(ch.url || "", false);
        if (!clean || window.isPlaceholderChannelUrl(clean)) {
          return `${code} 的 ${chKey} 渠道已开启但未填写有效官方店铺链接（不能留空或仅填平台首页）`;
        }
      }
    }
  }
  return null;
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
          <div class="field"><label>中文问题</label><input type="text" class="faq-f" data-idx="${i}" data-key="qZh" value="${esc(f.qZh || "")}" /></div>
          <div class="field"><label>英文问题</label><input type="text" class="faq-f" data-idx="${i}" data-key="qEn" value="${esc(f.qEn || "")}" /></div>
          <div class="field"><label>中文回答</label><textarea rows="2" class="faq-f" data-idx="${i}" data-key="aZh">${esc(f.aZh || "")}</textarea></div>
          <div class="field"><label>英文回答</label><textarea rows="2" class="faq-f" data-idx="${i}" data-key="aEn">${esc(f.aEn || "")}</textarea></div>
        </div>
      </div>`
    )
    .join("");
}

function renderAllAdmin() {
  syncCategorySelects();
  renderKPIs();
  renderProductsTable();
  renderHeroEditors();
  renderRacingEditors();
  renderAmbEditors();
  renderSettingsAndFaqs();
  renderInquiriesTable();
  updateBackendBadge();
}

/* Product Drawer */
function openProductDrawerById(pid) {
  const drawer = document.getElementById("prodDrawer");
  const isNew = !pid;
  const p = isNew
    ? {
        id: `NEW-${Date.now().toString().slice(-6)}`,
        brand: "ATAKA",
        isCollab: false,
        isPoster: false,
        category: "engine",
        badge: "",
        price: 0,
        name: { zh: "", en: "" },
        desc: { zh: "", en: "" },
        img: "assets/ataka-engine.jpg",
        fallback: "assets/ataka-engine.jpg",
        models: [],
        fitment: [],
        specs: {},
        markets: {},
        published: false
      }
    : (cmsData.products || []).find((x) => x.id === pid);

  if (!p) {
    showToast("⚠️ 未找到该产品，请刷新列表重试", true);
    return;
  }

  editingOrigProductId = isNew ? null : p.id;
  document.getElementById("drawerTitle").textContent = isNew ? "新增产品" : "编辑产品";
  document.getElementById("pfIndex").value = isNew ? "-1" : p.id;

  const fb = safeImg(p.fallback || "assets/ataka-engine.jpg");
  document.getElementById("pfImgPreview").src = safeImg(p.img || fb, fb);
  document.getElementById("pfImgUrl").value = p.img || "";
  document.getElementById("pfIsPoster").checked = !!p.isPoster;
  document.getElementById("pfBrand").value = p.isCollab ? "COLLAB" : p.brand;
  document.getElementById("pfCategory").value = p.category;
  document.getElementById("pfId").value = p.id;
  document.getElementById("pfPrice").value = p.price ?? 0;
  document.getElementById("pfBadge").value = p.badge || "";
  document.getElementById("pfNameZh").value = p.name?.zh || "";
  document.getElementById("pfNameEn").value = p.name?.en || "";
  document.getElementById("pfDescZh").value = p.desc?.zh || "";
  document.getElementById("pfDescEn").value = p.desc?.en || "";
  document.getElementById("pfFitment").value = (p.fitment || []).join(", ");
  document.getElementById("pfSpecs").value = Object.entries(p.specs || {})
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");
  document.getElementById("pfPublished").checked = p.published !== false;

  const mset = new Set(p.models || []);
  document.querySelectorAll("#pfModelsGrid input[type=checkbox]").forEach((cb) => {
    cb.checked = mset.has(cb.value);
  });

  // Per-country availability, independent local price, AND isolated per-country deep links
  const regions = (cmsData.settings && cmsData.settings.regions) || window.DEFAULT_REGIONS;
  const codes = window.ALL_REGION_CODES || ["TH", "PH", "ID", "BR", "VN", "CN", "GLOBAL", "MY"];
  document.getElementById("pfMarketsGrid").innerHTML = codes
    .map((code) => {
      const rc = regions[code] || window.DEFAULT_REGIONS[code];
      const mk = (p.markets && p.markets[code]) || {};
      const mkUrls = mk.urls || {};
      const enabled = mk.enabled !== false;
      const localPrice = mk.price && Number(mk.price) > 0 ? mk.price : "";
      const label = code === "MY" ? "🇲🇾 马来西亚 (预留)" : `${rc.flag} ${rc.nameZh.replace(/（.*）/, "")}`;
      const urlKeys = (rc.channelOrder || []).filter((k) => k !== "whatsapp" && k !== "wechat").slice(0, 3);
      const urlInputs = urlKeys
        .map((ck) => {
          const chName = (window.CHANNEL_META[ck] && window.CHANNEL_META[ck].badge) || ck.toUpperCase();
          return `<input type="url" class="pf-mk-url-input" data-mk-code="${esc(code)}" data-ch-key="${esc(ck)}" placeholder="${esc(chName)} 单品链接（可选）" value="${esc(mkUrls[ck] || "")}" />`;
        })
        .join("");

      return `
        <div class="pf-mk-row pf-mk-row-stack ${code === "MY" ? "is-reserved" : ""}" data-mk-code="${esc(code)}">
          <div class="pf-mk-top">
            <label class="pf-mk-check">
              <input type="checkbox" class="pf-mk-cb" value="${esc(code)}" ${enabled ? "checked" : ""} />
              <span>${esc(label)}</span>
            </label>
            <div class="pf-mk-price-wrap" style="width:128px;">
              <span>${esc(rc.symbol.trim())}</span>
              <input type="number" class="pf-mk-price" data-mk-code="${esc(code)}" min="0" step="0.01" placeholder="自动折算" value="${esc(localPrice)}" />
            </div>
          </div>
          ${urlInputs ? `<div class="pf-mk-urls">${urlInputs}</div>` : ""}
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
  editingOrigProductId = null;
}

async function publishAll() {
  if (isPublishing) return;
  saveCurrentRegionInputsToState();

  const chErr = validateAllChannelsBeforePublish();
  if (chErr) {
    showToast("⚠️ " + chErr, true);
    return;
  }

  cmsData.settings = {
    ...(cmsData.settings || {}),
    skuStat: document.getElementById("setSkuStat").value.trim() || "550+",
    marketsStat: document.getElementById("setMarketsStat").value.trim() || "5",
    recordStat: document.getElementById("setRecordStat").value.trim() || "6.76s"
  };

  const btn = document.getElementById("publishAllBtn");
  isPublishing = true;
  if (btn) {
    btn.disabled = true;
    btn.textContent = "保存中...";
  }
  try {
    cmsData = await window.saveCMSDataAsync(cmsData);
    renderKPIs();
    showToast(
      window.CMS_BACKEND_ONLINE
        ? `✅ 已写入服务器 data/cms.json (v${cmsData.version})`
        : "✅ 已保存至本地预览"
    );
  } catch (err) {
    if (err.code === 401) {
      showToast("🔐 登录已过期，请重新登录后保存", true);
      openLoginModal();
    } else if (err.code === 409) {
      showToast(`⚠️ 版本冲突：其他窗口已保存新版本 (v${err.currentVersion || "?"})，当前修改未覆盖，请刷新后核对再保存`, true);
    } else {
      showToast("⚠️ 保存失败：" + err.message, true);
    }
  } finally {
    isPublishing = false;
    if (btn) {
      btn.disabled = false;
      btn.textContent = "保存并发布到官网";
    }
  }
}

async function handleImageUpload(file, onSuccess) {
  if (!file) return;
  try {
    showToast("⏳ 正在上传图片...");
    const url = await window.uploadImageAsync(file);
    onSuccess(url);
    showToast(
      window.CMS_BACKEND_ONLINE
        ? "✅ 图片已上传至服务器 assets/uploads/"
        : "✅ 图片已载入本地预览"
    );
  } catch (err) {
    if (err.code === 401) {
      showToast("🔐 请先登录后再上传文件", true);
      openLoginModal();
    } else {
      showToast("⚠️ 上传失败：" + err.message, true);
    }
  }
}

function invalidateImportPreview(msg) {
  pendingPreviewId = null;
  const commitBtn = document.getElementById("importCommitBtn");
  const resultArea = document.getElementById("importResultArea");
  const hint = document.getElementById("importStatusHint");
  if (commitBtn) commitBtn.disabled = true;
  if (resultArea) resultArea.hidden = true;
  if (hint && msg) hint.textContent = msg;
}

async function loadAdminStateFromServer() {
  try {
    cmsData = await window.loadAdminCMSAsync();
    renderAllAdmin();
    loadInquiriesFromServer();
    return true;
  } catch (err) {
    if (err.code === 401) {
      sessionStorage.removeItem(window.CMS_TOKEN_KEY);
      updateBackendBadge();
      openLoginModal();
      return false;
    }
    showToast("⚠️ 无法加载后台数据：" + err.message, true);
    return false;
  }
}

async function initAdmin() {
  // Check auth FIRST before fetching full CMS data
  const auth = await window.checkAdminAuthAsync();
  updateBackendBadge();
  if (auth.online) {
    if (auth.authenticated) {
      await loadAdminStateFromServer();
    } else {
      sessionStorage.removeItem(window.CMS_TOKEN_KEY);
      updateBackendBadge();
      openLoginModal();
    }
  } else {
    cmsData = window.loadCMSDataSync();
    renderAllAdmin();
  }

  // Login / Logout
  document.getElementById("openLoginBtn").addEventListener("click", openLoginModal);
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", async () => {
      const token = sessionStorage.getItem(window.CMS_TOKEN_KEY) || "";
      try {
        await fetch("/api/auth/logout", { method: "POST", headers: { "X-Admin-Token": token } });
      } catch (_) {}
      sessionStorage.removeItem(window.CMS_TOKEN_KEY);
      cmsData = { settings: { regions: window.DEFAULT_REGIONS }, heroSlides: [], champions: [], trackHighlights: [], ambassadors: [], faqs: [], products: [], version: 1 };
      renderAllAdmin();
      showToast("已安全退出登录");
      openLoginModal();
    });
  }

  document.getElementById("loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const errEl = document.getElementById("loginErr");
    errEl.hidden = true;
    const username = document.getElementById("loginUser").value.trim();
    const password = document.getElementById("loginPass").value;
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });
      let out = {};
      try { out = await res.json(); } catch (_) {}
      if (!res.ok || !out.ok) {
        errEl.textContent = out.error || `登录失败 (HTTP ${res.status})`;
        errEl.hidden = false;
        return;
      }
      sessionStorage.setItem(window.CMS_TOKEN_KEY, out.token);
      document.getElementById("loginPass").value = "";
      closeLoginModal();
      updateBackendBadge();
      await loadAdminStateFromServer();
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
    if (!confirm("确定重置为默认初始数据吗？（服务器会自动先备份当前快照）")) return;
    if (window.CMS_BACKEND_ONLINE) {
      const token = sessionStorage.getItem(window.CMS_TOKEN_KEY) || "";
      try {
        const res = await fetch("/api/reset", { method: "POST", headers: { "X-Admin-Token": token } });
        if (res.status === 401) {
          showToast("🔐 登录已过期，请重新登录", true);
          openLoginModal();
          return;
        }
        let data = null;
        try { data = await res.json(); } catch (_) {}
        if (!res.ok) {
          showToast(`⚠️ 重置失败：${(data && data.error) || `HTTP ${res.status}`}`, true);
          return;
        }
        cmsData = data;
      } catch (err) {
        showToast("⚠️ 重置请求失败：" + err.message, true);
        return;
      }
    } else {
      localStorage.removeItem(window.CMS_STORAGE_KEY);
      cmsData = window.loadCMSDataSync();
    }
    renderAllAdmin();
    showToast("↺ 已恢复默认初始数据");
  });

  // Products controls
  const resetPageAndRender = () => {
    adminProdPage = 1;
    renderProductsTable();
  };
  document.getElementById("adminProdSearch").addEventListener("input", resetPageAndRender);
  document.getElementById("adminBrandFilter").addEventListener("change", resetPageAndRender);
  document.getElementById("adminCatFilter").addEventListener("change", resetPageAndRender);
  document.getElementById("adminModelFilter").addEventListener("change", resetPageAndRender);
  document.getElementById("adminPriceFilter").addEventListener("change", resetPageAndRender);
  document.getElementById("adminMarketFilter").addEventListener("change", resetPageAndRender);
  document.getElementById("addNewProdBtn").addEventListener("click", () => openProductDrawerById(null));

  document.getElementById("adminProdPagination").addEventListener("click", (e) => {
    const btn = e.target.closest(".admin-page-btn");
    if (!btn || btn.disabled) return;
    adminProdPage = Number(btn.dataset.p) || 1;
    renderProductsTable();
  });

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

  document.getElementById("adminProdTbody").addEventListener("change", async (e) => {
    if (!e.target.classList.contains("toggle-pub")) return;
    const pid = e.target.dataset.id;
    const targetState = e.target.checked;
    e.target.disabled = true;
    try {
      if (window.CMS_BACKEND_ONLINE) {
        const res = await window.toggleAdminProductPublishedAsync(pid, targetState);
        const target = (cmsData.products || []).find((p) => p.id === pid);
        if (target) target.published = res.product.published;
        cmsData.version = res.version;
      } else {
        const target = (cmsData.products || []).find((p) => p.id === pid);
        if (target) target.published = targetState;
        await window.saveCMSDataAsync(cmsData);
      }
      renderKPIs();
      renderProductsTable();
      showToast(targetState ? "✅ 产品已上架" : "已切换为草稿/下架");
    } catch (err) {
      e.target.checked = !targetState;
      if (err.code === 401) openLoginModal();
      showToast("⚠️ 切换状态失败：" + err.message, true);
    } finally {
      e.target.disabled = false;
    }
  });

  document.getElementById("adminProdTbody").addEventListener("click", async (e) => {
    const ed = e.target.closest(".edit-prod");
    if (ed) {
      openProductDrawerById(ed.dataset.id);
      return;
    }
    const dl = e.target.closest(".del-prod");
    if (dl) {
      const pid = dl.dataset.id;
      const prod = (cmsData.products || []).find((p) => p.id === pid);
      if (!prod) return;
      if (!confirm(`确认删除产品「${prod.name?.zh || prod.name?.en || pid}」？`)) return;
      dl.disabled = true;
      try {
        if (window.CMS_BACKEND_ONLINE) {
          const res = await window.deleteAdminProductAsync(pid);
          cmsData.version = res.version;
        }
        cmsData.products = (cmsData.products || []).filter((p) => p.id !== pid);
        if (!window.CMS_BACKEND_ONLINE) await window.saveCMSDataAsync(cmsData);
        renderKPIs();
        renderProductsTable();
        showToast("🗑️ 产品已删除");
      } catch (err) {
        if (err.code === 401) openLoginModal();
        showToast("⚠️ 删除失败：" + err.message, true);
        dl.disabled = false;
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
    const safe = window.safeHttpUrl(e.target.value.trim(), true);
    if (safe) document.getElementById("pfImgPreview").src = safe;
  });
  document.getElementById("pfImgFile").addEventListener("change", (e) => {
    handleImageUpload(e.target.files[0], (url) => {
      document.getElementById("pfImgUrl").value = url;
      document.getElementById("pfImgPreview").src = url;
    });
  });

  document.getElementById("prodForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (isSubmittingProduct) return;
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const isNew = !editingOrigProductId;
    const bVal = document.getElementById("pfBrand").value;
    const isCollab = bVal === "COLLAB";
    const brand = isCollab ? "ATAKA" : bVal;
    // Do NOT force default exciter when no models are selected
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

    const ex = isNew ? null : (cmsData.products || []).find((p) => p.id === editingOrigProductId);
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
      const urls = {};
      row.querySelectorAll(".pf-mk-url-input").forEach((inp) => {
        const u = inp.value.trim();
        if (u) urls[inp.dataset.chKey] = u;
      });
      markets[code] = {
        enabled: cb ? cb.checked : true,
        price: pVal && pVal > 0 ? pVal : null,
        ...(Object.keys(urls).length ? { urls } : {})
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
      models,
      fitment,
      specs,
      published: document.getElementById("pfPublished").checked
    };

    isSubmittingProduct = true;
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "保存中...";
    }
    try {
      if (window.CMS_BACKEND_ONLINE) {
        const res = isNew
          ? await window.createAdminProductAsync(item)
          : await window.updateAdminProductAsync(editingOrigProductId, item);
        if (isNew) {
          cmsData.products.unshift(res.product);
        } else {
          const pos = cmsData.products.findIndex((p) => p.id === editingOrigProductId);
          if (pos >= 0) cmsData.products[pos] = res.product;
        }
        cmsData.version = res.version;
      } else {
        if (isNew) cmsData.products.unshift(item);
        else {
          const pos = cmsData.products.findIndex((p) => p.id === editingOrigProductId);
          if (pos >= 0) cmsData.products[pos] = item;
        }
        cmsData = await window.saveCMSDataAsync(cmsData);
      }
      closeProductDrawer();
      renderKPIs();
      renderProductsTable();
      showToast(isNew ? "✅ 产品已新增" : "✅ 产品已保存");
    } catch (err) {
      // Keep drawer OPEN so user doesn't lose edits
      if (err.code === 401) openLoginModal();
      showToast("⚠️ 保存产品失败：" + err.message, true);
    } finally {
      isSubmittingProduct = false;
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "保存该产品";
      }
    }
  });

  // Hero editors
  document.getElementById("heroEditorList").addEventListener("input", (e) => {
    if (!e.target.classList.contains("hero-f")) return;
    const i = Number(e.target.dataset.idx);
    cmsData.heroSlides[i][e.target.dataset.key] = e.target.value;
    if (e.target.dataset.key === "img") document.getElementById(`heroPrev_${i}`).src = safeImg(e.target.value);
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
      subEn: "Official Partner",
      subZh: "官方赛事赞助"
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
      if (e.target.dataset.key === "img") document.getElementById(`champPrev_${i}`).src = safeImg(e.target.value);
    } else if (e.target.classList.contains("trk-f")) {
      const i = Number(e.target.dataset.idx);
      cmsData.trackHighlights[i][e.target.dataset.key] = e.target.value;
      if (e.target.dataset.key === "img") document.getElementById(`trkPrev_${i}`).src = safeImg(e.target.value);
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
    if (e.target.dataset.key === "img") document.getElementById(`ambPrev_${i}`).src = safeImg(e.target.value);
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
    if (!e.target.classList.contains("reg-ch-toggle")) return;
    const row = e.target.closest(".reg-ch-row");
    const urlInp = row ? row.querySelector(".reg-ch-url") : null;
    const urlVal = urlInp ? urlInp.value.trim() : "";
    if (e.target.checked && (!window.safeHttpUrl(urlVal, false) || window.isPlaceholderChannelUrl(urlVal))) {
      e.target.checked = false;
      showToast("⚠️ 请先填写有效的官方店铺链接（不可为空或平台首页），再开启该平台", true);
    }
    if (row) {
      row.classList.toggle("is-off", !e.target.checked);
      const span = e.target.nextElementSibling;
      if (span) span.textContent = e.target.checked ? "已开启" : "已关闭";
    }
    saveCurrentRegionInputsToState();
  });
  document.getElementById("regChannelsEditor").addEventListener("input", (e) => {
    if (e.target.classList.contains("reg-ch-url")) {
      saveCurrentRegionInputsToState();
    }
  });

  // Bulk Excel / CSV Product Import Modal
  const importModal = document.getElementById("importModal");
  const importFileInput = document.getElementById("importFileInput");
  const importCurrency = document.getElementById("importCurrency");
  const importTargetMarket = document.getElementById("importTargetMarket");
  const importDupStrategy = document.getElementById("importDupStrategy");
  const importStatusHint = document.getElementById("importStatusHint");
  const importResultArea = document.getElementById("importResultArea");
  const importCommitBtn = document.getElementById("importCommitBtn");

  function openImportModal() {
    invalidateImportPreview("");
    importFileInput.value = "";
    importModal.classList.add("open");
    importModal.setAttribute("aria-hidden", "false");
  }
  function closeImportModal() {
    importModal.classList.remove("open");
    importModal.setAttribute("aria-hidden", "true");
    invalidateImportPreview("");
  }

  // Changing ANY import option immediately invalidates the old preview
  [importFileInput, importCurrency, importTargetMarket, importDupStrategy].forEach((node) => {
    if (node) {
      node.addEventListener("change", () => {
        if (pendingPreviewId) {
          invalidateImportPreview("选项或文件已更改，请重新点击「解析表格并预览」");
        }
      });
    }
  });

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
    if (isImporting) return;
    if (!window.CMS_BACKEND_ONLINE) {
      showToast("⚠️ 批量导入表格需要先运行 start-server.bat 启动 Python 后端", true);
      return;
    }
    const token = sessionStorage.getItem(window.CMS_TOKEN_KEY) || "";
    let bodyObj = null;

    if (mode === "preview") {
      const file = importFileInput.files && importFileInput.files[0];
      if (!file) {
        showToast("请先选择一个 .xlsx 或 .csv 文件", true);
        return;
      }
      const contentBase64 = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error("读取表格失败"));
        reader.readAsDataURL(file);
      });
      bodyObj = {
        mode: "preview",
        filename: file.name,
        contentBase64,
        sourceCurrency: importCurrency.value,
        targetMarket: importTargetMarket ? importTargetMarket.value : "ALL",
        duplicateStrategy: importDupStrategy.value
      };
    } else {
      if (!pendingPreviewId) {
        showToast("⚠️ 请先解析表格并预览，再确认导入", true);
        return;
      }
      bodyObj = {
        mode: "commit",
        previewId: pendingPreviewId
      };
    }

    isImporting = true;
    importCommitBtn.disabled = true;
    const previewBtn = document.getElementById("importPreviewBtn");
    if (previewBtn) previewBtn.disabled = true;
    importStatusHint.textContent = mode === "commit" ? "⏳ 正在写入产品库..." : "⏳ 正在解析并过滤杂牌...";

    try {
      const res = await fetch("/api/products/import", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Admin-Token": token
        },
        body: JSON.stringify(bodyObj)
      });
      if (res.status === 401) {
        importStatusHint.textContent = "🔐 请先登录管理员账号";
        openLoginModal();
        return;
      }
      let data = {};
      try { data = await res.json(); } catch (_) {}
      if (!res.ok || !data.ok) {
        if (mode === "commit") pendingPreviewId = null;
        importStatusHint.textContent = "❌ " + (data.error || `请求失败 (HTTP ${res.status})`);
        showToast("⚠️ 导入操作失败：" + (data.error || `HTTP ${res.status}`), true);
        return;
      }

      const s = data.summary;
      if (mode === "commit") {
        pendingPreviewId = null;
        await loadAdminStateFromServer();
        closeImportModal();
        showToast(`✅ 成功导入 ${s.createdCount} 款新品，无损更新 ${s.updatedCount} 款（已过滤 ${s.skippedBrandCount} 条杂牌，适配待核实草稿 ${s.unverifiedCount || 0} 款）`);
        return;
      }

      pendingPreviewId = data.previewId;
      importStatusHint.textContent = `解析完成：共扫描 ${s.totalRows} 行数据（目标市场：${s.targetMarket}）`;
      importResultArea.hidden = false;
      importCommitBtn.disabled = s.readyCount === 0;

      document.getElementById("importKpiRow").innerHTML = `
        <div class="import-kpi ok"><span>可导入自有品牌</span><strong>${s.readyCount}</strong></div>
        <div class="import-kpi"><span>ATAKA / MUTAKIN</span><strong>${s.atakaCount} / ${s.mutakinCount}</strong></div>
        <div class="import-kpi warn"><span>拦截杂牌 / 待核实草稿</span><strong>${s.skippedBrandCount} / ${s.unverifiedCount || 0}</strong></div>
        <div class="import-kpi"><span>跳过重复 / 合并行</span><strong>${s.skippedDupCount}</strong></div>
      `;

      document.getElementById("importPreviewTbody").innerHTML = (data.preview || [])
        .map((p) => {
          const bCls = p.isCollab ? "tag-collab" : p.brand === "MUTAKIN" ? "tag-mutakin" : "tag-ataka";
          const bTxt = p.isCollab ? "ATAKA × MUTAKIN" : p.brand;
          const fb = safeImg(p.fallback || "assets/ataka-engine.jpg");
          const img = safeImg(p.img || fb, fb);
          const fitTxt = (p.fitment || []).length
            ? esc((p.fitment || []).slice(0, 2).join(", "))
            : `<span style="color:#b91c1c;font-weight:700;">适配待核实 (存草稿)</span>`;
          return `
            <tr>
              <td><img class="tbl-thumb" style="width:40px;height:40px;" src="${esc(img)}" alt="" onerror="this.onerror=null;this.src='${esc(fb)}'" /></td>
              <td>
                <div style="font-weight:700;color:#0f172a;">${esc(p.name?.en || p.id)}</div>
                <div style="font-size:0.7rem;color:#64748b;">#${esc(p.id)} · ${esc(p.badge || "")}</div>
              </td>
              <td><span class="tag-brand ${bCls}">${esc(bTxt)}</span></td>
              <td>${esc(getCatLabel(p.category))}</td>
              <td><strong>$${Number(p.price || 0).toFixed(2)}</strong></td>
              <td>${fitTxt}</td>
            </tr>`;
        })
        .join("") || `<tr><td colspan="6" style="text-align:center;color:#64748b;padding:18px;">未检测到符合条件的 ATAKA / MUTAKIN 自有品牌产品</td></tr>`;

      const skipped = data.skippedBrands || [];
      const skipBox = document.getElementById("importSkippedDetails");
      skipBox.hidden = skipped.length === 0;
      document.getElementById("importSkippedSummary").textContent = `🚫 查看已自动拦截的杂牌/非自有品牌明细（${s.skippedBrandCount} 条）`;
      document.getElementById("importSkippedList").innerHTML = skipped
        .map((x) => `<li><strong>${esc(x.name)}</strong> — <span>${esc(x.reason)}</span></li>`)
        .join("");
    } catch (err) {
      importStatusHint.textContent = "❌ 请求失败：" + err.message;
      showToast("⚠️ 请求失败：" + err.message, true);
    } finally {
      isImporting = false;
      if (previewBtn) previewBtn.disabled = false;
    }
  }

  document.getElementById("importPreviewBtn").addEventListener("click", () => runBulkImport("preview"));
  importCommitBtn.addEventListener("click", () => runBulkImport("commit"));

  // Dynamic Category Manager Modal
  const catModal = document.getElementById("catManagerModal");
  const openCatModal = () => {
    renderCatManagerTable();
    catModal.classList.add("open");
    catModal.setAttribute("aria-hidden", "false");
  };
  const closeCatModal = () => {
    catModal.classList.remove("open");
    catModal.setAttribute("aria-hidden", "true");
  };
  document.getElementById("openCatMgrBtn").addEventListener("click", openCatModal);
  document.getElementById("catMgrCloseBtn").addEventListener("click", closeCatModal);
  document.getElementById("catMgrDoneBtn").addEventListener("click", closeCatModal);
  catModal.addEventListener("click", (e) => { if (e.target === catModal) closeCatModal(); });

  document.getElementById("catAddForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = document.getElementById("catAddSubmitBtn");
    const payload = {
      slug: document.getElementById("catSlugInput").value.trim().toLowerCase(),
      nameZh: document.getElementById("catNameZhInput").value.trim(),
      nameEn: document.getElementById("catNameEnInput").value.trim(),
      nameTh: document.getElementById("catNameThInput").value.trim(),
      nameId: document.getElementById("catNameIdInput").value.trim(),
      nameVi: document.getElementById("catNameViInput").value.trim(),
      namePt: document.getElementById("catNamePtInput").value.trim()
    };
    if (!window.CMS_BACKEND_ONLINE) {
      showToast("⚠️ 管理分类需先启动 Python 后端", true);
      return;
    }
    btn.disabled = true;
    try {
      const token = sessionStorage.getItem(window.CMS_TOKEN_KEY) || "";
      const res = await fetch("/api/admin/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Admin-Token": token },
        body: JSON.stringify(payload)
      });
      if (res.status === 401) { openLoginModal(); return; }
      const out = await res.json();
      if (!res.ok || !out.ok) {
        showToast("⚠️ " + (out.error || "新增分类失败"), true);
        return;
      }
      cmsData.categories = out.categories;
      cmsData.version = out.version;
      e.target.reset();
      syncCategorySelects();
      renderCatManagerTable();
      renderProductsTable();
      renderKPIs();
      showToast(`✅ 已新增分类「${payload.nameZh}」，前台导航与筛选已同步`);
    } catch (err) {
      showToast("⚠️ 请求失败：" + err.message, true);
    } finally {
      btn.disabled = false;
    }
  });

  document.getElementById("catMgrTbody").addEventListener("click", async (e) => {
    const delBtn = e.target.closest(".del-cat-btn");
    if (!delBtn) return;
    const slug = delBtn.dataset.slug;
    if (!confirm(`确定删除分类「${slug}」吗？`)) return;
    delBtn.disabled = true;
    try {
      const token = sessionStorage.getItem(window.CMS_TOKEN_KEY) || "";
      const res = await fetch(`/api/admin/categories/${encodeURIComponent(slug)}`, {
        method: "DELETE",
        headers: { "X-Admin-Token": token }
      });
      if (res.status === 401) { openLoginModal(); return; }
      const out = await res.json();
      if (!res.ok || !out.ok) {
        showToast("⚠️ " + (out.error || "删除分类失败"), true);
        delBtn.disabled = false;
        return;
      }
      cmsData.categories = out.categories;
      cmsData.version = out.version;
      syncCategorySelects();
      renderCatManagerTable();
      renderProductsTable();
      renderKPIs();
      showToast(`已删除分类「${slug}」`);
    } catch (err) {
      showToast("⚠️ 删除失败：" + err.message, true);
      delBtn.disabled = false;
    }
  });

  // Customer Inquiries Panel Events
  document.getElementById("inqStatusFilter").addEventListener("change", renderInquiriesTable);
  document.getElementById("refreshInqBtn").addEventListener("click", loadInquiriesFromServer);
  document.getElementById("adminInqTbody").addEventListener("click", async (e) => {
    const token = sessionStorage.getItem(window.CMS_TOKEN_KEY) || "";
    const markBtn = e.target.closest(".mark-inq");
    if (markBtn) {
      const id = markBtn.dataset.id;
      const status = markBtn.dataset.status;
      markBtn.disabled = true;
      try {
        const res = await fetch(`/api/admin/inquiries/${encodeURIComponent(id)}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json", "X-Admin-Token": token },
          body: JSON.stringify({ status })
        });
        if (res.status === 401) { openLoginModal(); return; }
        const out = await res.json();
        if (!res.ok || !out.ok) {
          showToast("⚠️ " + (out.error || "更新失败"), true);
          return;
        }
        const target = inquiriesList.find((x) => x.id === id);
        if (target) target.status = status;
        renderInquiriesTable();
        showToast("已更新留言状态");
      } catch (err) {
        showToast("⚠️ 更新失败：" + err.message, true);
      } finally {
        markBtn.disabled = false;
      }
      return;
    }
    const delBtn = e.target.closest(".del-inq");
    if (delBtn) {
      const id = delBtn.dataset.id;
      if (!confirm(`确定删除留言「${id}」吗？`)) return;
      delBtn.disabled = true;
      try {
        const res = await fetch(`/api/admin/inquiries/${encodeURIComponent(id)}`, {
          method: "DELETE",
          headers: { "X-Admin-Token": token }
        });
        if (res.status === 401) { openLoginModal(); return; }
        const out = await res.json();
        if (!res.ok || !out.ok) {
          showToast("⚠️ " + (out.error || "删除失败"), true);
          delBtn.disabled = false;
          return;
        }
        inquiriesList = inquiriesList.filter((x) => x.id !== id);
        renderInquiriesTable();
        showToast("已删除留言");
      } catch (err) {
        showToast("⚠️ 删除失败：" + err.message, true);
        delBtn.disabled = false;
      }
    }
  });
}

document.addEventListener("DOMContentLoaded", initAdmin);
