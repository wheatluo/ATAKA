# ATAKA RACING × MUTAKIN 国际品牌官网 — 完整项目交接文档 (HANDOFF)

> **给新窗口 AI 的指令**：请先完整阅读本文件，即可 100% 接手 ATAKA RACING × MUTAKIN 官网的前端、后端、已敲定的业务规则与下一阶段开发/部署任务，无需重复询问历史决策。

---

## 1. 业务背景与硬性约束（不可违背）
- **品牌**：用户自有双品牌摩托车性能改装配件 —— **ATAKA RACING**（动力/四气门缸头/水箱/CDI/气门/连杆/氮气减震）与 **MUTAKIN GENUINE PARTS**（CNC 运动轮毂/3D 前叉/浮动刹车盘/+2 寸平叉/钛尺/尾箱）。
- **商业模式（Route A）**：国际品牌展示官网 + 独立电商式产品中心，导流至各国官方直营店（TikTok Shop / Shopee / Lazada / WhatsApp）。
- **必须严守的红线**：
  1. ❌ **不要做代理商/经销加盟（B2B）页面或表单**。
  2. ❌ **严禁混入第三方杂牌**（TikTok/Shopee 表格里的 Enkei/Ohlins/YSS/Arai/Givi 等必须过滤，只保留 ATAKA 与 MUTAKIN 自有品牌）。
  3. ❌ **前端界面禁止出现「SKU」字样**（统一使用“配件/产品/Parts”或直接展示价格）。
  4. ✅ **保留五语一键切换**：`EN` / `中文` / `ID` / `MY` / `TH`。
  5. ✅ **只用官方真实 Logo 图片**（严禁自绘假 Logo）：
     - `assets/official/logos/ataka-logo.png`
     - `assets/official/logos/mutakin-logo.png`
     - `assets/official/bike-logos/yamaha-logo.png` / `honda-logo.png`

---

## 2. 已完成的当前版本（v3 全栈版，全部验证通过）

项目目录：`C:\Users\plz16\.gemini\antigravity\scratch\ataka-mutaking-site`

### A. 品牌官网首页（`index.html` / `styles.css` / `app.js`）
- **视觉基调**：靠拢 `rcb.com` 的国际摩配节奏（重构不照抄），**赛道钴蓝 `#0B28B8` + 竞速红 `#DF141E` + 纯白 `#FFFFFF` + 哑黑 `#0A0D14`**。
- **顶部导航**：苹果风格高斯模糊磨砂玻璃顶栏（页面顶部深色半透明，下滑过渡为浅色 `rgba(255,255,255,0.72) + saturate(190%) blur(24px)`）。
- **核心板块**：斜切分屏首屏轮播 → 章节色带 + 不对称 Bento 产品海报矩阵 → 带真实 Yamaha/Honda 车标的车型查找器 → 双品牌涂鸦海报区 + 标语横幅 → 主推产品预览 → ATAKA 中置减震 9 图实拍微距鉴赏 → 图景镂空超大字分隔 → 东南亚赛事冠军与赛场实拍墙 → 国际摩展模特大片画廊 → 4 列 KPI + 哑黑 5×2 工程矩阵 → FAQ 手风琴 → 官方直营渠道 → 品牌页脚。

### B. 独立电商式产品中心（`products.html` / `products.css` / `products.js`）
- **左侧筛选栏**：品牌筛选（实时计数）、摩托车型号多选（Yamaha / Honda 真实车标分组）、配件大类多选、价格区间筛选（快捷段 + 自定义最低/最高价）。
- **右侧主展区**：搜索框 + 排序（默认 / 价格低→高 / 高→低）+ 已选条件胶囊 + **每行 4 个、每页 24 个**分页 + 产品详情弹窗。
- **URL 参数直达**：支持 `products.html?brand=ATAKA&cat=wheels&model=nmax&q=...`，已与首页所有分类/品牌按钮打通。

### C. Python 真实后端 + 中文 CMS 管理后台
- **后端服务**：`server.py`（零第三方依赖 Python 3 标准库，端口 `8080`）+ `start-server.bat` 一键启动。
  - 现有接口：`GET /api/health`、`GET/PUT /api/cms`、`POST /api/upload`（真实存图到 `assets/uploads/`）、`POST /api/auth/login`、`POST /api/reset`。
  - 测试账号：`admin` / `ataka2026`（支持环境变量 `ADMIN_USER` / `ADMIN_PASSWORD`）。
- **持久化数据库**：`data/cms.json` & `data/cms.seed.json`（已内置 28 款真实自有品牌产品含价格、3 组首屏轮播、4 张冠军海报、4 张赛场实拍、6 张摩展模特、4 条 FAQ）。
- **管理后台**：`admin.html` / `admin.css` / `admin.js` + `cms-data.js`（在线连后端 API，离线自动降级 `localStorage`），支持产品 CRUD、上下架开关、参考价格编辑、按品牌/分类/摩托车型号/价格区间筛选、本地上传图片。

---

## 3. 用户已拍板的下一阶段核心需求（新窗口直接按此推进！）

用户在上一窗口末尾已明确确认以下 5 项决策：

1. **【高优】按访客 IP 自动识别国家 → 切换本土币种 + 本土官方店铺**
   - **已开店 4 个核心国家**：
     - 🇲🇾 马来西亚（`MY`）→ **MYR (`RM`)** + 马来店铺链接
     - 🇹🇭 泰国（`TH`）→ **THB (`฿`)** + 泰国店铺链接 *(注：用户语音输入“跳过”应为“泰国”，落地时顺手向用户确认一句即可)*
     - 🇮🇩 印度尼西亚（`ID`）→ **IDR (`Rp`)** + 印尼店铺链接
     - 🇵🇭 菲律宾（`PH`）→ **PHP (`₱`)** + 菲律宾店铺链接
   - **兜底规则**：访客 IP 不在上述开店国家时，默认显示 **USD (`$`)** 与国际通用/WhatsApp 渠道。
   - **推荐实现方案**：
     - 后端 `server.py` 新增 `GET /api/region` 接口：上线套 Cloudflare CDN 后直接读取 `CF-IPCountry` 请求头（免费、零延迟、100% 准确），本地测试支持 `?country=MY|TH|ID|PH|US` 模拟切换；
     - 前台支持自动识别 + 允许用户手动切换国家/币种；
     - 后台 `admin.html` 的「店铺设置」升级为按国家（MY / TH / ID / PH / GLOBAL）分别配置 TikTok Shop / Shopee / Lazada / WhatsApp 链接及汇率（或单品多国价）。

2. **【高优】后台新增「表格一键批量导入产品」功能**
   - 用户希望直接在后台 `admin.html` 批量导入 TikTok / Shopee 导出的产品表格（`.xlsx` / `.csv`）。
   - **推荐实现方案**：
     - 后端 `server.py` 新增 `POST /api/products/import` 接口（Python 标准库 `zipfile + xml.etree.ElementTree` 可零依赖解析 `.xlsx`，`csv` 模块解析 `.csv`）；
     - 自动识别并**严格过滤第三方杂牌**，仅导入 ATAKA / MUTAKIN 自有品牌产品，自动提取主图、标题、分类、适配车型，返回导入预览与统计报告（新增 X 条 / 跳过杂牌 Y 条）。
   - **参考原始表格样本**：`C:\Users\plz16\.gemini\antigravity\brain\ad26f0ae-26c7-43d2-b2a3-c5910cceb76a\.user_uploaded\media_1798254620105_86c5678f.xlsx`。

3. **【后续上线阶段】域名与图片收口**
   - 正式域名等用户买好后上线时统一配置；
   - 仅剩的 2–3 张非实拍占位图用户后续自己在后台替换即可，无需额外重做。

4. **【后续上线阶段】部署与数据追踪**
   - 服务器选型已定：**阿里云轻量应用服务器（SWAS · 新加坡节点 · Ubuntu 22.04/24.04 · 2核2G或2核4G）+ 免费 Cloudflare CDN**（海外节点免 ICP 备案）。
   - GA4 / TikTok Pixel / Meta Pixel、单品独立分享链接、更换后台强密码、一键部署脚本与 HTTPS 配置均留待上线阶段统一处理。

---

## 4. 素材目录速查
- `assets/official/logos/`：ATAKA & MUTAKIN 官方 PNG Logo
- `assets/official/bike-logos/`：Yamaha & Honda 官方 PNG 车标
- `assets/official/brand-posters/`：13 张已压缩品牌海报
- `assets/official/product-posters/`：7 张已压缩产品海报
- `assets/official/racing-posters/`：12 张真实赛事冠军与赞助海报
- `assets/official/models/`：6 张国际摩展模特与展台实拍
- `assets/brand/`：9 张真实 ATAKA 中置减震实拍与微距图
- `assets/uploads/`：后台上传图片存储目录
