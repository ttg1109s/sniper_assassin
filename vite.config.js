import { defineConfig } from "vite";
export default defineConfig({
  base: "/sniper_assassin/",
  build: { target: "es2020", outDir: "dist", emptyOutDir: true, sourcemap: true },
  server: { host: "127.0.0.1" },
  preview: { host: "127.0.0.1" }
});
