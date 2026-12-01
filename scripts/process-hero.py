#!/usr/bin/env python3
"""
process-hero.py — one command turns a raw hero upload into a finished
wheel hero (Phase 4 helper, migration plan Dec 1, 2026). The pipeline
is a port of the demo's helpers/hero_fix.py logic — same border ramp,
same shared line, same benchmark — generalised from its hand-measured
per-world transform table to any new upload:

  1. CROP WHITE REMNANTS: near-white border rows/columns left on a raw
     upload (a screenshot edge, a scan margin) are trimmed away.
  2. FIT, NEVER CROP THE LOGO: the artwork scales DOWN to fit the
     shared 1320x618 canvas and pads with black around it (Outzide's
     rule) — transforms only ever shrink-and-pad.
  3. BUFFER SPLIT (Tucker's ask): top buffer −50%, bottom buffer +25%
     vs the even split. A pure reposition can't do both, so the
     artwork zooms slightly to shrink the total free space: with F =
     the even-fit free height, the placed top buffer is 0.25·F and
     the bottom 0.625·F (half of F/2, and F/2 grown by a quarter).
  4. SHARED LINE: the wordmark's anchor x centres on CX=660; the
     vertical placement is the buffer split itself — the block's top
     sits at the reduced top buffer, which seats the wordmark on the
     shared line (660, 290) zone, slightly above middle. Exact
     compliance is measured by scripts/verify-heroes.py.
  5. VIGNETTE / EDGE RAMP: hero_fix.py's border ramp verbatim — a
     smooth ramp that is 0 at every file edge and 1 inside (110px
     horizontal run, 80px vertical), outer 2px forced to pure black.
     NO WHITE LINES, ever: the artwork melts into the void.
  6. Optional --feather melts a pasted-rectangle artwork's hard
     silhouette edges (hero_fix.py's ZayDark treatment).
  7. Emits banner-{name}.webp (1320x618) and banner-{name}-660.webp
     (660x309, a Lanczos downscale of the FINISHED master, so both
     renditions carry identical processing by construction).

The wordmark anchor is auto-measured (bright-component cluster, the
verify-heroes ruler); pass --anchor X Y (in raw-upload pixels) to
override, and --scale to override the fitted scale. Text height is
measured against the Afterz benchmark file and reported — the final
word is scripts/verify-heroes.py, which must pass before shipping.

USAGE:
  python3 scripts/process-hero.py RAW_UPLOAD NAME [--out DIR]
      [--anchor X Y] [--scale S] [--feather]
  Default --out: public/wheel/heroes (the demo-route asset dir).

Made-by: Muse
"""
import argparse, os, sys
import numpy as np
from PIL import Image, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DEFAULT_OUT = os.path.join(ROOT, "public", "wheel", "heroes")
W, H = 1320, 618
CX, CY = 660, 290          # the shared line: centred, slightly above middle


# --- ported from the demo's hero_fix.py (border_ramp, silhouette_feather)

def border_ramp(arr):
    """Multiply by a smooth ramp that is 0 at every file edge and
    1 inside (110px horizontal run, 80px vertical), then force the
    outer 2px to pure black."""
    h, w = arr.shape[:2]
    def ss(n, run):
        t = np.clip(np.arange(n) / run, 0, 1)
        return t * t * (3 - 2 * t)
    rx = np.minimum(ss(w, 110), ss(w, 110)[::-1])
    ry = np.minimum(ss(h, 80), ss(h, 80)[::-1])
    f = np.minimum(rx[None, :], ry[:, None])[..., None]
    out = arr * f
    out[:2, :] = 0; out[-2:, :] = 0; out[:, :2] = 0; out[:, -2:] = 0
    return out


def silhouette_feather(im):
    """Melt a pasted-rectangle artwork's hard silhouette edges."""
    a = np.asarray(im).astype(np.float32)
    lum = a.max(axis=2)
    mask = Image.fromarray((lum > 14).astype(np.uint8) * 255)
    mask = mask.filter(ImageFilter.GaussianBlur(26))
    m = np.asarray(mask).astype(np.float32) / 255.0
    f = np.clip(m * 1.5, 0, 1)[..., None]
    return Image.fromarray(np.clip(a * f, 0, 255).astype(np.uint8))


# --- new pipeline steps (the demo table, generalised) ---

def crop_white_remnants(im):
    """Trim near-white border rows/columns (mean luminance > 245) —
    the white remnants a raw upload carries at its edges."""
    a = np.asarray(im.convert("RGB")).astype(np.int32)
    lum = a.max(axis=2)
    rows = lum.mean(axis=1)
    cols = lum.mean(axis=0)
    top = 0
    while top < len(rows) and rows[top] > 245:
        top += 1
    bot = len(rows)
    while bot > top and rows[bot - 1] > 245:
        bot -= 1
    left = 0
    while left < len(cols) and cols[left] > 245:
        left += 1
    right = len(cols)
    while right > left and cols[right - 1] > 245:
        right -= 1
    if (top, bot, left, right) == (0, len(rows), 0, len(cols)):
        return im, None
    return im.crop((left, top, right, bot)), (left, top, right, bot)


def measure_wordmark(im):
    """Find the wordmark: the bright-component cluster nearest the
    image centre (the verify-heroes ruler, simplified). Returns
    (anchor_x, anchor_y, letter_h, bbox) in image pixels, or None."""
    a = np.asarray(im.convert("RGB")).astype(np.int32)
    lum = a.max(axis=2)
    try:
        from scipy import ndimage
    except ImportError:
        ys, xs = np.where(lum > 110)
        if not len(xs):
            return None
        return ((xs.min() + xs.max()) / 2, (ys.min() + ys.max()) / 2,
                float(ys.max() - ys.min()), (xs.min(), ys.min(), xs.max(), ys.max()))
    bright = lum > 110
    lab, _ = ndimage.label(ndimage.binary_dilation(bright, iterations=2))
    comps = []
    for i, sl in enumerate(ndimage.find_objects(lab)):
        if sl is None:
            continue
        h = sl[0].stop - sl[0].start - 4
        w = sl[1].stop - sl[1].start - 4
        area = int((lab[sl] == i + 1).sum())
        if 40 <= h <= 400 and w <= 500 and 100 <= area <= 60000:
            comps.append({"top": sl[0].start + 2, "bot": sl[0].stop - 3,
                          "left": sl[1].start + 2, "right": sl[1].stop - 3,
                          "h": h})
    if not comps:
        return None
    ih, iw = lum.shape
    comps.sort(key=lambda c: abs((c["top"] + c["bot"]) / 2 - ih / 2)
               + abs((c["left"] + c["right"]) / 2 - iw / 2))
    main = comps[0]
    # the wordmark line: every letter-size component sharing main's row band
    line = [c for c in comps
            if min(c["bot"], main["bot"]) - max(c["top"], main["top"])
            >= 0.45 * min(c["h"], main["h"])]
    letter_h = float(np.median([c["h"] for c in line]))
    x0 = min(c["left"] for c in line); x1 = max(c["right"] for c in line)
    y0 = min(c["top"] for c in line); y1 = max(c["bot"] for c in line)
    return ((x0 + x1) / 2, (y0 + y1) / 2, letter_h, (x0, y0, x1, y1))


def bright_band(path):
    """Bright-span measurement (the demo hero_fix.py `measure` ruler):
    (edge_max, (top, bottom)) of the >110 band."""
    im = Image.open(path).convert("RGB")
    a = np.asarray(im).astype(np.int32)
    lum = a.max(axis=2)
    frame = np.concatenate([lum[:3, :].ravel(), lum[-3:, :].ravel(),
                            lum[:, :3].ravel(), lum[:, -3:].ravel()])
    rows = (lum > 110).sum(axis=1)
    peak = rows.max()
    ys = np.where(rows > max(6, 0.15 * peak))[0]
    return int(frame.max()), (int(ys.min()), int(ys.max())) if len(ys) else None


def main():
    ap = argparse.ArgumentParser(description="Process a raw hero upload "
                                 "into a finished wheel hero.")
    ap.add_argument("raw", help="raw hero upload (any size/format PIL reads)")
    ap.add_argument("name", help="world key — outputs banner-{name}.webp")
    ap.add_argument("--out", default=DEFAULT_OUT)
    ap.add_argument("--anchor", nargs=2, type=float, metavar=("X", "Y"),
                    help="wordmark anchor in raw pixels (default: measured)")
    ap.add_argument("--scale", type=float,
                    help="override the fitted scale (raw px → canvas px)")
    ap.add_argument("--feather", action="store_true",
                    help="silhouette-feather a pasted-rectangle artwork")
    args = ap.parse_args()

    im = Image.open(args.raw).convert("RGB")
    print(f"raw: {args.raw} {im.size}")
    im, box = crop_white_remnants(im)
    if box:
        print(f"  white remnants cropped: box {box} -> {im.size}")

    m = measure_wordmark(im)
    if args.anchor:
        ax, ay = args.anchor
        letter_h = m[2] if m else None
    elif m:
        ax, ay, letter_h = m[0], m[1], m[2]
    else:
        ax, ay, letter_h = im.size[0] / 2, im.size[1] / 2, None
        print("  WARNING: no wordmark measured — anchoring on image centre")
    print(f"  wordmark anchor ({ax:.0f},{ay:.0f})"
          + (f", letters ~{letter_h:.0f}px in raw" if letter_h else ""))

    # Fit: shrink-only contain (keep as much of the logo as possible).
    fit = min(W / im.size[0], H / im.size[1], 1.0)
    content_h = (m[3][3] - m[3][1]) if m else im.size[1]
    free = H - content_h * fit          # even-split free height F
    # Buffer split: top 0.25F, bottom 0.625F -> content grows to fill
    # the remaining 0.125F (the slight zoom that makes both true).
    zoom = (H - 0.875 * free) / (content_h * fit) if content_h else 1.0
    scale = args.scale if args.scale else fit * zoom
    nw, nh = round(im.size[0] * scale), round(im.size[1] * scale)
    resized = im.resize((nw, nh), Image.LANCZOS)
    canvas = Image.new("RGB", (W, H), (0, 0, 0))
    # Placement: the wordmark block's top lands at the split top
    # buffer (0.25F instead of the even 0.5F) — that IS the buffer
    # split — and the anchor's x centres on the shared line's CX.
    top_buffer = 0.25 * free
    if m:
        paste_y = round(top_buffer - m[3][1] * scale)
    else:
        paste_y = round(top_buffer)
    paste_x = round(CX - ax * scale)
    canvas.paste(resized, (paste_x, paste_y))
    print(f"  scale {scale:.3f} (fit {fit:.3f} x buffer-split zoom {zoom:.3f}), "
          f"paste ({paste_x},{paste_y}), top buffer {top_buffer:.0f}px "
          f"(even split would be {0.5 * free:.0f}px)")

    if args.feather:
        canvas = silhouette_feather(canvas)
        print("  silhouette feather applied")
    arr = border_ramp(np.asarray(canvas).astype(np.float32))
    out = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))

    os.makedirs(args.out, exist_ok=True)
    p1 = os.path.join(args.out, f"banner-{args.name}.webp")
    p2 = os.path.join(args.out, f"banner-{args.name}-660.webp")
    out.save(p1, "WEBP", quality=92, method=6)
    out.resize((W // 2, H // 2), Image.LANCZOS).save(p2, "WEBP", quality=92, method=6)
    print(f"  wrote {p1}")
    print(f"  wrote {p2}")

    edge, band = bright_band(p1)
    print(f"  check: edges max {edge} (must be <= 2), bright span {band}")
    bench = os.path.join(DEFAULT_OUT, "banner-afterz.webp")
    if os.path.exists(bench) and os.path.abspath(bench) != os.path.abspath(p1):
        bedge, bband = bright_band(bench)
        if band and bband:
            print(f"  benchmark: afterz bright span {bband} "
                  f"({bband[1] - bband[0] + 1}px) vs this hero "
                  f"{band[1] - band[0] + 1}px — full ruling: "
                  f"scripts/verify-heroes.py")
    return 0 if edge <= 2 else 1


if __name__ == "__main__":
    sys.exit(main())
