import { expect, test } from "@playwright/test";

const sevenParts = [
  "Business and customer context",
  "Sales challenge",
  "My responsibility",
  "How I approached it",
  "Key decisions and actions",
  "Outcome, when verified",
  "What it demonstrates",
];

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
  const stages = salesStory.getByRole("region", { name: "Enterprise selling, stage by stage" });
  await expect(stages).toBeVisible();
  await expect(stages.locator("h5").first()).toHaveText("Strategic account planning");
  for (const missing of ["Negotiation", "Procurement and legal", "Customer handoff"]) {
    await expect(stages.getByRole("heading", { name: missing })).toHaveCount(0);
  }
  await expect(stages.getByRole("link", { name: /Discovery practice/ })).toHaveAttribute("href", "/field-notes#discovery-practice");
  await expect(stages.getByRole("link", { name: /MEDDPICC decision packet/ })).toHaveAttribute("href", "/field-notes/enterprise-deal#decision-packet");
  await expect(salesStory.getByText("My role", { exact: true })).toBeVisible();
  for (const heading of sevenParts) {
    await expect(salesStory.getByText(heading, { exact: true })).toBeVisible();
  }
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
    for (const heading of sevenParts) {
      await expect(story.getByText(heading, { exact: true })).toBeVisible();
    }
    await expect(story.locator("details, summary")).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });
}
