import { test, expect } from "@playwright/test";

async function waitForGame(page) {
  const diagnostics = { console: [], pageErrors: [], failedRequests: [] };
  page.on("console", message => {
    if (message.type() === "error") diagnostics.console.push(message.text());
  });
  page.on("pageerror", error => diagnostics.pageErrors.push(error.stack || error.message));
  page.on("requestfailed", request => diagnostics.failedRequests.push({
    url: request.url(),
    error: request.failure()?.errorText
  }));

  await page.goto("./");
  try {
    await page.waitForFunction(
      () => window.__ready === true || window.__fatal !== null,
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
      webgl: (() => {
        const canvas = document.createElement("canvas");
        const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
        return gl ? {
          version: gl.getParameter(gl.VERSION),
          renderer: gl.getParameter(gl.RENDERER)
        } : null;
      })()
    }));
    throw new Error(
      `Game startup timed out. Runtime: ${JSON.stringify(state)}\nBrowser: ${JSON.stringify(diagnostics)}\n${error.message}`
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
  await waitForGame(page);
  await expect(page.locator("#view")).toBeVisible();
  await expect(page.locator("#boot")).toHaveClass(/done/);
  expect(await page.evaluate(() => window.__G.game.state)).toBe("title");
});

test("benchmark query mode remains available", async ({ page }) => {
  await page.goto("./?bench=1");
  await page.waitForFunction(
    () => window.__ready === true || window.__fatal !== null,
    { timeout: 55000 }
  );
  const state = await page.evaluate(() => ({
    ready: window.__ready,
    fatal: window.__fatal,
    errors: window.__errors,
    frames: window.__frames
  }));
  expect(state.fatal, JSON.stringify(state, null, 2)).toBeNull();
  expect(state.ready, JSON.stringify(state, null, 2)).toBe(true);
  await expect(page.locator("#bench")).toBeVisible();
  expect(await page.evaluate(() => window.__G.params.noaudio)).toBe("1");
});

test("render showcase query remains available", async ({ page }) => {
  await page.goto("./?show=render");
  await page.waitForFunction(
    () => window.__ready === true || window.__fatal !== null,
    { timeout: 55000 }
  );
  const state = await page.evaluate(() => ({
    ready: window.__ready,
    fatal: window.__fatal,
    errors: window.__errors,
    frames: window.__frames
  }));
  expect(state.fatal, JSON.stringify(state, null, 2)).toBeNull();
  expect(state.ready, JSON.stringify(state, null, 2)).toBe(true);
  expect(await page.evaluate(() => window.__G.showcase)).toBe("render");
});
