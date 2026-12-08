"""Check the actual Demo B drawer shell with Python Playwright and installed Chrome.

Run against a static checkout or its published URL:
    python3 scripts/probe-demo-b.py http://127.0.0.1:8000/b/
"""

import sys
from playwright.sync_api import expect, sync_playwright


def verify(page):
    failures = []
    page.on("pageerror", lambda error: failures.append(str(error)))
    page.goto(sys.argv[1], wait_until="domcontentloaded")
    page.wait_for_function("window.DemoFlows?.ids.length === 39")
    expect(page.locator(".world[data-world]")).to_have_count(13)
    flow_ids = page.evaluate("DemoFlows.ids.slice().sort()")
    assert flow_ids == [f"G{n:02}" for n in range(1, 40)]
    # Hold catalogue responses until after typing to exercise the cold-load handoff.
    page.evaluate("""() => {
      const fetchOriginal = window.fetch;
      const ready = new Promise(resolve => window.releaseSearchCatalog = resolve);
      window.fetch = (...args) => String(args[0]).includes('../data/')
        ? ready.then(() => fetchOriginal(...args)) : fetchOriginal(...args);
    }""")
    page.locator("#searchBtn").click()
    search = page.get_by_label("Search across rooms")
    search.fill("Locker Room")
    page.evaluate("releaseSearchCatalog()")
    expect(page.locator(".flow-content").get_by_role("button", name="The Locker Room")).to_be_visible()
    expect(search).to_have_value("Locker Room")
    expect(search).to_be_focused()
    page.get_by_role("button", name="Close drawer").click()
    expect(page.locator(".flow-sheet")).to_be_hidden()
    roles = {"G11": "promoter", "G32": "admin", "G33": "owner",
             "G34": "fullaccess", "G35": "qsearch", "G39": "owner"}
    for route in flow_ids:
        page.evaluate("([id,role]) => {__setPov(role); DemoFlows.open(id)}",
                      [route, roles.get(route, "user")])
        expect(page.locator("#flowTitle")).not_to_have_text("Unavailable")
        page.wait_for_function("document.querySelector('.flow-content').innerText.trim().length > 5")
        assert page.locator(".flow-scroll").evaluate("e => e.scrollWidth <= e.clientWidth + 1"), route
        page.get_by_role("button", name="Close drawer").click()
        expect(page.locator(".flow-sheet")).to_be_hidden()
    page.evaluate("__setPov('visitor')")
    page.locator("#mailBtn").click()
    expect(page.locator(".flow-content")).to_contain_text("Sign in")
    page.go_back()
    expect(page.locator(".flow-sheet")).to_be_hidden()
    page.evaluate("DemoFlows.open('G33')")
    expect(page.locator("#flowTitle")).to_have_text("Unavailable")
    page.keyboard.press("Escape")
    page.locator("#homeBtn").click()
    page.locator("#home .home-discover button").first.click()
    expect(page.locator(".flow-content")).to_contain_text("The Locker Room")
    page.wait_for_function("navigator.serviceWorker.controller?.scriptURL.endsWith('/demo-worker.js')")
    page.context.set_offline(True)
    page.reload(wait_until="domcontentloaded")
    expect(page.locator(".flow-content")).to_contain_text("The Locker Room")
    expect(page.locator(".flow-network")).to_contain_text("Offline")
    assert not failures, failures


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit("Supply a Demo B URL ending in /b/")
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(channel="chrome")
        try:
            verify(browser.new_page(viewport={"width": 390, "height": 844}, reduced_motion="reduce"))
        finally:
            browser.close()
    print("All 39 drawers, visitor access, Home, deep links and offline reopening passed.")
