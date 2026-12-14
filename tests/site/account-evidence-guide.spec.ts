import { expect, test } from "@playwright/test";

test("the full GTM story keeps the Rapid7 and Truffle field examples with their sources", async ({
  page,
}) => {
  await page.goto("/field-notes/work-stories#gtm-strategy");
  const workflow = page.locator("#field-examples");
  await expect(
    workflow.getByRole("link", { name: /acquisition announcement/ }),
  ).toHaveAttribute(
    "href",
    "https://www.rapid7.com/about/press-releases/rapid7-acquires-intsights/",
  );
  await expect(
    workflow
      .getByRole("article")
      .getByText(/portfolio team used the playbooks/),
  ).toBeVisible();
  await workflow.getByRole("button", { name: "Truffle Security" }).click();
  await expect(
    workflow.getByRole("article").getByText(/sales team adopted the discovery and evaluation materials/),
  ).toBeVisible();
  await expect(
    workflow.getByRole("link", { name: "My enablement work" }),
  ).toHaveAttribute("href", "/experience#people-leadership");
  await expect(workflow.getByRole("button", { name: "Acme Security" })).toHaveCount(0);
});

test("Account Signals is a personal design and points to the field work in Work", async ({ page }) => {
  await page.goto("/work/account-intelligence");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("A signal feed for the accounts a seller owns");
  await expect(page.locator("#workflow")).toHaveCount(0);
  await expect(page.getByText(/not employer software/).first()).toBeVisible();
  await expect(page.locator("main header").getByRole("link", { name: "Experience", exact: true })).toHaveAttribute("href", "/experience#gtm-strategy");
});

test("the retired research route returns to the case study", async ({ page }) => {
  await page.goto("/account-signal");
  await expect(page).toHaveURL(/\/work\/account-intelligence$/);
});

test("the evidence pipeline map shows where each implemented step leads", async ({ page }) => {
  await page.goto("/work/account-intelligence#architecture");
  const map = page.locator("[data-pipeline-map]");
  await expect(map).toBeVisible();
  const steps = map.getByRole("list", { name: "Pipeline steps" }).getByRole("button");
  await expect(steps).toHaveCount(7);
  await expect(steps.first()).toHaveAttribute("aria-pressed", "true");
  const compare = map.getByRole("button", { name: /Compare with saved copy/ });
  await compare.focus();
  await page.keyboard.press("Enter");
  await expect(compare).toHaveAttribute("aria-pressed", "true");
  await expect(steps.first()).toHaveAttribute("aria-pressed", "false");
  for (const outcome of ["duplicate", "conflict"]) {
    await expect(map.locator(`[data-outcome="${outcome}"]`)).toHaveAttribute("data-next", "");
  }
  await expect(map.locator('[data-step="brief"]')).toHaveAttribute("data-next", "");
  await expect(map.locator('[data-outcome="rejected"]')).not.toHaveAttribute("data-next", "");
  const panel = map.getByRole("region", { name: "Selected step" });
  await expect(panel.getByRole("heading", { name: "Compare with saved copy" })).toBeVisible();
  await expect(panel.getByRole("link", { name: /pipeline\.ts/ })).toHaveAttribute("href", /lib\/account-signal\/pipeline\.ts$/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
});
