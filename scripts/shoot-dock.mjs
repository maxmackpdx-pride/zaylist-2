// Interaction probe for the unified map dock (Map Dock package
// integration). Drives the real app at 402x874 in the patched Chromium:
// walks the dock through its positions (drag + tap + keyboard), switches
// worlds on the rail, opens an app, opens notifications, and opens an
// event card at the full detent. Screenshots every state.
// Usage: node scripts/shoot-dock.mjs [baseUrl] [outDir]
import { loadBrowserAuditRuntime } from "/opt/muse/assets/artifacts/scripts/browser_audit_runtime.mjs";
import { parseProxyConfig, startLocalRelay } from "./relay-local.mjs";
import { mkdirSync } from "node:fs";
import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const base = process.argv[2] || "http://127.0.0.1:4173";
const outDir = process.argv[3] || "/home/hatch/workspace/new-zaylist-build/screenshots/dock";
mkdirSync(outDir, { recursive: true });

const { audit, playwright, executablePath } = await loadBrowserAuditRuntime();
let relay = null, proxyServer = null;
const pc = parseProxyConfig();
if (pc && pc.username && pc.token) {
  const relayDir = await mkdtemp(join(tmpdir(), "hatch-probe-relay-"));
  relay = await startLocalRelay(pc.server, pc.username, pc.token, relayDir);
  proxyServer = relay.server;
}
const browser = await playwright.chromium.launch(audit.buildLaunchOptions(executablePath, proxyServer, null, pc?.username ?? null));
const report = { steps: [], errors: [] };

try {
  const ctx = await browser.newContext({
    viewport: { width: 402, height: 874 },
    deviceScaleFactor: 2,
    isMobile: true, hasTouch: true,
    ignoreHTTPSErrors: true,
    userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
  });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => report.errors.push(`pageerror: ${e.message}`.slice(0, 220)));
  page.on("console", (m) => { if (m.type() === "error") report.errors.push(`console: ${m.text()}`.slice(0, 220)); });

  const shot = async (name) => { await page.screenshot({ path: join(outDir, name) }); report.steps.push(`shot ${name}`); };
  const step = async (name, fn) => {
    try { await fn(); report.steps.push(`OK ${name}`); }
    catch (e) { report.steps.push(`FAIL ${name}: ${String(e).slice(0, 200)}`); }
  };
  const dockState = async (label) => {
    const s = await page.evaluate(() => {
      const dock = document.querySelector(".mdock");
      const canvas = document.querySelector(".mdock-optics");
      const r = dock?.getBoundingClientRect();
      return {
        detent: dock?.getAttribute("data-detent"),
        optics: dock?.getAttribute("data-optics") || null,
        height: r ? Math.round(r.height) : null,
        top: r ? Math.round(r.top) : null,
        lensReady: canvas?.getAttribute("data-ready") || null,
        lensRenderer: canvas?.getAttribute("data-renderer") || null,
        badge: document.querySelector(".mdock-count")?.textContent ?? null,
        worldLabel: document.querySelector(".mdock-world-label")?.textContent ?? null,
        worldLabelOn: document.querySelector(".mdock-world-label")?.hasAttribute("data-visible") ?? false,
        seamMask: (() => { const el = document.querySelector(".mdock-seam"); return el ? getComputedStyle(el).maskImage.slice(0, 40) : null; })(),
      };
    });
    report.steps.push(`${label}: ${JSON.stringify(s)}`);
    return s;
  };
  const handleCenter = async () => {
    const b = await page.locator(".mdock-handle").boundingBox();
    return { x: b.x + b.width / 2, y: b.y + b.height / 2 };
  };
  const dragHandle = async (dy) => {
    const c = await handleCenter();
    await page.mouse.move(c.x, c.y);
    await page.mouse.down();
    await page.mouse.move(c.x, c.y + dy, { steps: 12 });
    await page.mouse.up();
    await page.waitForTimeout(600);
  };

  await page.goto(base + "/", { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(4500);
  await dockState("home start");
  await shot("d01-home-apps.png");

  await step("drag handle down -> tucked", async () => {
    await dragHandle(90);
    const s = await dockState("after drag down");
    if (s.detent !== "peek") throw new Error(`expected peek, got ${s.detent}`);
  });
  await shot("d02-tucked.png");

  await step("tap handle -> apps", async () => {
    await page.locator(".mdock-handle").click();
    await page.waitForTimeout(600);
    const s = await dockState("after tap");
    if (s.detent !== "apps") throw new Error(`expected apps, got ${s.detent}`);
  });

  await step("tap handle -> drawer open", async () => {
    await page.locator(".mdock-handle").click();
    await page.waitForTimeout(600);
    const s = await dockState("after 2nd tap");
    if (s.detent !== "rest") throw new Error(`expected rest, got ${s.detent}`);
  });
  await shot("d03-home-open.png");

  await step("keyboard: handle ArrowDown x2 -> tucked, ArrowUp -> apps", async () => {
    await page.locator(".mdock-handle").focus();
    await page.keyboard.press("ArrowDown");
    await page.waitForTimeout(750);
    await page.keyboard.press("ArrowDown");
    await page.waitForTimeout(750);
    let s = await dockState("after 2x ArrowDown");
    if (s.detent !== "peek") throw new Error(`expected peek, got ${s.detent}`);
    await page.keyboard.press("ArrowUp");
    await page.waitForTimeout(750);
    s = await dockState("after ArrowUp");
    if (s.detent !== "apps") throw new Error(`expected apps, got ${s.detent}`);
  });

  await step("world slider -> placez (drawer open, lens live)", async () => {
    await page.getByRole("slider", { name: "Choose a world" }).press("Home");
    await page.waitForTimeout(4000);
    const s = await dockState("placez");
    if (s.detent !== "rest") throw new Error(`expected rest, got ${s.detent}`);
  });
  await shot("d04-placez-open.png");

  await step("rail tap at Houz stop -> houz + label", async () => {
    const box = await page.locator(".dock-rail").boundingBox();
    await page.mouse.click(box.x + box.width * (4 / 5), box.y + box.height / 2);
    await page.waitForTimeout(300);
    const s = await dockState("after rail tap");
    report.steps.push(`label check: text=${s.worldLabel} on=${s.worldLabelOn}`);
    await page.waitForTimeout(1600);
  });
  await shot("d05-houz.png");

  await step("rail keyboard houz -> outzide", async () => {
    const slider = page.getByRole("slider", { name: /choose a world/i });
    await slider.focus();
    await page.keyboard.press("ArrowLeft");
    await page.waitForTimeout(250);
    await page.keyboard.press("ArrowLeft");
    await page.waitForTimeout(1800);
  });
  await dockState("outzide");
  await shot("d06-outzide.png");

  await step("open Needz app -> hub overlay", async () => {
    await page.getByRole("button", { name: "Needz", exact: true }).click();
    await page.waitForTimeout(1200);
    const t = await page.locator(".overlay-title").first().textContent().catch(() => null);
    report.steps.push(`overlay title: ${t}`);
    if (!t) throw new Error("no overlay opened");
  });
  await shot("d07-needz-hub.png");

  await step("close hub, bell -> notifications, badge clears", async () => {
    await page.locator(".overlay-close").first().click();
    await page.waitForTimeout(800);
    await page.getByRole("button", { name: /notifications/i }).first().click();
    await page.waitForTimeout(800);
    const s = await dockState("notifications");
    if (s.badge !== null) throw new Error(`badge should be cleared, got ${s.badge}`);
    const tab = await page.locator(".drawer-hero h2").textContent();
    report.steps.push(`active tab: ${tab}`);
  });
  await shot("d08-notifications.png");

  await step("back to world tab, open first event -> full detent", async () => {
    await page.getByRole("button", {name:"Back to drawer"}).click();
    await page.waitForTimeout(600);
    // Events live in Placez: step the rail from Outzide (idx 2) to Placez.
    const slider = page.getByRole("slider", { name: /choose a world/i });
    await slider.focus();
    await page.keyboard.press("ArrowLeft");
    await page.waitForTimeout(250);
    await page.keyboard.press("ArrowLeft");
    await page.waitForTimeout(1500);
    await page.locator(".wz-event-head").first().click();
    await page.waitForTimeout(1400);
    const s = await dockState("event open");
    if (s.detent !== "full") throw new Error(`expected full, got ${s.detent}`);
  });
  await shot("d09-event-full.png");

  await step("close event -> rest", async () => {
    await page.getByRole("button", { name: /close event/i }).click();
    await page.waitForTimeout(900);
    const s = await dockState("event closed");
    if (s.detent !== "rest") throw new Error(`expected rest, got ${s.detent}`);
  });

  await step("avatar -> YOU view", async () => {
    await page.getByRole("button", { name: /you — open your menu/i }).click();
    await page.waitForTimeout(800);
    const tab = await page.locator(".drawer-hero h2").textContent();
    report.steps.push(`active tab: ${tab}`);
  });
  await shot("d10-you.png");
} finally {
  console.log(JSON.stringify(report, null, 2));
  await browser.close().catch(() => {});
}
