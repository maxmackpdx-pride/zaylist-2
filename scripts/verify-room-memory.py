"""Verify room memory in the Pages demo. Requires Python Playwright and Chromium."""
import os
import sys
from playwright.sync_api import expect, sync_playwright


def drag_one_stop(page, wheel, direction):
    """Move the physical wheel one stop forward (+1) or backward (-1)."""
    bounds = wheel.bounding_box()
    x = bounds["x"] + bounds["width"] / 2
    y = bounds["y"] + bounds["height"] / 2
    page.mouse.move(x, y)
    page.mouse.down()
    page.mouse.move(x - direction * bounds["width"] * .24, y, steps=12)
    page.mouse.up()


def verify_needz_category(page, wheel, jump, stop):
    jump("Needz")
    directory = page.get_by_role("region", name="Needz resource directory")
    directory.get_by_role("combobox", name="Service area").select_option("ALL")
    directory.get_by_role("button", name="I’m not sure", exact=False).click()

    card = page.get_by_role("complementary", name="I’m not sure", exact=True)
    referrals = card.get_by_role("button", name="Referrals", exact=True)
    query = card.get_by_role("searchbox")
    referrals.click()
    query.fill("help")
    viewport = card.locator(".dropin-body")
    offset = viewport.evaluate("e => Math.min(240, e.scrollHeight - e.clientHeight)")
    assert offset > 0, "Needz needs a scrollable result list for this regression"
    viewport.evaluate("(e, offset) => e.scrollTo(0, offset)", offset)

    def expect_category():
        stop("full")
        expect(card).to_be_visible()
        expect(referrals).to_have_attribute("aria-pressed", "true")
        expect(query).to_have_value("help")
        expect(viewport).to_have_js_property("scrollTop", offset)

    expect_category()
    drag_one_stop(page, wheel, 1)
    expect(wheel).to_have_attribute("aria-valuetext", "Gigz")
    drag_one_stop(page, wheel, -1)
    expect(wheel).to_have_attribute("aria-valuetext", "Needz")
    expect_category()

    for button_name, view in [("About Zaylist", "about"), ("You — open your menu", "you")]:
        button = page.get_by_role("button", name=button_name, exact=True)
        button.click()
        expect(page.locator(".drawer-scroll")).to_have_attribute("data-scroll-view", view)
        expect(card).to_be_hidden()
        button.click()
        expect_category()

    card.get_by_role("button", name="Close I’m not sure", exact=True).click()
    expect(card).to_be_hidden()


def verify(base):
    with sync_playwright() as runner:
        browser=runner.chromium.launch(executable_path=os.getenv("CHROMIUM_EXECUTABLE_PATH"),
            args=["--use-angle=swiftshader","--enable-unsafe-swiftshader"])
        page=browser.new_page(viewport={"width":390,"height":844},is_mobile=True,has_touch=True,reduced_motion="reduce")
        errors=[]
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto(base.rstrip("/")+"/?open=placez",wait_until="domcontentloaded")
        wheel=page.get_by_role("slider",name="World wheel")
        handle=page.locator(".wdock-handle")
        sheet=page.locator(".mdock")
        scroll=page.locator(".drawer-scroll")
        rooms=page.locator(".phone")
        places=page.locator('[data-room-drawer="placez"]')
        def camera():
            frame=next(f for f in page.frames if "scene.html" in f.url)
            return frame.evaluate("() => window.__mapReleaseDiagnostics.snapshot()")
        def jump(room):
            page.get_by_role("button",name="About Zaylist",exact=True).click()
            page.get_by_role("navigation",name="Jump to a room").get_by_role("button",name=room,exact=True).click()
            expect(wheel).to_have_attribute("aria-valuetext",room)
        def wait_scroll(value):
            page.wait_for_function("v=>Math.abs(document.querySelector('.drawer-scroll').scrollTop-v)<1",arg=value,timeout=5000)
        def stop(name):
            expect(sheet).to_have_attribute("data-detent",name)
        page.get_by_role("button",name="Zoom in",exact=True).wait_for()
        original=camera()["zoom"]
        page.get_by_role("button",name="Zoom in",exact=True).click()
        page.wait_for_function("v=>document.querySelector('iframe.native-map-frame').contentWindow.__mapReleaseDiagnostics.snapshot().zoom>v+.95",arg=original)
        zoom=camera()["zoom"]
        places.get_by_role("tab",name="PLACES",exact=True).click()
        page.locator(".wdock-handle").press("ArrowUp")
        stop("tall")
        # Wait for the final 75% detent before measuring the physical list.
        page.wait_for_function("()=>document.querySelector('.mdock').getBoundingClientRect().height>=632")
        max_scroll=scroll.evaluate("e=>e.scrollHeight-e.clientHeight")
        assert max_scroll>20
        offset=min(75,max_scroll-10)
        scroll.evaluate("(e,top)=>e.scrollTo(0,top)",offset)
        wait_scroll(offset)
        wheel.press("ArrowRight")
        expect(rooms).to_have_attribute("data-world","afterz")
        for _ in range(3): handle.press("ArrowDown")
        stop("closed")
        # A finger drag from closed lifts the drawer transiently and remembers closed.
        drag_one_stop(page, wheel, -1)
        expect(rooms).to_have_attribute("data-world","placez")
        stop("tall")
        expect(places.get_by_role("tab",name="PLACES",exact=True)).to_have_attribute("aria-selected","true")
        wait_scroll(offset)
        assert abs(camera()["zoom"]-zoom)<.1
        wheel.press("ArrowRight")
        expect(rooms).to_have_attribute("data-world","afterz")
        stop("closed")
        page.get_by_role("button",name="Zoom out",exact=True).wait_for()
        night_zoom=camera()["zoom"]
        page.get_by_role("button",name="Zoom out",exact=True).click()
        page.wait_for_function("v=>document.querySelector('iframe.native-map-frame').contentWindow.__mapReleaseDiagnostics.snapshot().zoom<v-.95",arg=night_zoom)
        night_zoom=camera()["zoom"]
        jump("Glitz")
        market=page.locator('[data-room-drawer="glitz"]')
        market.locator("button").filter(has_text="Sellz").first.click()
        market.locator("summary").filter(has_text="Filters").click()
        ceiling=market.get_by_label("Maximum price in dollars")
        ceiling.fill("25")
        jump("Our Haüz")
        jump("Glitz")
        active_tab=market.locator('button[aria-selected=true], button[aria-pressed=true]').filter(has_text="Sellz")
        expect(active_tab).to_be_visible()
        expect(ceiling).to_have_value("25")
        verify_needz_category(page, wheel, jump, stop)
        jump("Placez")
        wait_scroll(offset)
        # Membership change must discard the previous session's visited drawers.
        jump("Afterz")
        page.get_by_role("button",name="Zoom in",exact=True).wait_for()
        page.wait_for_function("v=>Math.abs(document.querySelector('iframe.native-map-frame').contentWindow.__mapReleaseDiagnostics.snapshot().zoom-v)<.1",arg=night_zoom)
        if sheet.get_attribute("data-detent")=="closed": handle.press("ArrowUp")
        page.get_by_role("button",name="Sign in for Afterz",exact=False).click()
        page.get_by_role("button",name="Enter demo profile",exact=True).click()
        expect(rooms).to_have_attribute("data-world","hub")
        expect(places).to_have_count(0)
        jump("Placez")
        expect(places.get_by_role("tab",name="ALL",exact=True)).to_have_attribute("aria-selected","true")
        wait_scroll(0)
        assert not errors,errors
        browser.close()
        print("Phone wheel and Jump restore drawer and map state. Needz keeps its open category, query, filter and scroll through the wheel, About and You. New member session starts clean.")


if __name__=="__main__":
    verify(sys.argv[1])
