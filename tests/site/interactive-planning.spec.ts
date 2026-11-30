import { expect, test } from "@playwright/test";

test("sales and automation calculators respond to keyboard changes", async ({ page }) => {
  await page.goto("/field-notes#interactive-planning");
  const revenue = page.getByRole("region", { name: "Revenue capacity calculator" });
  await expect(revenue.getByText("$3,750,000", { exact: true })).toBeVisible();
  const reps = revenue.getByRole("slider", { name: /Fully ramped sellers/ });
  await reps.focus(); await page.keyboard.press("ArrowRight");
  await expect(revenue.getByText("$4,500,000", { exact: true })).toBeVisible();
  const automation = page.getByRole("region", { name: "Automation economics calculator" });
  await expect(automation.getByText("$33,000", { exact: true })).toBeVisible();
  const hours = automation.getByRole("slider", { name: /Weekly hours reclaimed/ });
  await hours.focus(); await page.keyboard.press("Home");
  await expect(automation.getByText("-$6,000", { exact: true })).toBeVisible();
});
test("reading position is bounded", async ({ page }) => {
  await page.goto("/field-notes/enterprise-deal");
  const progress = page.getByRole("progressbar", { name: "Article reading position" });
  await expect(progress).toBeAttached();
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect(progress).toHaveAttribute("value", "100");
});
