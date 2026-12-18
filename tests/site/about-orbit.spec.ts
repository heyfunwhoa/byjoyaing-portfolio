import { expect, test } from "@playwright/test";

test("About orbit is discoverable and keyboard selection reveals the matching evidence", async ({
  page,
}) => {
  await page.goto("/about#how-i-work");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Strategist. Leader. Builder.",
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: "People first. Problem-driven. Systems-minded.",
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 2, name: "A life in progress.", exact: true }),
  ).toBeVisible();
  await expect(page.getByText("Career at a glance")).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Read the experience timeline" }),
  ).toHaveAttribute("href", "/experience");
  const orbit = page.locator("#how-i-work");
  await expect(
    orbit.getByRole("tab", { name: "Strategist", exact: true }),
  ).toBeVisible();
  await expect(
    orbit.getByRole("region", { name: "Enterprise selling overview" }),
  ).toBeVisible();
  const strategist = orbit.getByRole("tab", {
    name: "Strategist",
    exact: true,
  });
  await strategist.click();
  await expect(
    orbit.getByRole("tabpanel", { name: "Strategist", exact: true }),
  ).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(
    orbit.getByRole("tab", { name: "Leader", exact: true }),
  ).toBeFocused();
  await expect(
    orbit.getByRole("tabpanel", { name: "Leader", exact: true }),
  ).toBeVisible();
  await orbit
    .getByRole("button", { name: "Enterprise selling", exact: true })
    .click();
  await expect(
    orbit.getByRole("region", { name: "Enterprise selling overview" }),
  ).toBeVisible();
});

for (const width of [375, 768, 1280]) {
  test(`About orbit remains contained at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/about#how-i-work");
    await page.getByRole("tab", { name: "Builder", exact: true }).click();
    await expect(
      page.getByRole("tabpanel", { name: "Builder", exact: true }),
    ).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
  });
}

// 640px checks the reflow width of a 1280px window at 200% zoom.
// It is not a substitute for manual browser zoom or a screen-reader review.
for (const width of [375, 640, 768, 1280]) {
  for (const reducedMotion of ["reduce", "no-preference"] as const) {
    test(`About hero and interests at ${width}px with motion ${reducedMotion}`, async ({ page }, testInfo) => {
      test.skip(testInfo.project.name !== "site-desktop", "Explicit viewport matrix runs once.");
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ reducedMotion, colorScheme: "light" });
      await page.goto("/about");
      const hero = page.locator("main > section").first();
      const image = hero.getByRole("img", { name: "Illustrated portrait of Kristen Aing" });
      await expect(image).toHaveCount(1);
      await expect(image).toHaveAttribute("alt", "Illustrated portrait of Kristen Aing");
      await expect(image).toHaveAttribute("src", /home-portrait\.webp/);
      await expect.poll(() => image.evaluate((element: HTMLImageElement) =>
        element.complete && element.naturalWidth > 0,
      )).toBe(true);
      expect(await image.evaluate((element) => element.closest('[aria-hidden="true"]') === null)).toBe(true);
      if (width < 768) {
        const heading = await hero.getByRole("heading", { level: 1 }).boundingBox();
        const picture = await image.boundingBox();
        expect(picture!.x).toBeGreaterThanOrEqual(heading!.x + heading!.width);
        expect(picture!.y).toBeLessThan(heading!.y + heading!.height);
      }

      const section = page.getByRole("region", { name: "A life in progress.", exact: true });
      const cabinet = section.getByRole("region", { name: "Still exploring", exact: true });
      const details = cabinet.locator("details");
      const firstSummary = cabinet.locator("summary").first();
      const secondSummary = cabinet.locator("summary").nth(1);
      await expect(section).toContainText("traveling");
      for (const title of ["Travel", "Electronic music", "Making and fixing things", "Creative exploration", "Learning by doing"]) {
        await expect(section.getByRole("heading", { name: title, exact: true })).toBeVisible();
      }
      await expect(details).toHaveCount(2);
      for (const item of await details.all()) await expect(item).not.toHaveAttribute("open");
      const workshop = section.getByRole("region", { name: "Learning by doing", exact: true });
      const workshopLink = workshop.getByRole("link", { name: "See what I'm learning in the workshop →", exact: true });
      await expect(workshopLink).toHaveAttribute("href", "/about/workshop");
      await workshopLink.focus();
      await expect(workshopLink).toBeFocused();
      await expect(workshop.getByRole("button")).toHaveCount(0);
      await page.keyboard.press("Tab");
      await expect(firstSummary).toBeFocused();
      expect(await firstSummary.evaluate((element) => {
        const style = getComputedStyle(element);
        return style.outlineStyle !== "none" && parseFloat(style.outlineWidth) > 0;
      })).toBe(true);
      expect((await firstSummary.boundingBox())!.height).toBeGreaterThanOrEqual(44);
      await page.keyboard.press("Enter");
      await expect(details.first()).toHaveAttribute("open", "");
      await expect(cabinet.getByText("New practical skills and how everyday systems work.")).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      for (const element of [hero, image, firstSummary, section]) {
        const bounds = (await element.boundingBox())!;
        expect(bounds.x).toBeGreaterThanOrEqual(0);
        expect(bounds.x + bounds.width).toBeLessThanOrEqual(width);
      }
      expect(await hero.evaluate((element) => element.getAnimations({ subtree: true }).length)).toBe(0);
      expect(await section.evaluate((element) => element.getAnimations({ subtree: true }).length)).toBe(0);
      await page.keyboard.press("Space");
      await expect(details.first()).not.toHaveAttribute("open");
      await page.keyboard.press("Tab");
      await expect(secondSummary).toBeFocused();
      await page.keyboard.press("Enter");
      await expect(details.nth(1)).toHaveAttribute("open", "");
      await expect(cabinet.getByText(/Outside of work, I enjoy traveling/)).toBeVisible();
      await expect(details.nth(1).getByText("Creativity, energy and connection.")).toBeVisible();
      await page.keyboard.press("Space");
      await expect(details.nth(1)).not.toHaveAttribute("open");
      await page.keyboard.press("Tab");
      await expect(page.getByRole("link", { name: "See the atlas →", exact: true })).toBeFocused();
      await page.keyboard.press("Tab");
      await expect(page.getByRole("link", { name: "Start a conversation", exact: true })).toBeFocused();
      await page.keyboard.press("Shift+Tab");
      await page.keyboard.press("Shift+Tab");
      await expect(secondSummary).toBeFocused();
    });
  }
}

test("About education marks load beside visible credentials at phone and desktop widths", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "site-desktop", "Run the explicit viewport matrix once.");
  const marks = [
    { src: "/logos/education/ut-austin.svg", credential: "The University of Texas at Austin" },
    { src: "/logos/education/wgu.svg", credential: "Western Governors University" },
    { src: "/badges/aws-certified-cloud-practitioner.png", credential: "AWS Certified Cloud Practitioner" },
    { src: "/badges/aws-certified-ai-practitioner.png", credential: "AWS Certified AI Practitioner" },
  ] as const;

  for (const width of [375, 640, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/about#career-progression");
    const education = page.getByRole("heading", { name: "Education and continued learning" }).locator("..");
    for (const { src, credential } of marks) {
      // Vercel appends a deployment query to otherwise unchanged public asset paths.
      const image = education.locator(`img[src="${src}"], img[src^="${src}?"]`);
      await expect(image).toHaveCount(1);
      await expect(image).toHaveAttribute("alt", "");
      await expect.poll(() => image.evaluate((element: HTMLImageElement) =>
        element.complete && element.naturalWidth > 0,
      )).toBe(true);
      await expect(education.getByText(new RegExp(credential))).toBeVisible();
    }
    await expect(education).toContainText("Western Governors University");
    await expect(education.getByText("Completed", { exact: true })).toHaveCount(0);
    await expect(education.getByText("In progress", { exact: true })).toHaveCount(0);
    // Each credential is a list item: title first, then supporting detail and/or a status badge.
    const stacked = await education.getByRole("listitem").evaluateAll((items) =>
      items.map((item) => {
        const title = item.querySelector<HTMLElement>('[data-slot="item-title"]');
        const detail = item.querySelector<HTMLElement>('[data-slot="item-description"]');
        const badge = item.querySelector<HTMLElement>('[data-slot="badge"]');
        if (!title || !(detail || badge)) return false;
        return !detail || detail.getBoundingClientRect().top >= title.getBoundingClientRect().bottom - 1;
      }),
    );
    expect(stacked).toEqual([true, true, true, true]);
    await expect(education.getByText("Bachelor of Science in Advertising", { exact: true })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});


test("Mobile About header and footer remain readable and reachable", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "site-desktop", "Run explicit viewport assertions once.");
  for (const width of [320, 375, 640]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/about");
    const header = page.getByRole("navigation", { name: "Primary" });
    const menu = header.getByRole("button", { name: "Open navigation menu" });
    if (width < 640) {
      await expect(menu).toBeVisible();
      const bounds = await menu.boundingBox();
      expect(bounds).not.toBeNull();
      expect(bounds!.width).toBeGreaterThanOrEqual(44);
      expect(bounds!.height).toBeGreaterThanOrEqual(44);
    }
    const footer = page.locator("footer[data-site-chrome]");
    const social = footer.getByRole("list", { name: "Social profiles" });
    await expect(social).toBeVisible();
    for (const link of await social.getByRole("link").all()) {
      const target = await link.boundingBox();
      expect(target).not.toBeNull();
      expect(target!.height).toBeGreaterThanOrEqual(44);
      expect(target!.width).toBeGreaterThanOrEqual(44);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test("About in-page navigation reaches real sections with keyboard links", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "site-desktop", "Test the anchor sequence once.");
  await page.setViewportSize({ width: 375, height: 900 });
  await page.goto("/about");
  const nav = page.getByRole("navigation", { name: "On this page", exact: true });
  const sections = [
    ["Philosophy", "philosophy"],
    ["How I work", "how-i-work"],
    ["Career & education", "career-progression"],
    ["Tools & systems", "technologies"],
    ["Beyond work", "beyond-work"],
  ] as const;
  for (const [label, id] of sections) {
    await nav.locator("summary").press("Enter");
    const link = nav.getByRole("link", { name: label, exact: true });
    await expect(link).toHaveAttribute("href", `#${id}`);
    await link.focus();
    await expect(link).toBeFocused();
    await link.press("Enter");
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    const destination = page.locator(`#${id}`);
    await expect(destination).toBeFocused();
    await expect(nav.locator("details")).not.toHaveAttribute("open", "");
    await expect(destination).toHaveCount(1);
    await expect(destination).toBeInViewport();
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("Workshop page previews automotive and returns to About", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "site-desktop", "Run once.");
  await page.goto("/about/workshop");
  await expect(page.getByRole("heading", { level: 1, name: "Learning by doing." })).toBeVisible();
  await expect(page.getByRole("link", { name: "About", exact: true }).first()).toHaveAttribute("aria-current", /page|true/);
  const card = page.getByRole("region", { name: "Automotive Maintenance & DIY" });
  await expect(card.locator("svg")).toBeVisible();
  await expect(card.getByRole("link", { name: /Explore Automotive/ })).toHaveAttribute("href", "/about/workshop/automotive");
  await expect(page.getByRole("button", { name: /Inspect Engine/ })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "← Back to About", exact: true })).toHaveAttribute("href", "/about#beyond-work");
});

for (const route of ["/", "/about"] as const) {
  test(`${route} retains one approved portrait across explicit themes`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto(route);
    const hero = page.locator("main > section").first();
    const portrait = hero.getByRole("img", { name: "Illustrated portrait of Kristen Aing" });
    await expect(portrait).toHaveCount(1);
    await expect(portrait).toHaveAttribute("src", /home-portrait\.webp/);
    await expect.poll(() => portrait.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true);
    const theme = page.getByRole("group", { name: "Color theme" });
    await theme.getByRole("button", { name: "Dark" }).click();
    await expect(page.locator("html")).toHaveClass(/\bdark\b/);
    await expect(portrait).toBeVisible();
    await expect(portrait).toHaveAttribute("src", /home-portrait\.webp/);
    await expect.poll(() => portrait.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true);
    await theme.getByRole("button", { name: "Light" }).click();
    await expect(page.locator("html")).not.toHaveClass(/\bdark\b/);
    await expect(portrait).toHaveCount(1);
    await expect(portrait).toHaveAttribute("src", /home-portrait\.webp/);
  });
}

// Touch input via Chromium, not just programmatic scrollTo or desktop wheel input.
// iOS Safari on real hardware still needs its own acceptance check.
for (const route of ["/", "/about"] as const) {
  test(`Phone ${route} can swipe through the document and resume after menus`, async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "site-mobile", "Run native touch input once.");
    test.setTimeout(60_000);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto(route);
    const header = page.locator("header[data-site-chrome]");
    const image = page.locator("main > section").first().getByRole("img", { name: "Illustrated portrait of Kristen Aing" });
    await expect(image).toHaveCount(1);
    await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0)).toBe(true);
    const headerHeight = (await header.boundingBox())!.height;
    expect(await page.locator("main .section-enter").first().evaluate((section) => getComputedStyle(section).animationName)).toBe("none");
    const session = await page.context().newCDPSession(page);
    const position = () => page.evaluate(() => window.scrollY);
    const swipe = async (up: boolean) => {
      const start = up ? 680 : 300;
      const end = up ? 300 : 680;
      await session.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: 195, y: start }] });
      for (let i = 1; i <= 12; i++) {
        await session.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: 195, y: start + (end - start) * i / 12 }] });
        await page.waitForTimeout(25);
      }
      await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    };
    await swipe(true);
    await expect.poll(position).toBeGreaterThan(100);
    expect((await header.boundingBox())!.height).toBeCloseTo(headerHeight, 0);
    // A tap during momentum scrolling stops the fling instead of activating the button.
    await expect.poll(async () => {
      const before = await position();
      await page.waitForTimeout(200);
      return Math.abs(await position() - before);
    }).toBeLessThan(2);
    const menu = header.getByRole("button", { name: "Open navigation menu" });
    await menu.tap();
    await expect(header.getByRole("button", { name: "Close navigation menu" })).toBeVisible();
    await header.getByRole("button", { name: "Close navigation menu" }).tap();
    await expect.poll(() => page.evaluate(() => document.body.style.overflow)).not.toBe("hidden");
    if (route === "/about") {
      const sectionNav = page.getByRole("navigation", { name: "On this page", exact: true });
      await sectionNav.locator("summary").tap();
      await sectionNav.getByRole("link", { name: "How I work", exact: true }).tap();
      await expect(sectionNav.locator("details")).not.toHaveAttribute("open", "");
      await expect(page.locator("#how-i-work")).toBeInViewport();
    }
    const before = await position();
    await swipe(true);
    await expect.poll(position).toBeGreaterThan(before + 50);
    // Reach the end with native swipe gestures rather than scrolling via script.
    for (let i = 0; i < 22; i++) {
      const remaining = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight - scrollY);
      if (remaining < 5) break;
      const prior = await position();
      await swipe(true);
      await expect.poll(position).toBeGreaterThan(prior);
    }
    await expect(page.locator("footer[data-site-chrome]")).toBeInViewport();
    const bottom = await position();
    await swipe(false);
    await expect.poll(position).toBeLessThan(bottom - 50);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}
