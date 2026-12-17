import { expect, test } from "@playwright/test";

test("project stories keep one contribution and reveal legacy status links", async ({ page }) => {
  test.skip(test.info().project.name !== "site-desktop", "This journey includes its own viewport matrix.");
  for (const width of [375, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    for (const slug of ["revenue-planning-simulator", "product-release-intelligence"]) {
      await page.goto(`/work/${slug}`);
      const main = page.getByRole("main");
      const contribution = main.locator("#contribution p");
      const contributionText = await contribution.innerText();
      await expect(main.getByText(contributionText, { exact: true })).toHaveCount(1);
      const details = main.locator("#how-it-works");
      const status = details.locator("#where-it-stands");
      const stageText = await status.locator("p").first().textContent();
      await expect(main.getByText(stageText!, { exact: true })).toHaveCount(1);
      await expect(status).toBeHidden();
      await expect(main.getByRole("link", { name: "Current status", exact: true })).toHaveCount(0);

      const headings = await main.locator("#problem h2, #contribution h2, #example h2").allTextContents();
      expect(headings).toEqual(["The problem", "My contribution", "One example"]);
      const contents = main.getByRole("navigation", { name: "Case study contents" });
      if (width < 640) await contents.locator("summary").press("Enter");
      await contents.getByRole("link", { name: "How it works", exact: true }).click();
      await expect(status).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);

      const summary = details.locator("summary");
      await summary.focus();
      await page.keyboard.press("Space");
      await expect(details).not.toHaveAttribute("open", "");
      await expect(summary).toBeFocused();
      expect(await summary.evaluate((element) => Number.parseFloat(getComputedStyle(element).outlineWidth))).toBeGreaterThan(0);
      await page.keyboard.press("Enter");
      await expect(status).toBeVisible();

      await page.goto(`/work/${slug}#where-it-stands`);
      await expect(status).toBeVisible();
      await page.reload();
      await expect(status).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
    }
  }
});

test("Projects landing leads with the two resources, one academy entry and a curated directory", async ({ page }) => {
  test.skip(test.info().project.name !== "site-desktop", "Run the presentation journey once.");
  await page.goto("/projects");
  // Held GTM system projects are unlisted: still reachable by URL, but not promoted here.
  await expect(page.getByRole("heading", { name: "GTM Revenue OS" })).toHaveCount(0);
  await expect(page.locator("#directory a[href^='/work/revenue-planning-simulator'], #directory a[href^='/work/gtm-operating-plan']")).toHaveCount(0);
  const directoryLinks = await page.locator("#directory h3 a").evaluateAll(links => links.map(link => link.getAttribute("href")!.split("?")[0]));
  expect(directoryLinks.sort()).toEqual(["/work/a-keys-day", "/work/competitive-intelligence-engine", "/work/detector-coverage-atlas"]);

  await page.goto("/side-quests");
  await expect(page.getByRole("heading", { name: "GTM Revenue OS" })).toHaveCount(0);
  await expect(page.locator("main a[href^='https://stack.kristenaing.com'], main a[href^='https://secrets.kristenaing.com']")).toHaveCount(0);
  // Staged release: Builder Academy shows a label; the three atlases offer a walkthrough request, not a link to the live sites. Account Signals is described with sample data, no link.
  await expect(page.getByText("Coming soon", { exact: true })).toHaveCount(1);
  await expect(page.locator("main a[href^='/contact?reason=walkthrough-']")).toHaveCount(3);
  await expect(page.getByRole("heading", { name: "Account Signals" })).toBeVisible();
  await expect(page.locator("main a[href='/builder-academy'], main a[href='/projects#directory']")).toHaveCount(0);
  await expect(page.getByText("Prototype", { exact: true })).toHaveCount(0);
  await expect(page.locator("a[href*='gtm-revenue-os'], a[href*='vercel.app']")).toHaveCount(0);

  // The Academy page stays reachable by direct URL so older links keep working.
  await page.goto("/builder-academy");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

  for (const width of [375, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/side-quests");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
    await page.goto("/projects");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
  }

  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/projects");
  await page.evaluate(() => {
    document.documentElement.style.zoom = "2";
  });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
});


test("curated directory distinguishes interactive examples and project pages", async ({ page }) => {
  await page.goto("/projects");
  const directory = page.locator("#directory");
  const examples = directory.getByRole("link", { name: /^Try the example/ });
  await expect(examples).toHaveCount(2);
  await expect(examples.nth(0)).toHaveAttribute("href", "/work/detector-coverage-atlas?from=projects");
  await expect(examples.nth(1)).toHaveAttribute("href", "/work/competitive-intelligence-engine?from=projects");
  await expect(directory.getByRole("link", { name: /^Explore the project/ })).toHaveAttribute("href", "/work/a-keys-day?from=projects");
  await examples.nth(0).press("Enter");
  await expect(page).toHaveURL(/\/work\/detector-coverage-atlas/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});


test("case-study contents open the example and distinguish proposed measures", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "site-desktop", "This journey checks the mobile menu once.");
  await page.setViewportSize({ width: 375, height: 900 });
  await page.goto("/work/customer-feedback-intelligence");
  const contents = page.getByRole("navigation", { name: "Case study contents" });
  await contents.locator("summary").press("Enter");
  await expect(contents.getByRole("link", { name: "Proposed measures" })).toHaveAttribute("href", "#outcomes-title");
  await contents.getByRole("link", { name: "See the example" }).press("Enter");
  await expect(page.locator("#guided-example")).toHaveAttribute("open", "");
  await expect(contents.locator("details")).not.toHaveAttribute("open", "");
});
