// Measure-only verification for the You (avatar) system pass (Nov 29, 2026).
// Drives the local sandbox at 402x874 in the patched Chromium via
// scripts/relay-local.mjs (same launch as shoot.mjs) and reports boxes,
// view states and row counts. NO screenshots.
// Usage: node scripts/probe-you.mjs [baseUrl]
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
  await page.waitForSelector(".drawer", { timeout: 20000 }).catch(() => {});
  await page.waitForTimeout(1200);

  const measure = () => {
    const box = (el) => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height), right: Math.round(r.right), bottom: Math.round(r.bottom) };
    };
    const inside = (inner, outer) =>
      inner && outer
        ? inner.x >= outer.x && inner.y >= outer.y && inner.right <= outer.right && inner.bottom <= outer.bottom
        : null;
    const q = (s) => document.querySelector(s);
    const out = {};
    out.topbarAvatar = box(q(".home-topbar .glow-avatar"));
    out.drawerBox = box(q(".drawer"));
    out.drawerAvatar = box(q(".drawer .glow-avatar"));
    out.avatarInsideSheet = inside(out.drawerAvatar, out.drawerBox);
    out.inboxInsideSheet = inside(box(q(".drawer .drawer-inbox")), out.drawerBox);
    out.tabs = [...document.querySelectorAll(".drawer .drawer-tab")].map((t) => ({
      label: t.textContent.trim(),
      on: t.classList.contains("on"),
    }));
    out.youRows = [...document.querySelectorAll(".drawer .you-row")].map((r) => r.textContent.trim());
    out.profileName = q(".drawer .you-profile-name")?.textContent ?? null;
    out.profileHandle = q(".drawer .you-profile-handle")?.textContent ?? null;
    out.hubAvatar = box(q(".overlay-header .glow-avatar"));
    out.hubHeaderBox = box(q(".overlay-header"));
    out.hubAvatarInsideHeader = inside(out.hubAvatar, out.hubHeaderBox);
    out.hubYouRows = [...document.querySelectorAll(".overlay .you-row")].length;
    out.hubTabs = [...document.querySelectorAll(".overlay .drawer-tab")].map((t) => ({
      label: t.textContent.trim(),
      on: t.classList.contains("on"),
    }));
    return out;
  };

  // 1. Home strip: avatar seated inside the sheet, none in the top bar.
  const homeStrip = await page.evaluate(measure);

  // 2. Tap the avatar: sheet raises to rest on the YOU view.
  await page.click(".drawer .glow-avatar");
  await page.waitForTimeout(900);
  const homeYou = await page.evaluate(measure);

  // 3. Back to the strip (HOME tab), then enter Placez via the strip tap.
  await page.evaluate(() => {
    const t = [...document.querySelectorAll(".drawer .drawer-tab")].find((b) => b.textContent.trim() === "HOME");
    t?.click();
  });
  await page.waitForTimeout(900);
  await page.click(".drawer-strip-btn");
  await page.waitForTimeout(1200);
  const worldRest = await page.evaluate(measure);

  // 4. World drawer: tap the avatar there too.
  await page.click(".drawer .glow-avatar");
  await page.waitForTimeout(900);
  const worldYou = await page.evaluate(measure);

  // 5. A menu row that opens a full-screen You page (Edit Profile), then close it.
  await page.evaluate(() => {
    const r = [...document.querySelectorAll(".drawer .you-row")].find((b) => b.textContent.includes("Edit Profile"));
    r?.click();
  });
  await page.waitForTimeout(700);
  const youPageOpen = await page.evaluate(() => ({
    overlayTitle: document.querySelector(".overlay .overlay-title")?.textContent ?? null,
    worldmarkHidden: (() => {
      const m = document.querySelector(".worldmark");
      return m ? getComputedStyle(m).opacity : null;
    })(),
  }));
  await page.click(".overlay .overlay-close");
  await page.waitForTimeout(500);

  // 6. Scenez hub: header avatar present and seated; tap swaps to the You view.
  await page.click(".dock-btn >> nth=0");
  await page.waitForTimeout(1000);
  const hubMain = await page.evaluate(measure);
  await page.click(".overlay-header .glow-avatar");
  await page.waitForTimeout(700);
  const hubYou = await page.evaluate(measure);

  console.log(JSON.stringify({ homeStrip, homeYou, worldRest, worldYou, youPageOpen, hubMain, hubYou, errors }, null, 1));
} finally {
  await browser.close();
  if (relay) await relay.close();
  if (relayDir) await rm(relayDir, { recursive: true, force: true });
}
