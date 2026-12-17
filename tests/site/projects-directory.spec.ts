import { expect, test } from "@playwright/test";

test("filters preserve focus, scroll and an open matching preview without route requests", async ({ page }) => {
  await page.goto("/projects?category=technical#directory");
  await page.evaluate(() => document.fonts.ready);
  const card = page.locator("#directory article").filter({
    has: page.locator('a[href^="/work/detector-coverage-atlas"]'),
  }).filter({ has: page.locator("details") });
  const preview = card.locator("details");
  await preview.locator("summary").click();
  const mobile = page.getByRole("combobox", { name: "Project focus", exact: true });
  const control = await mobile.isVisible()
    ? mobile
    : page.getByRole("button", { name: "All projects", exact: true });
  await control.focus();
  await control.scrollIntoViewIfNeeded();
  const before = await page.evaluate(() => window.scrollY);
  const requests: string[] = [];
  page.on("request", request => {
    const url = new URL(request.url());
    if (url.pathname === "/projects" && (request.isNavigationRequest() || url.searchParams.has("_rsc"))) {
      requests.push(request.url());
    }
  });
  if (await mobile.isVisible()) await mobile.selectOption("All work");
  else await control.press("Enter");
  await expect(page).toHaveURL(/\/projects#directory$/);
  await expect(control).toBeFocused();
  await expect(preview).toHaveAttribute("open", "");
  expect(Math.abs(await page.evaluate(() => window.scrollY) - before)).toBeLessThanOrEqual(1);
  expect(requests).toEqual([]);
  const groups = page.locator('#directory [role="group"]');
  for (const group of await groups.all()) {
    if (await group.isVisible()) {
      expect(await group.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    }
  }
});

test("search and clear keep focus and share their state across reload and history", async ({ page }) => {
  await page.goto("/projects#directory");
  const search = page.getByRole("searchbox", { name: "Search projects" });
  await search.pressSequentially("detector coverage");
  await expect(search).toHaveValue("detector coverage");
  await expect(search).toBeFocused();
  await expect(page.getByRole("status")).toHaveText("1 matching project");
  expect(new URL(page.url()).searchParams.get("q")).toBe("detector coverage");
  await page.reload();
  await expect(search).toHaveValue("detector coverage");
  await search.fill("no-such-project-qa");
  await expect(page.getByRole("status")).toHaveText("0 matching projects");
  const clear = page.getByRole("button", { name: "Clear filters", exact: true });
  await clear.focus();
  await clear.press("Enter");
  await expect(clear).toBeFocused();
  await expect(clear).toHaveAttribute("aria-disabled", "true");
  await expect(search).toHaveValue("");
  await expect(page).toHaveURL(/\/projects#directory$/);
  await search.fill("detector");
  await page.locator('#directory a[href^="/work/detector-coverage-atlas?"]').last().click();
  await expect(page).toHaveURL(/\/work\/detector-coverage-atlas\?from=projects&q=detector$/);
  await page.goBack();
  await expect(search).toHaveValue("detector");
  await expect(page.getByRole("status")).toHaveText("1 matching project");
});

test("changing filters without a fragment does not add an anchor jump", async ({ page }) => {
  await page.goto("/projects");
  const search = page.getByRole("searchbox", { name: "Search projects" });
  await search.fill("detector");
  await expect(page).toHaveURL(/\/projects\?q=detector$/);
});

test("directory sorting is shareable and preserves category, search, and focus", async ({ page }) => {
  await page.goto("/projects?sort=title#directory");
  const sort = page.getByRole("combobox", { name: "Sort projects" });
  await expect(sort).toHaveValue("title");
  const titles = await page.locator("#directory article h3").allTextContents();
  expect(titles.length).toBeGreaterThan(1);
  expect(titles).toEqual([...titles].sort((a, b) => a.localeCompare(b)));

  // Playwright selectOption changes the value without granting focus; simulate a focused control.
  await sort.focus();
  await sort.selectOption("stage");
  await expect(sort).toBeFocused();
  expect(new URL(page.url()).searchParams.get("sort")).toBe("stage");

  await page.getByRole("searchbox", { name: "Search projects" }).fill("detector");
  const parsed = new URL(page.url());
  expect(parsed.searchParams.get("q")).toBe("detector");
  expect(parsed.searchParams.get("sort")).toBe("stage");
  await page.reload();
  await expect(sort).toHaveValue("stage");
  await expect(page.getByRole("searchbox", { name: "Search projects" })).toHaveValue("detector");

  await sort.focus();
  await sort.selectOption("featured");
  expect(new URL(page.url()).searchParams.has("sort")).toBe(false);
  await expect(sort).toBeFocused();
});

test("category selection slides a decorative indicator under the chosen filter", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "site-mobile", "Category buttons are hidden at phone width; the select is used instead.");
  await page.goto("/projects#directory");
  const group = page.getByRole("group", { name: "Project categories" });
  const indicator = group.locator("[data-sliding-indicator]");
  await expect(indicator).toHaveCount(1);
  await expect(indicator).toHaveAttribute("aria-hidden", "true");
  const boxOf = async (name: string) => (await group.getByRole("button", { name, exact: true }).boundingBox())!;
  const near = async (name: string) => {
    const target = await boxOf(name);
    await expect.poll(async () => {
      const box = (await indicator.boundingBox())!;
      return Math.abs(box.x - target.x) + Math.abs(box.y - target.y) + Math.abs(box.width - target.width);
    }).toBeLessThan(2);
  };
  await near("All projects");
  const next = group.getByRole("button").nth(1);
  const nextName = (await next.textContent())!.trim();
  await next.click();
  await expect(next).toHaveAttribute("aria-pressed", "true");
  await near(nextName);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
});
