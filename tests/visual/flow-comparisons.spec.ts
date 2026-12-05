import { expect, test } from "@playwright/test";

test("funnel comparison switches between funnel, bars and table", async ({ page }) => {
  await page.goto("/iframe.html?id=design-lab-flow-comparisons--funnel&viewMode=story");
  const section = page.locator("#funnel-comparison");
  await expect(section.getByRole("img", { name: /pipeline funnel/ })).toBeVisible();
  await expect(section.getByRole("status")).toContainText("5 of 120");

  await section.getByRole("button", { name: "Bar chart" }).click();
  await expect(section.getByRole("img", { name: /pipeline bar chart/ })).toBeVisible();

  await section.getByRole("button", { name: "Table" }).click();
  await expect(section.getByRole("img")).toHaveCount(0);
  await expect(section.getByRole("row", { name: /Engaged 64 53%/ })).toBeVisible();
});

test("sankey comparison traces one node and filters the table", async ({ page }) => {
  await page.goto("/iframe.html?id=design-lab-flow-comparisons--sankey&viewMode=story");
  const section = page.locator("#sankey-comparison");
  await expect(section.getByRole("img", { name: /partner-to-territory flow/ })).toBeVisible();

  await section.getByRole("button", { name: "West" }).click();
  await expect(section.getByRole("button", { name: "West" })).toHaveAttribute("aria-pressed", "true");
  await expect(section.getByRole("status")).toContainText("West: 14 of 46");

  await section.getByRole("button", { name: "Table", exact: true }).click();
  await expect(section.getByRole("row")).toHaveCount(3);

  await section.getByRole("button", { name: "Show all flows" }).click();
  await expect(section.getByRole("row")).toHaveCount(7);
});
