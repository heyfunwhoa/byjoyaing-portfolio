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
  await page.goto("/experience");
  const sales = page.locator("#enterprise-sales button");
  const people = page.getByRole("button", { name: "Read story for People & Leadership", exact: true });
  await expect(page.getByRole("heading", { name: "People & Leadership", level: 3 })).toBeVisible();
  for (const label of ["Complex cybersecurity deals", "Seller coaching and onboarding", "Playbooks and channel programs"]) {
    await expect(page.getByText(label, { exact: true })).toBeVisible();
  }
  await expect(sales).toHaveAttribute("data-work-project", "enterprise-sales");
  await expect(page.getByRole("link", { name: "Explore case study" })).toHaveAttribute("data-work-project", "competitive-intelligence-engine");
  await expect(sales).toHaveAttribute("aria-expanded", "false");
  await sales.focus();
  await page.keyboard.press("Enter");
  const salesStory = page.getByRole("region", { name: "Enterprise Sales evidence", exact: true });
  await expect(salesStory).toBeVisible();
  await expect(sales).not.toHaveAttribute("data-work-project", /.+/);
  const stages = salesStory.getByRole("region", { name: "Enterprise selling, stage by stage" });
  await expect(stages).toBeVisible();
  await expect(stages.locator("h5").first()).toHaveText("Strategic account planning");
  for (const stage of ["Security review", "Procurement, legal and negotiation", "Customer handoff"]) {
    await expect(stages.getByRole("heading", { name: stage, exact: true })).toBeVisible();
  }
  await expect(stages.getByRole("link", { name: /Customer handoff step/ })).toHaveAttribute("href", "/field-notes/close-to-handoff#handoff");
  await expect(stages.getByRole("link", { name: /Discovery practice/ })).toHaveAttribute("href", "/field-notes#discovery-practice");
  const deal = salesStory.getByRole("region", { name: "One deal, start to finish" });
  await expect(deal).toBeVisible();
  await expect(salesStory.locator("article > section").first()).toHaveAttribute("id", "anonymized-deal");
  await expect(deal.locator("dt").first()).toHaveText("Outcome");
  await expect(deal.getByText("Manufacturing", { exact: true })).toBeVisible();
  await expect(deal.getByText("Won as a new customer, then expanded.")).toBeVisible();
  await expect(stages.getByRole("link", { name: /MEDDPICC decision packet/ })).toHaveAttribute("href", "/field-notes/enterprise-deal#decision-packet");
  await expect(salesStory.getByText("My role", { exact: true })).toBeVisible();
  for (const heading of sevenParts) {
    await expect(salesStory.getByText(heading, { exact: true })).toBeVisible();
  }
  await expect(salesStory.locator("details, summary")).toHaveCount(0);
  await people.click();
  await expect(sales).toHaveAttribute("aria-expanded", "false");
  const peopleStory = page.getByRole("region", { name: "People & Leadership evidence", exact: true });
  await expect(peopleStory).toBeVisible();
  const areas = peopleStory.getByRole("region", { name: "Coaching and enablement, area by area" });
  await expect(areas.locator("h5")).toHaveText([
    "Coaching and developing sellers",
    "Giving input on sales hires",
    "Onboarding and enablement",
    "Improving discovery and qualification",
    "Working with technical teams",
  ]);
  await expect(areas.getByText(/gave input on sales hires and helped onboard teammates/i)).toBeVisible();
  await page.getByRole("button", { name: "Close story: People & Leadership" }).click();
  await expect(people).toBeFocused();
  await expect(people).toHaveAttribute("aria-expanded", "false");
});

for (const width of [375, 768, 1280]) {
  test(`Work deep links and overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/experience#gtm-strategy");
    await expect(page.locator("#gtm-strategy button")).toHaveAttribute("aria-expanded", "true");
    const story = page.getByRole("region", { name: "GTM Strategy evidence", exact: true });
    await expect(story).toBeVisible();
    await expect(story.locator("article > section").first()).toHaveAttribute("id", "field-examples");
    for (const heading of sevenParts) {
      await expect(story.getByText(heading, { exact: true })).toBeVisible();
    }
    await expect(story.locator("details, summary")).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });
}

test("Experience shows the approach and future responsibilities once, without repeating the roles", async ({ page }) => {
  await page.goto("/experience#player-coach");
  const section = page.getByRole("region", { name: "How I lead today, and how I'd scale it" });
  await expect(section).toBeVisible();
  await expect(section.locator("h3")).toHaveText([
    "Try my approach",
    "How I'd scale an early sales motion",
  ]);
  await expect(section.getByText("Operating approach")).toBeVisible();
  await expect(section.getByRole("link", { name: /How I'd build a motion at your stage/ })).toHaveAttribute("href", "/field-notes/build-the-motion");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test("old /work links redirect to Experience and keep their story anchor", async ({ page }) => {
  const response = await page.request.get("/work", { maxRedirects: 0 });
  expect(response.status()).toBe(308);
  expect(response.headers()["location"]).toBe("/experience");
  await page.goto("/work#people-leadership");
  await expect(page).toHaveURL(/\/experience#people-leadership$/);
  await expect(page.locator("#people-leadership button")).toHaveAttribute("aria-expanded", "true");
  await page.goto("/work/competitive-intelligence-engine");
  await expect(page).toHaveURL(/\/work\/competitive-intelligence-engine$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("a role's story link opens that story on the same page", async ({ page }) => {
  await page.goto("/experience");
  await page.getByRole("link", { name: "Coaching newer sellers", exact: true }).click();
  await expect(page).toHaveURL(/\/experience#people-leadership$/);
  await expect(page.locator("#people-leadership button")).toHaveAttribute("aria-expanded", "true");
});
