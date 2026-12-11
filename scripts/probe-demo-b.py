"""Exercise Demo B's published shell, drawers, persistence and offline reopening.

    python3 scripts/probe-demo-b.py http://127.0.0.1:8000/b/
Optional: DEMO_B_SCREENSHOTS=/tmp/demo-b-review to save desktop/mobile evidence.
"""
import os
from pathlib import Path
import sys
from playwright.sync_api import expect, sync_playwright


def verify(page, url, label):
    failures = []
    page.on("pageerror", lambda error: failures.append(error.stack))
    page.goto(url, wait_until="domcontentloaded")
    page.wait_for_function("window.DemoFlows?.ids.length === 39")
    expect(page).to_have_title("Zaylist · Demo B")
    expect(page.locator(".world[data-world]")).to_have_count(13)
    flow_ids = page.evaluate("DemoFlows.ids.slice().sort()")
    assert flow_ids == [f"G{n:02}" for n in range(1, 40)]
    # Hold catalogue downloads until after typing: results must keep the input.
    page.evaluate("""() => {
      const original = window.fetch;
      const ready = new Promise(resolve => window.releaseSearchCatalog = resolve);
      window.fetch = (...args) => String(args[0]).includes('../data/')
        ? ready.then(() => original(...args)) : original(...args);
    }""")
    page.locator("#searchBtn").click()
    search = page.get_by_role("searchbox", name="Search across all worlds", exact=True)
    search.fill("The Locker Room")
    page.evaluate("releaseSearchCatalog()")
    result = page.locator("#railResults").get_by_role("button", name="The Locker Room Eagle Portland Event", exact=True)
    expect(result).to_be_visible()
    expect(search).to_have_value("The Locker Room")
    expect(search).to_be_focused()
    result.click()
    expect(page).to_have_url(url + "?flow=G30&record=demo-locker")
    page.reload(wait_until="domcontentloaded")
    expect(page.get_by_role("heading", name="The Locker Room", exact=True)).to_be_visible()
    page.get_by_role("button", name="Open Event", exact=True).click()
    page.get_by_role("button", name="Save", exact=True).click()
    page.reload(wait_until="domcontentloaded")
    expect(page.get_by_role("button", name="Saved", exact=True)).to_be_visible()
    page.get_by_role("button", name="Close drawer").click()
    expect(page.locator(".flow-sheet")).to_be_hidden()

    # Custom choice controls emit change, including those without a keystroke.
    page.evaluate("DemoFlows.open('G02')")
    page.get_by_role("button", name="Private", exact=True).click()
    page.get_by_role("button", name="Close drawer").click()
    expect(page.get_by_text("Discard your changes?", exact=True)).to_be_visible()
    page.get_by_role("button", name="Keep editing", exact=True).click()
    page.get_by_role("textbox", name="Display name", exact=True).fill("Review member")
    page.get_by_role("button", name="Save changes", exact=True).click()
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

    page.evaluate("__setPov('visitor'); DemoFlows.open('G05')")
    expect(page.locator(".flow-content")).to_contain_text("Sign in")
    page.go_back()
    expect(page.locator(".flow-sheet")).to_be_hidden()
    page.evaluate("DemoFlows.open('G33')")
    expect(page.locator("#flowTitle")).to_have_text("Unavailable")
    page.keyboard.press("Escape")
    page.evaluate("DemoFlows.open('G37')")
    page.locator(".flow-content").get_by_role("button", name="The Locker Room · 9 PM · Eagle Portland", exact=True).click()
    expect(page.locator(".flow-content")).to_contain_text("The Locker Room")
    page.wait_for_function("navigator.serviceWorker.controller?.scriptURL.endsWith('/demo-worker.js')")
    page.context.set_offline(True)
    page.reload(wait_until="domcontentloaded")
    expect(page.locator(".flow-content")).to_contain_text("The Locker Room")
    expect(page.locator(".flow-network")).to_contain_text("Offline")
    page.get_by_role("button", name="Close drawer").click()
    page.locator("#searchBtn").click()
    search.fill("Rooster Rock")
    expect(page.locator("#railResults").get_by_role("button", name="Rooster Rock Columbia River · Corbett, OR Outzide", exact=True)).to_be_visible()
    assert page.locator("#railResults").evaluate("e => e.scrollWidth <= e.clientWidth + 1")
    if os.environ.get("DEMO_B_SCREENSHOTS"):
        folder = Path(os.environ["DEMO_B_SCREENSHOTS"])
        folder.mkdir(parents=True, exist_ok=True)
        page.emulate_media(reduced_motion="reduce")
        page.screenshot(path=str(folder / (label + ".png")))
    assert not failures, failures


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit("Supply a Demo B URL ending in /b/")
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(channel="chrome", headless=True)
        try:
            for label, size in [("desktop", {"width": 1280, "height": 900}),
                                ("mobile", {"width": 390, "height": 844})]:
                context = browser.new_context(viewport=size, reduced_motion="reduce")
                try:
                    verify(context.new_page(), sys.argv[1], label)
                finally:
                    context.close()
                print(label + ": 39 drawers, search, detail reload, save, draft protection, roles and offline reopening passed.", flush=True)
        finally:
            browser.close()
