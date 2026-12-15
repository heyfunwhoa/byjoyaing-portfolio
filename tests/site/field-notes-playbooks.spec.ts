import { expect, test, type Locator, type Page } from "@playwright/test";

// Run the explicit matrix once in the existing production-build browser suite.
// No credentials, hosted-preview bypasses, external navigation or writes.
test.beforeEach(async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "site-desktop", "Explicit playbook matrix runs once.");
  await page.route("**/api/contact", (route) => route.abort());
  await page.route("**/api/request-resume", (route) => route.abort());
});

async function expectReflow(page: Page, card?: Locator) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  if (card) {
    const clipped = await card.locator("h3, p, a, summary, dt, dd").evaluateAll((elements) =>
      elements.filter((element) => element.getClientRects().length > 0)
        .filter((element) => element.scrollWidth > element.clientWidth + 1)
        .map((element) => element.textContent?.trim().slice(0, 80)),
    );
    expect(clipped, "Visible card content must not clip horizontally").toEqual([]);
  }
}

for (const width of [375, 768, 1280]) {
  test("all playbook outlines support keyboard expansion and reflow at " + width + "px", async ({ page }) => {
    test.setTimeout(60_000);
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.setViewportSize({ width, height: 900 });
    const response = await page.goto("/field-notes/playbooks");
    expect(response?.status()).toBe(200);
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches)).toBe(true);
    const nav = page.getByRole("navigation", { name: "Playbook Library sections", exact: true });
    const names: string[] = [];

    for (const [id, linkName, count] of [
      ["sales-playbooks", "Sales playbooks · 10", 10],
      ["marketing-playbooks", "Marketing playbooks · 5", 5],
    ] as const) {
      if (width < 640) await nav.locator("summary").press("Enter");
      await nav.getByRole("link", { name: linkName, exact: true }).press("Enter");
      await expect(page).toHaveURL(new RegExp("#" + id + "$"));
      const section = page.locator("#" + id);
      if (width < 640) {
        await expect(nav.locator("summary")).toContainText(linkName);
      } else {
        await expect(nav.getByRole("link", { name: linkName, exact: true })).toHaveAttribute("aria-current", "location");
      }
      if (width < 640) {
        await expect(section).toBeFocused();
        await expect(nav.locator("details")).not.toHaveAttribute("open", "");
      }
      const cards = section.getByRole("article");
      await expect(cards).toHaveCount(count);
      await expect(section.getByRole("heading", { level: 2 })).toBeInViewport();
      await expect(section.locator("details[open]")).toHaveCount(0);
      await expectReflow(page);

      const first = (await cards.nth(0).boundingBox())!;
      const second = (await cards.nth(1).boundingBox())!;
      if (width < 768) {
        expect(second.y).toBeGreaterThanOrEqual(first.y + first.height);
      } else {
        expect(Math.abs(first.y - second.y)).toBeLessThan(2);
        expect(second.x).toBeGreaterThanOrEqual(first.x + first.width);
      }

      await cards.first().locator("summary").focus();
      for (let index = 0; index < count; index++) {
        const card = cards.nth(index);
        await expect(card.getByText("Connected work", { exact: true })).toBeHidden();

        const summary = card.locator("summary");
        const details = card.locator("details");
        // Visible "View outline" leads the accessible name (WCAG 2.5.3); the
        // playbook title follows in screen-reader text to keep names distinct.
        await expect(summary).toHaveAccessibleName(/^View outline\s+for .+$/);
        const name = (await summary.textContent())!.replace(/\s+/g, " ").trim();
        names.push(name);
        await expect(summary).toBeFocused();
        await expect(summary).toBeInViewport();
        expect((await summary.boundingBox())!.height).toBeGreaterThanOrEqual(44);
        expect(await summary.evaluate((element) => {
          const style = getComputedStyle(element);
          return element.matches(":focus-visible") &&
            style.outlineStyle !== "none" &&
            parseFloat(style.outlineWidth) >= 2 &&
            style.outlineColor !== "rgba(0, 0, 0, 0)";
        }), "Keyboard focus must have a visible outline").toBe(true);
        await expect(card.locator("dl").first()).toBeHidden();
        await page.keyboard.press("Enter");
        await expect(details).toHaveAttribute("open", "");
        await expect(card.locator("dl").first()).toBeVisible();
        await expect(card.getByRole("list", { name: "Playbook stages" }).getByRole("heading")).toHaveText(["Before", "During", "After"]);
        await expect(card.getByText("Next to build", { exact: true })).toBeVisible();
        if (id === "sales-playbooks") {
          await expect(card.getByText("Evidence to move forward", { exact: true })).toBeVisible();
          await expect(card.getByText("When to pause or walk away", { exact: true })).toBeVisible();
        }
        // Held (unlisted) projects are not promoted, so some playbooks have no connected work.
        const related = card.locator("details ul a");
        await expect(card.getByText("Connected work", { exact: true })).toHaveCount(await related.count() > 0 ? 1 : 0);
        for (const link of await related.all()) {
          await expect(link).toBeVisible();
          expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(44);
        }
        await expectReflow(page, card);
        await page.keyboard.press("Space");
        await expect(details).not.toHaveAttribute("open", "");
        await expect(summary).toBeFocused();
        if (index < count - 1) await page.keyboard.press("Tab");
      }
    }
    expect(new Set(names).size).toBe(15);
    await expectReflow(page);
    expect(errors).toEqual([]);
  });
}

test("connected work and existing guides support a browser round trip", async ({ page }) => {
  test.setTimeout(60_000);
  await page.goto("/field-notes/playbooks");
  const connections = page.locator("article details ul a");
  const hrefs = [...new Set(await connections.evaluateAll((links) => links.map((link) => link.getAttribute("href")!)))];
  expect(hrefs.length).toBeGreaterThan(0);
  const guides = ["/field-notes/enterprise-deal", "/field-notes/multithreading"];
  for (const href of [...hrefs, ...guides]) {
    if (!href.startsWith("/")) {
      expect(href).toBe("https://github.com/heyfunwhoa/security-market-map");
      continue;
    }
    if (!guides.includes(href)) expect(href).toMatch(/^\/work\/[a-z0-9-]+$/);
    const details = page.locator("details").filter({ has: page.locator(`a[href="${href}"]`) }).first();
    if (await details.getAttribute("open") === null) await details.locator("summary").click();
    await details.locator(`a[href="${href}"]`).first().click();
    await expect(page).toHaveURL(new RegExp(href + "$"));
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await page.goBack();
    await expect(page).toHaveURL(/\/field-notes\/playbooks$/);
    await expect(page.locator("#sales-playbooks article")).toHaveCount(10);
  }
});

test("outlines remain useful with JavaScript disabled", async ({ browser, baseURL }) => {
  const context = await browser.newContext({
    baseURL,
    javaScriptEnabled: false,
    reducedMotion: "reduce",
    viewport: { width: 375, height: 900 },
    serviceWorkers: "block",
  });
  try {
    const page = await context.newPage();
    expect((await page.goto("/field-notes/playbooks"))?.status()).toBe(200);
    for (const id of ["sales-playbooks", "marketing-playbooks"]) {
      const card = page.locator("#" + id + " article").first();
      await expect(card.getByText("Connected work", { exact: true })).toBeHidden();
      const summary = card.locator("summary");
      await summary.focus();
      await summary.press("Enter");
      await expect(card.locator("details")).toHaveAttribute("open", "");
      const connected = await card.locator("details ul a").count();
      await expect(card.getByText("Connected work", { exact: true })).toHaveCount(connected > 0 ? 1 : 0);
      await expect(card.getByText("Next to build", { exact: true })).toBeVisible();
      await summary.press("Space");
      await expect(card.locator("dl").first()).toBeHidden();
    }
    await page.goto("/field-notes#playbook-partner-campaigns");
    await page.getByRole("link", { name: "Open Partner campaigns in the Playbook Library" }).click();
    const shared = page.getByRole("article", { name: "Partner campaigns" });
    await expect(shared.locator("details")).toHaveAttribute("open", "");
    const sharedConnected = await shared.locator("details ul a").count();
    await expect(shared.getByText("Connected work", { exact: true })).toHaveCount(sharedConnected > 0 ? 1 : 0);
  } finally {
    await context.close();
  }
});

test("the index follows sell, coach, playbooks and market research", async ({ page }) => {
  await page.goto("/field-notes");
  await expect(page.locator("main section > h2")).toHaveText([
    "How I know discovery is working", "How I sell", "How I coach and build a team",
    "Playbooks and tools", "Recent notes", "The atlases", "See the work behind the ideas",
  ]);
  const practice = page.locator("#discovery-practice");
  await expect(practice.getByRole("link")).toHaveText(["Open the notebook", "Coach this call"]);

  const sell = page.getByRole("region", { name: "How I sell" });
  for (const [name, slug] of [
    ["Run an enterprise deal", "enterprise-deal"], ["Map a buying group", "multithreading"],
    ["Close and hand off", "close-to-handoff"],
  ]) {
    await expect(sell.getByRole("link", { name, exact: true })).toHaveAttribute("href", "/field-notes/" + slug);
  }
  await expect(sell.getByRole("link", { name: /brief, scorecard and action plan.*GitHub/ })).toHaveAttribute(
    "href", "https://github.com/heyfunwhoa/byjoyaing-portfolio/blob/main/docs/enterprise-evaluation/case-study.md",
  );
  const coach = page.getByRole("region", { name: "How I coach and build a team" });
  await expect(coach.getByRole("link", { name: "Build a sales motion" })).toHaveAttribute("href", "/field-notes/build-the-motion");
  await expect(coach.getByRole("link", { name: "Ramp a new AppSec seller" })).toHaveAttribute("href", "/field-notes/sales-coaching#ramp");

  const tools = page.getByRole("region", { name: "Playbooks and tools" });
  await expect(tools.getByRole("link", { name: "Use AI in selling" })).toHaveAttribute("href", "/field-notes/ai-in-the-sales-cycle");

  const market = page.getByRole("region", { name: "Recent notes" });
  for (const [title, href] of [
    ["What a rotation-guide audit taught me about evidence", "/field-notes/rotation-audit"],
    ["The developer workstation is the new soft target", "/field-notes/developer-workstations"],
  ]) {
    const link = market.getByRole("link", { name: title });
    await expect(link).toHaveAttribute("href", href);
    await link.press("Enter");
    await expect(page).toHaveURL((url) => url.pathname === href);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await page.goBack();
  }
  await expect(page.getByRole("region", { name: "The atlases" }).getByRole("heading", { name: "partner atlas" })).toBeVisible();

  await tools.getByRole("link", { name: "Browse the Playbook Library" }).press("Enter");
  await expect(page).toHaveURL(/\/field-notes\/playbooks$/);
  await page.getByRole("link", { name: "Back to Field Notes" }).click();
  await expect(page.getByRole("link", { name: "Request a walkthrough" })).toHaveAttribute("href", "/contact");
});

test("shared and legacy links open the exact outline, while index fragments stay on the index", async ({ page }) => {
  const library = "/field-notes/playbooks";
  for (const id of ["stalled-deal-recovery", "partner-campaigns"]) {
    const hash = "#playbook-" + id;
    await page.goto(library + hash);
    const target = page.locator(hash);
    await expect(target).toBeVisible();
    await expect(target.locator("..")).toHaveAttribute("open", "");
    const details = target.locator("..");
    await expect(details.getByRole("link", { name: /Link to this playbook/ })).toHaveAttribute("href", hash);
    await expect.poll(() => target.evaluate((element) => {
      const heading = element.closest("article")!.querySelector("h3")!.getBoundingClientRect();
      const nav = document.querySelector("[data-on-this-page]")!.getBoundingClientRect();
      return heading.top >= nav.bottom && heading.bottom <= window.innerHeight;
    })).toBe(true);
    await page.goto("/field-notes" + hash);
    await expect(page).toHaveURL(new RegExp(library + hash + "$"));
    await expect(target).toBeVisible();
  }
  await page.goto("/field-notes#marketing-playbooks");
  await expect(page).toHaveURL(/\/field-notes\/playbooks#marketing-playbooks$/);
  await page.goto("/field-notes#private");
  const next = page.getByRole("region", { name: "See the work behind the ideas" });
  await expect(next.getByRole("link", { name: "Experience", exact: true })).toHaveAttribute("href", "/experience");
  await expect(next.getByRole("link", { name: "Projects", exact: true })).toHaveAttribute("href", "/side-quests");
  await expect(next.getByRole("link", { name: "Request a walkthrough" })).toBeInViewport();
  await expect(page).toHaveURL(/\/field-notes#private$/);
});

test("long guides show a decorative reading progress bar that fills on scroll", async ({ page }) => {
  await page.goto("/field-notes/close-to-handoff");
  const bar = page.locator("[data-reading-progress]");
  await expect(bar).toHaveCount(1);
  // The suite runs with reduced motion: the bar stays hidden.
  const display = () => bar.evaluate((el) => getComputedStyle(el).display);
  expect(await display()).toBe("none");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  expect(await display()).toBe("block");
  await expect(bar).toHaveAttribute("aria-hidden", "true");
  const scale = () => bar.evaluate((el) => new DOMMatrixReadOnly(getComputedStyle(el).transform).a);
  expect(await scale()).toBeLessThan(0.05);
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect.poll(scale).toBeGreaterThan(0.95);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
  await page.goto("/field-notes");
  await expect(page.locator("[data-reading-progress]")).toHaveCount(0);
});
