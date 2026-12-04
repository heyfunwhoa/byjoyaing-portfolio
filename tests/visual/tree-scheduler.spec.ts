import { expect, test } from "@playwright/test";

test("tree view supports keyboard navigation and selection", async ({ page }) => {
  await page.goto("/iframe.html?id=design-lab-tree-and-scheduler--tree-view&viewMode=story");
  const section = page.locator("#tree-view-comparison");
  const identity = section.getByRole("treeitem", { name: /Identity and access/ });
  await expect(identity).toHaveAttribute("aria-expanded", "true");

  await identity.focus();
  await page.keyboard.press("ArrowDown");
  await expect(section.getByRole("treeitem", { name: "Single sign-on" })).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowDown");
  const secrets = section.getByRole("treeitem", { name: /^Secrets/ });
  await expect(secrets).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(secrets).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Enter");
  await expect(section.getByRole("status")).toContainText("Identity and access › Secrets › Secret detection");
  await page.keyboard.press("ArrowLeft");
  await expect(secrets).toBeFocused();

  await section.getByRole("button", { name: "Flat list" }).click();
  await expect(section.getByRole("tree")).toHaveCount(0);
  await section.getByRole("button", { name: /Rotation/ }).click();
  await expect(section.getByRole("status")).toContainText("Rotation");
});

test("scheduler shows overlaps, filters by person and switches to agenda", async ({ page }) => {
  await page.goto("/iframe.html?id=design-lab-tree-and-scheduler--scheduler&viewMode=story");
  const section = page.locator("#scheduler-comparison");
  await expect(section.getByRole("status")).toContainText("8 fictional events this week, 2 overlapping");

  await section.getByRole("button", { name: /Demo prep, Tue/ }).click();
  await expect(section.getByRole("status")).toContainText("Overlaps another event");

  await section.getByLabel("Person").selectOption("Rep B");
  await expect(section.getByRole("status")).toContainText("4 fictional events this week, no overlaps");

  await section.getByRole("button", { name: "Agenda" }).click();
  await expect(section.getByRole("heading", { name: "Mon" })).toBeVisible();
  await expect(section.getByText("Nothing scheduled.").first()).toBeVisible();
});
