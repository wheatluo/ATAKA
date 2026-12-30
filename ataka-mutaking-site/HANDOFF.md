# ATAKA RACING × MUTAKIN 国际品牌官网 — 完整项目交接文档 (HANDOFF · v5.2)

> **给新窗口 AI 的指令**：请先完整阅读本文件，并按需参考同目录的 `CHANGELOG.md`，即可 100% 接手 ATAKA RACING × MUTAKIN 官网的前后端架构、已敲定业务规则、测试方法与下一阶段上线工作，无需重复询问历史决策。

---

## 1. 业务背景与硬性红线（不可违背）
- **品牌**：用户自有双品牌摩托车性能改装配件 —— **ATAKA RACING**（动力/四气门缸头/水箱/CDI/气门/连杆/氮气减震）与 **MUTAKIN GENUINE PARTS**（CNC 运动轮毂/3D 前叉/浮动刹车盘/+2 寸平叉/钛尺/尾箱）。
- **商业模式（Route A）**：国际品牌展示官网 + 独立电商式产品中心 + 单品详情页，导流至各国官方直营店。
- **必须严守的红线**：
  1. ❌ **不要做代理商/经销加盟（B2B）页面或表单**。
  2. ❌ **严禁混入第三方杂牌**（Enkei/Ohlins/YSS/Arai/Givi/Brembo/RCB/UMA 等必须在导入时过滤，仅保留 ATAKA 与 MUTAKIN 自有品牌）。
  3. ❌ **前端界面禁止出现「SKU」字样**（统一使用“配件/产品/Parts”或直接展示价格区间）。
  4. ❌ **前台禁止显示国家/货币选择器**，仅保留语言切换（`EN / 中文 / TH / ID / VI / PT`）；国家、币种、默认语言与店铺渠道完全由访客 IP 自动决定。
  5. ❌ **马来西亚 (`MY`) 目前由代理销售**：后台保留完整接口、汇率、渠道与产品定价（方便日后开启），**前台默认隐藏**（`frontendEnabled: false`，不展示 MY 语言按钮、页脚不含 MY 国旗、MY IP 访客自动兜底至英语/USD/速卖通）。
  6. ❌ **前台页脚禁止放置管理后台跳转链接**（已从全部 6 个前台页面 `index / products / product / racing / about / contact` 删除，后台仅通过 `/admin.html` 直接访问）。
  7. ✅ **只用官方真实 Logo 图片**（严禁自绘假 Logo）：
     - `assets/official/logos/ataka-logo.png`
     - `assets/official/logos/mutakin-logo.png`
     - `assets/official/bike-logos/yamaha-logo.png` / `honda-logo.png`
  8. ✅ **每次更新修改前必须先备份上一版本**代码与数据到 `backups/v<ver>-<timestamp>/`（含 `MANIFEST.txt`；该目录已被 `server.py` 静态白名单自动拦截，禁止外网访问）。

---

## 2. 当前版本完整架构（v5.2，多页下拉导航 + 动态分类 + 关于/联系页，支撑每国 500+ SKU）

项目目录：`C:\Users\plz16\.gemini\antigravity\scratch\ataka-mutaking-site`

### A. 6 个前台页面（统一 5 项多页跳转导航 + 悬停下拉子菜单：`HOME / PRODUCTS / RACING / ABOUT / CONTACT` + 右上角原地展开直搜框）
1. **`index.html` + `app.js`** — 双品牌官网首页（已移除「车型匹配」板块与目录右侧搜索框，推荐产品精简为 **8 款** 4×2 / 2×4；分类海报卡片与页脚分类直接跳 `products.html?cat=<slug>`；支持 6 语种与移动端轻量模式）。
2. **`products.html` + `products.js`** — 独立电商式产品中心（左侧品牌/车型/动态分类/价格筛选 + 搜索排序 + 4 列/24 分页；左侧分类与顶栏产品下拉完全同步后台分类）。
3. **`product.html` + `product-detail.js`** — 独立单品详情页（`product.html?id=...`，多图画廊、参考价格区间、一键复制链接、按国家隔离的购买按钮/禁用态、同车型推荐，缺失/下架返回清晰提示态）。
4. **`racing.html` + `channel-pages.js`** — 赛事冠军荣誉墙、TSR/NGO 赛场实拍与国际摩展大使专页。
5. **`about.html` + `channel-pages.js`** — 公司与双品牌介绍页（双品牌分工、品牌理念三大支柱、品质标准与微距工艺 + 实时 KPI）。
6. **`contact.html` + `channel-pages.js`** — 联系我们专页（姓名/邮箱/电话/主题/留言真实表单 `POST /api/public/contact`，含蜜罐防刷与限频，严禁 B2B 代理加盟字段；附本国官方直营渠道与 FAQ；旧 `/support.html` 自动 `302` 重定向至此）。

### B. 8 地区 IP 智能路由与电商平台矩阵（`server.py` + `cms-data.js`）

| 访客 IP 国家 | 默认语言 | 默认币种 | 展示渠道（顺序） | 前台默认状态 |
| :--- | :--- | :--- | :--- | :--- |
| 🇹🇭 **泰国 (`TH`)** | 泰语 (`th`) | `THB (฿)` | TikTok / Shopee / Lazada / WhatsApp | 开启 |
| 🇵🇭 **菲律宾 (`PH`)** | 英语 (`en`) | `PHP (₱)` | TikTok / Shopee / Lazada / WhatsApp | 开启 |
| 🇮🇩 **印尼 (`ID`)** | 印尼语 (`id`) | `IDR (Rp)` | TikTok / Shopee / Lazada / WhatsApp | 开启 |
| 🇧🇷 **巴西 (`BR`)** | 葡语 (`pt`) | `BRL (R$)` | Shopee / AliExpress / TikTok / WhatsApp | 开启 |
| 🇻🇳 **越南 (`VN`)** | 越南语 (`vi`) | `VND (₫)` | TikTok / Shopee / Lazada / WhatsApp | 开启 |
| 🇨🇳 **中国大陆 (`CN`)** | 中文 (`zh`) | `CNY (¥)` | 淘宝 / 拼多多 / 抖音小店 / 微信客服 | 开启 |
| 🌐 **其他地区兜底 (`GLOBAL`)** | 英语 (`en`) | `USD ($)` | 速卖通 (`AliExpress`) / WhatsApp | 兜底开启 |
| 🇲🇾 **马来西亚 (`MY`)** | 马来语 (`my`) | `MYR (RM)` | TikTok / Shopee / Lazada / WhatsApp | **默认隐藏（预留）** |

- **本地模拟参数**（写入 `sessionStorage`，跨页保持）：
  - 模拟开放国家：`?country=TH` / `PH` / `ID` / `BR` / `VN` / `CN` / `US`（速卖通兜底）
  - 模拟隐藏的马来西亚（管理员预览）：`?country=MY&preview_hidden=1`
  - 恢复自动 IP 识别：`?country=AUTO`

### C. Python 后端与中文 CMS 管理后台
- **后端服务**：`server.py`（零第三方依赖 Python 3 标准库，端口 `8080`）+ `start-server.bat` 一键启动。
  - **安全边界**：静态文件严格白名单（拦截 `/server.py`、`/data/*`、`/HANDOFF.md`、`/tests/*` 等，禁用目录枚举），附加 `X-Content-Type-Options` / `X-Frame-Options` / `Referrer-Policy`。
  - **认证与会话**：生产模式（`APP_ENV=production` / `RENDER=true`）强制环境变量配置强密码（禁止默认密码启动），启动日志不打印密码；`secrets.compare_digest` 校验、8 小时过期会话、退出销毁、登录失败限频（15 分钟 8 次 → 429）。
  - **公开接口（无需登录，严格过滤）**：
    - `GET /api/health` — 健康检查（仅已发布数、版本与更新时间）
    - `GET /api/region` — 读取 Cloudflare `CF-IPCountry`（或 `X-Country-Code` / `X-Vercel-IP-Country` / `CloudFront-Viewer-Country` / `?country=`），自动屏蔽 `frontendEnabled: false` 的国家（除非 `?preview_hidden=1`）
    - `GET /api/public/cms` — 单次返回当前地区与已发布且本国可售商品/海报/FAQ（不含草稿与 `MY`）
    - `GET /api/public/product?id=...` — 按 ID 精确查询（不存在或草稿返回 404；地区不可售时 `buyChannels: []`）
    - `POST /api/public/contact` — 公开客户留言提交（字段校验 + 蜜罐防刷 + 15 分钟 5 次限频）
  - **管理接口（全部强制登录鉴权）**：
    - `GET /api/cms` / `GET /api/admin/cms` — 获取完整未过滤 DB（含 `version`）
    - `PUT /api/cms` — 携带 `If-Match` / `version` 乐观锁保存（冲突返回 409），写前自动快照至 `data/backups/`
    - `POST / PUT / DELETE /api/admin/categories[/:slug]` — 动态配件分类 CRUD（删除使用中分类返 `409`），前台下拉与筛选自动同步
    - `GET / PATCH / DELETE /api/admin/inquiries[/:id]` — 客户留言管理（读取/标已读/标已回复/删除；底层 `data/inquiries.json` 禁止静态访问）
    - `POST / PUT /api/admin/products[/:id]`、`PATCH /api/admin/products/:id/published`、`DELETE /api/admin/products/:id` — 单品级原子 CRUD（避免双窗口覆盖）
    - `POST /api/upload` — 真实存图至 `assets/uploads/`（6 MB 上限 + 二进制魔数校验）
    - `POST /api/products/import` — 零依赖 `.xlsx` / `.csv` 分国批量导入（解压/行列配额、`Decimal` 国际价格解析、稳定 SHA-1 ID、缺失车型强制草稿、绑定一次性 `previewId`、无损更新合并、杂牌防火墙）
    - `POST /api/auth/login` / `POST /api/auth/logout` / `GET /api/auth/check` — 凭据通过 `ADMIN_USER` / `ADMIN_PASSWORD` 配置
- **管理后台**：`admin.html` / `admin.css` / `admin.js`
  - 登录弹窗已移除预填密码，支持退出登录、鉴权优先加载；
  - 「产品库管理」：每页 50 条分页（支撑每国 500+ SKU）、**「管理配件分类」弹窗**（新增/删除分类即时同步全站）、跨语言搜索、品牌/分类/车型/价格/售卖国家筛选、抽屉内 **8 国售卖开关 + 独立定价 + 按国家隔离的单品深链**；
  - 「客户留言」：查看 `contact.html` 提交的用户留言，支持筛选状态、标已读/已回复与删除；
  - 「店铺链接与 FAQ」：8 地区标签页，未填真实链接或仅填平台首页的占位渠道默认关闭且前端阻止误开启；
  - 「批量导入」：新增目标国家下拉框（`ALL` 或指定国家），任一选项变更自动作废旧预览。

### D. 样式与数据文件清单
- `styles.css`（460 规则块，全局与首页 + 下拉导航/顶栏直搜 + 移动端重构 + 禁用态渠道样式）
- `products.css`（84 规则块，产品中心 + 手机 2 列网格）
- `pages.css`（138 规则块，单品页/赛事页/关于我们/联系我们页 + 底部安全区 App 导航）
- `admin.css`（191 规则块，后台样式 + 分类管理/客户留言/多国标签与市场矩阵）
- `cms-data.js`（共享数据层、8 地区配置、通道渲染器、分国商品过滤与参考价格区间计算、动态导航/直搜与移动端抽屉增强）
- `data/cms.json` & `data/cms.seed.json`（28 款自有品牌测试产品及全部海报/赛事/摩展/FAQ 种子数据）
- `data/inquiries.json`（运行期客户留言存储，禁止静态访问）
- `data/backups/`（写前自动历史快照，保留最近 20 份）
- `tests/test_remediation.py`（10 项零依赖 `unittest` 自动化回归测试）
- `CHANGELOG.md`（完整版本更新日志）

---

## 3. 下一阶段待办与上线收口清单（新窗口按需推进）
1. **真实浏览器（桌面 + 手机、6 语种）逐页验收**：
   - 核验 v5.2 新导航悬停下拉、6 语种顶栏单行不折行、顶栏直搜框、首页 8 款推荐、关于我们/联系我们表单及后台动态分类与留言管理；
   - 在装有 Node.js 的环境补充执行 `node --check *.js`（当前 Windows 沙盒未装 `node`）。
2. **【高风险建议】产品主图本地化与译名补齐**：
   - `data/cms.json` 中 23/28 张产品主图仍外链 TikTok CDN（`p16-oec-va.ibyteimg.com`），长期可能失效或裂图，建议一键下载并压缩为本地 WebP 存入 `assets/uploads/`；
   - 当前测试数据越语 (`vi`) 与葡语 (`pt`) 商品名为 0/28，正式投放前需补齐多语言商品名。
3. **后台真实业务数据录入与每国 500+ SKU 分国批量导入**：
   - 在后台按 TH / PH / ID / BR / VN / CN / GLOBAL 填写真实官方店铺链接后再开启对应电商平台开关（当前占位链接默认关闭）；
   - 使用后台「批量导入 Excel / CSV」并选择 `targetMarket` 按国家导入真实商品清单（识别不到适配车型会自动存草稿待核实）。
4. **生产部署与加固**（优先带持久化磁盘的阿里云 SWAS 新加坡节点 + 免费 Cloudflare CDN 透传 `CF-IPCountry`，避免 Render 免费临时盘重启丢失本地数据与快照）：
   - 绑定正式域名与 HTTPS；
   - 通过环境变量设置 `APP_ENV=production`、`ADMIN_USER` 与强 `ADMIN_PASSWORD`；
   - 接入 GA4 / TikTok Pixel / Meta Pixel 埋点追踪各国出站点击与转化。

---

## 4. 素材目录速查与本地启动命令
- `assets/official/logos/`：ATAKA & MUTAKIN 官方 PNG Logo
- `assets/official/bike-logos/`：Yamaha & Honda 官方 PNG 车标
- `assets/official/brand-posters/`：13 张已压缩品牌海报
- `assets/official/product-posters/`：7 张已压缩产品海报
- `assets/official/racing-posters/`：12 张真实赛事冠军与赞助海报
- `assets/official/models/`：6 张国际摩展模特与展台实拍
- `assets/brand/`：9 张真实 ATAKA 中置减震实拍与微距图
- `assets/uploads/`：后台上传图片存储目录
- `tests/test_remediation.py`（10 项零依赖 `unittest` 自动化回归测试）
- **自动化测试**：`python -m unittest discover -s tests -v`
- **本地启动**：双击 `start-server.bat` 或运行 `python server.py 8080`
- **后台地址**：`http://localhost:8080/admin.html`（通过环境变量 `ADMIN_USER` / `ADMIN_PASSWORD` 配置；生产模式未配置强密码将拒绝启动）
