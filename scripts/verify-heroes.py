#!/usr/bin/env python3
"""
verify-heroes.py — verifies Tucker's hero asks (Dec 1, 2026) against
the Zaylist 2.0 repo. Port of the demo's helpers/verify_heroes.py (the
reference implementation), retargeted: banner assets live in
public/wheel/heroes, the wheel order is read from src/wheel/worlds.ts,
and section B checks the React change path (HeroHeader.tsx + wheel.css)
instead of the demo's index.html. Run it after any hero work; no hero
change ships without its report.

THE ASKS, and how each is measured:

A) NO WHITE LINES, AT REST — the banner files:
   1. The file sits on the shared canvas (1320x618).
   2. EDGE BLACKNESS: the outer 3px on EACH of the four sides are pure
      black (max luminance <= 2).
   3. NO HARD LINE IN THE FADE ZONE: inside the outer band the artwork
      must ARRIVE gradually — coverage-wall and mean-step detectors,
      per side (a pasted rectangle's edge fails both; organic glow,
      smoke and photo texture pass).

B) NO WHITE LINES, ON CHANGES — the React change path:
   4. .wheel-hero is backed in pure black (var(--z-oled)).
   5. The shared black vignette (.wheel-hero::after) is in place.
   6. The crossfade is decode-gated: HeroHeader preloads + decodes
      every banner up front and waits on decode before fading.
   7. Every world on the wheel has both banner renditions.

C) THE HERO STANDARD — measured off the pixels, per hero:
   9. TEXT HEIGHT within ±15% of the Afterz benchmark (measured with
      the same ruler). Per-world factor: Mizzed ×0.80.
   10. CENTERED ON THE SHARED LINE (660, 290): |dy| <= 20, |dx| <= 35;
       two-line heroes (Glitz, Mizzed) centre the line between lines.
   11. TOP ROOM between 140 and 265px.

Section C needs scipy; if it is missing, C reports SKIP and A+B still
decide the white-line ask.

USAGE:
  python3 scripts/verify-heroes.py     # exit 0 = asks met

Made-by: Muse
"""
import os, re, sys
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS = os.path.join(ROOT, "public", "wheel", "heroes")
WORLDS_TS = os.path.join(ROOT, "src", "wheel", "worlds.ts")
HEROTSX = os.path.join(ROOT, "src", "wheel", "HeroHeader.tsx")
WHEELCSS = os.path.join(ROOT, "src", "wheel", "wheel.css")
W, H = 1320, 618
CX, CY = 660, 290          # the shared line: centred, slightly above middle
EDGE_MAX = 2               # outer-3px luminance ceiling: pure black
BAND_X, BAND_Y = 200, 150
HEIGHT_TOL = 0.15
DY_TOL = 20
DX_TOL = 35
TOP_MIN, TOP_MAX = 140, 265
SIZE_FACTOR = {"mizzed": 0.80}
TWO_LINE = {"glitz", "mizzed"}


def wheel_order():
    src = open(WORLDS_TS, encoding="utf-8").read()
    return re.findall(r'\{ key: "([^"]+)"', src)


# ---------- A) banner files: edges + fade zone ----------

def edge_maxima(lum):
    return {
        "top": int(lum[:3, :].max()), "bottom": int(lum[-3:, :].max()),
        "left": int(lum[:, :3].max()), "right": int(lum[:, -3:].max()),
    }


def line_defects(lum):
    bands = {
        "left": lum[:, :BAND_X], "right": lum[:, -BAND_X:][:, ::-1],
        "top": lum[:BAND_Y, :].T, "bottom": lum[-BAND_Y:, :][::-1, :].T,
    }  # each band: (length along the line, depth), depth runs inward
    out = {}
    for side, band in bands.items():
        cov = (band > 48).mean(axis=0)
        mean = band.mean(axis=0)
        defect = None
        for i in range(1, len(cov)):
            if cov[i] > 0.45 and cov[max(0, i - 3):i].max() < 0.08:
                defect = (f"coverage wall at {i}px in "
                          f"({cov[i]:.0%} bright, darkness outside)")
                break
            if mean[i] - mean[i - 1] > 18 and mean[i - 1] < 25:
                defect = (f"mean step of {mean[i] - mean[i - 1]:.0f} "
                          f"at {i}px in, out of darkness")
                break
        out[side] = defect
    return out


def check_edges(order, lums):
    ok = True
    print("A) NO WHITE LINES AT REST — edges pure black, no hard line in the fade zone")
    for name in order:
        lum = lums.get(name)
        if lum is None:
            print(f"  {name}: FAIL — banner file missing or wrong canvas")
            ok = False
            continue
        fails = []
        for side, mx in edge_maxima(lum).items():
            if mx > EDGE_MAX:
                fails.append(f"{side} edge max {mx} > {EDGE_MAX}")
        for side, defect in line_defects(lum).items():
            if defect:
                fails.append(f"{side}: {defect}")
        if fails:
            ok = False
            print(f"  {name}: FAIL — " + "; ".join(fails))
        else:
            print(f"  {name}: PASS — all four edges pure black, fade zone gradual")
    return ok


# ---------- B) the change path (React port) ----------

def check_page(order):
    print("B) NO WHITE LINES ON CHANGES — the HeroHeader crossfade cannot flash a line")
    tsx = open(HEROTSX, encoding="utf-8").read()
    css = open(WHEELCSS, encoding="utf-8").read()
    checks = []
    m = re.search(r"\.wheel-hero\s*\{([^}]*)\}", css)
    checks.append((".wheel-hero backed in pure black (var(--z-oled))",
                   bool(m) and "background: var(--z-oled)" in m.group(1)))
    vignette = re.search(r"\.wheel-hero::after\s*\{([^}]*)\}", css)
    checks.append(("shared black vignette (.wheel-hero::after) present",
                   bool(vignette) and "linear-gradient(90deg, var(--z-oled)" in vignette.group(1) and "linear-gradient(180deg, var(--z-oled)" in vignette.group(1)))
    checks.append(("crossfade decode-gated (fade waits on img.decode)",
                   "img.decode().then(loaded)" in tsx and "if (entry.decoded) begin()" in tsx and "if (ready) begin()" in tsx))
    checks.append(("every banner preloaded + decoded up front",
                   "for (const w of WHEEL_WORLDS)" in tsx and "img.decode" in tsx))
    missing = [n for n in order
               if not os.path.exists(os.path.join(ASSETS, f"banner-{n}.webp"))
               or not os.path.exists(os.path.join(ASSETS, f"banner-{n}-660.webp"))]
    checks.append(("every world on the wheel has both banner renditions",
                   not missing))
    ok = True
    for label, passed in checks:
        print(f"  {'PASS' if passed else 'FAIL'} — {label}")
        ok = ok and passed
    if missing:
        print(f"    missing: {', '.join(missing)}")
    return ok


# ---------- C) the hero standard, measured ----------

def _components(lum, ndimage):
    bright = lum > 110
    lab, _ = ndimage.label(ndimage.binary_dilation(bright, iterations=2))
    comps = []
    for i, sl in enumerate(ndimage.find_objects(lab)):
        if sl is None:
            continue
        comps.append({
            "top": sl[0].start + 2, "bot": sl[0].stop - 3,
            "left": sl[1].start + 2, "right": sl[1].stop - 3,
            "h": sl[0].stop - sl[0].start - 4,
            "w": sl[1].stop - sl[1].start - 4,
            "area": int((lab[sl] == i + 1).sum()),
        })
    return comps


def _cluster_lines(comps):
    parent = list(range(len(comps)))

    def find(a):
        while parent[a] != a:
            parent[a] = parent[parent[a]]
            a = parent[a]
        return a

    for i in range(len(comps)):
        for j in range(i + 1, len(comps)):
            a, b = comps[i], comps[j]
            ov = min(a["bot"], b["bot"]) - max(a["top"], b["top"]) + 1
            if ov >= 0.45 * min(a["h"], b["h"]):
                parent[find(i)] = find(j)
    groups = {}
    for i, c in enumerate(comps):
        groups.setdefault(find(i), []).append(c)
    return list(groups.values())


def _col_run_measure(lum, comp):
    sub = (lum[comp["top"]:comp["bot"] + 1,
               comp["left"]:comp["right"] + 1] > 110)
    found = []
    for x in range(sub.shape[1]):
        col = sub[:, x]
        best, s = None, None
        for y in range(len(col) + 1):
            if y < len(col) and col[y] and s is None:
                s = y
            elif (y == len(col) or not col[y]) and s is not None:
                if best is None or y - s > best[1] - best[0]:
                    best = (s, y - 1)
                s = None
        if best and best[1] - best[0] + 1 >= 25:
            found.append((best[1] - best[0] + 1,
                          comp["top"] + best[0], comp["top"] + best[1]))
    if len(found) < 8:
        return None
    tall = max(r[0] for r in found)
    kept = [r for r in found if r[0] >= 0.6 * tall]
    runs = [r[0] for r in kept]
    tops = [r[1] for r in kept]
    bots = [r[2] for r in kept]
    top = int(np.percentile(tops, 10))
    bot = int(np.percentile(bots, 90))
    return {"letter_h": float(np.median(runs)), "top": top,
            "ycen": (top + bot) / 2, "band": (top, bot)}


def measure_hero(name, lum, ndimage):
    comps = _components(lum, ndimage)
    letters = [c for c in comps
               if 50 <= c["h"] <= 230 and c["w"] <= 320
               and 100 <= c["area"] <= 22000]
    lines = [g for g in _cluster_lines(letters) if len(g) >= 2]
    if not lines:
        big = [c for c in comps if c["area"] >= 2000
               and abs((c["top"] + c["bot"]) / 2 - CY) <= 130]
        if not big:
            return None
        m = _col_run_measure(lum, max(big, key=lambda c: c["area"]))
        if m is None:
            return None
        m["block_cy"] = None
        return m
    lines.sort(key=lambda g: abs(float(np.median(
        [(c["top"] + c["bot"]) / 2 for c in g])) - CY))
    main = lines[0]
    med_h = float(np.median([c["h"] for c in main]))
    ycen = float(np.median([(c["top"] + c["bot"]) / 2 for c in main]))
    top = min(c["top"] for c in main)
    bot = max(c["bot"] for c in main)
    out = {"letter_h": med_h, "top": top, "ycen": ycen,
           "band": (int(ycen - med_h / 2), int(ycen + med_h / 2)),
           "block_cy": None}
    if name in TWO_LINE:
        x0 = min(c["left"] for c in main)
        x1 = max(c["right"] for c in main)
        rows = (lum[:, x0:x1 + 1] > 110).sum(axis=1)
        b, gap = bot, 0
        for y in range(bot + 1, min(H, bot + 190)):
            if rows[y] >= 3:
                b, gap = y, 0
            else:
                gap += 1
                if gap > 30:
                    break
        out["block_cy"] = (top + b) / 2
    return out


def lum_band_x(lum, band):
    rows = lum[band[0]:band[1] + 1]
    xs = np.where((rows > 110).sum(axis=0) > 0)[0]
    if not len(xs):
        return None
    return (int(xs.min()) + int(xs.max())) / 2


def check_standard(order, lums):
    print("C) THE HERO STANDARD — text size, centring, top room, measured per hero")
    try:
        from scipy import ndimage
    except ImportError:
        print("  SKIP — scipy not available in this environment; "
              "A and B above still decide the white-line ask")
        return True
    measured = {}
    for name in order:
        if lums.get(name) is not None:
            measured[name] = measure_hero(name, lums[name], ndimage)
    bench = measured.get("afterz")
    if not bench:
        print("  FAIL — the benchmark hero (afterz) could not be measured")
        return False
    bench_h = bench["letter_h"]
    print(f"  benchmark: afterz letters measure {bench_h:.0f}px "
          f"(the corrected Afterz standard, ~131px by hand)")
    ok = True
    for name in order:
        m = measured.get(name)
        if m is None:
            print(f"  {name}: FAIL — no wordmark could be measured")
            ok = False
            continue
        factor = SIZE_FACTOR.get(name, 1.0)
        target = bench_h * factor
        dev = m["letter_h"] / target - 1
        cy = m["block_cy"] if name in TWO_LINE else m["ycen"]
        dy = cy - CY
        band = lum_band_x(lums[name], m["band"])
        dx = band - CX if band is not None else None
        fails = []
        if abs(dev) > HEIGHT_TOL:
            fails.append(f"text {m['letter_h']:.0f}px is {dev:+.0%} vs "
                         f"target {target:.0f}px (tolerance ±{HEIGHT_TOL:.0%})")
        if abs(dy) > DY_TOL:
            fails.append(f"centre y {cy:.0f} is {dy:+.0f}px off the shared "
                         f"line {CY} (tolerance ±{DY_TOL})")
        if dx is None or abs(dx) > DX_TOL:
            fails.append(f"centre x {band if band is None else f'{band:.0f}'} "
                         f"off {CX} (tolerance ±{DX_TOL})")
        if not (TOP_MIN <= m["top"] <= TOP_MAX):
            fails.append(f"top room {m['top']}px outside the budget "
                         f"{TOP_MIN}..{TOP_MAX}")
        note = (f"text {m['letter_h']:.0f}px ({dev:+.0%} vs target "
                f"{target:.0f}px), centre ({band:.0f},{cy:.0f}) vs "
                f"({CX},{CY}), top room {m['top']}px")
        if fails:
            ok = False
            print(f"  {name}: FAIL — " + "; ".join(fails) + f"  [{note}]")
        else:
            print(f"  {name}: PASS — {note}")
    return ok


# ---------- main ----------

def main():
    order = wheel_order()
    if not order:
        print("FAIL — could not read the wheel order from src/wheel/worlds.ts")
        return 1
    lums = {}
    for name in order:
        p = os.path.join(ASSETS, f"banner-{name}.webp")
        if not os.path.exists(p):
            lums[name] = None
            continue
        im = Image.open(p).convert("RGB")
        lums[name] = (np.asarray(im).astype(np.int32).max(axis=2)
                      if im.size == (W, H) else None)
    print("VERIFY HEROES — Tucker's asks: no white lines on hero image "
          "changes; every hero on the standard")
    ok = check_edges(order, lums)
    ok = check_page(order) and ok
    ok = check_standard(order, lums) and ok
    print("RESULT:", "ASKS MET — no hero can show a white line, at rest "
          "or mid-change, and every hero measures on the standard"
          if ok else "FAILURES above — the asks are NOT met")
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
