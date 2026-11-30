import { expect, test } from "@playwright/test";

test("workshop topics and illustration remain synchronized", async ({ page }) => {
  await page.goto("/about/workshop");
  const workshop = page.getByRole("region", { name: "What I'm practicing" });
  await workshop.getByRole("button", { name: "2: Inspect Engine", exact: true }).click();
  await expect(workshop.getByRole("button", { name: "Engine", exact: true })).toHaveAttribute("aria-pressed", "true");
  await workshop.getByRole("button", { name: "Braking", exact: true }).focus();
  await page.keyboard.press("Enter");
  await expect(workshop.getByRole("button", { name: "4: Inspect Braking", exact: true })).toHaveAttribute("aria-pressed", "true");
});

test("deal scrubber and decision selection share state", async ({ page }) => {
  await page.goto("/field-notes/enterprise-deal");
  const scrubber = page.getByRole("slider", { name: /Explore the deal journey/ });
  await scrubber.focus();
  await page.keyboard.press("End");
  await expect(scrubber).toHaveValue("5");
  await expect(page.getByText("Decision 6 of 6", { exact: true })).toBeVisible();
  await page.keyboard.press("Home");
  await expect(scrubber).toHaveValue("0");
});

test("project layout adjusts within bounds and resets on desktop", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/projects#systems");
  await page.getByText("Explore how the systems connect", { exact: true }).click();
  const slider = page.getByRole("slider", { name: /System map width/ });
  await slider.focus();
  await page.keyboard.press("End");
  await expect(slider).toHaveValue("65");
  await page.getByRole("button", { name: "Reset layout", exact: true }).click();
  await expect(slider).toHaveValue("60");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
