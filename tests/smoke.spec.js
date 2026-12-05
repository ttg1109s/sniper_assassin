import { test, expect } from "@playwright/test";

async function openGame(page, path = "./") {
  const diagnostics = { console: [], pageErrors: [], failedRequests: [] };
  page.on("console", message => {
    if (message.type() === "error") diagnostics.console.push(message.text());
  });
  page.on("pageerror", error => diagnostics.pageErrors.push(error.stack || error.message));
  page.on("requestfailed", request => diagnostics.failedRequests.push({
    url: request.url(),
    error: request.failure()?.errorText
  }));

  await page.goto(path);
  try {
    await page.waitForFunction(
      () => window.__ready === true || window.__fatal !== null,
      undefined,
      { timeout: 55000 }
    );
  } catch (error) {
    const state = await page.evaluate(() => ({
      ready: window.__ready,
      fatal: window.__fatal,
      errors: window.__errors,
      frames: window.__frames,
      bootMessage: document.querySelector("#boot-msg")?.textContent,
      bootClass: document.querySelector("#boot")?.className,
      fatalText: document.querySelector("#fatal")?.textContent,
      renderer: window.__G?.renderer?.getContext?.()?.getParameter(
        window.__G.renderer.getContext().RENDERER
      )
    }));
    throw new Error(
      `Startup did not reach ready/fatal state. Runtime: ${JSON.stringify(state)}\nBrowser: ${JSON.stringify(diagnostics)}\n${error.message}`
    );
  }

  const state = await page.evaluate(() => ({
    ready: window.__ready,
    fatal: window.__fatal,
    errors: window.__errors,
    frames: window.__frames
  }));
  expect(state.fatal, JSON.stringify({ state, diagnostics }, null, 2)).toBeNull();
  expect(state.ready, JSON.stringify({ state, diagnostics }, null, 2)).toBe(true);
  expect(diagnostics.pageErrors, JSON.stringify(diagnostics, null, 2)).toEqual([]);
  expect(state.frames).toBeGreaterThan(2);
  return diagnostics;
}

test("default mission initializes and renders", async ({ page }) => {
  await openGame(page);
  await expect(page.locator("#view")).toBeVisible();
  await expect(page.locator("#boot")).toHaveClass(/done/);
  expect(await page.evaluate(() => window.__G.game.state)).toBe("title");
});

test("benchmark query mode remains available", async ({ page }) => {
  // Software WebGL startup and benchmark rendering are substantially slower in CI.
  test.setTimeout(150000);
  await openGame(page, "./?bench=1");
  await expect(page.locator("#bench")).toBeVisible();
  const params = await page.evaluate(() => ({
    noaudio: window.__G.params.noaudio,
    autostart: window.__G.params.autostart
  }));
  expect(params).toEqual({ noaudio: "1", autostart: "1" });
});

test("render showcase query remains available", async ({ page }) => {
  await openGame(page, "./?show=render");
  expect(await page.evaluate(() => window.__G.showcase)).toBe("render");
});
