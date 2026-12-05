import { expect, test } from "@playwright/test";

test("icons and marks page shows every mark and filters the vocabulary", async ({ page }) => {
  await page.goto("/iframe.html?id=design-lab-icons-and-marks--library&viewMode=story");
  const section = page.locator("#icons-and-marks");
  await expect(section.getByText("partner atlas", { exact: true })).toBeVisible();
  const images = section.locator("img");
  await expect(images).toHaveCount(8);
  for (const image of await images.all()) {
    await expect.poll(() => image.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
  }

  // 22 vocabulary entries plus the header row. All are in use since the People, Strategy
  // and Systems icons went live on Home, Work and Field Notes.
  await expect(section.getByRole("table").getByRole("row")).toHaveCount(23);
  await section.getByRole("button", { name: "In use", exact: true }).click();
  await expect(section.getByRole("table").getByRole("row")).toHaveCount(23);
  await expect(section.getByRole("row", { name: /People.*UsersRound/ })).toBeVisible();
  await section.getByRole("button", { name: "Approved, not yet in use" }).click();
  await expect(section.getByRole("table").getByRole("row")).toHaveCount(1);
});
