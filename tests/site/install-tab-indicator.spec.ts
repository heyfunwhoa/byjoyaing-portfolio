import { test, expect, type Page } from "@playwright/test";

async function openLab(page: Page) {
  await page.goto("/builder-academy");
  await page.getByRole("button", { name: /Package registries, npm and lockfiles/ }).click();
  return page.getByRole("tablist", { name: "Where does it need to run?" });
}

test("install lab: the highlight glides to the selected tab", async ({ page }) => {
  test.skip((page.viewportSize()?.width ?? 0) < 1024, "Tabs show from lg; phones use a select.");
  const tabs = await openLab(page);
  const indicator = tabs.getByTestId("install-tab-indicator");
  await expect(indicator).toBeVisible();
  await expect(indicator).toHaveAttribute("aria-hidden", "true");

  const second = tabs.getByRole("tab").nth(1);
  await second.click();
  await expect(second).toHaveAttribute("aria-selected", "true");
  await expect
    .poll(async () => {
      const [a, b] = await Promise.all([indicator.boundingBox(), second.boundingBox()]);
      return a && b ? Math.round(Math.abs(a.x - b.x) + Math.abs(a.width - b.width)) : 999;
    })
    .toBeLessThanOrEqual(1);

  // Keyboard still drives selection and focus; the highlight follows.
  await second.press("ArrowRight");
  const third = tabs.getByRole("tab").nth(2);
  await expect(third).toBeFocused();
  await expect
    .poll(async () => {
      const [a, b] = await Promise.all([indicator.boundingBox(), third.boundingBox()]);
      return a && b ? Math.round(Math.abs(a.x - b.x)) : 999;
    })
    .toBeLessThanOrEqual(1);
});

test("install lab: no glide with reduced motion", async ({ page }) => {
  test.skip((page.viewportSize()?.width ?? 0) < 1024, "Tabs show from lg; phones use a select.");
  await page.emulateMedia({ reducedMotion: "reduce" });
  const tabs = await openLab(page);
  const indicator = tabs.getByTestId("install-tab-indicator");
  await expect(indicator).toBeVisible();
  // The site-wide reduced-motion rule caps transitions at 0.01ms.
  const seconds = await indicator.evaluate((el) => parseFloat(getComputedStyle(el).transitionDuration));
  expect(seconds).toBeLessThanOrEqual(0.001);
});
