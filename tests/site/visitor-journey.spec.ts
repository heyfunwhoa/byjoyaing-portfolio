import { expect, test } from "@playwright/test";

// Cross-page smoke complements the existing per-route, mobile, and form suites.
// It never submits contact forms or calls external services.
test("visitor can discover a documented project and reach Contact", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "site-desktop", "Run explicit width matrix once.");
  await page.route("**/api/contact", (route) => route.abort());
  await page.route("**/api/request-resume", (route) => route.abort());

  for (const width of [375, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await page.locator('main a[href="/side-quests"]').first().click();
    await expect(page).toHaveURL(/\/side-quests$/);
    // Selected projects is marked "Work in progress" for the staged release, so the directory is reached by its URL.
    await expect(page.getByText("Work in progress", { exact: true })).toBeVisible();
    await page.goto("/projects#directory");

    const search = page.getByRole("searchbox", { name: "Search projects" });
    await search.fill("secret scanning atlas");
    await expect(page.getByRole("status")).toHaveText("1 matching project");
    const card = page.locator("#directory article").filter({
      has: page.getByRole("heading", { name: "secret scanning atlas", exact: true }),
    });
    await card.locator('a[href^="/work/detector-coverage-atlas?"]').last().click();
    await expect(page).toHaveURL(/\/work\/detector-coverage-atlas\?from=projects/);
    await expect(page.getByRole("heading", { name: "What this comparison can tell you" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Inspect source attribution" })).toHaveAttribute("href", "#attribution");

    const nav = page.getByRole("navigation", { name: "Primary" });
    const toggle = nav.getByRole("button", { name: "Open navigation menu" });
    if (await toggle.isVisible()) await toggle.click();
    await nav.getByRole("link", { name: "Contact", exact: true }).click();
    await expect(page).toHaveURL(/\/contact$/);
    await expect(page.getByRole("main")).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
  }
});


test("homepage evidence and Field Notes next steps open their destinations", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "site-desktop", "This journey checks each direct link once.");
  for (const [label, id] of [
    ["See how I coach sellers", "people-leadership"],
    ["Read the deal story", "enterprise-sales"],
    ["See the playbooks in practice", "gtm-strategy"],
  ]) {
    await page.goto("/");
    await page.getByRole("link", { name: new RegExp(label) }).press("Enter");
    await expect(page.locator("#" + id + " button")).toHaveAttribute("aria-expanded", "true");
  }
  for (const [guide, target] of [
    ["build-the-motion", "/experience#gtm-strategy"],
    ["enterprise-deal", "/experience#enterprise-sales"],
    ["multithreading", "/field-notes/playbooks#playbook-champion-development"],
  ]) {
    await page.goto("/field-notes/" + guide);
    const nextStep = page.getByRole("complementary", { name: "Next step" }).getByRole("link");
    await expect(nextStep).toHaveAttribute("href", target);
    await nextStep.press("Enter");
    await expect(page).toHaveURL((url) => url.pathname + url.hash === target);
  }
  await expect(page.getByRole("article", { name: "Champion development" }).locator("details")).toHaveAttribute("open", "");
});


test("multithreading guides a mobile reader from the access gap to a next conversation", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "site-desktop", "Run the mobile exercise once.");
  await page.setViewportSize({ width: 375, height: 900 });
  await page.goto("/field-notes/multithreading");
  await page.getByRole("link", { name: "Explore the example", exact: true }).press("Enter");
  const exercise = page.getByRole("region", { name: "Illustrative stakeholder mapping exercise" });
  await expect(exercise.getByText("Step 1 of 3")).toBeVisible();
  await exercise.getByRole("button", { name: "Next: Find the gap" }).press("Enter");
  await expect(exercise.getByRole("heading", { name: "Find the gap" })).toBeFocused();
  await expect(exercise.getByText(/Access to the economic buyer is developing/)).toBeVisible();
  await exercise.getByRole("button", { name: "Sales leader view" }).press("Enter");
  await expect(exercise.getByText("Leader coaching question")).toBeVisible();
  await exercise.getByRole("button", { name: "Next: Plan the conversation" }).press("Enter");
  await expect(exercise.getByRole("heading", { name: "Plan the conversation" })).toBeFocused();
  await exercise.getByRole("button", { name: "Seller view" }).press("Enter");
  await expect(exercise.getByText("Suggested wording to adapt")).toBeVisible();
  await exercise.getByRole("link", { name: "Read the coaching takeaway" }).press("Enter");
  await expect(page).toHaveURL(/#coaching$/);
  await exercise.getByRole("button", { name: "Reset example" }).press("Enter");
  await expect(exercise.getByText("Step 1 of 3")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("enterprise deal guide leads from the walkthrough to the separate decision packet", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "site-desktop", "Run the phone and desktop matrix once.");
  for (const width of [375, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/field-notes/enterprise-deal");
    await page.getByRole("link", { name: "Start the walkthrough" }).press("Enter");
    await expect(page).toHaveURL(/#deal-walkthrough$/);

    const journey = page.getByRole("region", { name: "Interactive enterprise deal journey" });
    for (let index = 2; index <= 6; index++) {
      await journey.getByRole("button", { name: /^Next:/ }).press("Enter");
      await expect(journey.getByText(`Decision ${index} of 6`)).toBeVisible();
      await expect(journey.getByRole("heading", { level: 3 })).toBeFocused();
    }
    await journey.getByRole("link", { name: "See the worked decision packet" }).press("Enter");
    await expect(page).toHaveURL(/#decision-packet$/);
    const packet = page.getByRole("region", { name: "The buying decision packet" });
    await expect(packet.getByText("Separate worked example · Alderworks")).toBeVisible();
    await expect(packet.getByRole("heading", { name: "Recommendation: Defer the purchase" })).toBeVisible();
    await expect(packet.getByRole("heading", { name: "MEDDPICC evidence review" })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});
