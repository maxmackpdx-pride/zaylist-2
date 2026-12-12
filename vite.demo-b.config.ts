import { defineConfig } from "vite";
import config from "./vite.config";
import path from "node:path";

// GitHub Pages serves b/ directly. Only overwrite this one generated JS
// file, never clear the hand-authored entry page, map workers or art.
export default defineConfig({
  plugins: config.plugins,
  resolve: config.resolve,
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
  build: {
    outDir: "b",
    emptyOutDir: false,
    copyPublicDir: false,
    minify: true,
    lib: {
      entry: path.resolve("b-src/index.ts"),
      name: "ZaylistDemoB",
      formats: ["iife"],
      fileName: () => "react19.js",
    },
  },
});
