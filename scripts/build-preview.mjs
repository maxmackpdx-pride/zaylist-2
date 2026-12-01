// Build the static PREVIEW export for GitHub Pages.
//   node scripts/build-preview.mjs
// Steps: bake API JSON from the running sandbox server -> vite build with
// VITE_PREVIEW=1 and the Pages base path -> copy baked JSON into
// preview-dist/data -> .nojekyll + 404.html. Output: preview-dist/.
// The base path lives in exactly one place: PREVIEW_BASE below, passed to
// vite.config.ts via the environment. Change it here if the repo name differs.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, "..");
const outDir = path.join(root, "preview-dist");
const PREVIEW_BASE = process.env.PREVIEW_BASE || "/zaylist-2-preview/";

const run = (cmd, args, env = {}) =>
  execFileSync(cmd, args, { cwd: root, stdio: "inherit", env: { ...process.env, ...env } });

// 1. Bake (requires the sandbox server on 127.0.0.1:4173).
run(process.execPath, [path.join(here, "bake-preview.mjs")]);

// 2. Build. --outDir on the CLI overrides vite.config's dist; emptyOutDir
//    wipes any previous preview export.
run(path.join(root, "node_modules", ".bin", "vite"),
  ["build", "--outDir", "preview-dist", "--emptyOutDir"],
  { VITE_PREVIEW: "1", PREVIEW_BASE });

// 3. Baked JSON -> preview-dist/data (public/ assets already copied by vite).
fs.mkdirSync(path.join(outDir, "data"), { recursive: true });
for (const f of fs.readdirSync(path.join(root, "preview-data"))) {
  fs.copyFileSync(path.join(root, "preview-data", f), path.join(outDir, "data", f));
}

// 4. Pages plumbing: .nojekyll (skip Jekyll) and a 404.html copy of the app
//    shell (the app has no URL routing — this is belt-and-braces so any
//    stray path still lands on the app instead of the Pages 404 page).
fs.writeFileSync(path.join(outDir, ".nojekyll"), "");
fs.copyFileSync(path.join(outDir, "index.html"), path.join(outDir, "404.html"));

// 5. Text-only payload: the GitHub connector's snapshot push rejects
//    binaries (<=2,000 files, <=16 MiB, UTF-8 only). In preview mode every
//    binary asset loads from production/CDN instead (destination photos,
//    event posters and the globe textures via the preview rewrites; fonts
//    via Google Fonts), so the local copies vite copied from public/ and
//    emitted into assets/ are deleted here. The 147 directory-logo SVGs
//    are UTF-8 text and stay.
const BINARY_EXT = new Set([
  ".webp", ".woff", ".woff2", ".png", ".jpg", ".jpeg", ".gif", ".avif",
  ".ico", ".bmp", ".tif", ".tiff", ".ttf", ".otf", ".eot", ".mp4", ".webm",
]);
let removed = 0;
const purge = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { purge(p); if (fs.readdirSync(p).length === 0) fs.rmdirSync(p); }
    else if (BINARY_EXT.has(path.extname(e.name).toLowerCase())) { fs.unlinkSync(p); removed++; }
  }
};
purge(outDir);

let files = 0, bytes = 0;
const tally = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) tally(p);
    else { files++; bytes += fs.statSync(p).size; }
  }
};
tally(outDir);
console.log(`purged ${removed} binary files; payload: ${files} files, ${bytes} bytes (${(bytes / 1048576).toFixed(2)} MiB)`);
console.log(`preview build complete -> ${outDir} (base ${PREVIEW_BASE})`);
