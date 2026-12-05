import { defineConfig, devices } from "@playwright/test";
export default defineConfig({
  testDir: "./tests", fullyParallel: true, reporter: "list", timeout: 45000,
  expect: { timeout: 10000 },
  use: { baseURL: "http://127.0.0.1:4173/sniper_assassin/", ...devices["Desktop Chrome"],
    launchOptions: { args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] } },
  webServer: { command: "npm run preview -- --host 127.0.0.1 --port 4173",
    url: "http://127.0.0.1:4173/sniper_assassin/", reuseExistingServer: !process.env.CI, timeout: 30000 }
});
