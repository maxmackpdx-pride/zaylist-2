"""Verify a running local preview with WebGL while both basemap providers are offline.

Usage: python scripts/verify-map-outage.py http://127.0.0.1:4173/zaylist-2/
Set CHROMIUM_EXECUTABLE_PATH to use an installed Chromium binary.
"""

import argparse
import os
from urllib.parse import urlsplit

from playwright.sync_api import expect, sync_playwright


def check(url):
    origin = urlsplit(url)
    if origin.hostname not in ("127.0.0.1", "localhost", "::1"):
        raise ValueError("Pass a local preview URL.")

    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(
            executable_path=os.environ.get("CHROMIUM_EXECUTABLE_PATH"),
            args=["--enable-webgl", "--ignore-gpu-blocklist", "--use-gl=angle",
                  "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
        )
        context = browser.new_context(viewport={"width": 402, "height": 874}, service_workers="block")
        # Read the completed map frame. The production WebGL context normally
        # discards it after presentation.
        context.add_init_script("""
            const getContext = HTMLCanvasElement.prototype.getContext;
            HTMLCanvasElement.prototype.getContext = function(kind, options, ...args) {
                if (kind === "webgl" || kind === "webgl2") {
                    options = { ...options, preserveDrawingBuffer: true };
                }
                return getContext.call(this, kind, options, ...args);
            };
        """)
        blocked = set()

        def disconnect_external(route):
            request = urlsplit(route.request.url)
            if request.netloc == origin.netloc or request.scheme not in ("http", "https"):
                return route.continue_()
            blocked.add(request.hostname)
            return route.abort()

        context.route("**/*", disconnect_external)
        page = context.new_page()
        page.goto(url, wait_until="domcontentloaded")
        with page.expect_response(lambda r: r.url.endswith("/mapz-offline/portland.geojson"), timeout=45000) as result:
            page.get_by_role("slider", name="Choose a world").press("Home")
        assert result.value.status == 200
        expect(page.get_by_role("button", name="Retry online")).to_be_visible(timeout=45000)
        expect(page.get_by_text("Limited Portland map", exact=False)).to_be_visible()
        assert {"tiles.openfreemap.org", "basemaps.cartocdn.com"} <= blocked
        assert page.locator(".map-pin").count() > 0

        # A successful source response and a fired MapLibre 'load' event alone
        # cannot prove that geography reached the framebuffer.
        layers = page.locator("canvas.maplibregl-canvas").first.evaluate("""async canvas => {
            await new Promise(requestAnimationFrame);
            const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
            const pixels = new Uint8Array(gl.drawingBufferWidth * gl.drawingBufferHeight * 4);
            gl.readPixels(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
            const counts = {ground: 0, water: 0, street: 0};
            for (let i = 0; i < pixels.length; i += 4) {
                const color = (pixels[i] << 16) | (pixels[i+1] << 8) | pixels[i+2];
                if (color === 0x14181d) counts.ground++;
                if (color === 0x285267) counts.water++;
                if (color === 0x535c69) counts.street++;
            }
            return counts;
        }""")
        assert all(count > 100 for count in layers.values()), layers
        print("Placez opened with both providers blocked. Bundled map pixels:", layers)
        browser.close()


if __name__ == "__main__":
    arguments = argparse.ArgumentParser(description=__doc__)
    arguments.add_argument("url")
    check(arguments.parse_args().url)
