import { expect, test } from "@playwright/test";

test("the Beyond work house turns lights on and keeps its words and links in reach", async ({ page }) => {
  await page.goto("/about#beyond-work");
  const section = page.getByRole("region", { name: "A life in progress.", exact: true });
  const light = (title: string) => section.getByRole("button", { name: `${title}: light`, exact: true });

  await expect(light("Electronic music")).toHaveAttribute("aria-pressed", "true");
  const garage = light("Making and fixing things");
  await expect(garage).toHaveAttribute("aria-pressed", "false");
  await expect(section.locator('img[src*="dogs-asleep"]')).toHaveCSS("opacity", "1");

  await garage.focus();
  await page.keyboard.press("Enter");
  await expect(garage).toHaveAttribute("aria-pressed", "true");
  await expect(section.locator('img[src*="dogs-awake"]')).toHaveCSS("opacity", "1");
  await expect(section.locator('img[src*="dogs-asleep"]')).toHaveCSS("opacity", "0");

  for (const title of ["Travel", "Creative exploration", "Electronic music", "Making and fixing things"]) {
    await expect(section.getByRole("heading", { name: title, exact: true })).toBeVisible();
    const box = (await light(title).boundingBox())!;
    expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44);
  }
  await expect(section.getByRole("link", { name: "Front door: start a conversation" })).toHaveAttribute("href", /\/contact/);
  await expect(section.getByRole("link", { name: "Visit the atlas →" })).toHaveAttribute("href", "/about/atlas");
  await expect(section.getByRole("link", { name: "Visit the workshop →" })).toHaveAttribute("href", "/about/workshop");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await section.getByTestId("house-chairs").click();
  await expect(page).toHaveURL(/\/contact/);
});
