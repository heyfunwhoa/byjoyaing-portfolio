import { expect, test } from "@playwright/test";

test("the fictional coaching handoff preserves the seller’s open notebook", async ({ page, context }) => {
  await page.goto("/field-notes");
  const practice = page.locator("#discovery-practice");
  await expect(practice.getByRole("link", { name: "Coach this call" })).toHaveAttribute("href", "/field-notes/sales-coaching");
  await practice.getByRole("link", { name: "Open the notebook" }).click();
  await page.getByRole("tab", { name: "Prepare" }).press("ArrowRight");
  await page.getByLabel("Problem in the buyer’s words").fill("The team rebuilds the evidence list.");
  await page.getByRole("tab", { name: "Review" }).click();
  await page.getByLabel("Internal evidence gap").fill("Private practice note");
  await expect(page.getByLabel("Buyer recap draft")).toHaveValue(/team rebuilds/);
  await expect(page.getByLabel("Buyer recap draft")).not.toHaveValue(/Private practice/);

  const opened = context.waitForEvent("page");
  await page.getByRole("link", { name: /Coach this call/ }).click();
  const coaching = await opened;
  await expect(coaching).toHaveURL(/\/field-notes\/sales-coaching$/);
  await coaching.getByText("Compare your decision with the coaching notes").click();
  await expect(coaching.getByText("Stay in Discovery. Keep the forecast in Pipeline.")).toBeVisible();
  await coaching.getByRole("link", { name: "Read Maya and Eli’s call" }).click();
  await expect(coaching.getByRole("heading", { name: "Worked example" })).toBeVisible();
  await expect(page.getByLabel("Internal evidence gap")).toHaveValue("Private practice note");
});

test("coaching page includes the scorecard and a sample coaching note", async ({ page }) => {
  await page.goto("/field-notes/sales-coaching");
  const scorecard = page.getByRole("region", { name: "Coaching scorecard" });
  await expect(scorecard.getByRole("heading", { level: 3 })).toHaveText(["Implicate the pain", "Metrics", "Mutual next step"]);
  await expect(page.getByRole("region", { name: "Sample coaching note" })).toContainText("Maya");
});
