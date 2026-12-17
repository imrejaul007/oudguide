"""Read-only acceptance tests. Never submit a form or send a quote."""
from os import environ
from urllib.parse import urlsplit, parse_qs
from playwright.sync_api import sync_playwright, expect
base = environ.get("CHECK_ORIGIN","http://127.0.0.1:3191")
assert urlsplit(base).hostname in {"localhost","127.0.0.1","www.oudguide.com"}
cases = {"IN":"assam","AE":"dubai","TH":"thai-doc","GB":"uk","US":"us","SA":"saudi"}
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=environ.get("CHROMIUM_PATH"),
        args=["--disable-gpu","--renderer-process-limit=1","--disable-dev-shm-usage","--disable-background-networking","--disable-extensions","--disable-software-rasterizer"])
    p = None
    errors=[]
    def visit(path):
        global p
        print(path,flush=True)
        if p and not p.is_closed():
            p.close()
        p = browser.new_page(viewport={"width":380,"height":820})
        p.set_default_timeout(14000)
        p.on("pageerror",lambda err:errors.append(str(err)))
        assert p.goto(base+path,wait_until="domcontentloaded").ok
        p.wait_for_timeout(500)
        assert p.evaluate('document.documentElement.scrollWidth<=window.innerWidth'),path
    for locale in ["en","ar"]:
        visit("/"+locale+"/research")
        p.locator("main input[type=search]").fill("Assam" if locale=="en" else "آسام")
        expect(p.locator("main article")).to_have_count(1)
        visit("/"+locale+"/faq#dubai")
        expect(p.locator("#dubai")).to_have_attribute("open","")
        p.locator("main input[type=search]").fill("zzzzqqq")
        expect(p.locator("main details")).to_have_count(0)
        p.locator("main button").first.click()
        expect(p.locator("main details")).to_have_count(209)
    for code,faq_id in cases.items():
        visit("/en/faq#"+faq_id)
        answer=p.locator("#"+faq_id)
        expect(answer).to_have_attribute("open","")
        assert answer.locator("a").first.get_attribute("href").startswith("/en/guides/")
        visit("/en/world/"+code)
        panel=p.locator("#cost")
        assert panel.locator("a[href*='/guides/buying/in/']").count()
        for i,amount in enumerate(["50","32","475","0","0"],start=1):
            panel.locator("input").nth(i).fill(amount)
        expect(panel.locator("output")).to_contain_text("950")
        panel.get_by_text("Preview quote request").click()
        href=panel.locator("a[href*='/rfq?']").get_attribute("href")
        params=parse_qs(urlsplit(href).query)
        assert set(params)=={"country","quantity"} and params["quantity"]==["64 g"]
        panel.get_by_text("Cancel preview").click()
        panel.locator("input").last.fill("")
        assert not panel.locator("a[href*='/rfq?']").count()
    visit("/en/faq#destination-zm")
    expect(p.locator("#destination-zm")).to_have_attribute("open","")
    p.locator("main input[type=search]").fill("Lusaka")
    expect(p.locator("main details")).to_have_count(1)
    for destination,unit in [("zambia","ml"),("hong-kong","g"),("aland-islands","ml")]:
        visit("/en/guides/buying/in/"+destination)
        panel=p.locator("#cost")
        expect(panel.locator("select")).to_have_value(unit)
        for i,amount in enumerate(["12","5","20","4","2"],start=1):
            panel.locator("input").nth(i).fill(amount)
        expect(panel.locator("output")).to_contain_text("66")
    visit("/en/guides/buying/in/antarctica")
    assert not p.locator("#cost").count()
    visit("/ar/faq#destination-zm")
    expect(p.locator("#destination-zm")).to_contain_text("لوساكا")
    for locale in ["en","ar"]:
        visit("/"+locale+"/research#market-zm")
        expect(p.locator("#market-zm")).to_have_attribute("open","")
        expect(p.locator("#market-zm")).to_contain_text("1386.91")
        visit("/"+locale+"/sourcing?to=AQ")
        expect(p.locator("main a[href$='/buying/in/antarctica']")).to_have_count(1)
    assert not errors,errors
    print("Bilingual filters, destination questions and calculator checks passed. No quotes sent.")
    browser.close()
