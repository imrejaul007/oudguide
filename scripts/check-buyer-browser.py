"""Run with Python Playwright against a local production build on port 3492."""
import os
import json
import hashlib
from urllib.parse import parse_qs, urlsplit
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:3492/"
PATHS = ["", "/tools", "/compare", "/collection", "/community", "/market", "/market/uae", "/directory", "/sourcing"]


def visit(page, path):
    response = page.goto(BASE + path, wait_until="networkidle", timeout=45000)
    assert response.status == 200 and page.url == BASE + path, path
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), path


def journeys(page):
    visit(page, "en/tools")
    page.get_by_label("Full lot price").first.fill("1200")
    page.get_by_label("Shipping, duty").first.fill("50")
    page.get_by_label("Net quantity").first.fill("100")
    page.locator(".og-panel select").first.select_option("g")
    assert "12.5 / g" in page.locator(".og-result").first.inner_text()
    page.get_by_label("Search names in English or Arabic").fill("بُويَة")
    assert page.locator("#finder article").count() == 1
    assert "family=oud+oil" in page.locator("#finder article a.og-action").get_attribute("href")
    visit(page, "en/collection")
    page.get_by_label("Sample name").fill("Test batch")
    page.get_by_text("Save sample", exact=True).click()
    page.reload(wait_until="networkidle")
    assert "Test batch" in page.locator(".og-work").inner_text()
    with page.expect_download() as download:
        page.get_by_text("Export CSV").click()
    assert "Test batch" in download.value.path().read_text()
    with page.expect_download() as backup:
        page.get_by_text("Save private backup", exact=True).click()
    saved = backup.value.path().read_bytes()
    page.on("dialog", lambda dialog: dialog.accept())
    page.get_by_text("Delete", exact=True).click()
    assert "Test batch" not in page.locator(".og-work").inner_text()
    page.get_by_text("Restore a journal backup", exact=True).click()
    page.get_by_label("Backup file").set_input_files({"name":"backup.json","mimeType":"application/json","buffer":saved})
    page.get_by_text("Test batch",exact=True).wait_for()
    page.get_by_label("Sample name").fill("Second sample")
    page.get_by_text("Save sample",exact=True).click()
    for _ in range(2):
        page.get_by_text("Compare sample",exact=True).first.click()
    assert "Test batch" in page.locator(".og-result").inner_text()
    page.get_by_label("Search samples and notes").fill("Second")
    assert page.locator("article.og-panel").count()==1
    visit(page, "en/market")
    page.get_by_label("Material, market or date").fill("zzzz")
    assert "0 matching" in page.locator(".og-work").inner_text()
    visit(page, "en/market/uae")
    page.locator("#editions summary").first.click()
    with page.expect_download() as archive:
        page.locator("#editions").get_by_text("Download JSON",exact=True).first.click()
    payload=archive.value.path().read_bytes()
    assert len(json.loads(payload))>0
    assert hashlib.sha256(payload).hexdigest() in page.locator("#editions").inner_text()
    stock=page.get_by_label("Availability on the review date")
    stock.select_option("InStock")
    assert page.locator("article.og-panel").count()>0
    for card in page.locator("article.og-panel").all():
        assert "Listed in stock" in card.inner_text()
    stock.select_option("")
    page.get_by_label("Maximum pack price (AED)").fill("1")
    assert page.locator("article.og-panel").count()==0
    page.get_by_text("Clear filters",exact=True).click()
    page.get_by_label("Product or listing ID").fill("Hindi Salla")
    assert page.locator("article.og-panel").count() == 2
    page.get_by_label("Target AED/g").first.fill("17")
    page.get_by_text("Save target", exact=True).first.click()
    page.reload(wait_until="networkidle")
    page.get_by_text("Saved targets only", exact=True).click()
    assert page.locator("article.og-panel").count() == 1
    assert "At or below target" in page.locator("article.og-panel").inner_text()
    page.get_by_text("Remove", exact=True).click()
    assert page.locator("article.og-panel").count() == 0
    visit(page, "en/directory?samples=yes&family=Oud%20wood")
    assert page.get_by_role("checkbox", name="Only suppliers listing samples").is_checked()
    visit(page, "en/compare")
    selected = page.locator(".og-panel select").first.select_option(index=2)[0]
    page.get_by_text("Update supplier comparison").click()
    page.wait_for_url(lambda url: urlsplit(url).path == "/en/compare" and parse_qs(urlsplit(url).query).get("a") == [selected])
    assert selected in page.url
    assert selected in page.locator(".og-panel h3 a").first.get_attribute("href")


with sync_playwright() as p:
    errors = []
    for width in [360, 1366]:
        for locale in ["en", "ar"]:
            browser = p.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"), args=["--disable-gpu"])
            def fresh_page():
                tab = browser.new_page(viewport={"width": width, "height": 860})
                tab.on("pageerror", lambda err: errors.append(str(err)))
                return tab

            for suffix in PATHS:
                page = fresh_page()
                visit(page, locale + suffix)
                assert page.locator("html").get_attribute("dir") == ("rtl" if locale == "ar" else "ltr")
                if suffix == "/sourcing":
                    brief = page.locator("#brief")
                    assert brief.locator("details").count() == 24
                    brief.locator("details").last.locator("summary").click()
                    brief.locator("details").last.locator("button").click()
                    assert brief.locator("select").first.input_value() == "VN"
                    brief.locator("select").last.select_option("oud oil")
                    brief.locator("input").first.fill("200 g")
                    brief.locator("input").last.fill("عمان")
                    with page.expect_download() as saved:
                        brief.locator("a[download]").click()
                    body = saved.value.path().read_text()
                    assert ("Vietnam" if locale=="en" else "فيتنام") in body
                    assert "200 g" in body and "عمان" in body
                    link = brief.locator('a[href*="/rfq?"]').get_attribute("href")
                    assert parse_qs(urlsplit(link).query) == dict(family=["oud oil"], quantity=["200 g"], destination=["عمان"], samples=["yes"], market=["VN"])
                    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
                print(width, locale + suffix, flush=True)
                page.context.close()
            if locale == "en":
                journeys(fresh_page())
            browser.close()
    assert not errors, errors
    print("Buyer browser checks passed")
