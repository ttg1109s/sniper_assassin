import { test, expect } from "@playwright/test";
async function waitForGame(page) {
  const pageErrors = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  await page.goto("./");
  await page.waitForFunction(() => window.__ready === true, { timeout: 35000 });
  expect(await page.evaluate(() => window.__fatal)).toBeNull();
  expect(pageErrors).toEqual([]);
  expect(await page.evaluate(() => window.__frames)).toBeGreaterThan(2);
}
test("default mission initializes and renders", async ({ page }) => {
  await waitForGame(page);
  await expect(page.locator("#view")).toBeVisible();
  await expect(page.locator("#boot")).toHaveClass(/done/);
  expect(await page.evaluate(() => window.__G.game.state)).toBe("title");
});
test("benchmark query mode remains available", async ({ page }) => {
  await page.goto("./?bench=1");
  await page.waitForFunction(() => window.__ready === true, { timeout: 35000 });
  expect(await page.evaluate(() => window.__fatal)).toBeNull();
  await expect(page.locator("#bench")).toBeVisible();
  expect(await page.evaluate(() => window.__G.params.noaudio)).toBe("1");
});
test("render showcase query remains available", async ({ page }) => {
  await page.goto("./?show=render");
  await page.waitForFunction(() => window.__ready === true, { timeout: 35000 });
  expect(await page.evaluate(() => window.__fatal)).toBeNull();
  expect(await page.evaluate(() => window.__G.showcase)).toBe("render");
});
