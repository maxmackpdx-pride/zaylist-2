"""Operating checks for the built app using an isolated, disposable localhost DB."""
import os
from pathlib import Path
from urllib.parse import urlsplit
from uuid import uuid4

from playwright.sync_api import expect, sync_playwright

base = os.environ.get("DRAWER_QA_ORIGIN", "http://127.0.0.1:4187")
if urlsplit(base).hostname not in ("127.0.0.1", "localhost"):
    raise SystemExit("This test creates records. Use a disposable local sandbox only.")
captures = Path(os.environ.get("DRAWER_QA_CAPTURES", "/tmp/zaylist-drawer-qa"))
captures.mkdir(exist_ok=True, parents=True)

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM_EXECUTABLE_PATH", "/usr/bin/chromium"),
                               args=["--no-sandbox", "--enable-webgl", "--use-gl=angle", "--use-angle=swiftshader"])
    for width in (320, 402, 430):
        member = browser.new_context(viewport={"width": width, "height": 874}, has_touch=True, is_mobile=True)
        page = member.new_page()
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        slug = "qa_" + uuid4().hex[:10]
        page.goto(base + "/?open=afterz", wait_until="domcontentloaded")
        page.get_by_role("button", name="Sign in for Afterz").click()
        dialog = page.get_by_role("dialog", name="Sign in", exact=True)
        dialog.get_by_role("button", name="Create account", exact=True).click()
        dialog = page.get_by_role("dialog", name="Create account", exact=True)
        dialog.get_by_label("Email").fill(slug + "@example.invalid")
        dialog.get_by_label("Handle").fill(slug)
        dialog.get_by_label("Password").fill(uuid4().hex)
        dialog.get_by_role("button", name="Create account", exact=True).click()
        expect(dialog).not_to_be_visible()
        page.get_by_role("button", name="I’m 18+ · Discover Afterz").click()
        expect(page.get_by_role("heading", name="Tonight’s rooms")).to_be_visible()
        page.get_by_role("button", name="Host an Afterz").click()
        page.get_by_label("Room name").fill("QA " + slug)
        page.get_by_label("Private meeting point").fill("Disposable test meeting")
        page.get_by_role("button", name="Open the room").click()
        expect(page.get_by_role("heading", name="QA " + slug)).to_be_visible()
        assert "Disposable test meeting" in page.locator(".az-meet").all_text_contents()[0]
        assert not browser.new_context().request.get(base + "/api/worlds/afterz").json()["rooms"]
        page.evaluate("document.querySelector('.drawer-scroll').scrollTo(0,0)")
        if width == 402:
            page.screenshot(path=captures / "Afterz.png")
        page.reload(wait_until="domcontentloaded")
        expect(page.get_by_role("heading", name="QA " + slug)).to_be_visible()
        page.goto(base + "/?open=ridez", wait_until="domcontentloaded")
        page.get_by_role("button", name="Offering").click()
        page.get_by_label("Destination or event").fill("QA destination")
        page.get_by_label("Departure neighborhood").fill("QA neighborhood")
        page.get_by_role("button", name="Offer ride", exact=True).click()
        expect(page.get_by_text("QA destination", exact=True).first).to_be_visible()
        page.get_by_role("button", name="Find a ride", exact=True).click()
        expect(page.get_by_role("heading", name="Available routes")).to_be_visible()
        if width == 402:
            page.screenshot(path=captures / "Ridez.png")
        page.get_by_role("button", name="Safety", exact=True).click()
        expect(page.get_by_label("Member handle")).to_be_visible()
        page.goto(base + "/?open=zaydark", wait_until="domcontentloaded")
        page.get_by_role("button", name="I’m 18+ · Enter").click()
        expect(page.get_by_role("heading", name="Off the map")).to_be_visible()
        if width == 402:
            page.screenshot(path=captures / "ZayDark.png")
        page.get_by_role("button", name="City chat", exact=True).click()
        page.get_by_role("textbox", name="City chat message").fill("QA " + slug)
        page.get_by_role("button", name="Send", exact=True).click()
        expect(page.get_by_role("log").get_by_text("QA " + slug)).to_be_visible()
        page.get_by_role("button", name="Check in", exact=True).click()
        page.get_by_role("button", name="Set check-in").click()
        expect(page.get_by_role("button", name="I’m safe")).to_be_visible()
        page.get_by_role("button", name="I’m safe").click()
        expect(page.get_by_role("button", name="Set check-in")).to_be_visible()
        assert not errors, (width, errors)
        assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
        member.close()
        print(f"{width}px: signed-in Afterz, Ridez and ZayDark flows passed.", flush=True)
