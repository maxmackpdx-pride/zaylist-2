// Interaction probe for the new Zaylist sandbox build.
// Drives the real app at 402x874 in the patched Chromium and screenshots
// the key states. Usage: node scripts/shoot.mjs [baseUrl] [outDir]
import { loadBrowserAuditRuntime } from "/opt/muse/assets/artifacts/scripts/browser_audit_runtime.mjs";
import { parseProxyConfig, startLocalRelay } from "./relay-local.mjs";
import { mkdirSync } from "node:fs";
import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const base = process.argv[2] || "http://127.0.0.1:4173";
const outDir = process.argv[3] || "/home/hatch/workspace/new-zaylist-build/screenshots";
mkdirSync(outDir, { recursive: true });

// The sandboxed Chromium has no direct network: all egress goes through a
// unix-socket proxy. scripts/relay-local.mjs chains the VM egress proxy for
// remote hosts (map tiles) but connects to the local app directly.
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
    // The egress proxy's TLS interception is not trusted by the sandboxed
    // Chromium; tile hosts need this in the probe only (real devices are fine).
    ignoreHTTPSErrors: true,
    userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
  });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => report.errors.push(`pageerror: ${e.message}`.slice(0, 220)));
  page.on("console", (m) => { if (m.type() === "error") report.errors.push(`console: ${m.text()}`.slice(0, 220)); });

  const shot = async (name) => { await page.screenshot({ path: join(outDir, name) }); report.steps.push(`shot ${name}`); };
  const measure = async (label) => {
    const m = await page.evaluate(() => ({
      iw: window.innerWidth,
      docSW: document.documentElement.scrollWidth,
      bodySW: document.body ? document.body.scrollWidth : null,
      title: document.title,
    }));
    report.steps.push(`${label}: ${JSON.stringify(m)}`);
  };
  const step = async (name, fn) => {
    try { await fn(); report.steps.push(`OK ${name}`); }
    catch (e) { report.steps.push(`FAIL ${name}: ${String(e).slice(0, 160)}`); }
  };

  await page.goto(base + "/", { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(4500);
  await measure("home");
  await shot("01-home.png");

  await step("world slider -> placez", async () => {
    await page.getByRole("slider", { name: "Choose a world" }).press("Home");
    await page.waitForTimeout(1800);
  });
  await shot("02-placez.png");

  await step("open first event (drawer fill)", async () => {
    await page.locator(".wz-event-head").first().click();
    await page.waitForTimeout(1400);
  });
  await shot("11-event-open.png");
  await step("close event", async () => {
    await page.getByRole("button", { name: /close event/i }).click();
    await page.waitForTimeout(900);
  });

  await step("slider->outzide", async () => {
    const slider = page.getByRole("slider", { name: /choose a world/i });
    const box = await slider.boundingBox();
    if (!box) throw new Error("no slider box");
    await page.mouse.click(box.x + box.width * 0.4, box.y + box.height / 2);
    await page.waitForTimeout(1800);
  });
  await measure("outzide");
  await shot("03-outzide-front.png");

  await step("open first destination", async () => {
    await page.getByRole("button", { name: /view details/i }).first().click();
    await page.waitForTimeout(2200);
    const m = await page.evaluate(() => {
      const d = document.querySelector(".drawer")?.getBoundingClientRect();
      const dock = document.querySelector(".dock-anchor")?.getBoundingClientRect();
      const foot = document.querySelector(".oz-open-footer")?.getBoundingClientRect();
      return {
        drawerH: d ? Math.round(d.height) : -1,
        drawerBottom: d ? Math.round(d.bottom) : -1,
        dockTop: dock ? Math.round(dock.top) : -1,
        footerVisible: foot ? foot.bottom <= (d ? d.bottom : 0) && foot.top >= (d ? d.top : 0) : false,
      };
    });
    report.steps.push(`open sheet: ${JSON.stringify(m)}`);
  });
  await measure("open-art");
  await shot("04-outzide-open-art.png");

  await step("graphic->map (dot)", async () => {
    const dots = page.locator(".oz-dot");
    if ((await dots.count()) < 2) throw new Error("dots missing");
    await dots.nth(1).click();
    await page.waitForTimeout(3200);
  });
  await shot("05-outzide-open-map.png");

  await step("tap a waypoint", async () => {
    const wp = page.locator(".oz-wp-dot");
    const n = await wp.count();
    report.steps.push(`waypoint dots visible: ${n}`);
    if (n > 0) { await wp.first().click(); await page.waitForTimeout(900); }
    const tip = await page.locator(".oz-tip-card").first().textContent().catch(() => null);
    report.steps.push(`waypoint tip: ${tip ? tip.slice(0, 90) : "NONE"}`);
  });
  await shot("06-outzide-waypoint-tip.png");

  await step("close destination", async () => {
    const c = page.locator(".oz-open-close, [aria-label='Close destination'], [aria-label='Back to destinations']").first();
    await c.click();
    await page.waitForTimeout(1200);
  });

  await step("dock->mizzed", async () => {
    await page.getByRole("button", { name: /^mizzed$/i }).click();
    await page.waitForTimeout(1800);
  });
  await measure("mizzed");
  await shot("07-mizzed-board.png");

  await step("open mizzed post (flip) via body", async () => {
    await page.getByText(/red cap at the swim beach/i).click();
    await page.waitForTimeout(1400);
  });
  await shot("08-mizzed-flip.png");

  await step("close flip via backdrop", async () => {
    await page.mouse.click(22, 400);
    await page.waitForTimeout(700);
  });

  await step("board stamp -> Silver Falls (continuity)", async () => {
    await page.locator(".mz-stamp", { hasText: "SILVER FALLS" }).first().click();
    await page.waitForTimeout(2200);
    const open = await page.locator(".oz-graphic-name").first().textContent().catch(() => null);
    report.steps.push(`deep-link landed on: ${open}`);
  });
  await shot("09-deeplink-destination.png");

  await step("close destination again", async () => {
    const c = page.locator(".oz-open-close, [aria-label='Close destination'], [aria-label='Back to destinations']").first();
    await c.click();
    await page.waitForTimeout(1000);
  });

  await step("slider->zaydark", async () => {
    const slider = page.getByRole("slider", { name: /choose a world/i });
    const box = await slider.boundingBox();
    if (!box) throw new Error("no slider box");
    await page.mouse.click(box.x + box.width * 0.99, box.y + box.height / 2);
    await page.waitForTimeout(3200);
    const dots = await page.locator(".zd-dot").count().catch(() => -1);
    report.steps.push(`zaydark presence dots in DOM: ${dots}`);
    const m = await page.evaluate(() => {
      const d = document.querySelector(".drawer")?.getBoundingClientRect();
      const dock = document.querySelector(".dock-anchor")?.getBoundingClientRect();
      return { drawerBottom: d ? Math.round(d.bottom) : -1, dockTop: dock ? Math.round(dock.top) : -1 };
    });
    report.steps.push(`zaydark clearance: ${JSON.stringify(m)}`);
  });
  await shot("10-zaydark.png");
} finally {
  console.log(JSON.stringify(report, null, 2));
  await browser.close();
  if (relay) { try { await relay.close(); } catch {} }
}
