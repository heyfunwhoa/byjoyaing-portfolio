import { expect, test } from "@playwright/test";

test("Work shows the Rapid7 and Truffle field examples with their sources", async ({
  page,
}) => {
  await page.goto("/work#gtm-strategy");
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
  ).toHaveAttribute("href", "/work#people-leadership");
  await expect(workflow.getByRole("button", { name: "LimaCharlie" })).toHaveCount(0);
});

test("Account Intelligence is a personal design and points to the field work in Work", async ({ page }) => {
  await page.goto("/work/account-intelligence");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("A signal feed for the accounts a seller owns");
  await expect(page.locator("#workflow")).toHaveCount(0);
  await expect(page.getByText(/not employer software/).first()).toBeVisible();
  await expect(page.locator("main header").getByRole("link", { name: "Work", exact: true })).toHaveAttribute("href", "/work#gtm-strategy");
});

test("the retired research route returns to the case study", async ({ page }) => {
  await page.goto("/account-signal");
  await expect(page).toHaveURL(/\/work\/account-intelligence$/);
});
