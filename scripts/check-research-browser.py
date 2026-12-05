"""Run against a disposable local server on port 3491 with a test operator cookie in LOCAL_COOKIE."""

import os, csv
from playwright.sync_api import sync_playwright

base = "http://127.0.0.1:3491"
with sync_playwright() as pw:
    b = pw.chromium.launch(
        executable_path=os.getenv("CHROMIUM_PATH"),
        args=["--disable-gpu", "--renderer-process-limit=1"],
    )
    for locale in ["en", "ar"]:
        p = b.new_page(viewport={"width": 360, "height": 800})
        p.context.add_cookies(
            [dict(name="og_admin_session", value=os.environ["LOCAL_COOKIE"], url=base)]
        )
        p.goto(
            base + "/" + locale + "/admin/suppliers/research", wait_until="networkidle"
        )
        q = p.locator(".og-work")
        q.locator("select").nth(1).select_option("ambiguous")
        assert q.locator("section.og-panel").count() == 3
        with p.expect_download() as f:
            q.locator("a[download]").click()
        with f.value.path().open(encoding="utf-8-sig") as stream:
            rows = list(csv.DictReader(stream))
        assert len(rows) == 3 and all(
            x["kind"] == "ambiguous" and x["followUp"] for x in rows
        )
        q.locator("input[type=search]").fill("assamagarwood.shop")
        assert q.locator("section.og-panel").count() == 1
        q.locator("section.og-panel button").click()
        q.locator("aside").wait_for()
        assert "regional name" in q.locator("aside").inner_text()
        assert q.locator("input:checked").count() == 0
        assert p.evaluate("document.documentElement.scrollWidth <= innerWidth")
        print(locale, "private queue filters, CSV, review and mobile layout passed")
        p.context.close()
    b.close()
