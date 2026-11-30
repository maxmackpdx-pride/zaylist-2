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
BASE = os.environ.get("PREVIEW_BASE", "/zaylist-2/")


@contextmanager
def serve():
    class Pages(SimpleHTTPRequestHandler):
        def log_message(self, *args):
            pass

    with TemporaryDirectory() as directory:
        project = Path(directory) / BASE.strip("/")
        project.parent.mkdir(parents=True, exist_ok=True)
        project.symlink_to(ARTIFACT, target_is_directory=True)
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


def check_keyboard(page):
    def traverse(scope):
        for key in (["Tab"] * 12 + ["Shift+Tab"] * 16):
            page.keyboard.press(key)
            assert scope.evaluate("scope => scope.contains(document.activeElement)"), key

    search = page.get_by_role("button", name="Search", exact=True)
    search.press("Enter")
    panel = page.get_by_role("dialog", name="Search", exact=True)
    expect(panel).to_have_attribute("aria-modal", "true")
    expect(panel.get_by_role("searchbox", name="Search Zaylist")).to_be_focused()
    assert page.locator('[aria-label="Choose a world"]').evaluate("el => !!el.closest('[inert]')")
    traverse(panel)
    page.keyboard.press("Escape")
    expect(search).to_be_focused()

    mizzed = page.get_by_role("navigation", name="Zaylist apps").get_by_role("button", name="Mizzed")
    mizzed.press("Enter")
    board = page.get_by_role("dialog", name="Mizzed", exact=True)
    expect(board.get_by_role("button", name="Close Mizzed")).to_be_focused()
    post = board.locator(".mz-open-post").first
    post.press("Enter")
    paper = page.get_by_role("dialog", name="Mizzed post", exact=True)
    expect(paper.get_by_role("button", name="Close post")).to_be_focused()
    traverse(paper)
    page.keyboard.press("Escape")
    expect(paper).to_have_count(0)
    expect(post).to_be_focused()
    page.keyboard.press("Escape")
    expect(mizzed).to_be_focused()

    scenez = page.get_by_role("navigation", name="Zaylist apps").get_by_role("button", name="Scenez")
    scenez.press("Enter")
    hub = page.get_by_role("dialog", name="Scenez", exact=True)
    hub.get_by_role("button", name="You", exact=False).press("Enter")
    row = hub.get_by_role("button", name="Settings", exact=True)
    row.press("Enter")
    settings = page.get_by_role("dialog", name="Settings", exact=True)
    expect(settings.get_by_role("button", name="Close", exact=True)).to_be_focused()
    assert hub.evaluate("el => !!el.closest('[inert]')")
    traverse(settings)
    page.keyboard.press("Escape")
    expect(row).to_be_focused()
    about_row = hub.get_by_role("button", name="About", exact=True)
    about_row.press("Enter")
    about = page.get_by_role("dialog", name="About", exact=True)
    close_about = about.get_by_role("button", name="Close About")
    expect(close_about).to_be_focused()
    # The source roadmap mounts asynchronously into its own shadow root.
    page.wait_for_function("document.querySelector('.about-roadmap-host')?.shadowRoot?.querySelector('a,button')")
    media = page.locator(".about-roadmap-host").evaluate(
        "host => [...new Set([...host.shadowRoot.querySelectorAll('img')].map(img => img.src))]"
    )
    for src in media:
        if urlsplit(src).netloc == urlsplit(page.url).netloc:
            assert urlsplit(src).path.startswith(BASE), src
            response = page.context.request.get(src)
            assert response.ok and response.headers["content-type"].startswith("image/"), src
    page.keyboard.press("Tab")
    assert page.locator(".about-roadmap-host").evaluate("host => !!host.shadowRoot.activeElement")
    page.keyboard.press("Shift+Tab")
    expect(close_about).to_be_focused()
    page.keyboard.press("Shift+Tab")
    assert about.evaluate("el => el.contains(document.activeElement)")
    page.keyboard.press("Tab")
    expect(close_about).to_be_focused()
    page.keyboard.press("Escape")
    expect(about_row).to_be_focused()
    page.keyboard.press("Escape")
    expect(scenez).to_be_focused()
    print("Mobile keyboard entry, bidirectional focus loops, nested Escape and opener restoration passed.", flush=True)


def check_shell_sizes(browser, base):
    for width, height in [(320, 568), (375, 667), (402, 874), (844, 390), (1440, 900)]:
        with browser.new_context(viewport={"width": width, "height": height}, reduced_motion="reduce") as context:
            page = context.new_page()
            page.goto(base, wait_until="domcontentloaded")
            slider = page.get_by_role("slider", name="Choose a world")
            expect(slider).to_be_visible()
            welcome = page.get_by_role("dialog", name="Welcome")
            expect(welcome.get_by_role("button", name="Dismiss welcome")).to_be_visible()
            expect(page.locator(".home").get_by_role("button")).to_have_count(1)
            page.evaluate("document.fonts.ready")
            mark = page.locator(".worldmark-home").bounding_box()
            counters = page.locator(".home-counters").bounding_box()
            dock = page.locator(".mdock").bounding_box()
            assert mark["x"] >= -1 and mark["x"] + mark["width"] <= width + 1, (width, mark)
            assert counters["y"] + counters["height"] <= dock["y"] + 1, (height, counters, dock)
            search = page.get_by_role("button", name="Search", exact=True)
            search.click()
            close = page.get_by_role("dialog", name="Search").get_by_role("button", name="Close Search")
            expect(close).to_be_visible()
            badge = page.locator(".sandbox-chip").bounding_box()
            button = close.bounding_box()
            assert badge["y"] + badge["height"] <= button["y"] or badge["x"] >= button["x"] + button["width"], (width, badge, button)
            close.click()
            slider.click(position={"x": 4, "y": 20})
            expect(page.get_by_role("region", name="PLACEZ dock")).to_have_attribute("data-detent", "rest")
    print("Home, dock and overlay control clearance passed at five viewport sizes.", flush=True)


def check_device(browser, base):
    settings = dict(viewport={"width": 402, "height": 874}, is_mobile=True,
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
    expect(page.get_by_role("slider", name="Choose a world")).to_be_visible()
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
            expect(page.get_by_role("heading", name="Notifications", exact=True)).to_be_visible()
        elif shortcut["name"] == "Events":
            board = page.locator(".drawer-scroll .bulletin-board:visible")
            expect(board).to_be_visible()
            poster = board.locator("article.poster").first
            poster.click()
            expect(page.locator(".drawer-scroll .wz-open-state:visible")).to_be_visible()
            expect(page.get_by_role("dialog")).to_have_count(0)
    print("Cold launch, five install icons, worker scope and both shortcuts passed.", flush=True)

    page.goto(base, wait_until="domcontentloaded")
    check_keyboard(page)
    for name, title in (("Scenez", "Scenez"), ("Mizzed", "Mizzed"),
                        ("Hub", "The Hub"), ("Needz", "Needz"), ("Glitz", "Glitz")):
        page.get_by_role("navigation", name="Zaylist apps").get_by_role("button", name=name, exact=True).click()
        dialog = page.get_by_role("dialog", name=title, exact=True)
        expect(dialog).to_be_visible()
        dialog.get_by_role("button", name=f"Close {title}", exact=True).click()
    slider = page.get_by_role("slider", name="Choose a world")
    for idx, world in enumerate(("PLACEZ", "AFTERZ", "OUTZIDE", "RIDEZ", "HOÜZ", "ZAYDARK")):
        if idx == 0:
            slider.click(position={"x": 7, "y": 16})
        else:
            slider.press("ArrowRight")
        expect(slider).to_have_attribute("aria-valuetext", world)
    print("Five full-screen hubs, six world stops and return paths passed.", flush=True)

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
            check_shell_sizes(browser, base)
            check_device(browser, base)
        finally:
            browser.close()
