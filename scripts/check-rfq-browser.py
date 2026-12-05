"""Submit synthetic requests only to a disposable local production build."""

import os
from urllib.parse import parse_qs, urlsplit
from playwright.sync_api import sync_playwright

base = "http://127.0.0.1:3491"
assert os.environ.get("OUDGUIDE_DISPOSABLE_DB") == "yes"


def journey(browser, locale, width):
    p = browser.new_page(viewport={"width": width, "height": 820})
    p.set_default_timeout(15000)
    errors = []
    p.on("pageerror", lambda error: errors.append(str(error)))
    p.goto(base + "/" + locale + "/sourcing", wait_until="networkidle")
    brief = p.locator("#brief")
    brief.locator("select").first.select_option("VN")
    brief.locator("select").last.select_option("oud oil")
    brief.locator("input").first.fill("200 g")
    brief.locator("input").last.fill("Oman")
    brief.locator('a[href*="/rfq?"]').click()
    p.wait_for_load_state("networkidle")
    form = p.locator(".rfq-wizard")
    assert form.locator("#quantity").input_value() == "200 g"
    assert form.locator("#destination_country").input_value() == "Oman"
    edited = False
    for step in range(22):
        assert p.evaluate("document.documentElement.scrollWidth <= innerWidth"), (
            locale,
            width,
            step,
        )
        if form.locator(".rfq-nav-submit").count():
            assert "Batch test" in form.inner_text()
            assert "discard@example.org" not in form.inner_text()
            if not edited:
                form.locator(".og-panel button").first.click()
                form.locator("#quantity").fill("250 g")
                edited = True
                continue
            assert "250 g" in form.inner_text()
            break
        if form.locator("#lot-questions").count():
            q = form.locator("#lot-questions")
            assert ("فيتنام" if locale == "ar" else "Vietnam") in q.input_value()
            assert (
                form.locator("#same_batch_requirement").input_value()
                == "require bulk from sampled batch"
            )
            if not edited:
                q.fill(q.input_value() + " Batch test")
        if form.locator("#preferred_contact_channel").count():
            form.locator("#preferred_contact_channel").select_option("email")
            form.locator("#buyer_email").fill("discard@example.org")
            form.locator("#preferred_contact_channel").select_option("phone")
            form.locator("#buyer_phone").fill("+15550100000")
        if form.locator("#request_mode").count():
            form.locator("#request_mode").select_option("selected_supplier")
            form.locator("[name=requested_supplier_name]").fill("Test supplier")
        if form.locator("#consent_approved").count():
            assert not form.locator("#consent_approved").is_checked()
            form.locator("#consent_approved").check()
        for field in form.locator(":required").all():
            if field.input_value():
                continue
            if field.evaluate("e=>e.tagName") == "SELECT":
                field.select_option(index=1)
            else:
                field.fill("Test")
        form.locator(".rfq-stage-actions .btn-primary").click()
    else:
        raise AssertionError(form.inner_text()[:400])
    with p.expect_response(lambda r: "/api/v1/inquiries/form" in r.url) as response:
        form.locator(".rfq-nav-submit").click()
    assert response.value.status == 201, response.value.text()
    p.wait_for_url("**/inquiries/received?*")
    ref = parse_qs(urlsplit(p.url).query)["submitted"][0]
    assert p.locator("main").count() == 1
    assert "noindex" in p.locator('meta[name="robots"]').first.get_attribute("content")
    assert ref not in p.locator('link[rel="canonical"]').first.get_attribute("href")
    assert (
        "إيصال طلب التوريد" if locale == "ar" else "Wholesale inquiry receipt"
    ) in p.title()
    assert ref in p.locator("main").inner_text()
    endpoint = base + "/api/v1/admin/intake?id=" + ref
    assert p.request.get(endpoint).status in (401, 403)
    record = p.request.get(
        endpoint, headers={"Cookie": "og_admin_session=" + os.environ["LOCAL_COOKIE"]}
    ).json()["request"]["fields"]
    assert record["quantity"] == "250 g" and "Batch test" in record["sample_questions"]
    assert record["requested_supplier_name"] == "Test supplier"
    assert record["same_batch_requirement"] == "require bulk from sampled batch"
    assert "buyer_email" not in record and "buyer_whatsapp" not in record
    assert (
        record["buyer_phone"] == "+15550100000" and record["consent_approved"] == "true"
    )
    assert not errors, errors
    print(
        locale,
        width,
        "planner, edits, consent, receipt and private intake passed",
        flush=True,
    )
    p.context.close()


with sync_playwright() as pw:
    browser = pw.chromium.launch(
        executable_path=os.getenv("CHROMIUM_PATH"),
        args=[
            "--disable-gpu",
            "--no-zygote",
            "--js-flags=--max-old-space-size=128",
            "--renderer-process-limit=1",
        ],
    )
    for width in (360, 1366):
        for locale in ("en", "ar"):
            journey(browser, locale, width)
    browser.close()
