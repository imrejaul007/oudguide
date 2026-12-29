"""Exercise the encyclopedia on a local production server at port 3493."""
import os
from playwright.sync_api import sync_playwright

base = "http://127.0.0.1:3493"


def fits(page):
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), page.url


def check(browser, width, lang):
    page = browser.new_page(viewport={"width": width, "height": 800}, is_mobile=width < 600)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    path = "/" + lang + "/guides"
    page.goto(base + path, wait_until="networkidle")
    fits(page)
    page.locator("#topic-glossary summary").click()
    assert page.locator("#topic-glossary a").first.is_visible()
    fits(page)
    page.fill('input[name=q]', "كم غرام في التُّولَة" if lang == "ar" else "how many grams in one tola")
    page.locator('form[role=search] button[type=submit]').click()
    page.wait_for_selector('#results article a[href$="/glossary/tola"]')
    fits(page)
    page.fill('input[name=q]', "")
    page.select_option('select[name=topic]', "buying")
    page.locator('form[role=search] button[type=submit]').click()
    page.locator('#results a[rel=next]').click()
    page.wait_for_selector('#results a[rel=prev]')
    fits(page)
    page.keyboard.press("Control+k")
    dialog = page.get_by_role("dialog")
    dialog.locator('button[aria-pressed]').last.click()
    field = dialog.locator('input[type=search]')
    field.fill("Kinam")
    field.press("Enter")
    page.wait_for_selector('#results article a[href$="/glossary/kinam"]')
    fits(page)
    page.keyboard.press("Control+k")
    dialog.locator('button[aria-pressed]').first.click()
    field.fill("Assam")
    field.press("Enter")
    page.wait_for_url("**/directory?search=Assam")
    if lang == "ar":
        for service in ["fragrance-oils", "wholesale-perfumes", "white-label-perfume", "perfume-manufacturing"]:
            page.goto(base + path + "/buying/in/united-arab-emirates/" + service)
            content = page.locator("main").inner_text()
            assert ("ملخص عربي قيد المراجعة التحريرية · النص الكامل بالإنجليزية" in content or
                    "أُعدّت هذه الترجمة بمساعدة آلية، وهي بانتظار المراجعة التحريرية البشرية." in content), page.url
            assert "مقال تحريري مُراجَع" not in content, page.url
            assert "noindex" in page.locator('meta[name="robots"]').get_attribute("content"), page.url
            english = "/en/guides/buying/in/united-arab-emirates/" + service
            assert page.locator(f'main a[href="{english}"]').first.is_visible(), page.url
            fits(page)
    assert not errors, errors
    page.close()
    print(lang, width, "passed", flush=True)


with sync_playwright() as pw:
    browser = pw.chromium.launch(
        executable_path=os.getenv("CHROMIUM_PATH"),
        args=["--disable-gpu", "--disable-dev-shm-usage", "--disable-software-rasterizer",
              "--renderer-process-limit=1"],
    )
    for width in [360, 1440]:
        for lang in ["en", "ar"]:
            check(browser, width, lang)
    browser.close()
