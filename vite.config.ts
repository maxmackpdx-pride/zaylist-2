import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  base: process.env.PREVIEW_BASE || "/",
  plugins: [react()],
  cacheDir: path.resolve(__dirname, ".vite-cache"),
  server: {proxy:{"/api":"http://127.0.0.1:4173"}},
  build: {outDir:"dist",chunkSizeWarningLimit:1200}
});
