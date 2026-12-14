import { expect, test } from "@playwright/test";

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
