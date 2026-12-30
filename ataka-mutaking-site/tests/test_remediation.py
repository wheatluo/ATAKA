#!/usr/bin/env python3
"""
Automated verification suite for ATAKA RACING x MUTAKIN v5.1 remediation.
Zero external dependencies (Python standard library unittest only).
Uses an isolated temporary data directory so workspace data/cms.json is never mutated.
"""

import base64
import io
import json
import os
import shutil
import sys
import tempfile
import threading
import time
import unittest
import urllib.error
import urllib.request
from decimal import Decimal
from http.server import ThreadingHTTPServer
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT_DIR))

import server  # noqa: E402


class RemediationTestSuite(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls._tmpdir = tempfile.TemporaryDirectory()
        tmp_path = Path(cls._tmpdir.name)
        cls._orig_data_dir = server.DATA_DIR
        cls._orig_db_path = server.DB_PATH
        cls._orig_seed_path = server.SEED_PATH
        cls._orig_inquiries_path = server.INQUIRIES_PATH
        cls._orig_backup_dir = server.BACKUP_DIR
        cls._orig_init_marker = server.INIT_MARKER
        cls._orig_upload_dir = server.UPLOAD_DIR
        cls._orig_admin_user = server.ADMIN_USER
        cls._orig_admin_pass = server.ADMIN_PASSWORD
        cls._orig_session_ttl = server.ADMIN_SESSION_TTL

        server.DATA_DIR = tmp_path / "data"
        server.DB_PATH = server.DATA_DIR / "cms.json"
        server.SEED_PATH = server.DATA_DIR / "cms.seed.json"
        server.INQUIRIES_PATH = server.DATA_DIR / "inquiries.json"
        server.BACKUP_DIR = server.DATA_DIR / "backups"
        server.INIT_MARKER = server.DATA_DIR / ".initialized"
        server.UPLOAD_DIR = tmp_path / "uploads"

        server.DATA_DIR.mkdir(parents=True, exist_ok=True)
        server.UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
        shutil.copy2(ROOT_DIR / "data" / "cms.seed.json", server.SEED_PATH)
        shutil.copy2(ROOT_DIR / "data" / "cms.json", server.DB_PATH)
        server.INIT_MARKER.write_text("test-init", encoding="utf-8")

        cls._test_user = "test_admin"
        cls._test_pass = "Str0ng!TestPass_2026"
        server.ADMIN_USER = cls._test_user
        server.ADMIN_PASSWORD = cls._test_pass

        with server.SESSIONS_LOCK:
            server.ACTIVE_SESSIONS.clear()
            server.LOGIN_ATTEMPTS.clear()
        with server.INQUIRIES_LOCK:
            server.CONTACT_ATTEMPTS.clear()
            if server.INQUIRIES_PATH.exists():
                server.INQUIRIES_PATH.unlink()
        with server.PREVIEWS_LOCK:
            server.IMPORT_PREVIEWS.clear()

        cls.httpd = ThreadingHTTPServer(("127.0.0.1", 0), server.CMSHandler)
        cls.port = cls.httpd.server_address[1]
        cls.base_url = f"http://127.0.0.1:{cls.port}"
        cls.thread = threading.Thread(target=cls.httpd.serve_forever, daemon=True)
        cls.thread.start()

    @classmethod
    def tearDownClass(cls):
        cls.httpd.shutdown()
        cls.httpd.server_close()
        server.DATA_DIR = cls._orig_data_dir
        server.DB_PATH = cls._orig_db_path
        server.SEED_PATH = cls._orig_seed_path
        server.INQUIRIES_PATH = cls._orig_inquiries_path
        server.BACKUP_DIR = cls._orig_backup_dir
        server.INIT_MARKER = cls._orig_init_marker
        server.UPLOAD_DIR = cls._orig_upload_dir
        server.ADMIN_USER = cls._orig_admin_user
        server.ADMIN_PASSWORD = cls._orig_admin_pass
        server.ADMIN_SESSION_TTL = cls._orig_session_ttl
        cls._tmpdir.cleanup()

    def setUp(self):
        # Reset isolated test DB & auth state before each test
        shutil.copy2(ROOT_DIR / "data" / "cms.json", server.DB_PATH)
        with server.SESSIONS_LOCK:
            server.ACTIVE_SESSIONS.clear()
            server.LOGIN_ATTEMPTS.clear()
        with server.INQUIRIES_LOCK:
            server.CONTACT_ATTEMPTS.clear()
            if server.INQUIRIES_PATH.exists():
                server.INQUIRIES_PATH.unlink()
        with server.PREVIEWS_LOCK:
            server.IMPORT_PREVIEWS.clear()

    def _request(self, method: str, path: str, data=None, headers=None):
        hdrs = dict(headers or {})
        body_bytes = None
        if data is not None:
            body_bytes = json.dumps(data).encode("utf-8")
            hdrs.setdefault("Content-Type", "application/json")
        req = urllib.request.Request(f"{self.base_url}{path}", data=body_bytes, headers=hdrs, method=method)
        try:
            with urllib.request.urlopen(req, timeout=5) as resp:
                raw = resp.read()
                ctype = resp.headers.get("Content-Type", "")
                parsed = json.loads(raw.decode("utf-8")) if "application/json" in ctype else raw
                return resp.status, parsed, resp.headers
        except urllib.error.HTTPError as err:
            raw = err.read()
            ctype = err.headers.get("Content-Type", "")
            parsed = json.loads(raw.decode("utf-8")) if "application/json" in ctype else raw
            return err.code, parsed, err.headers

    def _login(self) -> str:
        st, out, _ = self._request("POST", "/api/auth/login", {"username": self._test_user, "password": self._test_pass})
        self.assertEqual(st, 200)
        return out["token"]

    # 1. Static whitelist & security headers
    def test_static_whitelist_and_headers(self):
        for blocked in ("/server.py", "/data/cms.json", "/HANDOFF.md", "/CHANGELOG.md", "/start-server.bat", "/tests/test_remediation.py", "/assets/../server.py", "/backups/v5.2.2-20261230-1108/MANIFEST.txt"):
            st, _, hdrs = self._request("GET", blocked)
            self.assertEqual(st, 404, f"Expected 404 for {blocked}, got {st}")
            self.assertEqual(hdrs.get("X-Content-Type-Options"), "nosniff")

        for allowed in ("/", "/index.html", "/products.html", "/product.html", "/admin.html", "/assets/official/logos/ataka-logo.png"):
            st, _, hdrs = self._request("GET", allowed)
            self.assertEqual(st, 200, f"Expected 200 for {allowed}, got {st}")
            self.assertEqual(hdrs.get("X-Frame-Options"), "SAMEORIGIN")

        for reval in ("/index.html", "/styles.css?v=5.2.3", "/cms-data.js?v=5.2.3"):
            st, _, hdrs = self._request("GET", reval)
            self.assertEqual(st, 200, f"Expected 200 for {reval}, got {st}")
            self.assertEqual(hdrs.get("Cache-Control"), "no-cache, must-revalidate")

    # 2. Auth, expiration, logout, rate limit, no hardcoded password leak
    def test_auth_lifecycle_and_rate_limit(self):
        st, _, _ = self._request("GET", "/api/cms")
        self.assertEqual(st, 401)

        token = self._login()
        st, db, _ = self._request("GET", "/api/cms", headers={"X-Admin-Token": token})
        self.assertEqual(st, 200)
        self.assertIn("products", db)

        # Force session expiration
        with server.SESSIONS_LOCK:
            server.ACTIVE_SESSIONS[token]["expiresAt"] = time.time() - 1
        st, _, _ = self._request("GET", "/api/cms", headers={"X-Admin-Token": token})
        self.assertEqual(st, 401)

        # Logout invalidates active token
        token2 = self._login()
        st, _, _ = self._request("POST", "/api/auth/logout", headers={"X-Admin-Token": token2})
        self.assertEqual(st, 200)
        st, _, _ = self._request("GET", "/api/cms", headers={"X-Admin-Token": token2})
        self.assertEqual(st, 401)

        # Rate limit after repeated failures
        for _ in range(server.LOGIN_MAX_ATTEMPTS):
            st, _, _ = self._request("POST", "/api/auth/login", {"username": self._test_user, "password": "wrong"})
            self.assertEqual(st, 401)
        st, _, _ = self._request("POST", "/api/auth/login", {"username": self._test_user, "password": self._test_pass})
        self.assertEqual(st, 429)

        # Static admin files contain no plaintext default password
        admin_html = (ROOT_DIR / "admin.html").read_text(encoding="utf-8")
        bat = (ROOT_DIR / "start-server.bat").read_text(encoding="utf-8")
        self.assertNotIn("ataka2026", admin_html)
        self.assertNotIn("ataka2026", bat)

    # 3. Public API boundary & product availability
    def test_public_boundary_and_product_detail(self):
        token = self._login()
        st, db, _ = self._request("GET", "/api/cms", headers={"X-Admin-Token": token})
        self.assertEqual(st, 200)
        first_id = db["products"][0]["id"]
        second_id = db["products"][1]["id"]

        # Disable TH sale on first product and unpublish second product
        p1 = dict(db["products"][0])
        p1["markets"] = {"TH": {"enabled": False, "price": None}}
        st, _, _ = self._request("PUT", f"/api/admin/products/{first_id}", p1, headers={"X-Admin-Token": token})
        self.assertEqual(st, 200)

        st, _, _ = self._request("PATCH", f"/api/admin/products/{second_id}/published", {"published": False}, headers={"X-Admin-Token": token})
        self.assertEqual(st, 200)

        # Public CMS under TH must exclude both + MY region
        st, pub, _ = self._request("GET", "/api/public/cms?country=TH")
        self.assertEqual(st, 200)
        ids = {p["id"] for p in pub["cms"]["products"]}
        self.assertNotIn(first_id, ids)
        self.assertNotIn(second_id, ids)
        self.assertNotIn("MY", pub["cms"]["settings"]["regions"])

        # Missing & unpublished product IDs return 404
        st, _, _ = self._request("GET", "/api/public/product?id=DOES-NOT-EXIST&country=TH")
        self.assertEqual(st, 404)
        st, _, _ = self._request("GET", f"/api/public/product?id={second_id}&country=TH")
        self.assertEqual(st, 404)

        # TH-disabled product returns availableInRegion=False and ZERO buy channels
        st, detail, _ = self._request("GET", f"/api/public/product?id={first_id}&country=TH")
        self.assertEqual(st, 200)
        self.assertFalse(detail["availableInRegion"])
        self.assertEqual(detail["buyChannels"], [])

        # Placeholder root URLs default disabled (0 clickable channels)
        st, detail_ph, _ = self._request("GET", f"/api/public/product?id={first_id}&country=PH")
        self.assertEqual(st, 200)
        self.assertTrue(detail_ph["availableInRegion"])
        clickable = [c for c in detail_ph["buyChannels"] if c["clickable"]]
        self.assertEqual(clickable, [])

    # 4. Optimistic locking & concurrent per-product updates & backups
    def test_optimistic_lock_and_concurrent_product_edits(self):
        token = self._login()
        st, db_a, _ = self._request("GET", "/api/cms", headers={"X-Admin-Token": token})
        self.assertEqual(st, 200)
        ver = db_a["version"]

        # Full save missing version -> 400
        bad = dict(db_a)
        bad.pop("version", None)
        st, _, _ = self._request("PUT", "/api/cms", bad, headers={"X-Admin-Token": token})
        self.assertEqual(st, 400)

        # Valid save increments version & creates backup snapshot
        st, saved, _ = self._request("PUT", "/api/cms", db_a, headers={"X-Admin-Token": token, "If-Match": str(ver)})
        self.assertEqual(st, 200)
        self.assertEqual(saved["version"], ver + 1)
        self.assertTrue(any(server.BACKUP_DIR.glob("cms-*.json")))

        # Stale version save -> 409 Conflict
        st, conflict, _ = self._request("PUT", "/api/cms", db_a, headers={"X-Admin-Token": token, "If-Match": str(ver)})
        self.assertEqual(st, 409)
        self.assertEqual(conflict["currentVersion"], ver + 1)

        # Concurrent single-product edits both survive
        p1 = dict(saved["products"][0])
        p2 = dict(saved["products"][1])
        p1["markets"] = {"TH": {"enabled": False, "price": None}}
        p2["price"] = 91.5
        st1, _, _ = self._request("PUT", f"/api/admin/products/{p1['id']}", p1, headers={"X-Admin-Token": token})
        st2, _, _ = self._request("PUT", f"/api/admin/products/{p2['id']}", p2, headers={"X-Admin-Token": token})
        self.assertEqual(st1, 200)
        self.assertEqual(st2, 200)

        st, latest, _ = self._request("GET", "/api/cms", headers={"X-Admin-Token": token})
        by_id = {p["id"]: p for p in latest["products"]}
        self.assertFalse(by_id[p1["id"]]["markets"]["TH"]["enabled"])
        self.assertEqual(by_id[p2["id"]]["price"], 91.5)

    # 5. Locale price parser, deterministic IDs, unverified draft, bound previewId, lossless update
    def test_bulk_import_fixes(self):
        # Decimal locale parsing
        self.assertEqual(server.parse_price_number("19,90", "BRL"), Decimal("19.90"))
        self.assertEqual(server.parse_price_number("1.250,50", "BRL"), Decimal("1250.50"))
        self.assertEqual(server.parse_price_number("1,250.50", "USD"), Decimal("1250.50"))
        self.assertEqual(server.parse_price_number("1.250.000", "IDR"), Decimal("1250000"))

        # Deterministic ID regardless of title casing/spacing
        self.assertEqual(
            server.stable_import_id("ATAKA Racing  Cylinder"),
            server.stable_import_id("ataka racing cylinder"),
        )

        # No default exciter fitment
        models, fitment = server.infer_models_and_fitment("ATAKA Generic Mystery Bolt")
        self.assertEqual(models, [])
        self.assertEqual(fitment, [])

        token = self._login()
        csv_text = "\n".join([
            "brand,product_name,price,shopee_url",
            "ATAKA,ATAKA Mystery Unverified Bolt,19,90,https://shopee.co.th/product/123/456",
            "YSS,YSS Third Party Shock,120,",
            "MUTAKIN,MUTAKIN 511 Rim Click 125,3400,https://shopee.co.th/product/789/101",
        ])
        b64 = base64.b64encode(csv_text.replace(",19,90,", ',"19,90",').encode("utf-8")).decode("ascii")

        st, prev, _ = self._request(
            "POST",
            "/api/products/import",
            {
                "mode": "preview",
                "filename": "th.csv",
                "contentBase64": b64,
                "sourceCurrency": "THB",
                "targetMarket": "TH",
                "duplicateStrategy": "update",
            },
            headers={"X-Admin-Token": token},
        )
        self.assertEqual(st, 200)
        self.assertEqual(prev["summary"]["skippedBrandCount"], 1)
        self.assertEqual(prev["summary"]["unverifiedCount"], 1)
        preview_id = prev["previewId"]

        # Unverified item forced to draft with empty models
        unv = [p for p in prev["preview"] if "Mystery" in p["name"]["en"]][0]
        self.assertFalse(unv["published"])
        self.assertEqual(unv["models"], [])
        self.assertEqual(unv["sourcePrice"], 19.9)

        # Commit using previewId succeeds once
        st, com, _ = self._request("POST", "/api/products/import", {"mode": "commit", "previewId": preview_id}, headers={"X-Admin-Token": token})
        self.assertEqual(st, 200)
        self.assertEqual(com["summary"]["createdCount"], 2)

        # Double commit with same previewId rejected
        st, _, _ = self._request("POST", "/api/products/import", {"mode": "commit", "previewId": preview_id}, headers={"X-Admin-Token": token})
        self.assertEqual(st, 400)

        # Verify TH-only import disabled other regions & stored per-country deep link
        st, db, _ = self._request("GET", "/api/cms", headers={"X-Admin-Token": token})
        rim = next(p for p in db["products"] if "511 Rim" in p["name"]["en"])
        self.assertTrue(rim["markets"]["TH"]["enabled"])
        self.assertFalse(rim["markets"]["ID"]["enabled"])
        self.assertEqual(rim["markets"]["TH"]["urls"]["shopee"], "https://shopee.co.th/product/789/101")
        self.assertNotIn("shopeeUrl", rim)

    # 6. Upload magic byte validation
    def test_upload_magic_bytes(self):
        token = self._login()
        fake_png = "data:image/png;base64," + base64.b64encode(b"not a real png").decode("ascii")
        st, _, _ = self._request("POST", "/api/upload", {"filename": "evil.png", "dataUrl": fake_png}, headers={"X-Admin-Token": token})
        self.assertEqual(st, 400)

        # Minimal valid 1x1 PNG
        real_png_bytes = base64.b64decode(
            "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII="
        )
        real_png = "data:image/png;base64," + base64.b64encode(real_png_bytes).decode("ascii")
        st, out, _ = self._request("POST", "/api/upload", {"filename": "ok.png", "dataUrl": real_png}, headers={"X-Admin-Token": token})
        self.assertEqual(st, 200)
        self.assertTrue(out["url"].startswith("assets/uploads/"))

    # 7. Storefront redlines check (v5.2 6 pages)
    def test_storefront_redlines(self):
        import re
        for page in ("index.html", "products.html", "product.html", "racing.html", "about.html", "contact.html"):
            txt = (ROOT_DIR / page).read_text(encoding="utf-8")
            self.assertNotIn("regionSelect", txt, f"regionSelect found in {page}")
            self.assertNotIn("admin.html", txt, f"admin.html found in {page}")
            self.assertNotIn('data-lang="my"', txt, f"MY lang button found in {page}")
            self.assertNotIn("parts-finder", txt, f"parts-finder found in {page}")
            self.assertNotIn("nav_finder", txt, f"nav_finder found in {page}")
            self.assertNotIn("catalogSearch", txt, f"catalogSearch found in {page}")
            self.assertIn("headerSearchInput", txt, f"Missing headerSearchInput in {page}")
            self.assertIn("navProductsDropdown", txt, f"Missing navProductsDropdown in {page}")
            visible = re.sub(r"<!--.*?-->", "", txt, flags=re.S)
            visible = re.sub(r"<[^>]+>", " ", visible)
            self.assertNotRegex(visible, re.compile(r"\bsku\b", re.I), f"Visible SKU text found in {page}")
            static_links = re.findall(r"https?://(?:www\.)?(?:tiktok|shopee|lazada|aliexpress|wa\.me)[^\"'\s>]*", txt, re.I)
            self.assertEqual(static_links, [], f"Static placeholder store links found in {page}: {static_links}")

        # Verify contact.html has required form fields and zero B2B/dealer terms
        c_txt = (ROOT_DIR / "contact.html").read_text(encoding="utf-8")
        for fid in ("cfName", "cfEmail", "cfPhone", "cfMessage", "cfSubmitBtn"):
            self.assertIn(f'id="{fid}"', c_txt, f"Missing {fid} in contact.html")
        for forbidden in ("wholesale", "distributor", "become a dealer", "代理加盟", "经销加盟"):
            self.assertNotIn(forbidden, c_txt.lower(), f"Forbidden B2B term {forbidden} in contact.html")

    # 8. Dynamic categories CRUD & storefront sync
    def test_dynamic_categories_crud_and_sync(self):
        token = self._login()
        st, out, _ = self._request(
            "POST",
            "/api/admin/categories",
            {"slug": "exhaust", "nameZh": "排气系统", "nameEn": "Exhaust Systems"},
            headers={"X-Admin-Token": token},
        )
        self.assertEqual(st, 201)
        self.assertTrue(any(c["slug"] == "exhaust" for c in out["categories"]))

        # Public CMS exposes the new category immediately
        st, pub, _ = self._request("GET", "/api/public/cms?country=TH")
        self.assertEqual(st, 200)
        self.assertTrue(any(c["slug"] == "exhaust" for c in pub["cms"]["categories"]))

        # Product creation accepts the dynamic category
        st, prod, _ = self._request(
            "POST",
            "/api/admin/products",
            {
                "id": "ATAKA-EXH-01",
                "brand": "ATAKA",
                "category": "exhaust",
                "price": 199,
                "name": {"en": "ATAKA Full Exhaust", "zh": "ATAKA 全段排气"},
                "published": True,
            },
            headers={"X-Admin-Token": token},
        )
        self.assertEqual(st, 201)

        # Deleting category in use returns 409
        st, _, _ = self._request("DELETE", "/api/admin/categories/exhaust", headers={"X-Admin-Token": token})
        self.assertEqual(st, 409)

        # Remove product then delete category -> 200
        st, _, _ = self._request("DELETE", "/api/admin/products/ATAKA-EXH-01", headers={"X-Admin-Token": token})
        self.assertEqual(st, 200)
        st, _, _ = self._request("DELETE", "/api/admin/categories/exhaust", headers={"X-Admin-Token": token})
        self.assertEqual(st, 200)

    # 9. Contact inquiries flow, validation, honeypot, rate limit, auth, and non-public file
    def test_contact_inquiries_flow(self):
        # Invalid email & honeypot -> 400
        st, _, _ = self._request("POST", "/api/public/contact", {"name": "Rider", "email": "bad-email", "phone": "+66123456", "message": "Hello world"})
        self.assertEqual(st, 400)
        st, _, _ = self._request("POST", "/api/public/contact", {"name": "Bot", "email": "b@example.com", "phone": "+66123456", "message": "Spam msg", "website": "http://spam"})
        self.assertEqual(st, 400)

        # Valid inquiry -> 201
        st, created, _ = self._request(
            "POST",
            "/api/public/contact?country=TH",
            {"name": "Somchai", "email": "somchai@example.com", "phone": "+66812345678", "topic": "fitment", "message": "Will 4V head fit Exciter 155?"},
        )
        self.assertEqual(st, 201)
        inq_id = created["id"]

        # Direct static access to data/inquiries.json is blocked -> 404
        st, _, _ = self._request("GET", "/data/inquiries.json")
        self.assertEqual(st, 404)

        # Unauthenticated admin listing -> 401
        st, _, _ = self._request("GET", "/api/admin/inquiries")
        self.assertEqual(st, 401)

        # Authenticated read, mark replied, delete
        token = self._login()
        st, lst, _ = self._request("GET", "/api/admin/inquiries", headers={"X-Admin-Token": token})
        self.assertEqual(st, 200)
        self.assertEqual(lst["inquiries"][0]["id"], inq_id)
        self.assertEqual(lst["inquiries"][0]["region"], "TH")

        st, upd, _ = self._request("PATCH", f"/api/admin/inquiries/{inq_id}", {"status": "replied"}, headers={"X-Admin-Token": token})
        self.assertEqual(st, 200)
        self.assertEqual(upd["inquiry"]["status"], "replied")

        st, _, _ = self._request("DELETE", f"/api/admin/inquiries/{inq_id}", headers={"X-Admin-Token": token})
        self.assertEqual(st, 200)

        # Rate limit after CONTACT_MAX_ATTEMPTS total submissions
        for i in range(server.CONTACT_MAX_ATTEMPTS - 1):
            st, _, _ = self._request("POST", "/api/public/contact", {"name": f"R{i}", "email": "r@example.com", "phone": "1234567", "message": "Need help please"})
            self.assertEqual(st, 201)
        st, _, _ = self._request("POST", "/api/public/contact", {"name": "Over", "email": "o@example.com", "phone": "1234567", "message": "Too many requests"})
        self.assertEqual(st, 429)

    # 10. New pages & legacy support.html redirect
    def test_v52_pages_and_redirect(self):
        st, _, _ = self._request("GET", "/about.html")
        self.assertEqual(st, 200)
        st, _, _ = self._request("GET", "/contact.html")
        self.assertEqual(st, 200)

        class NoRedirect(urllib.request.HTTPRedirectHandler):
            def redirect_request(self, req, fp, code, msg, headers, newurl):
                return None

        opener = urllib.request.build_opener(NoRedirect)
        try:
            opener.open(f"{self.base_url}/support.html", timeout=5)
            self.fail("Expected 302 redirect for /support.html")
        except urllib.error.HTTPError as err:
            self.assertEqual(err.code, 302)
            self.assertEqual(err.headers.get("Location"), "/contact.html")


    # 11. Mobile drawer architecture guards (prevent off-screen sticky/fixed bug regression)
    def test_mobile_drawer_architecture_guards(self):
        import re
        cms_js = (ROOT_DIR / "cms-data.js").read_text(encoding="utf-8")
        self.assertNotIn('body.style.position = "fixed"', cms_js)
        self.assertNotIn("body.style.position = 'fixed'", cms_js)

        styles_css = (ROOT_DIR / "styles.css").read_text(encoding="utf-8")
        lock_match = re.search(r"html\.mobile-nav-open,\s*body\.mobile-nav-open\s*\{([^}]*)\}", styles_css)
        self.assertIsNotNone(lock_match, "Missing mobile-nav-open rule in styles.css")
        self.assertNotIn("overflow: hidden", lock_match.group(1), "mobile-nav-open must not set overflow:hidden (breaks position:sticky header)")

        hdr_match = re.search(r"(?:^|\n)\.site-header\s*\{([^}]*)\}", styles_css)
        self.assertIsNotNone(hdr_match, "Missing .site-header rule in styles.css")
        self.assertNotIn("backdrop-filter", hdr_match.group(1), ".site-header must not have backdrop-filter (traps position:fixed descendants)")

        hdr_scrolled_match = re.search(r"(?:^|\n)\.site-header\.scrolled\s*\{([^}]*)\}", styles_css)
        self.assertIsNotNone(hdr_scrolled_match, "Missing .site-header.scrolled rule in styles.css")
        self.assertNotIn("backdrop-filter", hdr_scrolled_match.group(1), ".site-header.scrolled must not have backdrop-filter")

        hdr_before_match = re.search(r"(?:^|\n)\.site-header::before\s*\{([^}]*)\}", styles_css)
        self.assertIsNotNone(hdr_before_match, "Missing .site-header::before rule in styles.css")
        self.assertIn("backdrop-filter", hdr_before_match.group(1), ".site-header::before must carry the backdrop-filter")

        pages_css = (ROOT_DIR / "pages.css").read_text(encoding="utf-8")
        hdr_z = re.search(r"z-index:\s*(\d+)", hdr_match.group(1))
        media_820 = pages_css.split("@media (max-width: 820px)", 1)[1]
        mb_match = re.search(r"\.mobile-bottom-bar\s*\{([^}]*)\}", media_820)
        mb_z = re.search(r"z-index:\s*(\d+)", mb_match.group(1)) if mb_match else None
        self.assertIsNotNone(hdr_z)
        self.assertIsNotNone(mb_z)
        self.assertGreater(int(hdr_z.group(1)), int(mb_z.group(1)), ".site-header z-index must exceed .mobile-bottom-bar")

        media_920 = styles_css.split("@media (max-width: 920px)", 1)[1]
        dd_mob = re.search(r"\.nav-dropdown\s*\{([^}]*)\}", media_920)
        self.assertIsNotNone(dd_mob, "Missing mobile .nav-dropdown rule")
        self.assertRegex(dd_mob.group(1), r"display:\s*none", "Mobile .nav-dropdown must be collapsed by default")

        accent_match = re.search(r"\.header-accent-bar\s*\{([^}]*)\}", styles_css)
        self.assertIsNotNone(accent_match, "Missing .header-accent-bar rule")
        self.assertNotIn("2.5px", accent_match.group(1), ".header-accent-bar must use integer pixel height to avoid subpixel white line")
        self.assertRegex(hdr_match.group(1), r"border-bottom:\s*0\b", ".site-header must not use border-bottom (use inset box-shadow to avoid white seam)")
        self.assertIn("document.body.appendChild(nav)", cms_js, "cms-data.js must portal #mainNav directly into document.body on mobile")

        for page in ("index.html", "products.html", "product.html", "racing.html", "about.html", "contact.html"):
            ptxt = (ROOT_DIR / page).read_text(encoding="utf-8")
            self.assertIn("styles.css?v=", ptxt, f"{page} missing cache-busting query on styles.css")
            self.assertIn("cms-data.js?v=", ptxt, f"{page} missing cache-busting query on cms-data.js")


if __name__ == "__main__":
    unittest.main()
