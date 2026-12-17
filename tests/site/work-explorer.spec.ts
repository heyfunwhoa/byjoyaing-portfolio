import { expect, test } from "@playwright/test";


test("Work cards open, switch and close evidence with focus return", async ({ page }) => {
  await page.goto("/experience");
  const sales = page.locator("#enterprise-sales button");
  const people = page.getByRole("button", { name: "Read story for People & Leadership", exact: true });
  await expect(page.getByRole("heading", { name: "People & Leadership", level: 3 })).toBeVisible();
  for (const label of ["Manufacturing customer won and expanded", "An SDR I coached was promoted to AE", "Sales playbooks adopted by teams"]) {
    await expect(page.getByText(label, { exact: true })).toBeVisible();
  }
  await expect(sales).toHaveAttribute("data-work-project", "enterprise-sales");
  await expect(sales).toHaveAttribute("aria-expanded", "false");
  await sales.focus();
  await page.keyboard.press("Enter");
  const salesStory = page.getByRole("region", { name: "Enterprise Sales evidence", exact: true });
  await expect(salesStory).toBeVisible();
  await expect(sales).not.toHaveAttribute("data-work-project", /.+/);
  await expect(salesStory.locator("#anonymized-deal")).toContainText("Won as a new customer, then expanded.");
  await expect(salesStory.getByRole("link", { name: /Read the full story/ })).toHaveAttribute("href", "/field-notes/work-stories#enterprise-sales");
  await expect(salesStory.getByRole("link", { name: /Strategic Enterprise Deal Anatomy/ })).toHaveAttribute("href", "/field-notes/enterprise-deal");
  await expect(salesStory.getByRole("link", { name: /Stakeholder mapping exercise/ })).toHaveAttribute("href", "/field-notes/multithreading");
  await expect(salesStory.locator("details, summary")).toHaveCount(0);
  await people.click();
  await expect(sales).toHaveAttribute("aria-expanded", "false");
  const peopleStory = page.getByRole("region", { name: "People & Leadership evidence", exact: true });
  await expect(peopleStory).toBeVisible();
  await expect(peopleStory.getByText(/gave input on sales hires and helped onboard new teammates/i)).toBeVisible();
  await expect(peopleStory.getByRole("link", { name: /Sample AppSec seller ramp plan/ })).toHaveAttribute("href", "/field-notes/sales-coaching#ramp");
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
    await expect(story.getByText("Go deeper in Field Notes", { exact: true })).toBeVisible();
    await expect(story.getByRole("link", { name: /Sales playbooks/ })).toHaveAttribute("href", "/field-notes/playbooks#sales-playbooks");
    await expect(story.locator("details, summary")).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });
}

test("Experience shows the approach and future responsibilities once, without repeating the roles", async ({ page }) => {
  await page.goto("/experience#player-coach");
  const section = page.getByRole("region", { name: "How I would operate a sales team" });
  await expect(section).toBeVisible();
  await expect(section.locator("h3")).toHaveText([
    "Explore my approach",
    "How I’d build and scale a sales motion",
  ]);
  await expect(section.getByText("Operating approach · Proposed")).toBeVisible();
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


test("Home evidence opens each existing Experience story and keeps the reader in the professional journey", async ({ page }) => {
  const cases = [
    ["Manufacturing customer won and expanded", "enterprise-sales", "Enterprise Sales evidence"],
    ["An SDR I coached was promoted to AE", "people-leadership", "People & Leadership evidence"],
    ["Sales playbooks adopted by teams", "gtm-strategy", "GTM Strategy evidence"],
  ];
  for (const [outcome, id, region] of cases) {
    await page.goto("/");
    const evidence = page.getByRole("region", { name: "Professional evidence" });
    await expect(evidence.getByRole("link")).toHaveCount(3);
    const link = evidence.getByRole("link", { name: new RegExp(outcome) });
    await expect(link).toHaveAttribute("href", `/experience#${id}`);
    await link.press("Enter");
    await expect(page).toHaveURL((url) => url.pathname + url.hash === `/experience#${id}`);
    await expect(page.locator(`#${id} button`)).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByRole("region", { name: region, exact: true })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  }
});
