"""Run against a disposable local production build with a test operator session."""

import os
from playwright.sync_api import sync_playwright

base = "http://127.0.0.1:3491"
with sync_playwright() as pw:
    b = pw.chromium.launch(
        executable_path=os.getenv("CHROMIUM_PATH"),
        args=[
            "--disable-gpu",
            "--no-zygote",
            "--js-flags=--max-old-space-size=128",
            "--renderer-process-limit=1",
        ],
    )
    for locale in ["en", "ar"]:
        for width in [360, 1366]:
            p = b.new_page(viewport={"width": width, "height": 820})
            p.set_default_timeout(45000)
            errors = []
            p.on("pageerror", lambda e: errors.append(str(e)))

            def visit(path):
                assert (
                    p.goto(base + "/" + locale + path, wait_until="networkidle").status
                    == 200
                )
                assert p.evaluate(
                    "document.documentElement.scrollWidth<=innerWidth"
                ), path

            visit("/world/KW")
            p.locator('a[href*="sourcing?market=KW"]').click()
            p.wait_for_load_state("networkidle")
            brief = p.locator("#brief")
            assert brief.locator("select").first.input_value() == "KW"
            assert brief.locator("input").last.input_value() == ""
            visit("/world/CA")
            p.locator('a[href*="sourcing?to=CA"]').click()
            p.wait_for_load_state("networkidle")
            assert brief.locator("select").first.input_value() == ""
            assert brief.locator("input").last.input_value()
            brief.locator("select").first.select_option("GB")
            assert "market=GB" in brief.locator('a[href*="/rfq?"]').get_attribute(
                "href"
            )
            visit("/market/uae")
            panel = p.locator("#packs")
            panel.locator("input").first.fill("٥٠")
            assert any(
                n in panel.locator(".og-result").first.inner_text()
                for n in ("825", "٨٢٥")
            )
            with p.expect_download() as report:
                panel.locator("a[download]").click()
            assert "hindi-salla" in report.value.path().read_text()
            panel.locator("select").select_option(index=1)
            assert not panel.locator("a[download]").count()
            panel.locator("input[type=checkbox]").check()
            assert panel.locator("a[download]").count()
            p.context.add_cookies(
                [
                    dict(
                        name="og_admin_session",
                        value=os.environ["LOCAL_COOKIE"],
                        url=base,
                    )
                ]
            )
            visit("/admin/reviews")
            p.locator(".og-grid select").nth(1).select_option("privacy")
            p.locator(".admin-row").first.wait_for()
            nav = p.locator(".og-work nav")
            nav.locator("button").last.click()
            p.get_by_text(
                "Page 2" if locale == "en" else "صفحة 2", exact=True
            ).wait_for()
            assert p.locator(".admin-row").count() == 25
            visit("/admin/inquiries")
            comparison = p.locator("details.og-panel")
            comparison.locator("summary").click()
            comparison.locator("select").select_option("same")
            assert comparison.locator("a[download]").count() == 1
            assert not errors, errors
            print(
                locale,
                width,
                "territory, planner, pack export and inbox passed",
                flush=True,
            )
            p.context.close()
    b.close()
