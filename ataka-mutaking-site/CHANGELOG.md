# ATAKA RACING × MUTAKIN 官网 — 版本更新日志 (CHANGELOG)

> 按版本倒序记录所有重要功能、架构调整、UI/UX 优化与验证结果，方便回溯与团队交接。

---

## v5.2 — 2026-12-29
**主题：全站多页下拉导航重构、动态配件分类同步、关于我们与联系我们独立页**

- **统一 5 项多页下拉导航与顶栏直搜框 (`cms-data.js`, `styles.css`, 6 个前台 HTML)**
  - 顶栏全部改为跳转独立页面：`HOME` / `PRODUCTS` / `RACING` / `ABOUT` / `CONTACT`，桌面端悬停平滑展开子菜单（`6` 语种翻译同步），移动端抽屉内整合直搜框与分组导航。
  - 右上角搜索图标升级为原地展开输入框：在产品中心实时同步筛选，在其他页面回车直达 `products.html?q=...`。
  - 移动端底部快捷栏同步统一为 5 项独立页面入口（`HOME / PARTS / RACING / ABOUT / CONTACT`）。
- **移除车型匹配与精简首页推荐 (`index.html`, `app.js`)**
  - 移除顶栏「车型匹配」选项与首页「点击品牌快速匹配」(`#parts-finder`) 板块（保留产品中心左侧车型筛选项）。
  - 移除首页产品目录标题右侧搜索框，首页推荐产品统一精简为 **8 款**（桌面 4×2、移动 2×4）。
- **后台动态配件分类管理与全站同步 (`server.py`, `admin.html`, `admin.js`, `products.html`, `products.js`, `app.js`, `product-detail.js`)**
  - 新增 `DEFAULT_CATEGORIES` 与 `POST / PUT / DELETE /api/admin/categories[/:slug]`（删除使用中分类返回 `409 Conflict`），产品校验改为基于数据库动态分类列表。
  - 后台新增「管理配件分类」弹窗，保存后自动同步顶栏「产品中心」下拉菜单、首页分类筛选/页脚链接及产品中心左侧筛选复选框。
- **新建「关于我们」与「联系我们」独立页 (`about.html`, `contact.html`, `pages.css`, `channel-pages.js`, `server.py`)**
  - 新建 `about.html`（双品牌分工、品牌理念三大支柱、品质标准微距图与实时 KPI，完整 6 语种）。
  - 移除「防伪支持」导航，新建 `contact.html`（姓名/邮箱/电话/主题/留言真实表单，接通 `POST /api/public/contact`，含字段校验、蜜罐防刷与 15 分钟 5 次限频；附本国官方店铺与 FAQ；无任何 B2B 代理加盟字段）；旧 `/support.html` `302` 重定向至 `/contact.html`。
  - 后台新增「客户留言」面板（`/api/admin/inquiries`，支持筛选、标已读/已回复与删除）；`data/inquiries.json` 严格禁止静态访问。
- **验证**：`py_compile` 通过，`python -m unittest discover -s tests -v` **10/10 全部通过**，4 份 CSS 括号平衡（460/84/138/191），6 份 JS 词法括号扫描全部 `OK`，6 个前台 HTML 红线全通过，`data/cms.json` 未受污染。

---

## v5.1 — 2026-12-29
**主题：全面安全与工程整改（面向每国 500+ SKU 规模）**

- **安全边界与凭据加固 (`server.py`, `admin.html`, `start-server.bat`)**
  - 静态服务切换为显式白名单（拦截 `/server.py`、`/data/*`、`/HANDOFF.md`、`/tests/*` 等路径与目录枚举），附加 `X-Content-Type-Options: nosniff`、`X-Frame-Options: SAMEORIGIN`、`Referrer-Policy: strict-origin-when-cross-origin`。
  - 清除 `admin.html`、`start-server.bat` 与启动日志中的明文默认密码；生产模式（`APP_ENV=production` / `RENDER=true`）缺少环境变量强密码时拒绝启动。
  - 会话改为带 8 小时过期的字典（支持退出销毁与 `ADMIN_SESSION_TTL` 配置），登录接口使用 `secrets.compare_digest` 并增加单 IP 15 分钟 8 次失败限频（返回 `429`）。
  - 图片上传增加 6 MB 上限与 PNG/JPG/WebP/GIF 二进制魔数校验。
- **公开/后台 API 分离、乐观锁与单品原子 CRUD (`server.py`, `cms-data.js`, `admin.js`)**
  - 新增 `GET /api/public/cms`（单次返回当前地区与已发布且本国可售数据，不含草稿与 `MY`）和 `GET /api/public/product`（不存在或草稿返回 404，不可售返回空渠道）。
  - `GET /api/cms` 改为强制管理员鉴权；`PUT /api/cms` 强制 `If-Match` / `version` 乐观锁（冲突返回 `409 Conflict`），写前自动快照至 `data/backups/`（保留最近 20 份），增加数据库 `.initialized` 丢失保护。
  - 新增单品级原子接口：`POST /api/admin/products`、`PUT /api/admin/products/<id>`、`PATCH /api/admin/products/<id>/published`、`DELETE /api/admin/products/<id>`；后台产品库新增 **50 条/页分页**，支撑每国 500+ SKU。
  - 占位根域名店铺链接默认关闭并禁止误开启；单品深链改为按国家存进 `markets[code].urls`（彻底消除跨国串店）。
- **批量导入引擎修复 (`server.py`, `admin.html`, `admin.js`)**
  - XLSX 解析增加解压 25 MB / 20,000 行 / 100 列安全配额。
  - 使用 `Decimal` 修复多国价格格式解析（如巴西 `19,90` → `19.90`、`1.250,50` → `1250.50`），折算 USD 保留 2 位小数。
  - 无外部 ID 改为稳定确定性 SHA-1 哈希；识别不到适配车型时禁止注入 `exciter`，强制存草稿并标记 `fitmentStatus: "unverified"`。
  - 新增按目标国家导入（`targetMarket`）、无损更新合并（保留旧翻译/状态/图片/他国配置）及一次性绑定 `previewId`（选项变化自动作废旧预览）。
- **前台体验、XSS 防护与错误反馈 (`cms-data.js`, `app.js`, `products.js`, `product.html`, `product-detail.js`, `channel-pages.js`, `index.html`, `support.html`)**
  - 清除全部 5 个前台 HTML 中的静态占位店铺链接；`product.html` 增加缺失/错误态面板，停止回落至第一件商品。
  - 修复多语言搜索（覆盖全部已录入译名、`NFKC` 规范化）与基准价为 0 时的独立本地价展示。
  - 修复 `normalizeCMSData` 空数组复活默认数据 Bug；在线接口故障不再静默回退种子；修复重置、保存、上传及复制链接的假成功反馈。
  - 所有动态 `innerHTML` 接入 `escapeHtml` / `escapeHeroTitle` / `safeHttpUrl`。
- **验证**：`python -m py_compile server.py tests/test_remediation.py` 通过，`python -m unittest discover -s tests -v` **7/7 全部通过**，生产模式默认密码启动拦截验证通过，4 份 CSS 括号平衡（418/84/92/185），5 个前台 HTML 零可见 `SKU` 及零静态占位店铺链接；当前 Windows 环境未安装 `node`，已用 Python 词法扫描验证 6 个 JS 文件括号平衡。

---

## v5.0 — 2026-12-29
**主题：8 地区 IP 智能路由、电商平台开关、分国家商品定价与前台页脚清理**

- **移除国家/货币选择器，仅保留语言切换**
  - 删除全部 5 个前台页面（`index.html`、`products.html`、`product.html`、`racing.html`、`support.html`）顶部的 `<select id="regionSelect">` 下拉框。
  - 前台语言切换更新为 6 个开放语种：`EN` / `中文` / `TH` / `ID` / `VI`（越南语）/ `PT`（巴西葡语）；隐藏 `MY` 按钮；手机端抽屉内同步改为整齐的 **3×2 网格**。
  - 在 `app.js`、`products.js`、`product-detail.js`、`channel-pages.js` 补齐完整的越南语（`vi`）与巴西葡语（`pt`）翻译。
- **升级 8 地区 IP 自动识别矩阵（马来西亚后台预留、前台隐藏）**
  - 后端 `server.py` 的 `GET /api/region` 与 `cms-data.js` 支持 8 个地区：
    - 🇹🇭 **泰国 (`TH`)**：泰语 / `THB (฿)` / TikTok · Shopee · Lazada · WhatsApp
    - 🇵🇭 **菲律宾 (`PH`)**：英语 / `PHP (₱)` / TikTok · Shopee · Lazada · WhatsApp
    - 🇮🇩 **印尼 (`ID`)**：印尼语 / `IDR (Rp)` / TikTok · Shopee · Lazada · WhatsApp
    - 🇧🇷 **巴西 (`BR`)**：葡语 / `BRL (R$)` / Shopee · AliExpress · TikTok · WhatsApp
    - 🇻🇳 **越南 (`VN`)**：越南语 / `VND (₫)` / TikTok · Shopee · Lazada · WhatsApp
    - 🇨🇳 **中国大陆 (`CN`)**：中文 / `CNY (¥)` / 淘宝 · 拼多多 · 抖音小店 · 微信客服
    - 🌐 **其他地区兜底 (`GLOBAL`)**：英语 / `USD ($)` / 速卖通 (AliExpress) · WhatsApp
    - 🇲🇾 **马来西亚 (`MY`)**：默认 `frontendEnabled: false`（代理销售期），前台不展示、页脚国旗不包含、MY IP 自动兜底至英语/速卖通；后台保留完整接口、汇率与商品定价，管理员可用 `?country=MY&preview_hidden=1` 预览。
- **后台新增分国家「电商平台通道开关」**
  - `admin.html` / `admin.js` / `admin.css` 的「店铺链接与 FAQ」升级为 8 个国家/地区标签页，包含站点总开关及每个电商平台的独立「开启 / 关闭」开关与 URL。
  - 当某国某个平台被关闭（例如关闭泰国 `TikTok Shop`），前台首页店铺卡片、页脚渠道、单品详情页购买按钮会自动**变灰、置暗、不可点击**，并标注本地化 `Unavailable / 暂未开放` 标签。
- **后台产品管理新增「分国家售卖开关 + 独立本地定价」**
  - 产品列表新增「售卖国家」筛选器与国家标签列（选定国家时直接展示该国本地价）。
  - 产品编辑抽屉新增 8 国售卖开关与独立定价网格（支持「全选 / 仅出海市场 / 全不选」快捷按钮，留空价格自动按 USD 基准价 × 汇率折算）。
  - 前台首页、产品中心筛选/计数/排序、单品页推荐全部自动过滤当前国家在售商品与本地价格。
- **删除前台底部管理后台链接**
  - 从全部 5 个前台页面的页脚彻底移除 `CMS 管理后台 ↗` 链接及状态徽章 `#backendModePill`（管理后台仍通过 `/admin.html` 直接访问）。
- **验证**：4 份 CSS 括号平衡（`styles.css` 418 / `pages.css` 92 / `products.css` 84 / `admin.css` 174）、5 个前台页面无 `regionSelect` / `admin.html` / `MY` 按钮 / `SKU` 泄漏、9 组 IP 路由与 `PUT /api/cms` 持久化全部通过。

---

## v4.3 — 2026-12-29
**主题：移动端 UI/交互深度重构与实机截图排版修复**

- **彻底根治手机端横向溢出**
  - 为 `html` 与 `body` 同时添加 `overflow-x: clip; max-width: 100%;`（保持 `position: sticky` 正常生效）。
  - 移动端顶栏（`≤ 920px`）精简为紧凑双 Logo + 右侧操作区，隐藏过宽语言条，把语言切换放入下拉抽屉底部（通过 `cms-data.js` 的 `window.initMobileNavExtras()` 注入），支持点击菜单项或空白处自动收起。
  - 移动端允许 `.btn-moto` 长按钮自然换行铺满，杜绝撑爆视口。
- **手机端视觉优先首屏与 2 列 App 网格**
  - 首屏轮播改为「主图在上（`16:10` + 底部暗色渐变过渡）、文案与并排双按钮在下」。
  - 分类海报 Bento 网格使用 `.bento-col { display: contents; }` 扁平化为对称 2 列 + 横跨 `16:9` 大图（修复右侧大片留白），同步优化遮罩渐变与标题边距。
  - 修复车型查找器 3 个品牌按钮因桌面端 `min-width: 136px` 导致的水平重叠（改为 `min-width: 0; width: 100%;` 并约束车标图片尺寸）。
  - 产品中心 `≤ 540px` 保留 **2 列紧凑商品卡片**，不再退化为单列。
  - 底部快捷导航栏 `.mobile-bottom-bar` 严格锁定视口宽度并适配安全区；横向滑动卡片流限定仅首页生效，`racing.html` 在手机端保持干净的 2 列/1 列画廊。
- **验证**：CSS 括号平衡检查与静态 `> 320px` 宽度审计通过，本地起服 HTTP 200 校验通过。

---

## v4.2 — 2026-12-28
**主题：多语言顶栏单行对齐与跨频道导航统一**

- 统一全部 5 个前台页面的顶部导航栏为完全一致的 6 项短词顺序：`HOME / FINDER / PRODUCTS / RACING / SUPPORT / STORES`（中文：`首页 / 车型匹配 / 产品中心 / 赛事摩展 / 防伪支持 / 官方店铺`）。
- 全局 `styles.css` 为导航项、语言按钮及容器加上 `white-space: nowrap; flex-shrink: 0`，彻底解决非中文语种顶栏折行及「中文」按钮竖排问题。
- 全局生效 `.nav-active` 红色底线高亮样式，修复跳转独立频道后导航高亮错位。

---

## v4.1 — 2026-12-28
**主题：5 页黄金架构与 PC / 移动端差异化体验**

- **新增 3 个独立频道页**：
  - `product.html` + `product-detail.js`：独立单品详情页（高清多图画廊、参考价格区间、一键复制单品分享链接、自动带入当前产品名的 WhatsApp 咨询链接、同车型搭配推荐）。
  - `racing.html` + `channel-pages.js`：东南亚赛事冠军荣誉、TSR/NGO 赛场实拍与国际摩展大使大片专页（支持灯箱放大）。
  - `support.html` + `channel-pages.js`：3 步正品防伪鉴真指南（CNC 激光镭雕 / 炫彩防伪标 / 官方彩盒）、ATAKA 四气门大缸头缸径与气门选型对照表、FAQ 及本国官方店铺。
- **PC 与移动端自动分流体验**：PC 端保留完整大气展示；手机端自动启用轻量 App 模式（首页精选 6 款 2 列、赛事/摩展/优势横向滑动卡片流、底部单手快捷导航栏）。
- **参考价格区间展示**：`cms-data.js` 新增 `roundNicePrice()` 与 `formatPriceRange()`，展示柔和的本地货币区间价，减少多规格差价误解。

---

## v4.0 — 2026-12-28
**主题：IP 国家/语言自动识别 + 后台 Excel / CSV 批量导入**

- **IP 国家与语言识别**：`server.py` 新增 `GET /api/region`（生产接入 Cloudflare 读取 `CF-IPCountry`，本地支持 `?country=` 模拟）；前台按访客 IP 自动切换当地语言、币种与官方店铺链接。
- **后台批量导入自有品牌产品**：`server.py` 新增 `POST /api/products/import`（Python 标准库零依赖解析 `.xlsx` 与 `.csv`，兼容 TikTok 5 行表头模板与多规格去重）；内置第三方杂牌黑名单与 `ATAKA / MUTAKIN` 白名单防火墙，自动提取分类、车型与角标，后台支持预览报告、拦截明细查看、币种折算 USD 与一键导入。

---

## v3.0 — 交接基线版
**主题：全栈双品牌官网首页 + 独立产品中心 + Python CMS 后台**

- 国际摩配风格双品牌官网首页（`index.html` / `styles.css` / `app.js`），苹果风格磨砂玻璃顶栏。
- 独立电商式产品中心（`products.html` / `products.css` / `products.js`）：左侧多维筛选（品牌、车型、分类、价格区间）+ 4 列 × 24 个分页。
- 零依赖 Python 后端（`server.py`）+ `data/cms.json` 持久化 + 中文 CMS 管理后台（`admin.html` / `admin.css` / `admin.js`）支持产品 CRUD、上下架、海报/赛事/模特/FAQ 编辑及真实图片上传（`assets/uploads/`）。
