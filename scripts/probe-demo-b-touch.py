"""Touch-event regression probe for Demo B's measured drawer stops.
Run: python3 scripts/probe-demo-b-touch.py http://127.0.0.1:8000/b/
Uses isolated Chrome touch emulation, not a physical iPhone certification.
"""
import sys
import time
from playwright.sync_api import sync_playwright


def verify(page, url):
    page.set_default_timeout(12000)
    errors = []
    page.on('pageerror', lambda error: errors.append(error.stack))
    page.goto(url, wait_until='domcontentloaded')
    page.wait_for_function('!!(window.DrawerMotion && window.__snapTo)')
    session = page.context.new_cdp_session(page)

    def settle(expected):
        page.wait_for_function("""name => {
          const sheet=document.getElementById('sheet'), matrix=new DOMMatrix(getComputedStyle(sheet).transform);
          const rest=parseFloat(sheet.style.getPropertyValue('--sheet-rest-top'));
          const height=sheet.parentElement.clientHeight;
          const peek=height-document.getElementById('chrome').offsetHeight-document.getElementById('handle').offsetHeight;
          const destination=name==='full'?0:name==='browse'?height*.5:name==='header'?
            Math.max(0,peek-document.getElementById('heroBg').offsetHeight-parseFloat(getComputedStyle(document.getElementById('sheetScroll')).paddingTop)):peek;
          return __stageName()===name && !sheet.classList.contains('dragging') &&
            Math.abs(matrix.m42-destination)<0.01 && Math.abs(rest-destination)<0.01 &&
            Math.abs(parseFloat(sheet.style.transform.split(',')[1])-destination)<0.01;
        }""", arg=expected)

    def arrange(world, stage):
        page.evaluate("([world,stage])=>{__setWorld(world,true);__snapTo(stage);document.getElementById('sheetScroll').scrollTop=0}", [world,stage])
        settle(stage)

    def touch(kind, x=0, y=0):
        session.send('Input.dispatchTouchEvent', {'type':kind,'touchPoints': [] if kind in ['touchEnd','touchCancel'] else [{'x':x,'y':y,'id':1}]})

    def swipe(x, y, dx, dy, duration=.25):
        touch('touchStart',x,y)
        for i in range(1,13):
            time.sleep(duration/12)
            touch('touchMove',x+dx*i/12,y+dy*i/12)
        touch('touchEnd')

    def grip():
        box=page.locator('#handle').bounding_box()
        return box['x']+box['width']/2,box['y']+box['height']/2

    # A single real touchscreen pull crosses the old intermediate stops.
    arrange('placez','browse')
    x,y=grip(); swipe(x,y,0,-270); settle('full')
    x,y=grip(); swipe(x,y,0,580); settle('peek')
    x,y=grip(); swipe(x,y,0,-450); settle('full')
    print('One-swipe full open/close: passed',flush=True)

    # A deliberate slow drag can rest with the whole header above the slider.
    arrange('placez','browse')
    delta=page.evaluate("""() => {
      const s=document.getElementById('sheet'),h=document.getElementById('heroBg');
      return s.parentElement.clientHeight*.5-document.getElementById('chrome').offsetHeight-
        document.getElementById('handle').offsetHeight-h.offsetHeight-
        parseFloat(getComputedStyle(document.getElementById('sheetScroll')).paddingTop);
    }""")
    x,y=grip(); swipe(x,y,0,delta,duration=1.3); settle('header')
    gap=page.evaluate("document.getElementById('chrome').getBoundingClientRect().top-document.getElementById('heroBg').getBoundingClientRect().bottom")
    assert abs(gap)<1,gap
    for stage,inset in [('header',4),('browse',4),('full',0)]:
        page.evaluate('name=>__snapTo(name)',stage); settle(stage)
        # Sample the settled visual styling after the spring's 650ms cap.
        page.wait_for_timeout(700)
        geometry=page.evaluate("""() => {
          const s=document.getElementById('sheet'),r=s.getBoundingClientRect(),y=document.getElementById('handle').getBoundingClientRect().bottom+30;
          return {inset:parseFloat(s.style.getPropertyValue('--drawer-inset')),width:s.offsetWidth,
            appWidth:s.parentElement.clientWidth,
            gutterHitsSheet:!!document.elementFromPoint(r.left+2,y)?.closest('#sheet')};
        }""")
        assert geometry['inset']==inset,geometry
        assert geometry['width']==geometry['appWidth'],geometry
        if inset: assert not geometry['gutterHitsSheet'],geometry
    arrange('hub','browse')
    page.evaluate("__snapTo('header')"); settle('browse')
    print('Measured header stop, map gutters and headerless Hub: passed',flush=True)

    # Sections formerly locked full now obey the same touch controls.
    for world in ['mizzed','gigz','glitz']:
        arrange(world,'full')
        x,y=grip(); swipe(x,y,0,520); settle('peek')
        x,y=grip(); swipe(x,y,0,-460); settle('full')
    print('All formerly locked worlds: passed',flush=True)

    # The thin gel edge must carry vertical pulls instead of swallowing them.
    arrange('placez','browse')
    box=page.locator('#tapCatcher').bounding_box()
    swipe(box['x']+box['width']/2,box['y']+5,0,-280); settle('full')
    print('Thin top-edge pull: passed',flush=True)

    # A second pointer cannot replace the catcher’s primary gesture.
    arrange('placez','browse')
    page.evaluate("""() => {
      const c=document.getElementById('tapCatcher'),r=c.getBoundingClientRect();
      const send=(type,id,y,primary=true)=>c.dispatchEvent(new PointerEvent(type,{bubbles:true,pointerId:id,isPrimary:primary,pointerType:'touch',clientX:r.left+r.width/2,clientY:y}));
      send('pointerdown',81,r.top+5);
      send('pointermove',81,r.top-25);
      send('pointerdown',82,r.top+10,false);
      send('pointerup',82,r.top+10,false);
      send('pointermove',81,r.top-240);
      send('pointerup',81,r.top-240);
    }""")
    settle('full')
    arrange('placez','browse')
    page.evaluate("""() => {
      const c=document.getElementById('tapCatcher'),r=c.getBoundingClientRect();
      for(const [type,y] of [['pointerdown',r.top+5],['pointermove',r.top-20],['lostpointercapture',r.top-20]])
        c.dispatchEvent(new PointerEvent(type,{bubbles:true,pointerId:83,isPrimary:true,pointerType:'touch',clientX:r.left+r.width/2,clientY:y}));
    }""")
    settle('browse')
    assert page.locator('#sheet').evaluate("e=>!e.classList.contains('dragging')")
    print('Multitouch and capture-loss protection: passed',flush=True)

    # Horizontal pulls on the same strip still belong to the world wheel.
    arrange('placez','browse')
    box=page.locator('#tapCatcher').bounding_box()
    swipe(box['x']+box['width']*.8,box['y']+5,-220,0)
    page.wait_for_function("document.querySelector('.world.active').dataset.world!=='placez'")
    print('Horizontal world swipe preserved: passed',flush=True)

    # Grabbing an in-flight spring must freeze its current position, not jump.
    page.evaluate("__snapTo('peek')")
    page.wait_for_timeout(40)
    jump=page.evaluate("""() => {
      const h=document.getElementById('handle'), s=document.getElementById('sheet');
      const y=h.getBoundingClientRect().top+30;
      const before=s.getBoundingClientRect().top;
      h.dispatchEvent(new PointerEvent('pointerdown',{pointerId:77,isPrimary:true,clientY:y,bubbles:true}));
      const after=s.getBoundingClientRect().top;
      h.dispatchEvent(new PointerEvent('pointercancel',{pointerId:77,isPrimary:true,bubbles:true}));
      return Math.abs(after-before);
    }""")
    assert jump<1,jump
    print('Interrupted settle continuity: passed',flush=True)

    # Cancelled gestures settle close to the release, never using a stale flick.
    arrange('placez','browse')
    x,y=grip(); touch('touchStart',x,y); touch('touchMove',x,y-25); touch('touchCancel'); settle('browse')

    # Native content scrolling at full must not change the drawer's stop.
    arrange('placez','full')
    swipe(195,380,0,-180)
    page.wait_for_function("document.getElementById('sheetScroll').scrollTop>20")
    assert page.evaluate('__stageName()')=='full'
    # Keep scrolling back toward the start. Merely arriving there is not a close.
    page.evaluate("document.getElementById('sheetScroll').scrollTop=80")
    swipe(195,400,0,180)
    assert page.evaluate('__stageName()')=='full'
    print('Native content scrolling without auto-snap: passed',flush=True)

    # A fresh vertical gesture on noninteractive content at the top takes the drawer.
    arrange('placez','full')
    # Pick a visible text node rather than a form/button or a horizontal rail.
    point=page.evaluate("""() => {
      const sc=document.getElementById('sheetScroll');
      for(const node of sc.querySelectorAll('p,h1,h2,h3')){
        const r=node.getBoundingClientRect();
        if(r.height>0&&r.top>70&&r.bottom<innerHeight-100&&!node.closest('button,a'))
          return {x:r.left+r.width/2,y:r.top+r.height/2};
      }
    }""")
    assert point
    swipe(point['x'],point['y'],0,350); settle('peek')
    print('Content-top pull handoff: passed',flush=True)

    # Rotation/viewport changes retain the same physical stop and valid viewport.
    page.set_viewport_size({'width':844,'height':390})
    settle('peek')
    handle=page.locator('#handle').bounding_box()
    assert 0<=handle['y']<390,handle
    page.emulate_media(reduced_motion='reduce')
    page.evaluate("__snapTo('full')")
    settle('full')
    assert not errors,errors
    print('Cancellation, resize, reduced motion and console: passed',flush=True)


if __name__=='__main__':
    with sync_playwright() as p:
        browser=p.chromium.launch(channel='chrome',headless=True)
        try:
            context=browser.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True)
            page=context.new_page()
            try:
                verify(page,sys.argv[1])
            except Exception:
                print(page.evaluate("({stage:window.__stageName?.(),style:document.getElementById('sheet')?.getAttribute('style'),cls:document.getElementById('sheet')?.className,matrix:getComputedStyle(document.getElementById('sheet')).transform,app:document.getElementById('sheet').parentElement.clientHeight,chrome:document.getElementById('chrome').offsetHeight,handle:document.getElementById('handle').offsetHeight})"),flush=True)
                raise
        finally:
            browser.close()
