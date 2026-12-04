import { expect, test } from "@playwright/test";

test("radar comparison switches views, hides a series and keeps the text summary", async ({ page }) => {
  await page.goto("/iframe.html?id=design-lab-radar-comparison--comparison&viewMode=story");
  const section = page.locator("#radar-comparison");
  await expect(section.getByRole("img", { name: /Fictional scanner coverage radar/ })).toBeVisible();
  await expect(section.getByRole("table")).toBeVisible();

  await section.getByRole("button", { name: "Radar only" }).click();
  await expect(section.getByRole("table")).toBeHidden();

  await section.getByRole("button", { name: "Hide Scanner B" }).click();
  await expect(section.getByRole("button", { name: "Show Scanner B" })).toHaveAttribute("aria-pressed", "false");
  await expect(section.getByRole("status")).not.toContainText("Scanner B");

  await section.getByRole("button", { name: "Hide Scanner A" }).click();
  await expect(section.getByRole("status")).toContainText("No scanners selected");

  await section.getByRole("button", { name: "Table only" }).click();
  await expect(section.getByRole("img")).toHaveCount(0);
  await expect(section.getByRole("table")).toBeVisible();
});
