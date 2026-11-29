import { test, expect } from "@playwright/test";

// Every tab set fades its selection change the same way (app/globals.css).
test("tabs fade on selection change, and not with reduced motion", async ({ page }) => {
  // The site Playwright config defaults to reduced motion, so ask for full motion first.
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/builder-academy");
  const tab = page.getByRole("tab").first();
  await expect(tab).toBeVisible();
  const style = await tab.evaluate((el) => {
    const cs = getComputedStyle(el);
    return { property: cs.transitionProperty, duration: parseFloat(cs.transitionDuration) };
  });
  expect(style.property).toContain("color");
  expect(style.duration).toBeGreaterThan(0.1);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  const reduced = await page
    .getByRole("tab")
    .first()
    .evaluate((el) => parseFloat(getComputedStyle(el).transitionDuration));
  expect(reduced).toBeLessThanOrEqual(0.001);
});
