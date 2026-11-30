// Measure-only verification for the production-restyle + counter bar pass
// (Nov 29, 2026). Drives the local sandbox at 402x874 in the patched
// Chromium via scripts/relay-local.mjs (same launch as shoot.mjs) and
// reports boxes, overlaps and computed styles. NO screenshots.
// Usage: node scripts/probe-home-restyle.mjs [baseUrl]
import { loadBrowserAuditRuntime } from "/opt/muse/assets/artifacts/scripts/browser_audit_runtime.mjs";
import { parseProxyConfig, startLocalRelay } from "./relay-local.mjs";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const base = process.argv[2] || "http://127.0.0.1:4173";
const { audit, playwright, executablePath } = await loadBrowserAuditRuntime();
let relay = null, proxyServer = null, relayDir = null;
const pc = parseProxyConfig();
if (pc && pc.username && pc.token) {
  relayDir = await mkdtemp(join(tmpdir(), "hatch-probe-relay-"));
  relay = await startLocalRelay(pc.server, pc.username, pc.token, relayDir);
  proxyServer = relay.server;
}
const browser = await playwright.chromium.launch(audit.buildLaunchOptions(executablePath, proxyServer, null, pc?.username ?? null));
try {
  const ctx = await browser.newContext({
    viewport: { width: 402, height: 874 },
    deviceScaleFactor: 2,
    isMobile: true, hasTouch: true,
    ignoreHTTPSErrors: true,
    userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`.slice(0, 200)));
  await page.goto(base + "/", { waitUntil: "domcontentloaded", timeout: 60000 });
  // Counters render after the snapshot fetch lands.
  await page.waitForSelector(".home-counters", { timeout: 20000 }).catch(() => {});
  await page.waitForTimeout(1500);

  const measureAll = () => {
    const box = (el) => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height), bottom: Math.round(r.bottom) };
    };
    const ov = (a, b) => (a && b ? Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.y, b.y)) : null);
    const q = (s) => document.querySelector(s);
    const out = {};
    out.topbar = box(q(".home-topbar"));
    out.homePill = box(q(".topbar-pill"));
    out.aboutPill = box([...document.querySelectorAll(".topbar-pill")][1]);
    out.searchBtn = box(q(".topbar-search"));
    out.avatar = box(q(".glow-avatar"));
    out.chip = box(q(".sandbox-chip"));
    out.globeWrap = box(q(".globe-wrap"));
    out.markBtn = box(q(".worldmark"));
    out.markArt = box(q(".wm-art"));
    out.beta = box(q(".globe-beta"));
    out.seam = box(q(".home-seam"));
    out.tagline = box(q(".home-tagline"));
    out.counters = box(q(".home-counters"));
    out.counterNums = [...document.querySelectorAll(".home-counter-num")].map((n) => n.textContent);
    out.counterLabels = [...document.querySelectorAll(".home-counter-label")].map((n) => n.textContent);
    out.popup = box(q(".home-popup"));
    out.pills = box(q(".home-actions"));
    out.strip = box(q(".drawer"));
    out.dock = box(q(".dock-unit"));
    out.dockBtns = [...document.querySelectorAll(".dock-btn")].map(box);
    out.thumb = box(q(".dock-thumb"));
    out.overlaps = {
      countersVsPopup: ov(out.counters, out.popup),
      countersVsPills: ov(out.counters, out.pills),
      countersVsStrip: ov(out.counters, out.strip),
      countersVsDock: ov(out.counters, out.dock),
      betaVsMarkArt: ov(out.beta, out.markArt),
      chipVsAvatar: ov(out.chip, out.avatar),
      chipVsTopbar: ov(out.chip, out.topbar),
      popupVsStrip: ov(out.popup, out.strip),
    };
    const cs = (el, props) => {
      if (!el) return null;
      const s = getComputedStyle(el);
      const o = {};
      for (const p of props) o[p] = s.getPropertyValue(p);
      return o;
    };
    const P = ["background-color", "background-image", "border-top-color", "border-top-width", "border-radius", "box-shadow", "color"];
    out.styles = {
      homePill: cs(q(".topbar-pill"), P),
      aboutPill: cs([...document.querySelectorAll(".topbar-pill")][1], P),
      search: cs(q(".topbar-search"), P),
      dockUnit: cs(q(".dock-unit"), P),
      dockBtn: cs(q(".dock-btn"), P),
      thumb: cs(q(".dock-thumb"), P),
      counterNum: cs(q(".home-counter-num"), ["color", "font-size", "font-weight", "font-family"]),
      counterLabel: cs(q(".home-counter-label"), ["color", "font-size", "letter-spacing"]),
      welcomePill: cs(q(".home-actions .btn-word"), P),
    };
    out.innerW = window.innerWidth;
    out.docSW = document.documentElement.scrollWidth;
    return out;
  };

  const open = await page.evaluate(measureAll);
  // Dismiss the welcome pop-up and let the pills settle (0.45s curve).
  await page.click(".home-popup-x");
  await page.waitForTimeout(900);
  const dismissed = await page.evaluate(measureAll);
  console.log(JSON.stringify({ open, dismissed, errors }, null, 1));
} finally {
  await browser.close();
  if (relay) await relay.close();
  if (relayDir) await rm(relayDir, { recursive: true, force: true });
}
