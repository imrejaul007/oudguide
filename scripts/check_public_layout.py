"""Check the public Oud Guide sitemap in Chromium. No form submissions.

Install with python -m pip install playwright && python -m playwright install chromium
Run python scripts/check_public_layout.py > layout.csv
Use --limit 5 for a smoke test. Use --browser PATH for a local Chromium binary.
"""
import argparse
import csv
import sys
from urllib.parse import urlsplit
from xml.etree import ElementTree

from playwright.sync_api import sync_playwright

ORIGIN = "https://www.oudguide.com"
SIZES = [(390, 844), (1440, 900)]
CHECK = """() => {
  const problems = [];
  const root = document.documentElement;
  const h = document.querySelectorAll('h1');
  const rect = h[0]?.getBoundingClientRect();
  if (h.length !== 1 || !rect?.width || !rect.height ||
      rect.left < -1 || rect.right > innerWidth + 1) problems.push('heading');
  if (root.scrollWidth > innerWidth) problems.push('overflow');
  if (!document.title.trim() || !document.querySelector('meta[name="description"]')?.content.trim())
    problems.push('metadata');
  const canonical = document.querySelectorAll('link[rel="canonical"]');
  if (canonical.length !== 1 || canonical[0].href !== location.href) problems.push('canonical');
  if ([...document.querySelectorAll('meta[name="robots" i],meta[name="googlebot" i]')]
      .some(m => /\\b(noindex|none)\\b/i.test(m.content))) problems.push('robots');
  const lang = location.pathname.split('/')[1];
  if (root.lang.split('-')[0] !== lang || root.dir !== (lang === 'ar' ? 'rtl' : 'ltr'))
    problems.push('language');
  const blocks = document.querySelectorAll('script[type="application/ld+json"]');
  if (!blocks.length) problems.push('missing JSON-LD');
  for (const block of blocks) {
    try { JSON.parse(block.textContent); } catch { problems.push('invalid JSON-LD'); }
  }
  return problems;
}"""


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--limit", type=int)
    parser.add_argument("--browser")
    args = parser.parse_args()
    if args.limit is not None and args.limit < 1:
        parser.error("limit must be positive")
    writer = csv.writer(sys.stdout)
    writer.writerow(["URL", "width", "height", "HTTP", "result"])
    failures = 0
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=args.browser)
        context = browser.new_context()
        response = context.request.get(ORIGIN + "/sitemap.xml")
        if response.status != 200:
            raise RuntimeError(f"Sitemap HTTP {response.status}")
        root = ElementTree.fromstring(response.body())
        urls = [node.text for node in root.findall("./{*}url/{*}loc")]
        if not urls or len(set(urls)) != len(urls):
            raise ValueError("Empty sitemap or duplicate URLs")
        for url in urls:
            parts = urlsplit(url)
            if (not url.startswith(ORIGIN + "/") or parts.query or parts.fragment
                    or parts.path.split("/")[1] not in ("en", "ar")):
                raise ValueError(f"Unexpected sitemap URL {url}")
        for width, height in SIZES:
            page = context.new_page()
            page.set_viewport_size({"width": width, "height": height})
            for url in urls[:args.limit]:
                status = ""
                issues = []
                try:
                    result = page.goto(url, wait_until="load", timeout=45000)
                    status = result.status
                    if status != 200 or page.url != url:
                        issues.append("HTTP or redirect")
                    robots = result.headers.get("x-robots-tag", "").lower()
                    if "noindex" in robots or "none" in robots:
                        issues.append("X-Robots-Tag")
                    page.evaluate("() => document.fonts.ready.then(() => true)")
                    issues.extend(page.evaluate(CHECK))
                except Exception as error:
                    issues.append(str(error).splitlines()[0])
                failures += bool(issues)
                writer.writerow([url, width, height, status, " | ".join(issues) or "PASS"])
                sys.stdout.flush()
            page.close()
        browser.close()
    return int(failures > 0)


if __name__ == "__main__":
    sys.exit(main())
