#!/usr/bin/env python3
"""
ATAKA RACING x MUTAKIN — Lightweight Full-Stack CMS Backend Server (v5.1)
Zero external dependencies (Python 3 standard library only).

Features:
  - Strict static file whitelist (blocks source code, data/, docs, and directory listing)
  - Security headers (nosniff, SAMEORIGIN, strict-origin-when-cross-origin)
  - Session-token admin auth with expiration, constant-time compare, login rate limit,
    and production credential enforcement (never logs passwords)
  - Public/admin API split:
      GET  /api/public/cms              — filtered storefront bootstrap (published + region-available)
      GET  /api/public/product          — exact product lookup (404 on missing/draft, region buy channels)
      GET  /api/region                  — IP-based country/region detection
      GET  /api/cms | /api/admin/cms    — authenticated full CMS database
      PUT  /api/cms                     — authenticated optimistic-locked full save (If-Match / version)
      POST /api/admin/products          — authenticated single-product create
      PUT  /api/admin/products/<id>     — authenticated single-product update
      PATCH /api/admin/products/<id>/published — authenticated single-product publish toggle
      DELETE /api/admin/products/<id>   — authenticated single-product delete
      POST /api/upload                  — authenticated image upload with magic-byte validation
      POST /api/products/import         — authenticated bulk XLSX/CSV import with bound previewId
  - Persistent JSON database: data/cms.json (RLock + atomic replace + automatic snapshots)

Usage:
  python server.py [port]
"""

import base64
import csv
import hashlib
import io
import json
import os
import re
import secrets
import shutil
import sys
import threading
import time
import xml.etree.ElementTree as ET
import zipfile
from decimal import Decimal, InvalidOperation, ROUND_HALF_UP
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlparse

ROOT_DIR = Path(__file__).resolve().parent
DATA_DIR = ROOT_DIR / "data"
DB_PATH = DATA_DIR / "cms.json"
SEED_PATH = DATA_DIR / "cms.seed.json"
INQUIRIES_PATH = DATA_DIR / "inquiries.json"
BACKUP_DIR = DATA_DIR / "backups"
INIT_MARKER = DATA_DIR / ".initialized"
ASSETS_DIR = ROOT_DIR / "assets"
UPLOAD_DIR = ASSETS_DIR / "uploads"

IS_PRODUCTION = (
    os.environ.get("APP_ENV", "").lower() == "production"
    or os.environ.get("ENV", "").lower() == "production"
    or os.environ.get("RENDER", "").lower() == "true"
)
TRUST_PROXY = os.environ.get("TRUST_PROXY", "").lower() in ("1", "true", "yes")

ADMIN_USER = os.environ.get("ADMIN_USER", "admin")
ADMIN_PASSWORD = os.environ.get("ADMIN_PASSWORD", "ataka2026")
ADMIN_SESSION_TTL = max(300, int(os.environ.get("ADMIN_SESSION_TTL", str(8 * 3600))))
LOGIN_MAX_ATTEMPTS = 8
LOGIN_WINDOW_SECONDS = 15 * 60
CONTACT_MAX_ATTEMPTS = 5
CONTACT_WINDOW_SECONDS = 15 * 60
MAX_UPLOAD_BYTES = 6 * 1024 * 1024
MAX_JSON_BYTES = 30 * 1024 * 1024
MAX_XLSX_UNCOMPRESSED = 25 * 1024 * 1024
MAX_XLSX_ROWS = 20000
MAX_XLSX_COLS = 100
PREVIEW_TTL_SECONDS = 30 * 60
MAX_PREVIEWS = 20
MAX_BACKUPS = 20

DB_LOCK = threading.RLock()
INQUIRIES_LOCK = threading.RLock()
SESSIONS_LOCK = threading.RLock()
PREVIEWS_LOCK = threading.RLock()

ACTIVE_SESSIONS: dict = {}
LOGIN_ATTEMPTS: dict = {}
CONTACT_ATTEMPTS: dict = {}
IMPORT_PREVIEWS: dict = {}

STATIC_ALLOWLIST = {
    "index.html",
    "products.html",
    "product.html",
    "racing.html",
    "about.html",
    "contact.html",
    "admin.html",
    "styles.css",
    "products.css",
    "pages.css",
    "admin.css",
    "cms-data.js",
    "app.js",
    "products.js",
    "product-detail.js",
    "channel-pages.js",
    "admin.js",
    "favicon.ico",
}

ALL_REGION_CODES = ("TH", "PH", "ID", "BR", "VN", "CN", "GLOBAL", "MY")
VALID_BRANDS = {"ATAKA", "MUTAKIN"}
DEFAULT_CATEGORIES = [
    {
        "slug": "engine",
        "nameZh": "引擎与四气门缸头",
        "nameEn": "Engine & 4V Heads",
        "nameTh": "เครื่องยนต์ & ฝาสูบ 4V",
        "nameId": "Mesin & Head 4V",
        "nameVi": "Động cơ & Đầu 4V",
        "namePt": "Motor & Cabeçotes 4V",
    },
    {
        "slug": "wheels",
        "nameZh": "CNC 运动轮毂",
        "nameEn": "Sport Rims",
        "nameTh": "ล้อแม็กสปอร์ต CNC",
        "nameId": "Velg Sport CNC",
        "nameVi": "Mâm CNC",
        "namePt": "Rodas CNC",
    },
    {
        "slug": "suspension",
        "nameZh": "前后减震系统",
        "nameEn": "Suspension & Forks",
        "nameTh": "โช้คอัพหน้า-หลัง",
        "nameId": "Suspensi & Sok",
        "nameVi": "Phuộc trước/sau",
        "namePt": "Suspensão & Bengalas",
    },
    {
        "slug": "brakes",
        "nameZh": "刹车与底盘平叉",
        "nameEn": "Brakes & Chassis",
        "nameTh": "เบรก & ช่วงล่าง",
        "nameId": "Rem & Sasis",
        "nameVi": "Phanh & Gắp",
        "namePt": "Freios & Balança",
    },
    {
        "slug": "cooling",
        "nameZh": "散热与 CDI 电控",
        "nameEn": "Cooling & CDI",
        "nameTh": "หม้อน้ำ & กล่องไฟ CDI",
        "nameId": "Radiator & CDI",
        "nameVi": "Két nước & CDI",
        "namePt": "Radiador & CDI",
    },
    {
        "slug": "gear",
        "nameZh": "尾箱与骑行装备",
        "nameEn": "Touring & Gear",
        "nameTh": "กล่องท้าย & อุปกรณ์ขี่",
        "nameId": "Touring & Gear",
        "nameVi": "Thùng & Đồ bảo hộ",
        "namePt": "Baús & Acessórios",
    },
]
CATEGORY_SLUG_RE = re.compile(r"^[a-z0-9][a-z0-9_-]{0,39}$")
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
VALID_INQUIRY_STATUSES = {"unread", "read", "replied"}
VALID_CATEGORIES = {c["slug"] for c in DEFAULT_CATEGORIES}

PLACEHOLDER_HOSTS = {
    "tiktok.com",
    "www.tiktok.com",
    "shopee.com",
    "www.shopee.com",
    "shopee.co.th",
    "www.shopee.co.th",
    "shopee.ph",
    "www.shopee.ph",
    "shopee.co.id",
    "www.shopee.co.id",
    "shopee.com.br",
    "www.shopee.com.br",
    "shopee.vn",
    "www.shopee.vn",
    "shopee.com.my",
    "www.shopee.com.my",
    "lazada.com",
    "www.lazada.com",
    "lazada.co.th",
    "www.lazada.co.th",
    "lazada.com.ph",
    "www.lazada.com.ph",
    "lazada.co.id",
    "www.lazada.co.id",
    "lazada.vn",
    "www.lazada.vn",
    "lazada.com.my",
    "www.lazada.com.my",
    "aliexpress.com",
    "www.aliexpress.com",
    "wa.me",
    "api.whatsapp.com",
    "taobao.com",
    "www.taobao.com",
    "pinduoduo.com",
    "www.pinduoduo.com",
    "douyin.com",
    "www.douyin.com",
    "weixin.qq.com",
}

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
            "tiktok": {"enabled": False, "url": ""},
            "shopee": {"enabled": False, "url": ""},
            "lazada": {"enabled": False, "url": ""},
            "whatsapp": {"enabled": False, "url": ""},
        },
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
            "tiktok": {"enabled": False, "url": ""},
            "shopee": {"enabled": False, "url": ""},
            "lazada": {"enabled": False, "url": ""},
            "whatsapp": {"enabled": False, "url": ""},
        },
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
            "tiktok": {"enabled": False, "url": ""},
            "shopee": {"enabled": False, "url": ""},
            "lazada": {"enabled": False, "url": ""},
            "whatsapp": {"enabled": False, "url": ""},
        },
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
            "shopee": {"enabled": False, "url": ""},
            "aliexpress": {"enabled": False, "url": ""},
            "tiktok": {"enabled": False, "url": ""},
            "whatsapp": {"enabled": False, "url": ""},
        },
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
            "tiktok": {"enabled": False, "url": ""},
            "shopee": {"enabled": False, "url": ""},
            "lazada": {"enabled": False, "url": ""},
            "whatsapp": {"enabled": False, "url": ""},
        },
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
            "taobao": {"enabled": False, "url": ""},
            "pinduoduo": {"enabled": False, "url": ""},
            "douyin": {"enabled": False, "url": ""},
            "wechat": {"enabled": False, "url": ""},
        },
    },
    "GLOBAL": {
        "code": "GLOBAL",
        "nameZh": "国际",
        "nameEn": "International",
        "flag": "🌐",
        "defaultLang": "en",
        "frontendEnabled": True,
        "currency": "USD",
        "symbol": "$",
        "rate": 1.0,
        "channelOrder": ["aliexpress", "whatsapp"],
        "channels": {
            "aliexpress": {"enabled": False, "url": ""},
            "whatsapp": {"enabled": False, "url": ""},
        },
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
            "tiktok": {"enabled": False, "url": ""},
            "shopee": {"enabled": False, "url": ""},
            "lazada": {"enabled": False, "url": ""},
            "whatsapp": {"enabled": False, "url": ""},
        },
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
    "espada", "rapido", "apido", "cms", "ikk", "fgk", "scoyco",
]

FLAT_CHANNEL_MAP = {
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


class VersionConflictError(Exception):
    def __init__(self, current_version: int):
        super().__init__(f"Version conflict: current version is {current_version}")
        self.current_version = current_version


def safe_http_url(url: str) -> str:
    raw = str(url or "").strip()
    if not raw:
        return ""
    try:
        parsed = urlparse(raw)
    except ValueError:
        return ""
    if parsed.scheme.lower() not in ("http", "https") or not parsed.netloc:
        return ""
    return raw


def safe_media_url(url: str) -> str:
    raw = str(url or "").strip()
    if not raw:
        return ""
    low = raw.lower()
    if low.startswith(("javascript:", "vbscript:", "data:")):
        return ""
    if low.startswith(("http://", "https://")):
        return safe_http_url(raw)
    if ".." in raw.replace("\\", "/").split("/"):
        return ""
    return raw


def is_placeholder_channel_url(url: str) -> bool:
    clean = safe_http_url(url)
    if not clean:
        return True
    parsed = urlparse(clean)
    host = (parsed.hostname or "").lower()
    path = (parsed.path or "").strip("/")
    query = (parsed.query or "").strip()
    if host in PLACEHOLDER_HOSTS and not path and not query:
        return True
    return False


def ensure_dirs():
    with DB_LOCK:
        DATA_DIR.mkdir(parents=True, exist_ok=True)
        UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
        BACKUP_DIR.mkdir(parents=True, exist_ok=True)
        if not DB_PATH.exists():
            if INIT_MARKER.exists():
                raise RuntimeError("Database file missing after initialization; refusing to overwrite with seed")
            if SEED_PATH.exists():
                DB_PATH.write_bytes(SEED_PATH.read_bytes())
                INIT_MARKER.write_text(time.strftime("%Y-%m-%d %H:%M:%S"), encoding="utf-8")
        elif not INIT_MARKER.exists():
            INIT_MARKER.write_text(time.strftime("%Y-%m-%d %H:%M:%S"), encoding="utf-8")


def ensure_regions_in_db(db: dict) -> dict:
    settings = db.setdefault("settings", {})
    if not isinstance(settings, dict):
        settings = {}
        db["settings"] = settings
    saved_regions = settings.get("regions") if isinstance(settings.get("regions"), dict) else {}
    merged = {}
    for code, default_cfg in DEFAULT_REGIONS.items():
        cfg = json.loads(json.dumps(default_cfg))
        saved_cfg = saved_regions.get(code) if isinstance(saved_regions.get(code), dict) else {}

        for k, v in saved_cfg.items():
            if k != "channels" and v is not None:
                cfg[k] = v

        if code == "GLOBAL":
            cfg["frontendEnabled"] = True
            if str(cfg.get("nameZh") or "").strip() in ("国际 / 其他地区", "国际/其他地区", "其他地区", ""):
                cfg["nameZh"] = "国际"
            if str(cfg.get("nameEn") or "").strip() in ("International (USD)", ""):
                cfg["nameEn"] = "International"
        elif "frontendEnabled" not in saved_cfg:
            cfg["frontendEnabled"] = bool(default_cfg.get("frontendEnabled", True))

        saved_channels = saved_cfg.get("channels") if isinstance(saved_cfg.get("channels"), dict) else {}
        channels_out = {}
        for ch_key, ch_def in default_cfg.get("channels", {}).items():
            ch_saved = saved_channels.get(ch_key) if isinstance(saved_channels.get(ch_key), dict) else {}
            flat_key = FLAT_CHANNEL_MAP.get(ch_key)
            raw_url = ch_saved.get("url")
            if raw_url is None and flat_key and saved_cfg.get(flat_key) is not None:
                raw_url = saved_cfg.get(flat_key)
            clean_url = safe_http_url(raw_url if raw_url is not None else ch_def["url"])

            if "enabled" in ch_saved:
                enabled = bool(ch_saved["enabled"]) and not is_placeholder_channel_url(clean_url)
            else:
                enabled = bool(ch_def["enabled"]) and not is_placeholder_channel_url(clean_url)

            channels_out[ch_key] = {
                "enabled": enabled,
                "url": clean_url,
            }
            if flat_key:
                cfg[flat_key] = clean_url

        cfg["channels"] = channels_out
        cfg["channelOrder"] = list(default_cfg.get("channelOrder", []))
        merged[code] = cfg
    settings["regions"] = merged
    return db


def backup_db(reason: str = "auto"):
    with DB_LOCK:
        if not DB_PATH.exists():
            return None
        BACKUP_DIR.mkdir(parents=True, exist_ok=True)
        safe_reason = re.sub(r"[^a-zA-Z0-9_-]+", "-", str(reason)).strip("-")[:24] or "auto"
        ts = time.strftime("%Y%m%d-%H%M%S")
        target = BACKUP_DIR / f"cms-{ts}-{safe_reason}.json"
        if target.exists():
            target = BACKUP_DIR / f"cms-{ts}-{int(time.time() * 1000) % 1000:03d}-{safe_reason}.json"
        shutil.copy2(DB_PATH, target)
        # Rotate backups keeping newest MAX_BACKUPS
        backups = sorted(BACKUP_DIR.glob("cms-*.json"), key=lambda p: p.stat().st_mtime, reverse=True)
        for old in backups[MAX_BACKUPS:]:
            try:
                old.unlink()
            except OSError:
                pass
        return target


def ensure_categories_in_db(db: dict) -> dict:
    raw_cats = db.get("categories")
    if not isinstance(raw_cats, list) or not raw_cats:
        db["categories"] = json.loads(json.dumps(DEFAULT_CATEGORIES))
        return db
    cleaned = []
    seen = set()
    for c in raw_cats:
        if not isinstance(c, dict):
            continue
        slug = str(c.get("slug") or "").strip().lower()
        if not CATEGORY_SLUG_RE.match(slug) or slug in seen:
            continue
        seen.add(slug)
        name_en = str(c.get("nameEn") or c.get("nameZh") or slug).strip()
        name_zh = str(c.get("nameZh") or name_en).strip()
        cleaned.append({
            "slug": slug,
            "nameZh": name_zh,
            "nameEn": name_en,
            "nameTh": str(c.get("nameTh") or name_en).strip(),
            "nameId": str(c.get("nameId") or name_en).strip(),
            "nameVi": str(c.get("nameVi") or name_en).strip(),
            "namePt": str(c.get("namePt") or name_en).strip(),
        })
    db["categories"] = cleaned if cleaned else json.loads(json.dumps(DEFAULT_CATEGORIES))
    return db


def read_inquiries() -> list:
    with INQUIRIES_LOCK:
        ensure_dirs()
        if not INQUIRIES_PATH.exists():
            return []
        try:
            data = json.loads(INQUIRIES_PATH.read_text(encoding="utf-8"))
            return data if isinstance(data, list) else []
        except (ValueError, json.JSONDecodeError):
            return []


def write_inquiries(items: list) -> list:
    with INQUIRIES_LOCK:
        ensure_dirs()
        tmp = INQUIRIES_PATH.with_suffix(".json.tmp")
        tmp.write_text(json.dumps(items, ensure_ascii=False, indent=2), encoding="utf-8")
        tmp.replace(INQUIRIES_PATH)
        return items


def read_db() -> dict:
    with DB_LOCK:
        ensure_dirs()
        if DB_PATH.exists():
            db = json.loads(DB_PATH.read_text(encoding="utf-8"))
        else:
            db = {}
        if not isinstance(db.get("version"), int) or db.get("version", 0) < 1:
            db["version"] = 1
        return ensure_categories_in_db(ensure_regions_in_db(db))


def write_db(payload: dict, expected_version=None, backup_reason=None) -> dict:
    with DB_LOCK:
        ensure_dirs()
        current_ver = 0
        if DB_PATH.exists():
            try:
                cur_raw = json.loads(DB_PATH.read_text(encoding="utf-8"))
                current_ver = int(cur_raw.get("version", 1))
            except (ValueError, json.JSONDecodeError):
                current_ver = 1
        if expected_version is not None:
            if int(expected_version) != current_ver:
                raise VersionConflictError(current_ver)

        if backup_reason and DB_PATH.exists():
            backup_db(backup_reason)

        out = ensure_categories_in_db(ensure_regions_in_db(payload))
        out["version"] = current_ver + 1
        out["updatedAt"] = time.strftime("%Y-%m-%d %H:%M:%S")
        tmp = DB_PATH.with_suffix(".json.tmp")
        tmp.write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8")
        tmp.replace(DB_PATH)
        if not INIT_MARKER.exists():
            INIT_MARKER.write_text(time.strftime("%Y-%m-%d %H:%M:%S"), encoding="utf-8")
        return out


# ============================================================================
# Unified Storefront Region / Availability / Channel Helpers
# ============================================================================
def is_product_available_in_region(product: dict, region_code: str) -> bool:
    if not isinstance(product, dict):
        return False
    code = (region_code or "GLOBAL").upper()
    markets = product.get("markets")
    if isinstance(markets, dict):
        m_cfg = markets.get(code)
        if isinstance(m_cfg, dict) and m_cfg.get("enabled") is False:
            return False
    return True


def resolve_region_request(db: dict, query_params: dict, headers) -> tuple:
    regions = db.get("settings", {}).get("regions", DEFAULT_REGIONS)
    query_cc = (query_params.get("country", [""])[0] or "").strip().upper()
    preview_hidden = (query_params.get("preview_hidden", [""])[0] or "").strip() == "1"
    header_cc = (
        headers.get("CF-IPCountry")
        or headers.get("X-Country-Code")
        or headers.get("X-Vercel-IP-Country")
        or headers.get("CloudFront-Viewer-Country")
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

    region_info = {
        "detectedCountry": detected,
        "regionCode": region_code,
        "source": source,
        "activeRegionCodes": active_codes,
        "region": regions.get(region_code, DEFAULT_REGIONS["GLOBAL"]),
        "regions": public_regions,
    }
    return region_info, region_code, preview_hidden


def build_product_buy_channels(db: dict, region_code: str, product: dict) -> list:
    if not isinstance(product, dict):
        return []
    if product.get("published", True) is False:
        return []
    if not is_product_available_in_region(product, region_code):
        return []

    regions = db.get("settings", {}).get("regions", DEFAULT_REGIONS)
    reg_cfg = regions.get(region_code) or regions.get("GLOBAL") or DEFAULT_REGIONS["GLOBAL"]
    order = reg_cfg.get("channelOrder") or list((reg_cfg.get("channels") or {}).keys())
    channels = reg_cfg.get("channels") or {}
    markets = product.get("markets") if isinstance(product.get("markets"), dict) else {}
    m_cfg = markets.get(region_code) if isinstance(markets.get(region_code), dict) else {}
    m_urls = m_cfg.get("urls") if isinstance(m_cfg.get("urls"), dict) else {}

    out = []
    for key in order:
        ch = channels.get(key) or {"enabled": False, "url": ""}
        # Strictly read per-country deep link only (never leak another country's link)
        prod_url = safe_http_url(m_urls.get(key, ""))
        store_url = safe_http_url(ch.get("url", ""))
        final_url = prod_url or store_url
        enabled = bool(ch.get("enabled", False))
        placeholder = is_placeholder_channel_url(final_url)
        clickable = enabled and bool(final_url) and not placeholder
        out.append({
            "key": key,
            "enabled": enabled,
            "clickable": clickable,
            "placeholder": placeholder,
            "url": final_url if clickable else "",
        })
    return out


def sanitize_public_product(product: dict) -> dict:
    """Return a copy of product suitable for public API without legacy global cross-region URLs."""
    if not isinstance(product, dict):
        return {}
    p = json.loads(json.dumps(product))
    p.pop("tiktokUrl", None)
    p.pop("shopeeUrl", None)
    return p


def sanitize_product_input(raw: dict, existing: dict = None, valid_categories=None) -> tuple:
    """Validate and normalize a single product object from admin API."""
    if not isinstance(raw, dict):
        return None, "产品数据必须是 JSON 对象"
    pid = str(raw.get("id") or "").strip()
    if not pid:
        return None, "产品 ID 不能为空"
    if len(pid) > 120:
        return None, "产品 ID 长度不能超过 120"

    brand = str(raw.get("brand") or "").strip().upper()
    if brand not in VALID_BRANDS:
        return None, "品牌仅支持 ATAKA 或 MUTAKIN"

    allowed_cats = valid_categories if valid_categories is not None else VALID_CATEGORIES
    category = str(raw.get("category") or "engine").strip().lower()
    if category not in allowed_cats:
        return None, f"不支持的分类：{category}"

    try:
        price_val = Decimal(str(raw.get("price", 0) or 0))
        if price_val < 0:
            price_val = Decimal("0")
        price_out = float(price_val.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP))
    except (InvalidOperation, ValueError):
        return None, "基准价格必须是有效数字"

    # Normalize localized names & descriptions without wiping existing translations
    ex_name = (existing or {}).get("name") if isinstance((existing or {}).get("name"), dict) else {}
    ex_desc = (existing or {}).get("desc") if isinstance((existing or {}).get("desc"), dict) else {}
    in_name = raw.get("name") if isinstance(raw.get("name"), dict) else {}
    in_desc = raw.get("desc") if isinstance(raw.get("desc"), dict) else {}
    merged_name = {**ex_name, **{str(k): str(v) for k, v in in_name.items() if v is not None}}
    merged_desc = {**ex_desc, **{str(k): str(v) for k, v in in_desc.items() if v is not None}}

    # Models & fitment — do NOT inject default exciter when omitted
    raw_models = raw.get("models")
    models = [str(m).strip().lower() for m in raw_models if str(m).strip()] if isinstance(raw_models, list) else []
    raw_fitment = raw.get("fitment")
    fitment = [str(f).strip() for f in raw_fitment if str(f).strip()] if isinstance(raw_fitment, list) else []

    # Markets (availability + independent price + per-country urls)
    markets_out = {}
    raw_markets = raw.get("markets")
    if isinstance(raw_markets, dict):
        for code in ALL_REGION_CODES:
            mc = raw_markets.get(code)
            if not isinstance(mc, dict):
                continue
            entry = {"enabled": bool(mc.get("enabled", True))}
            mp = mc.get("price")
            if mp is not None and str(mp).strip() != "":
                try:
                    mp_dec = Decimal(str(mp))
                    if mp_dec > 0:
                        entry["price"] = float(mp_dec.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP))
                    else:
                        entry["price"] = None
                except (InvalidOperation, ValueError):
                    return None, f"{code} 市场独立价格格式无效"
            else:
                entry["price"] = None
            raw_urls = mc.get("urls")
            if isinstance(raw_urls, dict):
                clean_urls = {}
                for uk, uv in raw_urls.items():
                    cu = safe_http_url(uv)
                    if uv and str(uv).strip() and not cu:
                        return None, f"{code} 市场 {uk} 链接协议无效（仅支持 http/https）"
                    if cu:
                        clean_urls[str(uk)] = cu
                if clean_urls:
                    entry["urls"] = clean_urls
            markets_out[code] = entry

    specs_out = {}
    if isinstance(raw.get("specs"), dict):
        for k, v in raw["specs"].items():
            if str(k).strip():
                specs_out[str(k).strip()] = str(v)

    img_raw = str(raw.get("img") or "").strip()
    img_safe = safe_media_url(img_raw) if img_raw else ("assets/mutaking-chassis.jpg" if brand == "MUTAKIN" else "assets/ataka-engine.jpg")
    if img_raw and not img_safe:
        return None, "产品主图链接协议无效"

    fallback = "assets/mutaking-chassis.jpg" if brand == "MUTAKIN" else "assets/ataka-engine.jpg"
    published = bool(raw.get("published", True))
    fitment_status = "verified" if models else "unverified"

    item = {
        **(existing or {}),
        "id": pid,
        "brand": brand,
        "isCollab": bool(raw.get("isCollab", False)),
        "isPoster": bool(raw.get("isPoster", False)),
        "category": category,
        "badge": str(raw.get("badge") or "").strip(),
        "price": price_out,
        "name": merged_name,
        "desc": merged_desc,
        "img": img_safe,
        "fallback": fallback,
        "models": models,
        "fitment": fitment,
        "fitmentStatus": raw.get("fitmentStatus") or fitment_status,
        "specs": specs_out,
        "markets": markets_out,
        "published": published,
    }
    if isinstance(raw.get("gallery"), list):
        item["gallery"] = [safe_media_url(u) for u in raw["gallery"] if safe_media_url(u)]
    # Remove legacy cross-region global product links
    item.pop("tiktokUrl", None)
    item.pop("shopeeUrl", None)
    return item, None


def validate_full_cms_payload(body: dict) -> tuple:
    if not isinstance(body, dict):
        return "无效的 JSON 对象"
    if "products" in body and not isinstance(body["products"], list):
        return "products 字段必须是数组"
    if "settings" in body and not isinstance(body["settings"], dict):
        return "settings 字段必须是对象"
    settings = body.get("settings") or {}
    regions = settings.get("regions")
    if regions is not None:
        if not isinstance(regions, dict):
            return "settings.regions 必须是对象"
        for code, rc in regions.items():
            if not isinstance(rc, dict):
                continue
            rate = rc.get("rate")
            if rate is not None:
                try:
                    if float(rate) <= 0:
                        return f"{code} 汇率必须大于 0"
                except (ValueError, TypeError):
                    return f"{code} 汇率格式无效"
            chs = rc.get("channels")
            if isinstance(chs, dict):
                for ck, cv in chs.items():
                    if isinstance(cv, dict):
                        u = str(cv.get("url") or "").strip()
                        if u and not safe_http_url(u):
                            return f"{code} 渠道 {ck} 链接仅支持 http:// 或 https://"
                        if cv.get("enabled") and is_placeholder_channel_url(u):
                            return f"{code} 渠道 {ck} 尚未填写有效官方店铺链接，不能开启"
    return None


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
    """Parse first data worksheet of an .xlsx file with safety quotas."""
    ns_main = "http://schemas.openxmlformats.org/spreadsheetml/2006/main"
    ns = {"a": ns_main}
    with zipfile.ZipFile(io.BytesIO(raw_bytes)) as zf:
        total_uncompressed = sum(info.file_size for info in zf.infolist())
        if total_uncompressed > MAX_XLSX_UNCOMPRESSED:
            raise ValueError("Excel 解压体积超过 25 MB 安全上限")

        names = zf.namelist()
        shared_strings = []
        if "xl/sharedStrings.xml" in names:
            ss_root = ET.fromstring(zf.read("xl/sharedStrings.xml"))
            for si in ss_root.findall("a:si", ns):
                text = "".join(t.text or "" for t in si.findall(".//a:t", ns))
                shared_strings.append(text)

        sheet_path = "xl/worksheets/sheet1.xml"
        if sheet_path not in names:
            sheets = sorted(n for n in names if n.startswith("xl/worksheets/sheet") and n.endswith(".xml"))
            if not sheets:
                raise ValueError("Excel 文件中未找到有效工作表")
            sheet_path = sheets[0]

        s_root = ET.fromstring(zf.read(sheet_path))
        rows = []
        for row_el in s_root.findall(".//a:sheetData/a:row", ns):
            if len(rows) >= MAX_XLSX_ROWS:
                raise ValueError(f"Excel 行数超过安全上限 ({MAX_XLSX_ROWS})")
            row_map = {}
            max_col = -1
            for c_el in row_el.findall("a:c", ns):
                ref = c_el.attrib.get("r", "")
                col_idx = _col_letters_to_idx(ref) if ref else (max_col + 1)
                if col_idx >= MAX_XLSX_COLS:
                    raise ValueError(f"Excel 列数超过安全上限 ({MAX_XLSX_COLS})")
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
    rows = []
    for row in reader:
        if len(rows) >= MAX_XLSX_ROWS:
            raise ValueError(f"CSV 行数超过安全上限 ({MAX_XLSX_ROWS})")
        if any(cell.strip() for cell in row):
            rows.append([cell.strip() for cell in row[:MAX_XLSX_COLS]])
    return rows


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
    "lazadaUrl": {"lazadaurl", "lazadalink", "lazada链接"},
    "fitment": {"fitment", "models", "model", "适配车型", "车型"},
    "badge": {"badge", "spec", "角标", "规格"},
}


def find_header_map(rows: list):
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
    brand_low = (brand_cell or "").lower()
    title_low = (title or "").lower()
    combined = f" {brand_low} {title_low} "

    has_ataka = bool(re.search(r"\bataka\b|ataka\s*racing", combined))
    has_mutakin = bool(re.search(r"\bmutakin\b|\bmutaking\b", combined))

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
    return "engine"


def infer_models_and_fitment(text: str):
    low = (text or "").lower()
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

    # Never invent default motorcycle fitment when unrecognized
    return models, fitment


def infer_badge(title: str, brand: str, category: str) -> str:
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


def parse_price_number(raw_val: str, source_currency: str = "USD") -> Decimal:
    """Locale-aware Decimal price parser (handles BR 19,90 / 1.250,50, US 1,250.50, ID 1.250.000)."""
    if raw_val is None:
        return Decimal("0")
    cleaned = re.sub(r"[^0-9.,]", "", str(raw_val))
    if not cleaned:
        return Decimal("0")

    curr = (source_currency or "USD").upper()
    has_dot = "." in cleaned
    has_comma = "," in cleaned

    if has_dot and has_comma:
        # Whichever appears last is the decimal separator
        if cleaned.rfind(",") > cleaned.rfind("."):
            normalized = cleaned.replace(".", "").replace(",", ".")
        else:
            normalized = cleaned.replace(",", "")
    elif has_comma:
        if cleaned.count(",") == 1:
            right = cleaned.split(",", 1)[1]
            if 1 <= len(right) <= 2:
                normalized = cleaned.replace(",", ".")
            else:
                normalized = cleaned.replace(",", "")
        else:
            normalized = cleaned.replace(",", "")
    elif has_dot:
        if cleaned.count(".") > 1:
            normalized = cleaned.replace(".", "")
        else:
            right = cleaned.split(".", 1)[1]
            if len(right) == 3 and curr in ("IDR", "VND"):
                normalized = cleaned.replace(".", "")
            else:
                normalized = cleaned
    else:
        normalized = cleaned

    try:
        val = Decimal(normalized)
        return val if val >= 0 else Decimal("0")
    except InvalidOperation:
        return Decimal("0")


def stable_import_id(title: str) -> str:
    norm = re.sub(r"\s+", " ", (title or "").strip().lower())
    digest = hashlib.sha1(norm.encode("utf-8")).hexdigest()[:10].upper()
    return f"IMP-{digest}"


def build_import_preview(
    raw_bytes: bytes,
    filename: str,
    db: dict,
    source_currency: str = "USD",
    target_market: str = "ALL",
    duplicate_strategy: str = "skip",
    user: str = "",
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

    regions = db.get("settings", {}).get("regions", DEFAULT_REGIONS)
    currency_rates = {
        cfg["currency"].upper(): Decimal(str(cfg.get("rate", 1.0) or 1.0))
        for cfg in regions.values()
    }
    src_curr = (source_currency or "USD").upper()
    rate_to_usd = currency_rates.get(src_curr, Decimal("1"))
    if rate_to_usd <= 0:
        rate_to_usd = Decimal("1")

    mkt = (target_market or "ALL").upper()
    if mkt != "ALL" and mkt not in ALL_REGION_CODES:
        mkt = "ALL"

    existing_products = db.get("products", [])
    existing_by_id = {str(p.get("id", "")): p for p in existing_products}
    seen_in_file = set()

    to_import = []
    skipped_brands = []
    skipped_dups = []
    unverified_count = 0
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

        raw_id = get_cell("id") or stable_import_id(title)
        if raw_id in seen_in_file:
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
        fitment_cell = get_cell("fitment")
        models, fitment = infer_models_and_fitment(f"{title} {fitment_cell} {get_cell('desc')}")
        if fitment_cell:
            custom_fits = [x.strip() for x in re.split(r"[,，/|]+", fitment_cell) if x.strip()]
            if custom_fits:
                fitment = custom_fits[:5]

        raw_price_dec = parse_price_number(get_cell("price"), src_curr)
        usd_dec = (raw_price_dec / rate_to_usd).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP) if raw_price_dec > 0 else Decimal("0.00")
        usd_price = float(usd_dec)

        raw_img = get_cell("img")
        explicit_img = ""
        if raw_img:
            m_url = re.search(r"https?://[^\s,;\"]+", raw_img)
            explicit_img = safe_media_url(m_url.group(0) if m_url else raw_img)
        fallback_img = "assets/mutaking-chassis.jpg" if brand == "MUTAKIN" else "assets/ataka-engine.jpg"
        img_url = explicit_img or fallback_img

        raw_desc = get_cell("desc")
        desc = raw_desc or f"Genuine {brand} performance component imported from official catalog."
        raw_name_zh = get_cell("name_zh")
        badge = get_cell("badge") or infer_badge(title, brand, category)

        status_cell = get_cell("status").lower()
        explicit_status = status_cell != ""
        published = status_cell not in ("inactive", "draft", "下架", "已下架", "0", "false")

        fitment_verified = bool(models)
        if not fitment_verified:
            # Force draft when fitment cannot be confidently identified
            published = False
            fitment_status = "unverified"
            unverified_count += 1
        else:
            fitment_status = "verified"

        # Per-country URLs only attached when targetMarket is a specific country
        market_urls = {}
        for ch_key, col_key in (("tiktok", "tiktokUrl"), ("shopee", "shopeeUrl"), ("lazada", "lazadaUrl")):
            cu = safe_http_url(get_cell(col_key))
            if cu and not is_placeholder_channel_url(cu):
                market_urls[ch_key] = cu

        markets_patch = {}
        if mkt != "ALL":
            m_entry = {
                "enabled": True,
                "price": float(raw_price_dec.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)) if raw_price_dec > 0 else None,
            }
            if market_urls:
                m_entry["urls"] = market_urls
            markets_patch[mkt] = m_entry

        product_obj = {
            "id": raw_id,
            "brand": brand,
            "isCollab": is_collab,
            "isPoster": False,
            "category": category,
            "badge": badge,
            "price": usd_price,
            "sourceCurrency": src_curr,
            "sourcePrice": float(raw_price_dec.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)) if raw_price_dec > 0 else 0.0,
            "name": {
                "en": title,
                "zh": raw_name_zh or title,
            },
            "desc": {
                "en": desc[:320],
                "zh": desc[:320],
            },
            "img": img_url,
            "fallback": fallback_img,
            "models": models,
            "fitment": fitment,
            "fitmentStatus": fitment_status,
            "specs": {
                "Brand": "ATAKA × MUTAKIN" if is_collab else ("ATAKA RACING" if brand == "ATAKA" else "MUTAKIN"),
                "Category": raw_cat[:40] if raw_cat else category.upper(),
                "Fitment": ", ".join(fitment[:2]) if fitment else "Pending verification",
            },
            "markets": markets_patch,
            "published": published,
        }

        to_import.append({
            "action": "update" if raw_id in existing_by_id else "create",
            "hasExplicitImg": bool(explicit_img),
            "hasExplicitDesc": bool(raw_desc),
            "hasExplicitNameZh": bool(raw_name_zh),
            "hasExplicitStatus": explicit_status,
            "hasExplicitModels": bool(models),
            "targetMarket": mkt,
            "product": product_obj,
        })

    ataka_count = sum(1 for x in to_import if x["product"]["brand"] == "ATAKA")
    mutakin_count = sum(1 for x in to_import if x["product"]["brand"] == "MUTAKIN")
    preview_id = secrets.token_urlsafe(16)
    file_sha = hashlib.sha256(raw_bytes).hexdigest()

    summary = {
        "totalRows": total_data_rows,
        "readyCount": len(to_import),
        "atakaCount": ataka_count,
        "mutakinCount": mutakin_count,
        "unverifiedCount": unverified_count,
        "createdCount": 0,
        "updatedCount": 0,
        "skippedBrandCount": len(skipped_brands),
        "skippedDupCount": len(skipped_dups),
        "sourceCurrency": src_curr,
        "targetMarket": mkt,
    }

    with PREVIEWS_LOCK:
        now = time.time()
        expired = [k for k, v in IMPORT_PREVIEWS.items() if v["expiresAt"] < now]
        for k in expired:
            IMPORT_PREVIEWS.pop(k, None)
        while len(IMPORT_PREVIEWS) >= MAX_PREVIEWS:
            oldest = min(IMPORT_PREVIEWS, key=lambda k: IMPORT_PREVIEWS[k]["createdAt"])
            IMPORT_PREVIEWS.pop(oldest, None)
        IMPORT_PREVIEWS[preview_id] = {
            "previewId": preview_id,
            "user": user,
            "dbVersion": int(db.get("version", 1)),
            "fileSha256": file_sha,
            "sourceCurrency": src_curr,
            "targetMarket": mkt,
            "duplicateStrategy": duplicate_strategy,
            "createdAt": now,
            "expiresAt": now + PREVIEW_TTL_SECONDS,
            "toImport": to_import,
            "summary": summary,
        }

    return {
        "ok": True,
        "committed": False,
        "previewId": preview_id,
        "dbVersion": int(db.get("version", 1)),
        "summary": summary,
        "preview": [x["product"] for x in to_import[:50]],
        "skippedBrands": skipped_brands[:60],
        "skippedDups": skipped_dups[:30],
    }


def merge_imported_product(existing: dict, entry: dict) -> dict:
    """Losslessly update an existing product without wiping translations, status, or other markets."""
    p = entry["product"]
    merged = json.loads(json.dumps(existing))

    # Brand/category/badge/price
    merged["brand"] = p["brand"]
    merged["isCollab"] = p["isCollab"]
    if p.get("price", 0) > 0:
        merged["price"] = p["price"]
    if p.get("badge"):
        merged["badge"] = p["badge"]
    if p.get("category"):
        merged["category"] = p["category"]

    # Translations: preserve existing non-empty keys
    ex_name = merged.get("name") if isinstance(merged.get("name"), dict) else {}
    ex_name["en"] = p["name"]["en"]
    if entry["hasExplicitNameZh"] or not ex_name.get("zh"):
        ex_name["zh"] = p["name"]["zh"]
    merged["name"] = ex_name

    if entry["hasExplicitDesc"]:
        ex_desc = merged.get("desc") if isinstance(merged.get("desc"), dict) else {}
        ex_desc["en"] = p["desc"]["en"]
        if not ex_desc.get("zh"):
            ex_desc["zh"] = p["desc"]["zh"]
        merged["desc"] = ex_desc

    # Image: keep existing if import row omitted image
    if entry["hasExplicitImg"]:
        merged["img"] = p["img"]

    # Fitment/models: preserve verified existing fitment when import row has none
    if entry["hasExplicitModels"]:
        merged["models"] = p["models"]
        merged["fitment"] = p["fitment"]
        merged["fitmentStatus"] = "verified"

    # Published: preserve existing unless explicit status supplied
    if entry["hasExplicitStatus"]:
        merged["published"] = p["published"] and merged.get("fitmentStatus", "verified") == "verified"

    # Markets: merge only target market(s) without overwriting others
    ex_markets = merged.get("markets") if isinstance(merged.get("markets"), dict) else {}
    for code, m_patch in (p.get("markets") or {}).items():
        cur = ex_markets.get(code) if isinstance(ex_markets.get(code), dict) else {}
        next_m = {**cur, "enabled": m_patch.get("enabled", cur.get("enabled", True))}
        if m_patch.get("price") is not None:
            next_m["price"] = m_patch["price"]
        if isinstance(m_patch.get("urls"), dict):
            cur_urls = cur.get("urls") if isinstance(cur.get("urls"), dict) else {}
            next_m["urls"] = {**cur_urls, **m_patch["urls"]}
        ex_markets[code] = next_m
    if ex_markets:
        merged["markets"] = ex_markets

    merged.pop("tiktokUrl", None)
    merged.pop("shopeeUrl", None)
    return merged


def commit_import_preview(preview_id: str, user: str) -> tuple:
    with PREVIEWS_LOCK:
        preview = IMPORT_PREVIEWS.pop(preview_id, None)
    if not preview:
        return None, ("预览编号无效、已过期或已提交过，请重新解析预览", HTTPStatus.BAD_REQUEST)
    if preview["expiresAt"] < time.time():
        return None, ("预览已过期，请重新解析表格", HTTPStatus.BAD_REQUEST)
    if preview["user"] != user:
        return None, ("预览归属账号不匹配，请重新解析", HTTPStatus.FORBIDDEN)

    with DB_LOCK:
        db = read_db()
        if int(db.get("version", 1)) != int(preview["dbVersion"]):
            return None, ("数据库版本已更新，请重新预览后再导入", HTTPStatus.CONFLICT)

        products_list = list(db.get("products", []))
        id_map = {str(p.get("id", "")): i for i, p in enumerate(products_list)}
        new_items = []
        created_count = 0
        updated_count = 0
        mkt = preview["targetMarket"]

        for entry in preview["toImport"]:
            p = json.loads(json.dumps(entry["product"]))
            pid = str(p["id"])
            if pid in id_map:
                products_list[id_map[pid]] = merge_imported_product(products_list[id_map[pid]], entry)
                updated_count += 1
            else:
                if mkt != "ALL":
                    # Disable non-target regions for newly imported country-specific product
                    full_markets = {c: {"enabled": False, "price": None} for c in ALL_REGION_CODES}
                    full_markets[mkt] = p["markets"][mkt]
                    p["markets"] = full_markets
                new_items.append(p)
                id_map[pid] = -1
                created_count += 1

        db["products"] = new_items + products_list
        saved = write_db(db, expected_version=preview["dbVersion"], backup_reason="before-import")

    summary = dict(preview["summary"])
    summary["createdCount"] = created_count
    summary["updatedCount"] = updated_count
    return {
        "ok": True,
        "committed": True,
        "version": saved["version"],
        "summary": summary,
    }, None


# ============================================================================
# Image Upload Magic Byte Verification
# ============================================================================
def verify_image_magic(ext: str, raw_bytes: bytes) -> bool:
    if ext == "png":
        return raw_bytes.startswith(b"\x89PNG\r\n\x1a\n")
    if ext == "jpg":
        return raw_bytes.startswith(b"\xff\xd8\xff")
    if ext == "webp":
        return len(raw_bytes) >= 12 and raw_bytes[:4] == b"RIFF" and raw_bytes[8:12] == b"WEBP"
    if ext == "gif":
        return raw_bytes.startswith((b"GIF87a", b"GIF89a"))
    return False


# ============================================================================
# HTTP Request Handler
# ============================================================================
class CMSHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT_DIR), **kwargs)

    def end_headers(self):
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("X-Frame-Options", "SAMEORIGIN")
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
        clean_path = urlparse(self.path).path
        if clean_path.startswith("/api/"):
            self.send_header("Cache-Control", "no-store")
        elif clean_path == "/" or clean_path.endswith((".html", ".css", ".js")):
            self.send_header("Cache-Control", "no-cache, must-revalidate")
        super().end_headers()

    def list_directory(self, path):
        self.send_error(HTTPStatus.FORBIDDEN, "Directory listing is disabled")
        return None

    def _client_ip(self) -> str:
        if TRUST_PROXY:
            cf_ip = (self.headers.get("CF-Connecting-IP") or "").strip()
            if cf_ip:
                return cf_ip
        return self.client_address[0] if self.client_address else "unknown"

    def _send_json(self, data, status=HTTPStatus.OK):
        raw = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def _read_json_body(self):
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            return None
        if length <= 0 or length > MAX_JSON_BYTES:
            return None
        raw = self.rfile.read(length)
        try:
            return json.loads(raw.decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError):
            return None

    def _get_session(self):
        token = self.headers.get("X-Admin-Token", "").strip()
        if not token:
            return None
        now = time.time()
        with SESSIONS_LOCK:
            expired = [k for k, v in ACTIVE_SESSIONS.items() if v["expiresAt"] <= now]
            for k in expired:
                ACTIVE_SESSIONS.pop(k, None)
            return ACTIVE_SESSIONS.get(token)

    def _is_authenticated(self) -> bool:
        return self._get_session() is not None

    def _is_rate_limited(self, ip: str) -> bool:
        now = time.time()
        cutoff = now - LOGIN_WINDOW_SECONDS
        with SESSIONS_LOCK:
            hits = [t for t in LOGIN_ATTEMPTS.get(ip, []) if t > cutoff]
            LOGIN_ATTEMPTS[ip] = hits
            return len(hits) >= LOGIN_MAX_ATTEMPTS

    def _record_login_failure(self, ip: str):
        now = time.time()
        with SESSIONS_LOCK:
            cutoff = now - LOGIN_WINDOW_SECONDS
            hits = [t for t in LOGIN_ATTEMPTS.get(ip, []) if t > cutoff]
            hits.append(now)
            LOGIN_ATTEMPTS[ip] = hits

    def _clear_login_failures(self, ip: str):
        with SESSIONS_LOCK:
            LOGIN_ATTEMPTS.pop(ip, None)

    def _is_contact_rate_limited(self, ip: str) -> bool:
        now = time.time()
        cutoff = now - CONTACT_WINDOW_SECONDS
        with INQUIRIES_LOCK:
            hits = [t for t in CONTACT_ATTEMPTS.get(ip, []) if t > cutoff]
            CONTACT_ATTEMPTS[ip] = hits
            return len(hits) >= CONTACT_MAX_ATTEMPTS

    def _record_contact_attempt(self, ip: str):
        now = time.time()
        with INQUIRIES_LOCK:
            cutoff = now - CONTACT_WINDOW_SECONDS
            hits = [t for t in CONTACT_ATTEMPTS.get(ip, []) if t > cutoff]
            hits.append(now)
            CONTACT_ATTEMPTS[ip] = hits

    def _is_allowed_static_path(self, raw_path: str) -> bool:
        decoded = unquote(raw_path)
        if "\x00" in decoded or "\\" in decoded:
            return False
        if decoded == "/":
            return True
        rel = decoded.lstrip("/")
        if not rel or rel.startswith("."):
            return False
        if rel in STATIC_ALLOWLIST:
            target = (ROOT_DIR / rel).resolve()
            return target.is_file() and target.parent == ROOT_DIR.resolve()
        if rel.startswith("assets/"):
            parts = rel.split("/")
            if any(p in ("", ".", "..") or p.startswith(".") for p in parts):
                return False
            target = (ROOT_DIR / rel).resolve()
            try:
                target.relative_to(ASSETS_DIR.resolve())
            except ValueError:
                return False
            return target.is_file()
        return False

    def do_GET(self):
        parsed = urlparse(self.path)
        path = parsed.path
        qs = parse_qs(parsed.query)

        if path == "/api/health":
            db = read_db()
            pub_count = sum(1 for p in db.get("products", []) if p.get("published", True) is not False)
            return self._send_json({
                "status": "ok",
                "productsCount": pub_count,
                "updatedAt": db.get("updatedAt", ""),
                "version": db.get("version", 1),
            })

        if path == "/api/region":
            db = read_db()
            region_info, _, _ = resolve_region_request(db, qs, self.headers)
            return self._send_json(region_info)

        if path == "/api/public/cms":
            db = read_db()
            region_info, region_code, _ = resolve_region_request(db, qs, self.headers)
            pub_products = [
                sanitize_public_product(p)
                for p in db.get("products", [])
                if p.get("published", True) is not False and is_product_available_in_region(p, region_code)
            ]
            pub_settings = dict(db.get("settings", {}))
            pub_settings["regions"] = region_info["regions"]
            return self._send_json({
                "ok": True,
                "regionInfo": region_info,
                "cms": {
                    "version": db.get("version", 1),
                    "updatedAt": db.get("updatedAt", ""),
                    "settings": pub_settings,
                    "heroSlides": db.get("heroSlides", []),
                    "champions": db.get("champions", []),
                    "trackHighlights": db.get("trackHighlights", []),
                    "ambassadors": db.get("ambassadors", []),
                    "faqs": db.get("faqs", []),
                    "categories": db.get("categories", DEFAULT_CATEGORIES),
                    "products": pub_products,
                },
            })

        if path == "/api/public/product":
            pid = (qs.get("id", [""])[0] or "").strip()
            if not pid:
                return self._send_json({"ok": False, "status": "not_found", "error": "Missing product id"}, HTTPStatus.NOT_FOUND)
            db = read_db()
            region_info, region_code, _ = resolve_region_request(db, qs, self.headers)
            target = next(
                (p for p in db.get("products", []) if str(p.get("id", "")) == pid and p.get("published", True) is not False),
                None,
            )
            if not target:
                return self._send_json({"ok": False, "status": "not_found", "error": "Product not found"}, HTTPStatus.NOT_FOUND)

            available = is_product_available_in_region(target, region_code)
            buy_channels = build_product_buy_channels(db, region_code, target) if available else []

            t_models = set(target.get("models") or [])
            scored = []
            for p in db.get("products", []):
                if p.get("published", True) is False or str(p.get("id", "")) == pid:
                    continue
                if not is_product_available_in_region(p, region_code):
                    continue
                overlap = len(t_models.intersection(p.get("models") or []))
                cat_match = 1 if p.get("category") == target.get("category") else 0
                scored.append((overlap * 2 + cat_match, sanitize_public_product(p)))
            scored.sort(key=lambda x: x[0], reverse=True)
            related = [x[1] for x in scored[:4]]

            return self._send_json({
                "ok": True,
                "status": "ok",
                "availableInRegion": available,
                "regionInfo": region_info,
                "product": sanitize_public_product(target),
                "categories": db.get("categories", DEFAULT_CATEGORIES),
                "buyChannels": buy_channels,
                "related": related,
            })

        if path == "/api/admin/inquiries":
            if not self._is_authenticated():
                return self._send_json({"ok": False, "error": "请先登录后台"}, HTTPStatus.UNAUTHORIZED)
            items = read_inquiries()
            return self._send_json({"ok": True, "inquiries": items})

        if path == "/api/auth/check":
            sess = self._get_session()
            return self._send_json({
                "authenticated": sess is not None,
                "user": sess["user"] if sess else None,
            })

        if path in ("/api/cms", "/api/admin/cms"):
            if not self._is_authenticated():
                return self._send_json({"ok": False, "error": "请先登录后台"}, HTTPStatus.UNAUTHORIZED)
            return self._send_json(read_db())

        if path == "/support.html":
            self.send_response(HTTPStatus.FOUND)
            self.send_header("Location", "/contact.html")
            self.end_headers()
            return

        if path == "/admin":
            self.send_response(HTTPStatus.FOUND)
            self.send_header("Location", "/admin.html")
            self.end_headers()
            return

        if path.startswith("/api/"):
            return self._send_json({"ok": False, "error": "Unknown endpoint"}, HTTPStatus.NOT_FOUND)

        if not self._is_allowed_static_path(path):
            return self.send_error(HTTPStatus.NOT_FOUND, "File not found")

        return super().do_GET()

    def do_HEAD(self):
        parsed = urlparse(self.path)
        if parsed.path.startswith("/api/"):
            self.send_response(HTTPStatus.METHOD_NOT_ALLOWED)
            self.end_headers()
            return
        if not self._is_allowed_static_path(parsed.path):
            self.send_error(HTTPStatus.NOT_FOUND, "File not found")
            return
        return super().do_HEAD()

    def do_POST(self):
        parsed = urlparse(self.path)
        path = parsed.path

        if path == "/api/auth/login":
            ip = self._client_ip()
            if self._is_rate_limited(ip):
                return self._send_json(
                    {"ok": False, "error": "登录失败次数过多，请 15 分钟后再试"},
                    HTTPStatus.TOO_MANY_REQUESTS,
                )
            body = self._read_json_body() or {}
            user = str(body.get("username", "")).strip()
            pwd = str(body.get("password", "")).strip()
            user_ok = secrets.compare_digest(user.encode("utf-8"), ADMIN_USER.encode("utf-8"))
            pwd_ok = secrets.compare_digest(pwd.encode("utf-8"), ADMIN_PASSWORD.encode("utf-8"))
            if user_ok and pwd_ok:
                self._clear_login_failures(ip)
                token = secrets.token_urlsafe(32)
                now = time.time()
                with SESSIONS_LOCK:
                    ACTIVE_SESSIONS[token] = {
                        "user": user,
                        "createdAt": now,
                        "expiresAt": now + ADMIN_SESSION_TTL,
                    }
                return self._send_json({"ok": True, "token": token, "user": user, "expiresIn": ADMIN_SESSION_TTL})
            self._record_login_failure(ip)
            return self._send_json({"ok": False, "error": "账号或密码错误"}, HTTPStatus.UNAUTHORIZED)

        if path == "/api/auth/logout":
            token = self.headers.get("X-Admin-Token", "").strip()
            with SESSIONS_LOCK:
                ACTIVE_SESSIONS.pop(token, None)
            return self._send_json({"ok": True})

        if path == "/api/public/contact":
            ip = self._client_ip()
            if self._is_contact_rate_limited(ip):
                return self._send_json(
                    {"ok": False, "error": "提交过于频繁，请 15 分钟后再试"},
                    HTTPStatus.TOO_MANY_REQUESTS,
                )
            body = self._read_json_body()
            if not isinstance(body, dict):
                return self._send_json({"ok": False, "error": "无效的请求数据"}, HTTPStatus.BAD_REQUEST)
            # Honeypot check
            if str(body.get("website") or "").strip():
                return self._send_json({"ok": False, "error": "无效提交"}, HTTPStatus.BAD_REQUEST)
            name = str(body.get("name") or "").strip()
            email = str(body.get("email") or "").strip()
            phone = str(body.get("phone") or "").strip()
            topic = str(body.get("topic") or "general").strip()[:60]
            message = str(body.get("message") or "").strip()
            if not (2 <= len(name) <= 100):
                return self._send_json({"ok": False, "error": "请输入 2–100 字符的姓名"}, HTTPStatus.BAD_REQUEST)
            if len(email) > 150 or not EMAIL_RE.match(email):
                return self._send_json({"ok": False, "error": "请输入有效的电子邮箱"}, HTTPStatus.BAD_REQUEST)
            if not (5 <= len(phone) <= 40):
                return self._send_json({"ok": False, "error": "请输入有效的联系电话或 WhatsApp"}, HTTPStatus.BAD_REQUEST)
            if not (5 <= len(message) <= 2000):
                return self._send_json({"ok": False, "error": "留言内容须在 5–2000 字符之间"}, HTTPStatus.BAD_REQUEST)

            db = read_db()
            _, region_code, _ = resolve_region_request(db, parse_qs(parsed.query), self.headers)
            raw_region = str(body.get("region") or "").strip().upper()
            final_region = raw_region if raw_region in ALL_REGION_CODES else region_code
            self._record_contact_attempt(ip)
            inq_id = f"INQ-{time.strftime('%Y%m%d')}-{secrets.token_hex(3).upper()}"
            record = {
                "id": inq_id,
                "createdAt": time.strftime("%Y-%m-%d %H:%M:%S"),
                "region": final_region,
                "name": name,
                "email": email,
                "phone": phone,
                "topic": topic,
                "message": message,
                "status": "unread",
            }
            with INQUIRIES_LOCK:
                items = read_inquiries()
                items.insert(0, record)
                write_inquiries(items)
            return self._send_json({"ok": True, "id": inq_id}, HTTPStatus.CREATED)

        if path == "/api/admin/categories":
            if not self._is_authenticated():
                return self._send_json({"ok": False, "error": "请先登录后台"}, HTTPStatus.UNAUTHORIZED)
            body = self._read_json_body()
            if not isinstance(body, dict):
                return self._send_json({"ok": False, "error": "无效的请求数据"}, HTTPStatus.BAD_REQUEST)
            slug = str(body.get("slug") or "").strip().lower()
            if not CATEGORY_SLUG_RE.match(slug):
                return self._send_json({"ok": False, "error": "分类标识 (slug) 仅支持小写字母、数字、短横线或下划线"}, HTTPStatus.BAD_REQUEST)
            name_zh = str(body.get("nameZh") or "").strip()
            name_en = str(body.get("nameEn") or "").strip()
            if not name_zh and not name_en:
                return self._send_json({"ok": False, "error": "中文名和英文名至少填写一项"}, HTTPStatus.BAD_REQUEST)
            final_en = name_en or name_zh
            final_zh = name_zh or name_en
            cat_obj = {
                "slug": slug,
                "nameZh": final_zh,
                "nameEn": final_en,
                "nameTh": str(body.get("nameTh") or final_en).strip(),
                "nameId": str(body.get("nameId") or final_en).strip(),
                "nameVi": str(body.get("nameVi") or final_en).strip(),
                "namePt": str(body.get("namePt") or final_en).strip(),
            }
            with DB_LOCK:
                db = read_db()
                cats = list(db.get("categories", []))
                if any(c.get("slug") == slug for c in cats):
                    return self._send_json({"ok": False, "error": f"分类「{slug}」已存在"}, HTTPStatus.CONFLICT)
                cats.append(cat_obj)
                db["categories"] = cats
                saved = write_db(db, backup_reason="category-create")
            return self._send_json({"ok": True, "category": cat_obj, "categories": saved["categories"], "version": saved["version"]}, HTTPStatus.CREATED)

        if path == "/api/admin/products":
            if not self._is_authenticated():
                return self._send_json({"ok": False, "error": "请先登录后台"}, HTTPStatus.UNAUTHORIZED)
            body = self._read_json_body()
            with DB_LOCK:
                db = read_db()
                valid_cats = {c["slug"] for c in db.get("categories", DEFAULT_CATEGORIES)}
                item, err = sanitize_product_input(body, valid_categories=valid_cats)
                if err:
                    return self._send_json({"ok": False, "error": err}, HTTPStatus.BAD_REQUEST)
                prods = list(db.get("products", []))
                if any(str(p.get("id", "")) == item["id"] for p in prods):
                    return self._send_json({"ok": False, "error": f"产品 ID「{item['id']}」已存在"}, HTTPStatus.CONFLICT)
                db["products"] = [item] + prods
                saved = write_db(db, backup_reason="product-create")
            return self._send_json({"ok": True, "product": item, "version": saved["version"]}, HTTPStatus.CREATED)

        if path == "/api/upload":
            if not self._is_authenticated():
                return self._send_json({"ok": False, "error": "请先登录后台"}, HTTPStatus.UNAUTHORIZED)
            body = self._read_json_body()
            if not body or "dataUrl" not in body:
                return self._send_json({"ok": False, "error": "缺少图片数据"}, HTTPStatus.BAD_REQUEST)
            data_url = str(body["dataUrl"])
            m = re.match(r"^data:image/(png|jpeg|jpg|webp|gif);base64,(.+)$", data_url, re.S)
            if not m:
                return self._send_json({"ok": False, "error": "仅支持 PNG/JPG/WebP/GIF 图片"}, HTTPStatus.BAD_REQUEST)
            ext = "jpg" if m.group(1) in ("jpeg", "jpg") else m.group(1)
            try:
                raw_bytes = base64.b64decode(m.group(2), validate=True)
            except Exception:
                return self._send_json({"ok": False, "error": "图片 Base64 数据损坏"}, HTTPStatus.BAD_REQUEST)
            if len(raw_bytes) == 0 or len(raw_bytes) > MAX_UPLOAD_BYTES:
                return self._send_json({"ok": False, "error": "单张图片大小须在 1B – 6MB 之间"}, HTTPStatus.BAD_REQUEST)
            if not verify_image_magic(ext, raw_bytes):
                return self._send_json({"ok": False, "error": "文件内容与声明的图片格式不符"}, HTTPStatus.BAD_REQUEST)
            orig_stem = Path(str(body.get("filename", "image"))).stem
            safe_stem = re.sub(r"[^a-zA-Z0-9_-]+", "-", orig_stem).strip("-")[:36] or "img"
            out_name = f"{int(time.time() * 1000)}-{safe_stem}.{ext}"
            ensure_dirs()
            (UPLOAD_DIR / out_name).write_bytes(raw_bytes)
            return self._send_json({"ok": True, "url": f"assets/uploads/{out_name}", "bytes": len(raw_bytes)})

        if path == "/api/products/import":
            sess = self._get_session()
            if not sess:
                return self._send_json({"ok": False, "error": "请先登录后台"}, HTTPStatus.UNAUTHORIZED)
            body = self._read_json_body()
            if not isinstance(body, dict):
                return self._send_json({"ok": False, "error": "无效的请求体"}, HTTPStatus.BAD_REQUEST)
            mode = str(body.get("mode", "preview")).lower()

            if mode == "commit":
                preview_id = str(body.get("previewId", "")).strip()
                if not preview_id:
                    return self._send_json({"ok": False, "error": "缺少 previewId，请先解析并预览表格"}, HTTPStatus.BAD_REQUEST)
                result, err_pair = commit_import_preview(preview_id, sess["user"])
                if err_pair:
                    return self._send_json({"ok": False, "error": err_pair[0]}, err_pair[1])
                return self._send_json(result)

            if not body.get("contentBase64") or not body.get("filename"):
                return self._send_json({"ok": False, "error": "缺少上传表格文件"}, HTTPStatus.BAD_REQUEST)
            try:
                b64_data = str(body["contentBase64"])
                if "," in b64_data and b64_data.startswith("data:"):
                    b64_data = b64_data.split(",", 1)[1]
                raw_bytes = base64.b64decode(b64_data)
                db = read_db()
                result = build_import_preview(
                    raw_bytes=raw_bytes,
                    filename=str(body["filename"]),
                    db=db,
                    source_currency=str(body.get("sourceCurrency", "USD")),
                    target_market=str(body.get("targetMarket", "ALL")),
                    duplicate_strategy=str(body.get("duplicateStrategy", "skip")),
                    user=sess["user"],
                )
                return self._send_json(result)
            except Exception as exc:
                return self._send_json({"ok": False, "error": f"解析表格失败：{exc}"}, HTTPStatus.BAD_REQUEST)

        if path == "/api/reset":
            if not self._is_authenticated():
                return self._send_json({"ok": False, "error": "请先登录后台"}, HTTPStatus.UNAUTHORIZED)
            if not SEED_PATH.exists():
                return self._send_json({"ok": False, "error": "种子文件不存在"}, HTTPStatus.NOT_FOUND)
            with DB_LOCK:
                seed = json.loads(SEED_PATH.read_text(encoding="utf-8"))
                saved = write_db(seed, backup_reason="before-reset")
            return self._send_json(saved)

        return self._send_json({"ok": False, "error": "Unknown endpoint"}, HTTPStatus.NOT_FOUND)

    def do_PUT(self):
        parsed = urlparse(self.path)
        path = parsed.path

        if path == "/api/cms":
            if not self._is_authenticated():
                return self._send_json({"ok": False, "error": "请先登录后台"}, HTTPStatus.UNAUTHORIZED)
            body = self._read_json_body()
            err = validate_full_cms_payload(body)
            if err:
                return self._send_json({"ok": False, "error": err}, HTTPStatus.BAD_REQUEST)

            if_match = (self.headers.get("If-Match") or "").strip().strip('"').removeprefix("W/").strip('"')
            ver_raw = if_match if if_match else body.get("version")
            if ver_raw is None or str(ver_raw).strip() == "":
                return self._send_json({"ok": False, "error": "缺少版本号（If-Match 或 version）"}, HTTPStatus.BAD_REQUEST)
            try:
                expected_version = int(ver_raw)
            except (ValueError, TypeError):
                return self._send_json({"ok": False, "error": "版本号格式无效"}, HTTPStatus.BAD_REQUEST)

            try:
                saved = write_db(body, expected_version=expected_version, backup_reason="cms-save")
                return self._send_json(saved)
            except VersionConflictError as exc:
                return self._send_json(
                    {
                        "ok": False,
                        "error": "检测到其他窗口已保存新版本，当前修改未覆盖，请刷新后核对再保存",
                        "currentVersion": exc.current_version,
                    },
                    HTTPStatus.CONFLICT,
                )

        if path.startswith("/api/admin/categories/"):
            if not self._is_authenticated():
                return self._send_json({"ok": False, "error": "请先登录后台"}, HTTPStatus.UNAUTHORIZED)
            slug = unquote(path[len("/api/admin/categories/"):]).strip().lower()
            if not CATEGORY_SLUG_RE.match(slug):
                return self._send_json({"ok": False, "error": "无效的分类标识"}, HTTPStatus.BAD_REQUEST)
            body = self._read_json_body()
            if not isinstance(body, dict):
                return self._send_json({"ok": False, "error": "无效的 JSON 数据"}, HTTPStatus.BAD_REQUEST)
            with DB_LOCK:
                db = read_db()
                cats = list(db.get("categories", []))
                idx = next((i for i, c in enumerate(cats) if c.get("slug") == slug), None)
                if idx is None:
                    return self._send_json({"ok": False, "error": "未找到目标分类"}, HTTPStatus.NOT_FOUND)
                cur = cats[idx]
                name_zh = str(body.get("nameZh") if "nameZh" in body else cur.get("nameZh") or "").strip()
                name_en = str(body.get("nameEn") if "nameEn" in body else cur.get("nameEn") or "").strip()
                if not name_zh and not name_en:
                    return self._send_json({"ok": False, "error": "中文名和英文名至少填写一项"}, HTTPStatus.BAD_REQUEST)
                final_en = name_en or name_zh
                updated = {
                    "slug": slug,
                    "nameZh": name_zh or final_en,
                    "nameEn": final_en,
                    "nameTh": str(body.get("nameTh") if "nameTh" in body else cur.get("nameTh") or final_en).strip() or final_en,
                    "nameId": str(body.get("nameId") if "nameId" in body else cur.get("nameId") or final_en).strip() or final_en,
                    "nameVi": str(body.get("nameVi") if "nameVi" in body else cur.get("nameVi") or final_en).strip() or final_en,
                    "namePt": str(body.get("namePt") if "namePt" in body else cur.get("namePt") or final_en).strip() or final_en,
                }
                cats[idx] = updated
                db["categories"] = cats
                saved = write_db(db, backup_reason="category-update")
            return self._send_json({"ok": True, "category": updated, "categories": saved["categories"], "version": saved["version"]})

        if path.startswith("/api/admin/products/"):
            if not self._is_authenticated():
                return self._send_json({"ok": False, "error": "请先登录后台"}, HTTPStatus.UNAUTHORIZED)
            orig_id = unquote(path[len("/api/admin/products/"):]).strip()
            if not orig_id or "/" in orig_id:
                return self._send_json({"ok": False, "error": "无效的产品 ID"}, HTTPStatus.BAD_REQUEST)
            body = self._read_json_body()
            if not isinstance(body, dict):
                return self._send_json({"ok": False, "error": "无效的 JSON 数据"}, HTTPStatus.BAD_REQUEST)
            with DB_LOCK:
                db = read_db()
                prods = list(db.get("products", []))
                idx = next((i for i, p in enumerate(prods) if str(p.get("id", "")) == orig_id), None)
                if idx is None:
                    return self._send_json({"ok": False, "error": "未找到目标产品"}, HTTPStatus.NOT_FOUND)
                existing = prods[idx]
                valid_cats = {c["slug"] for c in db.get("categories", DEFAULT_CATEGORIES)}
                item, err = sanitize_product_input(body, existing=existing, valid_categories=valid_cats)
                if err:
                    return self._send_json({"ok": False, "error": err}, HTTPStatus.BAD_REQUEST)
                if item["id"] != orig_id and any(str(p.get("id", "")) == item["id"] for p in prods):
                    return self._send_json({"ok": False, "error": f"目标产品 ID「{item['id']}」已存在"}, HTTPStatus.CONFLICT)
                prods[idx] = item
                db["products"] = prods
                saved = write_db(db, backup_reason="product-update")
            return self._send_json({"ok": True, "product": item, "version": saved["version"]})

        return self._send_json({"ok": False, "error": "Unknown endpoint"}, HTTPStatus.NOT_FOUND)

    def do_PATCH(self):
        parsed = urlparse(self.path)
        path = parsed.path

        m = re.match(r"^/api/admin/products/([^/]+)/published$", path)
        if m:
            if not self._is_authenticated():
                return self._send_json({"ok": False, "error": "请先登录后台"}, HTTPStatus.UNAUTHORIZED)
            pid = unquote(m.group(1)).strip()
            body = self._read_json_body()
            if not isinstance(body, dict) or not isinstance(body.get("published"), bool):
                return self._send_json({"ok": False, "error": "缺少布尔字段 published"}, HTTPStatus.BAD_REQUEST)
            with DB_LOCK:
                db = read_db()
                prods = list(db.get("products", []))
                idx = next((i for i, p in enumerate(prods) if str(p.get("id", "")) == pid), None)
                if idx is None:
                    return self._send_json({"ok": False, "error": "未找到目标产品"}, HTTPStatus.NOT_FOUND)
                prods[idx]["published"] = body["published"]
                db["products"] = prods
                saved = write_db(db, backup_reason="product-toggle")
            return self._send_json({"ok": True, "product": prods[idx], "version": saved["version"]})

        m_inq = re.match(r"^/api/admin/inquiries/([^/]+)$", path)
        if m_inq:
            if not self._is_authenticated():
                return self._send_json({"ok": False, "error": "请先登录后台"}, HTTPStatus.UNAUTHORIZED)
            inq_id = unquote(m_inq.group(1)).strip()
            body = self._read_json_body()
            new_status = str((body or {}).get("status") or "").strip().lower()
            if new_status not in VALID_INQUIRY_STATUSES:
                return self._send_json({"ok": False, "error": "无效的留言状态"}, HTTPStatus.BAD_REQUEST)
            with INQUIRIES_LOCK:
                items = read_inquiries()
                target = next((x for x in items if str(x.get("id", "")) == inq_id), None)
                if not target:
                    return self._send_json({"ok": False, "error": "未找到该留言"}, HTTPStatus.NOT_FOUND)
                target["status"] = new_status
                write_inquiries(items)
            return self._send_json({"ok": True, "inquiry": target})

        return self._send_json({"ok": False, "error": "Unknown endpoint"}, HTTPStatus.NOT_FOUND)

    def do_DELETE(self):
        parsed = urlparse(self.path)
        path = parsed.path

        if path.startswith("/api/admin/categories/"):
            if not self._is_authenticated():
                return self._send_json({"ok": False, "error": "请先登录后台"}, HTTPStatus.UNAUTHORIZED)
            slug = unquote(path[len("/api/admin/categories/"):]).strip().lower()
            if not CATEGORY_SLUG_RE.match(slug):
                return self._send_json({"ok": False, "error": "无效的分类标识"}, HTTPStatus.BAD_REQUEST)
            with DB_LOCK:
                db = read_db()
                cats = list(db.get("categories", []))
                if not any(c.get("slug") == slug for c in cats):
                    return self._send_json({"ok": False, "error": "未找到目标分类"}, HTTPStatus.NOT_FOUND)
                in_use = sum(1 for p in db.get("products", []) if str(p.get("category", "")).lower() == slug)
                if in_use > 0:
                    return self._send_json(
                        {"ok": False, "error": f"仍有 {in_use} 款产品属于该分类，请先迁移或删除后再移除分类"},
                        HTTPStatus.CONFLICT,
                    )
                db["categories"] = [c for c in cats if c.get("slug") != slug]
                saved = write_db(db, backup_reason="category-delete")
            return self._send_json({"ok": True, "deletedSlug": slug, "categories": saved["categories"], "version": saved["version"]})

        if path.startswith("/api/admin/inquiries/"):
            if not self._is_authenticated():
                return self._send_json({"ok": False, "error": "请先登录后台"}, HTTPStatus.UNAUTHORIZED)
            inq_id = unquote(path[len("/api/admin/inquiries/"):]).strip()
            with INQUIRIES_LOCK:
                items = read_inquiries()
                new_items = [x for x in items if str(x.get("id", "")) != inq_id]
                if len(new_items) == len(items):
                    return self._send_json({"ok": False, "error": "未找到该留言"}, HTTPStatus.NOT_FOUND)
                write_inquiries(new_items)
            return self._send_json({"ok": True, "deletedId": inq_id})

        if path.startswith("/api/admin/products/"):
            if not self._is_authenticated():
                return self._send_json({"ok": False, "error": "请先登录后台"}, HTTPStatus.UNAUTHORIZED)
            pid = unquote(path[len("/api/admin/products/"):]).strip()
            if not pid or "/" in pid:
                return self._send_json({"ok": False, "error": "无效的产品 ID"}, HTTPStatus.BAD_REQUEST)
            with DB_LOCK:
                db = read_db()
                prods = list(db.get("products", []))
                new_prods = [p for p in prods if str(p.get("id", "")) != pid]
                if len(new_prods) == len(prods):
                    return self._send_json({"ok": False, "error": "未找到目标产品"}, HTTPStatus.NOT_FOUND)
                db["products"] = new_prods
                saved = write_db(db, backup_reason="product-delete")
            return self._send_json({"ok": True, "deletedId": pid, "version": saved["version"]})

        return self._send_json({"ok": False, "error": "Unknown endpoint"}, HTTPStatus.NOT_FOUND)

    def log_message(self, format, *args):
        sys.stdout.write(f"[{time.strftime('%H:%M:%S')}] {self.address_string()} - {format % args}\n")
        sys.stdout.flush()


def validate_startup_config():
    if IS_PRODUCTION:
        env_user = os.environ.get("ADMIN_USER", "").strip()
        env_pass = os.environ.get("ADMIN_PASSWORD", "").strip()
        if not env_user or not env_pass or env_pass == "ataka2026":
            sys.stderr.write(
                "FATAL: In production mode, ADMIN_USER and a strong non-default ADMIN_PASSWORD "
                "must be set via environment variables.\n"
            )
            sys.exit(1)


def main():
    validate_startup_config()
    ensure_dirs()
    port = int(sys.argv[1]) if len(sys.argv) > 1 else int(os.environ.get("PORT", "8080"))
    host = os.environ.get("HOST") or ("0.0.0.0" if (IS_PRODUCTION or os.environ.get("PORT")) else "127.0.0.1")
    server = ThreadingHTTPServer((host, port), CMSHandler)
    mode_label = "PRODUCTION" if IS_PRODUCTION else "LOCAL DEV"
    print("=" * 64)
    print(f"  ATAKA RACING x MUTAKIN Full-Stack Server ({mode_label})")
    print(f"  Listening on:           http://{host}:{port}/")
    print(f"  Storefront (官网前台):  http://localhost:{port}/")
    print(f"  Products   (产品中心):  http://localhost:{port}/products.html")
    print(f"  CMS Studio (管理后台):  http://localhost:{port}/admin.html")
    print(f"  Admin Credentials:      configured via ADMIN_USER / ADMIN_PASSWORD")
    print("=" * 64)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
        server.server_close()


if __name__ == "__main__":
    main()
