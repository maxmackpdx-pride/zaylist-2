"""Check the pinned map runtime in Chromium at a built Zaylist Pages URL."""
import hashlib
import json
import os
import sys
from urllib.request import urlopen

from playwright.sync_api import expect, sync_playwright


def check(base):
    release = base + "map-assets/v1.0.40-363fb5f/"
    meta = json.load(urlopen(release + "release.json"))
    assert meta["commit"] == "363fb5fd1219fc841125f27647420b4cff74ec57"
    assert meta["hostContract"] == "zaylist-map-host/v1"
    assert meta["mapSha256"] == hashlib.sha256(urlopen(release + "map.js").read()).hexdigest()
    with sync_playwright() as runner:
        browser = runner.chromium.launch(executable_path=os.environ.get("CHROMIUM_EXECUTABLE_PATH"),
            args=["--use-angle=swiftshader", "--enable-unsafe-swiftshader"])
        phone = browser.new_context(viewport={"width":390,"height":844}, is_mobile=True,
                                   has_touch=True, reduced_motion="reduce")
        page = phone.new_page()
        errors, missing = [], []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("response", lambda response: missing.append(response.url) if
                response.url.startswith(base) and response.status >= 400 else None)

        def enter(room, native):
            page.goto(base + "?open=" + room, wait_until="domcontentloaded")
            frame = page.frame_locator(".native-map-frame")
            expect(frame.locator('[data-zaylist-native-map="' + native + '"]')).to_be_visible(timeout=20000)
            expect(page.get_by_role("button", name="Zoom in", exact=True)).to_be_visible(timeout=20000)
            child = next(f for f in page.frames if "scene.html" in f.url)
            check = child.evaluate("""() => ({...window.__mapReleaseDiagnostics.snapshot(),
                records:window.zaylistMapHost.read().items.length})""")
            assert check["engine"] == "6.16.0" and check["instances"] == 1, check
            return frame, check

        place, _ = enter("placez", "mapz")
        place.locator('[data-entity-id="place-4"]').first.click()
        expect(page.get_by_role("heading", name="Badlands", exact=True).first).to_be_visible()
        page.locator(".dropin-head button").click()
        expect(page.locator(".dropin-host")).to_have_count(0)
        handle = page.locator(".wdock-handle")
        for _ in range(4):
            handle.press("ArrowDown")
        expect(page.locator(".mdock")).to_have_attribute("data-detent", "closed")
        page.wait_for_function("""() => {
          const frame=document.querySelector('.native-map-frame').getBoundingClientRect();
          const desk=document.querySelector('.mdock').getBoundingClientRect();
          return frame.width===390 && Math.abs(frame.bottom-desk.top)<4 && frame.height>660;
        }""")
        for room, mode in (("outzide","outzide"), ("afterz","afterz"), ("zaydark","zaydark"),
                           ("houz","houz"), ("gigz","mapz"), ("ridez","mapz"), ("glitz","mapz")):
            frame, view = enter(room, mode)
            if room in {"afterz","zaydark","glitz"}:
                assert view["records"] == 0
                expect(frame.locator(".social-marker, .fiction-label, [data-entity-id]")).to_have_count(0)
            if room == "houz":
                expect(frame.locator(".houz-seeker").first).to_be_visible()
        # Keep the artifact online while forcing both third-party vector providers offline.
        phone.route("https://**/*", lambda route: route.continue_() if
                    route.request.url.startswith(base) else route.abort())
        place, _ = enter("placez", "mapz")
        child = next(f for f in page.frames if "scene.html" in f.url)
        assert child.evaluate("Object.keys(window.zaylistMapHost.read().provider.style.sources)") == ["portland"]
        expect(place.locator('[data-entity-id="place-4"]').first).to_be_visible()
        assert not errors and not missing, {"errors":errors,"missing":missing}
        browser.close()
    print("Pinned engine, phone detents, real pin selection, private empty maps, Haüz seekers and saved Portland map passed.")


if __name__ == "__main__":
    check(sys.argv[1].rstrip("/") + "/")
