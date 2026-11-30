import { expect, test } from "@playwright/test";

test("Work cards open, switch and close evidence with focus return", async ({ page }) => {
  await page.goto("/work");
  const sales = page.locator("#enterprise-sales button");
  const people = page.getByRole("button", { name: "Read story for People & Leadership", exact: true });
  await expect(page.getByRole("heading", { name: "People & Leadership", level: 3 })).toBeVisible();
  for (const label of ["Complex cybersecurity deals", "Seller coaching and onboarding", "Playbooks and channel programs"]) {
    await expect(page.getByText(label, { exact: true })).toBeVisible();
  }
  await expect(sales).toHaveAttribute("aria-expanded", "false");
  await sales.focus();
  await page.keyboard.press("Enter");
  const salesStory = page.getByRole("region", { name: "Enterprise Sales evidence", exact: true });
  await expect(salesStory).toBeVisible();
  const map = salesStory.locator("figure");
  await expect(map.getByRole("heading", { name: "Who needs to say yes?" })).toBeVisible();
  await expect(map.locator("dt")).toHaveText(["Security team", "Engineering team", "Executive sponsor"]);
  await expect(map.getByRole("link", { name: "Try the stakeholder mapping exercise" })).toHaveAttribute("href", "/field-notes/multithreading");
  await expect(salesStory.getByText("My role", { exact: true })).toBeVisible();
  await expect(salesStory.getByText("What changed", { exact: true })).toBeVisible();
  await expect(salesStory.getByText("Execution and decisions", { exact: true })).toBeVisible();
  await expect(salesStory.getByText("What I learned", { exact: true })).toBeVisible();
  await expect(salesStory.locator("details, summary")).toHaveCount(0);
  await people.click();
  await expect(sales).toHaveAttribute("aria-expanded", "false");
  await expect(page.getByRole("region", { name: "People & Leadership evidence", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Close story: People & Leadership" }).click();
  await expect(people).toBeFocused();
  await expect(people).toHaveAttribute("aria-expanded", "false");
});

for (const width of [375, 768, 1280]) {
  test(`Work deep links and overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/work#gtm-strategy");
    await expect(page.locator("#gtm-strategy button")).toHaveAttribute("aria-expanded", "true");
    const story = page.getByRole("region", { name: "GTM Strategy evidence", exact: true });
    await expect(story).toBeVisible();
    for (const heading of ["Context", "My contribution", "Execution and decisions", "What changed", "What I learned"]) {
      await expect(story.getByText(heading, { exact: true })).toBeVisible();
    }
    await expect(story.locator("details, summary")).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });
}
