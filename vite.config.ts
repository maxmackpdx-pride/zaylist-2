import { defineConfig } from "vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import path from "node:path";

export default defineConfig({
  base: process.env.PREVIEW_BASE || "/",
  plugins: [react(), babel({
    presets: [reactCompilerPreset({ compilationMode: "infer", target: "19" })],
    include: /[\\/](?:src|b-src)[\\/].*\.[jt]sx?$/,
    exclude: /[\\/]node_modules[\\/]|\.(?:test|spec)\.[jt]sx?$/,
  })],
  cacheDir: path.resolve(__dirname, ".vite-cache"),
  server: {proxy:{"/api":"http://127.0.0.1:4173"}},
  build: {outDir:"dist",chunkSizeWarningLimit:1200}
});
