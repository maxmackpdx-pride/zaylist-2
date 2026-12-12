import { defineConfig, type Plugin } from "vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import path from "node:path";

// PREVIEW builds only (VITE_PREVIEW=1, set by scripts/build-preview.mjs):
// the GitHub Pages payload is text-only, so the @fontsource font files
// (woff/woff2 binaries) must not be bundled. This plugin resolves every
// @fontsource CSS import to an empty module — no font files are emitted —
// and injects a Google Fonts <link> carrying the same families/weights
// src/main.tsx imports from @fontsource: Barlow 400/600/700, Barlow
// Condensed 600/700/800, JetBrains Mono 400/700. Inert in sandbox builds.
function previewFonts(): Plugin {
  const EMPTY = "\0preview-fontsource-empty";
  return {
    name: "preview-fonts",
    // "pre" so resolveId runs before Vite's core resolver, which would
    // otherwise resolve the @fontsource package paths first.
    enforce: "pre",
    resolveId(id) {
      if (id.startsWith("@fontsource/")) return EMPTY;
    },
    load(id) {
      if (id === EMPTY) return "";
    },
    transformIndexHtml(html) {
      const links = [
        '<link rel="preconnect" href="https://fonts.googleapis.com" />',
        '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />',
        '<link href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;600;700&family=Barlow+Condensed:wght@600;700;800&family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet" />',
      ].join("\n    ");
      return html.replace("</head>", `    ${links}\n  </head>`);
    },
  };
}

const PREVIEW = process.env.VITE_PREVIEW === "1";

export default defineConfig({
  // Base path is set in exactly one place: the PREVIEW_BASE env var, set by
  // scripts/build-preview.mjs ("/zaylist-2-preview/" for the GitHub Pages
  // project site). Unset for the normal sandbox build, which serves at "/".
  base: process.env.PREVIEW_BASE || "/",
  plugins: [react(), babel({
    presets: [reactCompilerPreset({ compilationMode: "infer", target: "19" })],
    include: /[\\/](?:src|b-src)[\\/].*\.[jt]sx?$/,
    exclude: /[\\/]node_modules[\\/]|\.(?:test|spec)\.[jt]sx?$/,
  }), ...(PREVIEW ? [previewFonts()] : [])],
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
  cacheDir: path.resolve(__dirname, ".vite-cache"),
  server: {
    proxy: {
      "/api": "http://127.0.0.1:4173",
    },
  },
  build: {
    outDir: "dist",
    chunkSizeWarningLimit: 1200,
  },
});
