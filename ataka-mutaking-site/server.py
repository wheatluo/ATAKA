#!/usr/bin/env python3
"""
ATAKA RACING x MUTAKIN — Lightweight Full-Stack CMS Backend Server
Zero external dependencies (Python 3 standard library only).

Features:
  - Serves static storefront (index.html, products.html) and CMS Admin Studio (admin.html)
  - Persistent JSON database: data/cms.json (atomic writes)
  - IP-based country/region detection: GET /api/region (Cloudflare CF-IPCountry + ?country= simulation)
  - Bulk Excel (.xlsx) / CSV (.csv) product import with strict ATAKA/MUTAKIN brand filter: POST /api/products/import
  - Real image file upload: POST /api/upload -> saves into assets/uploads/
  - Session-token admin authentication: POST /api/auth/login
  - Default admin login: admin / ataka2026 (override via ADMIN_USER / ADMIN_PASSWORD env vars)

Usage:
  python server.py [port]
"""

import base64
import csv
import io
import json
import os
import re
import secrets
import sys
import time
import xml.etree.ElementTree as ET
import zipfile
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse

ROOT_DIR = Path(__file__).resolve().parent
DATA_DIR = ROOT_DIR / "data"
DB_PATH = DATA_DIR / "cms.json"
SEED_PATH = DATA_DIR / "cms.seed.json"
UPLOAD_DIR = ROOT_DIR / "assets" / "uploads"

ADMIN_USER = os.environ.get("ADMIN_USER", "admin")
ADMIN_PASSWORD = os.environ.get("ADMIN_PASSWORD", "ataka2026")
ACTIVE_TOKENS = set()

ALL_REGION_CODES = ("TH", "PH", "ID", "BR", "VN", "CN", "GLOBAL", "MY")

DEFAULT_REGIONS = {
    "TH": {
        "code": "TH",
        "nameZh": "泰国",
        "nameEn": "Thailand",
        "flag": "🇹🇭",
        "defaultLang": "th",
        "frontendEnabled": True,
        "currency": "THB",
        "symbol": "฿",
        "rate": 34.0,
        "channelOrder": ["tiktok", "shopee", "lazada", "whatsapp"],
        "channels": {
            "tiktok": {"enabled": True, "url": "https://www.tiktok.com/"},
            "shopee": {"enabled": True, "url": "https://shopee.co.th/"},
            "lazada": {"enabled": True, "url": "https://www.lazada.co.th/"},
            "whatsapp": {"enabled": True, "url": "https://wa.me/"},
        },
        "tiktokUrl": "https://www.tiktok.com/",
        "shopeeUrl": "https://shopee.co.th/",
        "lazadaUrl": "https://www.lazada.co.th/",
        "whatsappUrl": "https://wa.me/",
    },
    "PH": {
        "code": "PH",
        "nameZh": "菲律宾",
        "nameEn": "Philippines",
        "flag": "🇵🇭",
        "defaultLang": "en",
        "frontendEnabled": True,
        "currency": "PHP",
        "symbol": "₱",
        "rate": 57.0,
        "channelOrder": ["tiktok", "shopee", "lazada", "whatsapp"],
        "channels": {
            "tiktok": {"enabled": True, "url": "https://www.tiktok.com/"},
            "shopee": {"enabled": True, "url": "https://shopee.ph/"},
            "lazada": {"enabled": True, "url": "https://www.lazada.com.ph/"},
            "whatsapp": {"enabled": True, "url": "https://wa.me/"},
        },
        "tiktokUrl": "https://www.tiktok.com/",
        "shopeeUrl": "https://shopee.ph/",
        "lazadaUrl": "https://www.lazada.com.ph/",
        "whatsappUrl": "https://wa.me/",
    },
    "ID": {
        "code": "ID",
        "nameZh": "印度尼西亚",
        "nameEn": "Indonesia",
        "flag": "🇮🇩",
        "defaultLang": "id",
        "frontendEnabled": True,
        "currency": "IDR",
        "symbol": "Rp ",
        "rate": 16000,
        "channelOrder": ["tiktok", "shopee", "lazada", "whatsapp"],
        "channels": {
            "tiktok": {"enabled": True, "url": "https://www.tiktok.com/"},
            "shopee": {"enabled": True, "url": "https://shopee.co.id/"},
            "lazada": {"enabled": True, "url": "https://www.lazada.co.id/"},
            "whatsapp": {"enabled": True, "url": "https://wa.me/"},
        },
        "tiktokUrl": "https://www.tiktok.com/",
        "shopeeUrl": "https://shopee.co.id/",
        "lazadaUrl": "https://www.lazada.co.id/",
        "whatsappUrl": "https://wa.me/",
    },
    "BR": {
        "code": "BR",
        "nameZh": "巴西",
        "nameEn": "Brazil",
        "flag": "🇧🇷",
        "defaultLang": "pt",
        "frontendEnabled": True,
        "currency": "BRL",
        "symbol": "R$ ",
        "rate": 5.8,
        "channelOrder": ["shopee", "aliexpress", "tiktok", "whatsapp"],
        "channels": {
            "shopee": {"enabled": True, "url": "https://shopee.com.br/"},
            "aliexpress": {"enabled": True, "url": "https://www.aliexpress.com/"},
            "tiktok": {"enabled": True, "url": "https://www.tiktok.com/"},
            "whatsapp": {"enabled": True, "url": "https://wa.me/"},
        },
        "tiktokUrl": "https://www.tiktok.com/",
        "shopeeUrl": "https://shopee.com.br/",
        "aliexpressUrl": "https://www.aliexpress.com/",
        "whatsappUrl": "https://wa.me/",
    },
    "VN": {
        "code": "VN",
        "nameZh": "越南",
        "nameEn": "Vietnam",
        "flag": "🇻🇳",
        "defaultLang": "vi",
        "frontendEnabled": True,
        "currency": "VND",
        "symbol": "₫",
        "rate": 25400,
        "channelOrder": ["tiktok", "shopee", "lazada", "whatsapp"],
        "channels": {
            "tiktok": {"enabled": True, "url": "https://www.tiktok.com/"},
            "shopee": {"enabled": True, "url": "https://shopee.vn/"},
            "lazada": {"enabled": True, "url": "https://www.lazada.vn/"},
            "whatsapp": {"enabled": True, "url": "https://wa.me/"},
        },
        "tiktokUrl": "https://www.tiktok.com/",
        "shopeeUrl": "https://shopee.vn/",
        "lazadaUrl": "https://www.lazada.vn/",
        "whatsappUrl": "https://wa.me/",
    },
    "CN": {
        "code": "CN",
        "nameZh": "中国大陆",
        "nameEn": "Mainland China",
        "flag": "🇨🇳",
        "defaultLang": "zh",
        "frontendEnabled": True,
        "currency": "CNY",
        "symbol": "¥",
        "rate": 7.25,
        "channelOrder": ["taobao", "pinduoduo", "douyin", "wechat"],
        "channels": {
            "taobao": {"enabled": True, "url": "https://www.taobao.com/"},
            "pinduoduo": {"enabled": True, "url": "https://www.pinduoduo.com/"},
            "douyin": {"enabled": True, "url": "https://www.douyin.com/"},
            "wechat": {"enabled": True, "url": "https://weixin.qq.com/"},
        },
        "taobaoUrl": "https://www.taobao.com/",
        "pinduoduoUrl": "https://www.pinduoduo.com/",
        "douyinUrl": "https://www.douyin.com/",
        "wechatUrl": "https://weixin.qq.com/",
    },
    "GLOBAL": {
        "code": "GLOBAL",
        "nameZh": "国际 / 其他地区",
        "nameEn": "International (USD)",
        "flag": "🌐",
        "defaultLang": "en",
        "frontendEnabled": True,
        "currency": "USD",
        "symbol": "$",
        "rate": 1.0,
        "channelOrder": ["aliexpress", "whatsapp"],
        "channels": {
            "aliexpress": {"enabled": True, "url": "https://www.aliexpress.com/"},
            "whatsapp": {"enabled": True, "url": "https://wa.me/"},
        },
        "aliexpressUrl": "https://www.aliexpress.com/",
        "whatsappUrl": "https://wa.me/",
    },
    "MY": {
        "code": "MY",
        "nameZh": "马来西亚（代理预留）",
        "nameEn": "Malaysia (Reserved)",
        "flag": "🇲🇾",
        "defaultLang": "my",
        "frontendEnabled": False,
        "currency": "MYR",
        "symbol": "RM ",
        "rate": 4.45,
        "channelOrder": ["tiktok", "shopee", "lazada", "whatsapp"],
        "channels": {
            "tiktok": {"enabled": True, "url": "https://www.tiktok.com/"},
            "shopee": {"enabled": True, "url": "https://shopee.com.my/"},
            "lazada": {"enabled": True, "url": "https://www.lazada.com.my/"},
            "whatsapp": {"enabled": True, "url": "https://wa.me/"},
        },
        "tiktokUrl": "https://www.tiktok.com/",
        "shopeeUrl": "https://shopee.com.my/",
        "lazadaUrl": "https://www.lazada.com.my/",
        "whatsappUrl": "https://wa.me/",
    },
}

# Third-party brands that must be strictly rejected during bulk import
THIRD_PARTY_BLACKLIST = [
    "enkei", "ohlins", "öhlins", "yss", "arai", "givi", "brembo", "rcb",
    "racing boy", "racingboy", "uma racing", "umaracing", "daytona", "tdr",
    "koso", "nissin", "kyb", "kayaba", "showa", "michelin", "pirelli",
    "dunlop", "shoei", "agv", "kyt", "ls2", "shad", "kappa", "protaper",
    "domino", "faito", "takegawa", "kitaco", "yoshimura", "akrapovic",
    "sc project", "rizoma", "galfer", "motul", "castrol", "ngk", "denso",
    "cardinals", "king drag", "kingdrag", "kozi", "tobaki", "swr", "brt",
    "espada", "umaracing", "rapido", "apido", "cms", "ikk", "fgk", "scoyco",
]


def ensure_dirs():
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
    if not DB_PATH.exists() and SEED_PATH.exists():
        DB_PATH.write_bytes(SEED_PATH.read_bytes())


def ensure_regions_in_db(db: dict) -> dict:
    settings = db.setdefault("settings", {})
    saved_regions = settings.get("regions") if isinstance(settings.get("regions"), dict) else {}
    merged = {}
    for code, default_cfg in DEFAULT_REGIONS.items():
        cfg = json.loads(json.dumps(default_cfg))
        saved_cfg = saved_regions.get(code) if isinstance(saved_regions.get(code), dict) else {}

        # Merge scalar fields except nested channels
        for k, v in saved_cfg.items():
            if k != "channels" and v is not None:
                cfg[k] = v

        # Always keep GLOBAL enabled on storefront
        if code == "GLOBAL":
            cfg["frontendEnabled"] = True
        elif "frontendEnabled" not in saved_cfg:
            cfg["frontendEnabled"] = bool(default_cfg.get("frontendEnabled", True))

        # Deep-merge channels dictionary & migrate legacy flat URLs
        saved_channels = saved_cfg.get("channels") if isinstance(saved_cfg.get("channels"), dict) else {}
        channels_out = {}
        flat_map = {
            "tiktok": "tiktokUrl",
            "shopee": "shopeeUrl",
            "lazada": "lazadaUrl",
            "aliexpress": "aliexpressUrl",
            "taobao": "taobaoUrl",
            "pinduoduo": "pinduoduoUrl",
            "douyin": "douyinUrl",
            "whatsapp": "whatsappUrl",
            "wechat": "wechatUrl",
        }
        for ch_key, ch_def in default_cfg.get("channels", {}).items():
            ch_saved = saved_channels.get(ch_key) if isinstance(saved_channels.get(ch_key), dict) else {}
            flat_key = flat_map.get(ch_key)
            migrated_url = saved_cfg.get(flat_key) if (flat_key and saved_cfg.get(flat_key)) else ch_def["url"]
            if code == "GLOBAL" and flat_key and settings.get(flat_key) and ch_key == "whatsapp":
                migrated_url = settings.get(flat_key)
            channels_out[ch_key] = {
                "enabled": bool(ch_saved["enabled"]) if "enabled" in ch_saved else bool(ch_def["enabled"]),
                "url": str(ch_saved.get("url") or migrated_url),
            }
            if flat_key:
                cfg[flat_key] = channels_out[ch_key]["url"]

        cfg["channels"] = channels_out
        cfg["channelOrder"] = list(default_cfg.get("channelOrder", []))
        merged[code] = cfg
    settings["regions"] = merged
    return db


def read_db():
    ensure_dirs()
    if DB_PATH.exists():
        db = json.loads(DB_PATH.read_text(encoding="utf-8"))
        return ensure_regions_in_db(db)
    return ensure_regions_in_db({})


def write_db(payload: dict):
    ensure_dirs()
    payload = ensure_regions_in_db(payload)
    payload["updatedAt"] = time.strftime("%Y-%m-%d %H:%M:%S")
    tmp = DB_PATH.with_suffix(".json.tmp")
    tmp.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    tmp.replace(DB_PATH)
    return payload


# ============================================================================
# Zero-Dependency XLSX & CSV Product Importer (Strict Own-Brand Filter)
# ============================================================================
def _col_letters_to_idx(ref: str) -> int:
    letters = re.sub(r"[^A-Z]", "", ref.upper())
    idx = 0
    for ch in letters:
        idx = idx * 26 + (ord(ch) - ord("A") + 1)
    return max(0, idx - 1)


def parse_xlsx_bytes(raw_bytes: bytes) -> list:
    """Parse first data worksheet of an .xlsx file using Python standard library."""
    ns_main = "http://schemas.openxmlformats.org/spreadsheetml/2006/main"
    ns = {"a": ns_main}
    with zipfile.ZipFile(io.BytesIO(raw_bytes)) as zf:
        names = zf.namelist()
        # 1. Read shared strings
        shared_strings = []
        if "xl/sharedStrings.xml" in names:
            ss_root = ET.fromstring(zf.read("xl/sharedStrings.xml"))
            for si in ss_root.findall("a:si", ns):
                text = "".join(t.text or "" for t in si.findall(".//a:t", ns))
                shared_strings.append(text)

        # 2. Pick worksheet (prefer sheet1.xml, fallback to first xl/worksheets/sheet*.xml)
        sheet_path = "xl/worksheets/sheet1.xml"
        if sheet_path not in names:
            sheets = sorted(n for n in names if n.startswith("xl/worksheets/sheet") and n.endswith(".xml"))
            if not sheets:
                raise ValueError("Excel 文件中未找到有效工作表")
            sheet_path = sheets[0]

        s_root = ET.fromstring(zf.read(sheet_path))
        rows = []
        for row_el in s_root.findall(".//a:sheetData/a:row", ns):
            row_map = {}
            max_col = -1
            for c_el in row_el.findall("a:c", ns):
                ref = c_el.attrib.get("r", "")
                col_idx = _col_letters_to_idx(ref) if ref else (max_col + 1)
                c_type = c_el.attrib.get("t", "")
                val = ""
                if c_type == "inlineStr":
                    val = "".join(t.text or "" for t in c_el.findall(".//a:t", ns))
                else:
                    v_el = c_el.find("a:v", ns)
                    if v_el is not None and v_el.text is not None:
                        if c_type == "s":
                            s_idx = int(v_el.text)
                            val = shared_strings[s_idx] if 0 <= s_idx < len(shared_strings) else ""
                        else:
                            val = v_el.text
                row_map[col_idx] = val.strip()
                if col_idx > max_col:
                    max_col = col_idx
            if max_col >= 0:
                row_list = [row_map.get(i, "") for i in range(max_col + 1)]
                if any(cell != "" for cell in row_list):
                    rows.append(row_list)
        return rows


def parse_csv_bytes(raw_bytes: bytes) -> list:
    """Parse CSV bytes with UTF-8-SIG / UTF-8 / GB18030 fallback."""
    text = None
    for enc in ("utf-8-sig", "utf-8", "gb18030", "latin-1"):
        try:
            text = raw_bytes.decode(enc)
            break
        except UnicodeDecodeError:
            continue
    if text is None:
        raise ValueError("无法识别 CSV 文件编码")
    reader = csv.reader(io.StringIO(text))
    return [[cell.strip() for cell in row] for row in reader if any(cell.strip() for cell in row)]


def _normalize_header(h: str) -> str:
    return re.sub(r"[\s_\-\(\)（）]+", "", h.lower())


HEADER_ALIASES = {
    "id": {"productid", "id", "itemid", "spu", "spuid", "商品id", "产品id", "商品编号", "产品编号", "货号"},
    "name": {"productname", "title", "name", "itemname", "商品名称", "产品名称", "商品标题", "产品标题", "标题", "名称"},
    "name_zh": {"productnamezh", "namezh", "中文名称", "中文标题"},
    "brand": {"brand", "brandname", "品牌", "品牌名"},
    "category": {"category", "cat", "类目", "分类", "产品分类"},
    "desc": {"productdescription", "description", "desc", "商品描述", "产品描述", "描述", "卖点"},
    "price": {"price", "retailprice", "saleprice", "sellingprice", "usdprice", "价格", "售价", "参考价", "单价", "价格usd"},
    "img": {"mainimage", "mainproductimage", "image", "image1", "imageurl", "img", "productimage", "cover", "主图", "商品主图", "图片", "图片链接", "主图链接"},
    "status": {"productstatus", "status", "商品状态", "状态"},
    "tiktokUrl": {"tiktokurl", "tiktoklink", "producturl", "url", "link", "tiktok链接", "商品链接"},
    "shopeeUrl": {"shopeeurl", "shopeelink", "shopee链接"},
    "fitment": {"fitment", "models", "model", "适配车型", "车型"},
    "badge": {"badge", "spec", "角标", "规格"},
}


def find_header_map(rows: list):
    """Locate header row within first 10 rows and return (header_row_idx, col_map)."""
    best_idx = 0
    best_map = {}
    for r_idx, row in enumerate(rows[:10]):
        col_map = {}
        for c_idx, cell in enumerate(row):
            norm = _normalize_header(cell)
            if not norm:
                continue
            for field, aliases in HEADER_ALIASES.items():
                if field not in col_map and (norm in aliases or (field == "img" and ("image" in norm or "主图" in norm))):
                    col_map[field] = c_idx
        if len(col_map) > len(best_map):
            best_map = col_map
            best_idx = r_idx
    return best_idx, best_map


def is_template_meta_row(row: list, col_map: dict) -> bool:
    """Skip TikTok/Shopee template helper rows (e.g., V4, Basic_Information, 必填, 不可编辑)."""
    joined = " ".join(row[:6]).lower()
    meta_tokens = [
        "basic_information", "不可编辑", "必填", "选填", "商品名称必须少于",
        "请从下拉菜单中选择", "product_id", "商品 id", "商品id",
    ]
    if any(tok in joined for tok in meta_tokens):
        return True
    name_idx = col_map.get("name")
    if name_idx is not None and name_idx < len(row):
        nv = row[name_idx].strip().lower()
        if nv in ("", "product_name", "商品名称", "产品名称", "必填", "mandatory", "required"):
            return True
    return False


def detect_own_brand(brand_cell: str, title: str):
    """
    Strictly enforce own-brand policy:
      - Reject any blacklisted third-party brand
      - Accept only ATAKA / ATAKA RACING or MUTAKIN / MUTAKING
    Returns (brand_code_or_None, is_collab, reject_reason_or_None)
    """
    brand_low = (brand_cell or "").lower()
    title_low = (title or "").lower()
    combined = f" {brand_low} {title_low} "

    has_ataka = bool(re.search(r"\bataka\b|ataka\s*racing", combined))
    has_mutakin = bool(re.search(r"\bmutakin\b|\bmutaking\b", combined))

    # Check third-party blacklist first
    for third in THIRD_PARTY_BLACKLIST:
        pattern = r"(?<![a-z0-9])" + re.escape(third) + r"(?![a-z0-9])"
        if re.search(pattern, combined):
            return None, False, f"第三方杂牌 ({third.upper()})"

    if has_ataka and has_mutakin:
        return "ATAKA", True, None
    if has_ataka:
        return "ATAKA", False, None
    if has_mutakin:
        return "MUTAKIN", False, None

    label = brand_cell.strip() if brand_cell.strip() else "未标注自有品牌"
    return None, False, f"非 ATAKA/MUTAKIN 自有品牌 ({label[:24]})"


def infer_category(title: str, raw_cat: str) -> str:
    text = f"{title} {raw_cat}".lower()
    if any(k in text for k in ("rim", "wheel", "velg", "ล้อแม็ก", "轮毂", "511", "525", "801", "303", "x5")):
        return "wheels"
    if any(k in text for k in ("radiator", "cdi", "ecu", "meter", "speedometer", "水箱", "点火", "仪表", "หม้อน้ำ", "กล่องไฟ")):
        return "cooling"
    if any(k in text for k in ("shock", "monoshock", "fork", "absorber", "suspension", "减震", "前叉", "โช้ค", "sok")):
        return "suspension"
    if any(k in text for k in ("disc", "brake", "caliper", "swingarm", "damper", "stabilizer", "lever", "pump", "刹车", "碟盘", "平叉", "钛尺", "เบรก", "สวิงอาร์ม", "กันสะบัด", "cakram")):
        return "brakes"
    if any(k in text for k in ("box", "raincoat", "jersey", "helmet", "jacket", "glove", "尾箱", "雨衣", "骑行服", "ปี๊บ", "ชุดกันฝน")):
        return "gear"
    if any(k in text for k in ("head", "superhead", "valve", "rod", "piston", "block", "cylinder", "throttle", "cam", "clutch", "缸头", "气门", "连杆", "节气门", "ฝาสูบ", "วาล์ว", "ก้านสูบ")):
        return "engine"
    return "engine"


def infer_models_and_fitment(text: str):
    low = text.lower()
    models = []
    fitment = []

    rules = [
        ("exciter", ("exciter", "y15zr", "y15", "y16zr", "y16", "sniper", "mx king", "mxking"), "Exciter 150/155 (Y15ZR)"),
        ("spark", ("spark", "lc135", "135lc", "x-1r", "x1r", "jupiter"), "Spark 135 / LC135"),
        ("nmax", ("nmax", "aerox", "nvx"), "NMAX 155 / Aerox 155"),
        ("click", ("click", "vario"), "Click 125–160 / Vario"),
        ("pcx", ("pcx", "adv 150", "adv 160", "adv150", "adv160"), "PCX / ADV 150–160"),
        ("sonic", ("rs150", "rs-x", "rsx", "sonic", "cbr150", "cb150", "winner", "gtr150"), "RS150 / Sonic 150"),
        ("wave", ("wave", "giorno", "beat", "mio", "lead", "raider", "kriss", "ex5"), "Wave / Giorno / Beat"),
    ]
    for code, keywords, label in rules:
        if any(k in low for k in keywords):
            models.append(code)
            fitment.append(label)

    if not models:
        models = ["exciter"]
        fitment = ["Universal SEA Models"]
    return models, fitment


def infer_badge(title: str, brand: str, category: str) -> str:
    # Try to pull notable spec tokens like 22/25mm, 260mm, 320mm, 4V, CNC, CDI-9D, 511
    m = re.search(r"(\d{2}/\d{2}\s*mm|\d{3}\s*mm|cdi[-\s]?9d|2[-\s]?row|4v\s*cnc|3d\s*cnc|\+2\"?)", title, re.I)
    if m:
        return m.group(1).upper()
    cat_defaults = {
        "engine": "4V CNC Racing",
        "wheels": "CNC Sport Rim",
        "suspension": "Nitrogen Spec",
        "brakes": "CNC Performance",
        "cooling": "Racing Spec",
        "gear": "Official Gear",
    }
    return cat_defaults.get(category, f"{brand} Official")


def parse_price_number(raw_val: str) -> float:
    if not raw_val:
        return 0.0
    cleaned = re.sub(r"[^0-9.,]", "", str(raw_val))
    if not cleaned:
        return 0.0
    # Handle Indonesian thousand separator like 1.250.000
    if cleaned.count(".") > 1 and "," not in cleaned:
        cleaned = cleaned.replace(".", "")
    else:
        cleaned = cleaned.replace(",", "")
    try:
        return float(cleaned)
    except ValueError:
        return 0.0


def process_bulk_import(
    raw_bytes: bytes,
    filename: str,
    db: dict,
    source_currency: str = "USD",
    duplicate_strategy: str = "skip",
    commit: bool = False,
):
    ext = Path(filename).suffix.lower()
    if ext == ".xlsx":
        rows = parse_xlsx_bytes(raw_bytes)
    elif ext == ".csv":
        rows = parse_csv_bytes(raw_bytes)
    else:
        raise ValueError("仅支持 .xlsx 或 .csv 格式表格文件")

    if not rows:
        raise ValueError("表格内容为空")

    header_idx, col_map = find_header_map(rows)
    if "name" not in col_map:
        raise ValueError("未能识别「商品名称 / product_name」列，请检查表头")

    # Rate to convert source_currency -> USD base price
    regions = db.get("settings", {}).get("regions", DEFAULT_REGIONS)
    currency_rates = {cfg["currency"].upper(): float(cfg.get("rate", 1.0) or 1.0) for cfg in regions.values()}
    src_curr = (source_currency or "USD").upper()
    rate_to_usd = currency_rates.get(src_curr, 1.0)

    existing_products = db.get("products", [])
    existing_by_id = {str(p.get("id", "")): idx for idx, p in enumerate(existing_products)}
    seen_in_file = set()

    to_import = []
    skipped_brands = []
    skipped_dups = []
    total_data_rows = 0

    for row in rows[header_idx + 1:]:
        if is_template_meta_row(row, col_map):
            continue

        def get_cell(key):
            idx = col_map.get(key)
            if idx is None or idx >= len(row):
                return ""
            return row[idx].strip()

        title = get_cell("name")
        if not title:
            continue
        total_data_rows += 1

        raw_id = get_cell("id") or f"IMP-{abs(hash(title)) % 10**8}"
        if raw_id in seen_in_file:
            # Multi-variant row for the same product_id in TikTok/Shopee export
            skipped_dups.append({"id": raw_id, "name": title, "reason": "同表多规格合并"})
            continue
        seen_in_file.add(raw_id)

        brand_cell = get_cell("brand")
        brand, is_collab, reject_reason = detect_own_brand(brand_cell, title)
        if not brand:
            skipped_brands.append({"id": raw_id, "name": title[:80], "brand": brand_cell, "reason": reject_reason})
            continue

        if raw_id in existing_by_id and duplicate_strategy == "skip":
            skipped_dups.append({"id": raw_id, "name": title[:80], "reason": "产品库已存在"})
            continue

        raw_cat = get_cell("category")
        category = infer_category(title, raw_cat)
        models, fitment = infer_models_and_fitment(f"{title} {get_cell('fitment')} {get_cell('desc')}")
        if get_cell("fitment"):
            custom_fits = [x.strip() for x in re.split(r"[,，/|]+", get_cell("fitment")) if x.strip()]
            if custom_fits:
                fitment = custom_fits[:5]

        raw_price = parse_price_number(get_cell("price"))
        usd_price = round(raw_price / rate_to_usd) if raw_price > 0 else 0

        raw_img = get_cell("img")
        # Extract first http URL if cell contains multiple URLs separated by space/newline/comma
        img_url = ""
        if raw_img:
            m_url = re.search(r"https?://[^\s,;\"]+", raw_img)
            img_url = m_url.group(0) if m_url else raw_img
        fallback_img = "assets/mutaking-chassis.jpg" if brand == "MUTAKIN" else "assets/ataka-engine.jpg"
        if not img_url:
            img_url = fallback_img

        desc = get_cell("desc") or f"Genuine {brand} performance component imported from official catalog."
        name_zh = get_cell("name_zh") or title
        badge = get_cell("badge") or infer_badge(title, brand, category)
        status_cell = get_cell("status").lower()
        published = status_cell not in ("inactive", "draft", "下架", "已下架", "0", "false")

        product_obj = {
            "id": raw_id,
            "brand": brand,
            "isCollab": is_collab,
            "isPoster": False,
            "category": category,
            "badge": badge,
            "price": usd_price,
            "name": {
                "en": title,
                "zh": name_zh,
                "id": title,
                "my": title,
                "th": title,
                "vi": title,
                "pt": title,
            },
            "desc": {
                "en": desc[:320],
                "zh": desc[:320],
                "id": desc[:320],
                "my": desc[:320],
                "th": desc[:320],
                "vi": desc[:320],
                "pt": desc[:320],
            },
            "img": img_url,
            "fallback": fallback_img,
            "models": models,
            "fitment": fitment,
            "specs": {
                "Brand": "ATAKA × MUTAKIN" if is_collab else ("ATAKA RACING" if brand == "ATAKA" else "MUTAKIN"),
                "Category": raw_cat[:40] if raw_cat else category.upper(),
                "Fitment": ", ".join(fitment[:2]),
            },
            "tiktokUrl": get_cell("tiktokUrl"),
            "shopeeUrl": get_cell("shopeeUrl"),
            "published": published,
        }

        to_import.append({
            "action": "update" if raw_id in existing_by_id else "create",
            "product": product_obj,
        })

    ataka_count = sum(1 for x in to_import if x["product"]["brand"] == "ATAKA")
    mutakin_count = sum(1 for x in to_import if x["product"]["brand"] == "MUTAKIN")

    created_count = 0
    updated_count = 0
    if commit and to_import:
        products_list = list(existing_products)
        id_map = {str(p.get("id", "")): i for i, p in enumerate(products_list)}
        new_items = []
        for entry in to_import:
            p = entry["product"]
            pid = str(p["id"])
            if pid in id_map:
                products_list[id_map[pid]] = {**products_list[id_map[pid]], **p}
                updated_count += 1
            else:
                new_items.append(p)
                created_count += 1
        db["products"] = new_items + products_list
        write_db(db)

    return {
        "ok": True,
        "committed": commit,
        "summary": {
            "totalRows": total_data_rows,
            "readyCount": len(to_import),
            "atakaCount": ataka_count,
            "mutakinCount": mutakin_count,
            "createdCount": created_count,
            "updatedCount": updated_count,
            "skippedBrandCount": len(skipped_brands),
            "skippedDupCount": len(skipped_dups),
            "sourceCurrency": src_curr,
        },
        "preview": [x["product"] for x in to_import[:50]],
        "skippedBrands": skipped_brands[:60],
        "skippedDups": skipped_dups[:30],
    }


class CMSHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT_DIR), **kwargs)

    def end_headers(self):
        if self.path.startswith("/api/"):
            self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def _send_json(self, data, status=HTTPStatus.OK):
        raw = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def _read_json_body(self):
        length = int(self.headers.get("Content-Length", "0"))
        if length <= 0 or length > 30 * 1024 * 1024:
            return None
        raw = self.rfile.read(length)
        return json.loads(raw.decode("utf-8"))

    def _is_authenticated(self):
        token = self.headers.get("X-Admin-Token", "").strip()
        return bool(token) and token in ACTIVE_TOKENS

    def do_GET(self):
        parsed = urlparse(self.path)
        path = parsed.path

        if path == "/api/health":
            db = read_db()
            return self._send_json({
                "status": "ok",
                "backend": "ATAKA-MUTAKIN Python CMS",
                "dbFile": "data/cms.json",
                "productsCount": len(db.get("products", [])),
                "updatedAt": db.get("updatedAt", ""),
            })

        if path == "/api/region":
            db = read_db()
            regions = db.get("settings", {}).get("regions", DEFAULT_REGIONS)
            qs = parse_qs(parsed.query)
            query_cc = (qs.get("country", [""])[0] or "").strip().upper()
            preview_hidden = (qs.get("preview_hidden", [""])[0] or "").strip() == "1"
            header_cc = (
                self.headers.get("CF-IPCountry")
                or self.headers.get("X-Country-Code")
                or self.headers.get("X-Vercel-IP-Country")
                or self.headers.get("CloudFront-Viewer-Country")
                or ""
            ).strip().upper()

            if query_cc:
                detected = query_cc
                source = "query"
            elif header_cc and header_cc not in ("XX", "T1"):
                detected = header_cc
                source = "cf-header"
            else:
                detected = "GLOBAL"
                source = "fallback"

            if detected in regions and (regions[detected].get("frontendEnabled", True) or preview_hidden):
                region_code = detected
            else:
                region_code = "GLOBAL"

            active_codes = [
                code for code in ALL_REGION_CODES
                if code != "GLOBAL" and regions.get(code, {}).get("frontendEnabled", False)
            ]
            public_regions = {
                code: cfg for code, cfg in regions.items()
                if cfg.get("frontendEnabled", True) or preview_hidden or code == "GLOBAL"
            }

            return self._send_json({
                "detectedCountry": detected,
                "regionCode": region_code,
                "source": source,
                "activeRegionCodes": active_codes,
                "region": regions.get(region_code, DEFAULT_REGIONS["GLOBAL"]),
                "regions": public_regions,
            })

        if path == "/api/auth/check":
            return self._send_json({"authenticated": self._is_authenticated()})

        if path == "/api/cms":
            return self._send_json(read_db())

        if path == "/admin":
            self.send_response(HTTPStatus.FOUND)
            self.send_header("Location", "/admin.html")
            self.end_headers()
            return

        return super().do_GET()

    def do_POST(self):
        parsed = urlparse(self.path)
        path = parsed.path

        if path == "/api/auth/login":
            body = self._read_json_body() or {}
            user = str(body.get("username", "")).strip()
            pwd = str(body.get("password", "")).strip()
            if user == ADMIN_USER and pwd == ADMIN_PASSWORD:
                token = secrets.token_urlsafe(24)
                ACTIVE_TOKENS.add(token)
                return self._send_json({"ok": True, "token": token, "user": user})
            return self._send_json({"ok": False, "error": "账号或密码错误"}, HTTPStatus.UNAUTHORIZED)

        if path == "/api/auth/logout":
            token = self.headers.get("X-Admin-Token", "").strip()
            ACTIVE_TOKENS.discard(token)
            return self._send_json({"ok": True})

        if path == "/api/upload":
            if not self._is_authenticated():
                return self._send_json({"error": "请先登录后台"}, HTTPStatus.UNAUTHORIZED)
            body = self._read_json_body()
            if not body or "dataUrl" not in body:
                return self._send_json({"error": "缺少图片数据"}, HTTPStatus.BAD_REQUEST)
            data_url = str(body["dataUrl"])
            m = re.match(r"^data:image/(png|jpeg|jpg|webp|gif);base64,(.+)$", data_url, re.S)
            if not m:
                return self._send_json({"error": "仅支持 PNG/JPG/WebP/GIF 图片"}, HTTPStatus.BAD_REQUEST)
            ext = "jpg" if m.group(1) in ("jpeg", "jpg") else m.group(1)
            raw_bytes = base64.b64decode(m.group(2))
            orig_stem = Path(str(body.get("filename", "image"))).stem
            safe_stem = re.sub(r"[^a-zA-Z0-9_-]+", "-", orig_stem).strip("-")[:36] or "img"
            out_name = f"{int(time.time() * 1000)}-{safe_stem}.{ext}"
            ensure_dirs()
            (UPLOAD_DIR / out_name).write_bytes(raw_bytes)
            return self._send_json({"ok": True, "url": f"assets/uploads/{out_name}", "bytes": len(raw_bytes)})

        if path == "/api/products/import":
            if not self._is_authenticated():
                return self._send_json({"error": "请先登录后台"}, HTTPStatus.UNAUTHORIZED)
            body = self._read_json_body()
            if not body or not body.get("contentBase64") or not body.get("filename"):
                return self._send_json({"error": "缺少上传表格文件"}, HTTPStatus.BAD_REQUEST)
            try:
                b64_data = str(body["contentBase64"])
                if "," in b64_data and b64_data.startswith("data:"):
                    b64_data = b64_data.split(",", 1)[1]
                raw_bytes = base64.b64decode(b64_data)
                db = read_db()
                result = process_bulk_import(
                    raw_bytes=raw_bytes,
                    filename=str(body["filename"]),
                    db=db,
                    source_currency=str(body.get("sourceCurrency", "USD")),
                    duplicate_strategy=str(body.get("duplicateStrategy", "skip")),
                    commit=(str(body.get("mode", "preview")).lower() == "commit"),
                )
                return self._send_json(result)
            except Exception as exc:
                return self._send_json({"ok": False, "error": f"解析表格失败：{exc}"}, HTTPStatus.BAD_REQUEST)

        if path == "/api/reset":
            if not self._is_authenticated():
                return self._send_json({"error": "请先登录后台"}, HTTPStatus.UNAUTHORIZED)
            if SEED_PATH.exists():
                seed = json.loads(SEED_PATH.read_text(encoding="utf-8"))
                saved = write_db(seed)
                return self._send_json(saved)
            return self._send_json({"error": "种子文件不存在"}, HTTPStatus.NOT_FOUND)

        return self._send_json({"error": "Unknown endpoint"}, HTTPStatus.NOT_FOUND)

    def do_PUT(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/cms":
            if not self._is_authenticated():
                return self._send_json({"error": "请先登录后台"}, HTTPStatus.UNAUTHORIZED)
            body = self._read_json_body()
            if not isinstance(body, dict):
                return self._send_json({"error": "无效的 JSON 数据"}, HTTPStatus.BAD_REQUEST)
            saved = write_db(body)
            return self._send_json(saved)
        return self._send_json({"error": "Unknown endpoint"}, HTTPStatus.NOT_FOUND)

    def log_message(self, format, *args):
        sys.stdout.write(f"[{time.strftime('%H:%M:%S')}] {self.address_string()} - {format % args}\n")
        sys.stdout.flush()


def main():
    ensure_dirs()
    port = int(sys.argv[1]) if len(sys.argv) > 1 else int(os.environ.get("PORT", "8080"))
    server = ThreadingHTTPServer(("127.0.0.1", port), CMSHandler)
    print("=" * 64)
    print("  ATAKA RACING x MUTAKIN Full-Stack Server Started!")
    print(f"  Storefront (官网前台):  http://localhost:{port}/")
    print(f"  Products   (产品中心):  http://localhost:{port}/products.html")
    print(f"  CMS Studio (管理后台):  http://localhost:{port}/admin.html")
    print(f"  Default Admin Login:    {ADMIN_USER} / {ADMIN_PASSWORD}")
    print(f"  Database File:          {DB_PATH}")
    print("=" * 64)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
        server.server_close()


if __name__ == "__main__":
    main()
