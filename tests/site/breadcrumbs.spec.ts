import { expect, test } from "@playwright/test";

const lessons = [
  ["/builder-academy/programming", "Programming Foundations"],
  ["/builder-academy/version-control", "Git Workflow Essentials"],
  ["/builder-academy/systems", "Systems Engineering"],
  ["/builder-academy/dependencies/lockfiles", "Lockfiles & Reproducible Builds"],
  ["/builder-academy/devops/build-rate-limits", "Build Rate Limits"],
  ["/builder-academy/playground", "Playground"],
  ["/builder-academy/playground/skill-builder", "Build a Skill"],
  ["/builder-academy/playground/research-pipeline", "Research Pipeline Simulator"],
  ["/builder-academy/journeys/prompting", "Prompting Journey"],
  ["/builder-academy/journeys/source-verification", "Source Verification Journey"],
  ["/builder-academy/identity-journey", "Identity Journey Lab"],
  ["/builder-academy/credential-risk", "Credential to Identity Risk"],
];

test("direct lesson links expose a usable hierarchy without missing category pages", async ({ page }) => {
  for (const [url, title] of lessons) {
    await page.goto(url);
    const trail = page.getByRole("navigation", { name: "Breadcrumb", exact: true });
    await expect(trail).toHaveCount(1);
    await expect(trail.locator('[aria-current="page"]')).toHaveText(title);
    await expect(trail.getByRole("link", { name: "Builder Academy", exact: true })).toHaveAttribute("href", "/builder-academy");
    const destinations = await trail.getByRole("link").evaluateAll(links => links.map(link => link.getAttribute("href")));
    expect(destinations.every(href => ["/", "/side-quests", "/builder-academy", "/builder-academy/playground"].includes(href!))).toBe(true);
    for (const link of await trail.getByRole("link").all()) {
      const box = await link.boundingBox();
      expect(box!.height).toBeGreaterThanOrEqual(44);
    }
    expect(await trail.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  }
});

test("a nested lab can return through Playground to Academy using keyboard links", async ({ page }) => {
  await page.goto("/builder-academy/playground/research-pipeline");
  let trail = page.getByRole("navigation", { name: "Breadcrumb", exact: true });
  const parent = trail.getByRole("link", { name: "Playground", exact: true });
  await parent.focus();
  await expect(parent).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/builder-academy\/playground$/);
  trail = page.getByRole("navigation", { name: "Breadcrumb", exact: true });
  await trail.getByRole("link", { name: "Builder Academy", exact: true }).click();
  await expect(page).toHaveURL(/\/builder-academy$/);
});

const supportingPages = [
  ["/projects?category=technical", "Projects", "Side Quests", "/side-quests"],
  ["/experience", "Experience", "Work", "/work"],
  ["/capabilities", "Capabilities", "Work", "/work"],
  ["/builder-academy", "Builder Academy", "Side Quests", "/side-quests"],
  ["/account-signal", "LimaCharlie research brief", "Side Quests", "/side-quests"],
  ["/private-work", "Private case studies", "Field Notes", "/field-notes"],
];

test("supporting pages have one wrapping breadcrumb and working parent links", async ({ page }) => {
  for (const [url, title, parentName, parentUrl] of supportingPages) {
    await page.goto(url);
    const trail = page.getByRole("navigation", { name: "Breadcrumb", exact: true });
    await expect(trail).toHaveCount(1);
    await expect(trail.locator('[aria-current="page"]')).toHaveText(title);
    await expect(trail.locator('[aria-current="page"]')).not.toHaveAttribute("href");
    expect(await trail.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
    const parent = trail.getByRole("link", { name: parentName, exact: true });
    await expect(parent).toHaveAttribute("href", parentUrl);
    await parent.focus();
    await expect(parent).toBeFocused();
    await parent.press("Enter");
    await expect(page).toHaveURL(new RegExp(parentUrl === "/" ? "/$" : parentUrl + "$"));
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  }
});

test("primary destinations do not repeat the header hierarchy", async ({ page }) => {
  for (const url of ["/", "/about", "/work", "/field-notes", "/side-quests", "/contact"]) {
    await page.goto(url);
    await expect(page.getByRole("navigation", { name: "Breadcrumb", exact: true })).toHaveCount(0);
  }
});

test("case studies restore directory filters after reload", async ({ page }) => {
  await page.goto("/projects?category=technical&q=Atlas#directory");
  const openCase = page.locator('#directory a[href^="/work/detector-coverage-atlas?"]').last();
  await openCase.click();
  await expect(page).toHaveURL(/from=projects/);
  await page.reload();
  const back = page.getByRole("navigation", { name: "Breadcrumb", exact: true }).getByRole("link", { name: "Projects", exact: true });
  await expect(back).toHaveAttribute("href", "/projects?category=technical&q=Atlas#directory");
  const footerReturn = page.getByRole("link", { name: "Back to your project results" });
  await expect(footerReturn).toHaveAttribute("href", "/projects?category=technical&q=Atlas#directory");
  await footerReturn.press("Enter");
  await expect(page.getByRole("searchbox", { name: "Search projects" })).toHaveValue("Atlas");
  await expect(page.getByRole("status")).toContainText("1 matching project");
  await page.getByRole("button", { name: "Clear filters", exact: true }).click();
  await expect(page.getByRole("searchbox", { name: "Search projects" })).toHaveValue("");
});

test("case study trails follow the project's section", async ({ page }) => {
  await page.goto("/work/detector-coverage-atlas");
  let trail = page.getByRole("navigation", { name: "Breadcrumb", exact: true });
  await expect(trail.getByRole("link", { name: "Side Quests", exact: true })).toHaveAttribute("href", "/side-quests");
  await page.goto("/work/competitive-intelligence-engine");
  trail = page.getByRole("navigation", { name: "Breadcrumb", exact: true });
  await expect(trail.getByRole("link", { name: "Work", exact: true })).toHaveAttribute("href", "/work");
  await expect(trail.getByRole("link", { name: "Projects", exact: true })).toHaveCount(0);
});

test("direct case links return to all projects and return targets stay local", async ({ page }) => {
  await page.goto("/work/detector-coverage-atlas");
  await expect(page.getByRole("link", { name: "Back to all projects", exact: true })).toHaveAttribute("href", "/projects#directory");
  await expect(page.getByRole("navigation", { name: "Breadcrumb", exact: true }).getByRole("link", { name: "Projects", exact: true })).toHaveAttribute("href", "/projects#directory");
  await page.goto("/work/detector-coverage-atlas?from=projects&stage=Build&q=hello%26world&returnTo=https://example.com");
  const back = page.getByRole("navigation", { name: "Breadcrumb", exact: true }).getByRole("link", { name: "Projects", exact: true });
  await expect(back).toHaveAttribute("href", "/projects?stage=Build&q=hello%26world#directory");
  await back.click();
  await expect(page.getByRole("searchbox", { name: "Search projects" })).toHaveValue("hello&world");
});

test("general case sidebar returns to filtered directory results safely", async ({ page }) => {
  await page.goto("/work/revenue-planning-simulator");
  const sidebar = page.locator("aside");
  await expect(sidebar.getByRole("link", { name: "Browse the project directory", exact: true }))
    .toHaveAttribute("href", "/projects#directory");

  await page.goto("/work/revenue-planning-simulator?from=projects&category=revenue&stage=Build&q=plan%26budget&returnTo=https://example.com");
  const returnLink = sidebar.getByRole("link", { name: "Back to your project results", exact: true });
  await expect(returnLink).toHaveAttribute("href", "/projects?category=revenue&stage=Build&q=plan%26budget#directory");
  await returnLink.press("Enter");
  await expect(page.getByRole("searchbox", { name: "Search projects" })).toHaveValue("plan&budget");
});

test("general case disclosure has an accessible touch target and keyboard toggle", async ({ page }) => {
  await page.goto("/work/revenue-planning-simulator");
  const summary = page.locator("summary").filter({ hasText: "Workflow and next steps" });
  const disclosure = summary.locator("xpath=..");
  await expect(disclosure).not.toHaveAttribute("open");
  const bounds = await summary.boundingBox();
  expect(bounds).not.toBeNull();
  expect(bounds!.height).toBeGreaterThanOrEqual(44);
  await summary.focus();
  await expect(summary).toBeFocused();
  await expect(summary).toHaveCSS("outline-style", "solid");
  await summary.press("Enter");
  await expect(disclosure).toHaveAttribute("open", "");
  await summary.press("Space");
  await expect(disclosure).not.toHaveAttribute("open");
});

test("project sequence follows filtered results and preserves context in both directions", async ({ page }) => {
  await page.goto("/projects?category=customer#directory");
  const destinations = await page.locator('#directory h3 a').evaluateAll(links => links.map(link => link.getAttribute("href")!));
  expect(destinations.length).toBeGreaterThan(1);
  await page.locator('#directory h3 a').first().click();
  let sequence = page.getByRole("navigation", { name: "Project results", exact: true });
  await expect(sequence.getByRole("link", { name: /^Previous/ })).toHaveCount(0);
  await expect(sequence.getByRole("link", { name: /^Next/ })).toHaveAttribute("href", destinations[1]);
  await sequence.getByRole("link", { name: /^Next/ }).press("Enter");
  sequence = page.getByRole("navigation", { name: "Project results", exact: true });
  await expect(sequence.getByRole("link", { name: /^Previous/ })).toHaveAttribute("href", destinations[0]);
  await sequence.getByRole("link", { name: /^Previous/ }).press("Enter");
  await expect(page).toHaveURL(new RegExp(destinations[0].replace(/[?]/g, "\\?") + "$"));
  await page.goto("/work/detector-coverage-atlas?from=projects&q=Atlas");
  await expect(page.getByRole("navigation", { name: "Project results", exact: true })).toHaveCount(0);
});
