"""Run after node scripts/build-preview.mjs with Python Playwright and Chromium installed.

Checks the static artifact over HTTP at the GitHub Pages project path. Set
CHROMIUM_EXECUTABLE_PATH to use an existing Chromium installation.
"""
import functools
import json
import os
from contextlib import contextmanager
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from tempfile import TemporaryDirectory
from threading import Thread
from urllib.parse import urljoin, urlsplit

from playwright.sync_api import expect, sync_playwright


ROOT = Path(__file__).resolve().parents[1]
ARTIFACT = ROOT / "preview-dist"
BASE = "/zaylist-2/"


@contextmanager
def serve():
    class Pages(SimpleHTTPRequestHandler):
        def log_message(self, *args):
            pass

        def copyfile(self, source, output):
            try:
                super().copyfile(source, output)
            except (BrokenPipeError, ConnectionResetError):
                # Navigating to the next test can cancel an in-flight image.
                pass

    with TemporaryDirectory() as directory:
        (Path(directory) / BASE.strip("/")).symlink_to(ARTIFACT, target_is_directory=True)
        handler = functools.partial(Pages, directory=directory)
        with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
            thread = Thread(target=server.serve_forever, daemon=True)
            thread.start()
            try:
                yield f"http://127.0.0.1:{server.server_port}{BASE}"
            finally:
                server.shutdown()


def check_release_files():
    index = (ARTIFACT / "index.html").read_text()
    assert (ARTIFACT / "404.html").read_text() == index
    assert (ARTIFACT / ".nojekyll").is_file()
    assert BASE + "assets/" in index and "/src/main.tsx" not in index
    assert not list(ARTIFACT.rglob("*.db*"))
    assert not list(ARTIFACT.rglob("*.sqlite*"))
    state = json.loads((ARTIFACT / "data/state.json").read_text())
    assert state == {"hearts": [], "rsvps": []}
    for path in ("accounts", "threads", "sessions", "passes", "inbox"):
        assert not (ARTIFACT / f"data/{path}.json").exists()
    print("Release shell, Pages fallback and public demo seed passed.", flush=True)


def check_keyboard(page, base):
    sheet = page.locator(".mdock")
    lip = page.get_by_role("button", name="Drag to resize the dock", exact=False)
    slider = page.get_by_role("slider", name="World wheel")
    for key, detent in (("ArrowDown", "closed"), ("ArrowUp", "rest"), ("ArrowUp", "tall"),
                        ("ArrowUp", "full"), ("ArrowDown", "tall")):
        lip.press(key)
        expect(sheet).to_have_attribute("data-detent", detent)

    stops = ("Hub", "Placez", "Afterz", "Outzide", "ZayDark", "Mizzed",
             "Ridez", "Our Haüz", "Needz", "Gigz", "Glitz", "Scenez")
    slider.press("Home")
    for index, world in enumerate(stops):
        if index:
            slider.press("ArrowRight")
        expect(slider).to_have_attribute("aria-valuetext", world)
        expect(slider).to_have_attribute("aria-valuenow", str(index))
    slider.press("ArrowRight")
    expect(slider).to_have_attribute("aria-valuetext", stops[0])
    slider.press("ArrowLeft")
    expect(slider).to_have_attribute("aria-valuetext", stops[-1])

    search = page.get_by_role("button", name="Search", exact=True)
    search.press("Enter")
    field = page.get_by_role("searchbox", name="Search Zaylist")
    expect(field).to_be_focused()
    field.fill("Portland")
    page.get_by_role("button", name="Close search").press("Enter")
    expect(field).to_have_count(0)
    page.get_by_role("button", name="About Zaylist", exact=True).press("Enter")
    jump = page.get_by_role("navigation", name="Jump to a room")
    expect(jump.get_by_role("button")).to_have_count(len(stops))
    jump.get_by_role("button", name="Glitz", exact=True).press("Enter")
    expect(slider).to_have_attribute("aria-valuetext", "Glitz")
    print("Four drawer stops, wrapping twelve-room wheel, dock search and Jump passed.", flush=True)

    page.goto(base + "?open=events", wait_until="domcontentloaded")
    page.get_by_role("button", name="Post your event", exact=True).press("Enter")
    account = page.get_by_role("dialog", name="Sign in")
    expect(account).to_be_visible()
    account.get_by_role("button", name="Enter demo profile").press("Enter")
    # Signing in uses the member landing; reopen the same public entry.
    page.goto(base + "?open=events", wait_until="domcontentloaded")
    opener = page.get_by_role("button", name="Post your event", exact=True)
    opener.press("Enter")
    form = page.get_by_role("dialog", name="Submit an event", exact=True)
    expect(form).to_be_visible()
    assert form.evaluate("node => node.matches(':modal')")
    for key in ("Tab", "Tab", "Shift+Tab", "Shift+Tab"):
        page.keyboard.press(key)
        assert form.evaluate("node => node.contains(document.activeElement)")
    title = form.get_by_label("Event title", exact=True)
    title.fill("Keep this draft")
    warnings = []
    def discard(dialog):
        warnings.append(dialog.message)
        if len(warnings) == 1:
            dialog.dismiss()
        else:
            dialog.accept()
    page.on("dialog", discard)
    try:
        page.keyboard.press("Escape")
        expect(title).to_have_value("Keep this draft")
        form.get_by_role("button", name="Close Submit an event").press("Enter")
        expect(form).to_have_count(0)
        expect(opener).to_be_focused()
        assert len(warnings) == 2 and all("unsaved" in message for message in warnings)
    finally:
        page.remove_listener("dialog", discard)
    print("Guest entry, member form, modal keyboard navigation and unsaved draft protection passed.", flush=True)


def check_drawer_layout(page, base):
    page.goto(base + "?open=events", wait_until="domcontentloaded")
    wall = page.locator(".mixed-wall-grid")
    expect(wall.locator(".wall-gig-cell").first).to_be_visible()
    columns = wall.evaluate("el => getComputedStyle(el).gridTemplateColumns.split(' ')")
    assert len(columns) == 3, columns
    assert wall.evaluate("el => el.scrollWidth <= el.clientWidth + 1")
    thumb = wall.locator(".wall-flyer-open").nth(8)
    thumb.scroll_into_view_if_needed()
    before = page.locator(".dropin-host .dropin-body").evaluate("el => el.scrollTop")
    thumb.click()
    card = page.locator('.dropin-host[data-presentation="event"]')
    expect(card).to_be_visible()
    face = card.locator(".dropin-body")
    rect = face.bounding_box()
    w, h = page.viewport_size["width"], page.viewport_size["height"]
    assert abs(rect["x"] - .05 * w) < 2 and abs(rect["width"] - .90 * w) < 3, rect
    assert abs(rect["y"] - .10 * h) < 2 and abs(rect["height"] - .80 * h) < 3, rect
    assert page.locator(".mdock").evaluate("el => el.inert")
    page.keyboard.press("Escape")
    expect(wall).to_be_visible()
    expect(thumb).to_be_focused()
    assert abs(before - page.locator(".dropin-host .dropin-body").evaluate("el => el.scrollTop")) < 2

    for room, selector, mode in (("placez", ".placez-venue-link", "place"),
                                 ("outzide", ".oz-postcard", "destination")):
        page.goto(base + "?open=" + room, wait_until="domcontentloaded")
        page.locator(selector).first.click()
        opened = page.locator(f'.dropin-host[data-presentation="{mode}"]')
        expect(opened).to_be_visible()
        opened.get_by_role("button", name="Close", exact=False).first.click()
        expect(opened).to_have_count(0)
    print("Vertical three-column wall, directional card geometry, origin focus and scroll restoration passed.", flush=True)


def check_device(browser, base):
    settings = dict(viewport={"width": 390, "height": 844}, is_mobile=True,
                    has_touch=True, reduced_motion="reduce", timezone_id="America/Los_Angeles")
    context = browser.new_context(**settings)
    errors, private_calls, broken_local = [], set(), set()
    page = context.new_page()
    page.set_default_timeout(12000)
    page.on("pageerror", lambda err: errors.append(str(err)))
    origin = urlsplit(base).netloc

    def observe(request):
        url = urlsplit(request.url)
        if url.netloc == origin and "/api/" in url.path:
            private_calls.add(url.path)

    def observe_response(response):
        url = urlsplit(response.url)
        if url.netloc == origin and response.status >= 400:
            broken_local.add(url.path)

    context.on("request", observe)
    context.on("response", observe_response)
    page.goto(base, wait_until="domcontentloaded")
    expect(page.get_by_text("SANDBOX · PREVIEW", exact=True)).to_be_visible()
    expect(page.get_by_role("slider", name="World wheel")).to_be_visible()
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")

    manifest_url = page.locator('link[rel="manifest"]').evaluate("link => link.href")
    manifest = context.request.get(manifest_url).json()
    for field in ("scope", "start_url", "id"):
        assert urljoin(manifest_url, manifest[field]) == base
    for icon in manifest["icons"]:
        response = context.request.get(urljoin(manifest_url, icon["src"]))
        content = response.body()
        assert response.ok and content[:8] == b"\x89PNG\r\n\x1a\n"
        actual = tuple(int.from_bytes(content[i:i+4], "big") for i in (16, 20))
        assert icon["sizes"] == "x".join(map(str, actual))
    scope = page.evaluate("async () => (await navigator.serviceWorker.ready).scope")
    assert scope == base
    for shortcut in manifest["shortcuts"]:
        page.goto(urljoin(manifest_url, shortcut["url"]), wait_until="domcontentloaded")
        if shortcut["name"] == "Inbox":
            expect(page.get_by_role("dialog", name="Notifications")).to_be_visible()
        elif shortcut["name"] == "Events":
            expect(page.get_by_role("heading", name="Events · Flyer Wall")).to_be_visible()
    print("Cold launch, five install icons, worker scope and both shortcuts passed.", flush=True)

    page.goto(base, wait_until="domcontentloaded")
    check_keyboard(page, base)
    check_drawer_layout(page, base)

    event = json.loads((ARTIFACT / "data/events.json").read_text())[0]
    event_url = base + "?event=" + str(event["id"])
    page.goto(event_url, wait_until="domcontentloaded")
    heart = page.locator(".wz-ev-footer").get_by_role("button", name="Heart", exact=True)
    expect(heart).to_be_visible()
    heart.click()
    selected = page.locator(".wz-ev-footer").get_by_role("button", name="Remove heart", exact=True)
    expect(selected).to_be_visible()
    page.reload(wait_until="domcontentloaded")
    expect(selected).to_be_visible()
    other = browser.new_context(**settings)
    try:
        second = other.new_page()
        second.goto(event_url, wait_until="domcontentloaded")
        expect(second.locator(".wz-ev-footer").get_by_role("button", name="Heart", exact=True)).to_be_visible()
    finally:
        other.close()
    print("Direct event link, persisted heart and isolation between browsers passed.", flush=True)

    page.reload(wait_until="domcontentloaded")
    page.wait_for_function("!!navigator.serviceWorker.controller")
    assert page.evaluate("caches.keys()") == []
    assert not private_calls, sorted(private_calls)
    assert not errors, errors
    asset_failures = set(broken_local)
    context.set_offline(True)
    page.reload(wait_until="domcontentloaded")
    expect(page.get_by_role("heading", name="You’re offline")).to_be_visible()
    context.set_offline(False)
    page.get_by_role("button", name="Try again").click()
    expect(selected).to_be_visible()
    context.close()
    print("Private API isolation, no stored responses, offline fallback and reconnect passed.", flush=True)
    assert not asset_failures, sorted(asset_failures)


if __name__ == "__main__":
    check_release_files()
    with serve() as base, sync_playwright() as runtime:
        browser = runtime.chromium.launch(
            executable_path=os.environ.get("CHROMIUM_EXECUTABLE_PATH"),
            args=["--disable-webgl", "--disable-gpu", "--disable-dev-shm-usage",
                  "--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1, EXCLUDE localhost"],
        )
        try:
            check_device(browser, base)
        finally:
            browser.close()
