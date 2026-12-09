import { expect, test } from "@playwright/test";

const routes = [
  "/",
  "/about",
  "/work",
  "/contact",
  "/experience",
  "/projects",
  "/side-quests",
  "/field-notes",
  "/capabilities",
  "/capabilities/revenue-strategy",
  "/capabilities/gtm-engineering",
  "/capabilities/revenue-operations",
  "/capabilities/ai-product",
  "/capabilities/sales-enablement",
  "/field-notes/enterprise-deal",
  "/field-notes/multithreading",
  "/field-notes/close-to-handoff",
  "/field-notes/ai-in-the-sales-cycle",
  "/work/truffle-camp",
  "/work/a-keys-day",
  "/work/competitive-intelligence-engine",
  "/work/account-intelligence",
  "/work/customer-feedback-intelligence",
  "/work/detector-coverage-atlas",
  "/builder-academy",
  "/builder-academy/dependencies/lockfiles",
  "/builder-academy/devops/build-rate-limits",
  "/builder-academy/journeys/prompting",
  "/builder-academy/journeys/source-verification",
  "/builder-academy/playground",
  "/builder-academy/playground/research-pipeline",
  "/builder-academy/playground/skill-builder",
  "/builder-academy/programming",
  "/builder-academy/systems",
] as const;

// A test must never send mail, even if a later UI change bypasses validation.
test.beforeEach(async ({ page }) => {
  await page.route("**/api/contact", (route) => route.abort());
  await page.route("**/api/request-resume", (route) => route.abort());
});

for (const path of routes) {
  test(`${path} renders with no browser exceptions or horizontal overflow`, async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.name));
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("main")).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page).toHaveTitle(/\S/);
    await expect(page.locator("#main-content")).toHaveCount(1);
    await page.locator(".skip-link").focus();
    await page.locator(".skip-link").press("Enter");
    await expect(page.locator("#main-content")).toBeFocused();
    const canonical = await page
      .locator('link[rel="canonical"]')
      .getAttribute("href");
    expect(canonical).toBeTruthy();
    const canonicalUrl = new URL(canonical!);
    expect(canonicalUrl.origin).toBe("https://www.kristenaing.com");
    expect(canonicalUrl.pathname).toBe(path);
    expect(canonicalUrl.search).toBe("");
    expect(canonicalUrl.hash).toBe("");
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      /opengraph-image/,
    );
    await page.evaluate(() => document.fonts.ready);
    await expect
      .poll(() =>
        page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth + 1,
        ),
      )
      .toBe(true);
    expect(errors).toEqual([]);
  });
}

test("primary navigation works by keyboard on desktop and mobile", async ({
  page,
}) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Primary", exact: true });
  const menu = nav.getByRole("button", {
    name: /^(Open|Close) navigation menu$/,
  });
  if (await menu.isVisible()) {
    await menu.focus();
    await menu.press("Enter");
    await expect(menu).toHaveAttribute("aria-expanded", "true");
  }
  const work = nav.getByRole("link", { name: "Work", exact: true });
  await work.focus();
  await work.press("Enter");
  await expect(page).toHaveURL(/\/work$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  if (await menu.isVisible())
    await expect(menu).toHaveAttribute("aria-expanded", "false");
});

test("contact rejects empty and invalid-email submissions without calling the API", async ({
  page,
}) => {
  let submissions = 0;
  page.on("request", (request) => {
    if (new URL(request.url()).pathname === "/api/contact") submissions += 1;
  });
  await page.goto("/contact");
  await page.getByRole("button", { name: "Send message", exact: true }).click();
  const name = page.getByRole("textbox", { name: "Name", exact: true });
  await expect(name).toBeFocused();
  await name.fill("Synthetic QA");
  const email = page.getByRole("textbox", {
    name: "Email",
    exact: true,
  });
  await email.fill("invalid-email");
  await page
    .getByRole("textbox", { name: "Message", exact: true })
    .fill("Synthetic validation only.");
  await page.getByRole("button", { name: "Send message", exact: true }).click();
  await expect(email).toBeFocused();
  expect(
    await email.evaluate(
      (element) => (element as HTMLInputElement).validity.typeMismatch,
    ),
  ).toBe(true);
  expect(submissions).toBe(0);
  await expect(page.locator("form")).toHaveCount(1);
  await expect(page.getByRole("combobox")).toHaveCount(0);
  await expect(page.getByText(/I review requests for work examples individually/)).toBeVisible();
});

test("legacy About redirect and unknown-page status remain correct", async ({
  page,
}) => {
  await page.goto("/approach");
  await expect(page).toHaveURL(/\/about$/);
  const missing = await page.goto("/qa-route-that-does-not-exist");
  expect(missing?.status()).toBe(404);
});

for (const slug of [
  "competitive-intelligence-engine",
  "account-intelligence",
  "customer-feedback-intelligence",
]) {
  test(`${slug} opens architecture from a direct link and repeat navigation`, async ({
    page,
  }) => {
    await page.goto(`/work/${slug}#architecture`);
    const architecture = page.locator("details#architecture");
    await expect(architecture).toHaveAttribute("open", "");
    await architecture.locator(":scope > summary").click();
    await expect(architecture).not.toHaveAttribute("open", "");
    const contents = page.getByRole("navigation", { name: "Case study contents" });
    const menu = contents.locator("summary");
    if (await menu.isVisible()) await menu.press("Enter");
    await contents.getByRole("link", { name: "Architecture", exact: false }).or(
      contents.getByRole("link", { name: "How the brief works", exact: true }),
    ).or(
      contents.getByRole("link", { name: "How evidence review works", exact: true }),
    ).click();
    await expect(architecture).toHaveAttribute("open", "");
  });
}

test("project filters retain a shareable focus and stage after reload", async ({
  page,
}) => {
  await page.goto("/projects?category=accounts&stage=Build#directory");
  const mobile = page.getByRole("combobox", {
    name: "Project focus",
    exact: true,
  });
  if (await mobile.isVisible()) {
    await expect(mobile).toHaveValue("Account & Market Intelligence");
    await mobile.selectOption("Technical Systems & AI");
  } else {
    await expect(
      page.getByRole("button", {
        name: "Account & Market Intelligence",
        exact: true,
      }),
    ).toHaveAttribute("aria-pressed", "true");
    await page
      .getByRole("button", { name: "Technical Systems & AI", exact: true })
      .click();
  }
  await expect(page).toHaveURL(/category=technical&stage=Build#directory$/);
  await page.reload();
  await expect(page.getByRole("status")).toContainText(/project/);
  if (await mobile.isVisible())
    await expect(mobile).toHaveValue("Technical Systems & AI");
  else
    await expect(
      page.getByRole("button", { name: "Technical Systems & AI", exact: true }),
    ).toHaveAttribute("aria-pressed", "true");
});

test("the mobile menu confines focus and restores it on Escape", async ({
  page,
}) => {
  await page.goto("/builder-academy/programming");
  const menu = page.getByRole("button", {
    name: /^(Open|Close) navigation menu$/,
    exact: true,
  });
  test.skip(
    !(await menu.isVisible()),
    "Mobile menu applies below the desktop breakpoint",
  );
  await menu.click();
  await expect(page.locator("#main-content")).toHaveAttribute("inert", "");
  await menu.focus();
  await menu.press("Shift+Tab");
  await expect(page.locator("#main-content")).not.toBeFocused();
  await page.keyboard.press("Tab");
  await expect(menu).toBeFocused();
  await menu.press("Escape");
  await expect(menu).toBeFocused();
  await expect(page.locator("#main-content")).not.toHaveAttribute("inert", "");
});

for (const slug of [
  "detector-coverage-atlas",
  "competitive-intelligence-engine",
  "customer-feedback-intelligence",
  "truffle-camp",
]) {
  test(`${slug} guides one example without sending or collecting data`, async ({
    page,
  }) => {
    await page.goto(`/work/${slug}#guided-example`);
    const example = page.locator("#guided-example");
    await expect(example).toHaveAttribute("open", "");
    await expect(example.getByRole("status").first()).toContainText(
      "Step 1 of 4",
    );
    await expect(
      example.getByRole("button", { name: "Previous step", exact: true }),
    ).toBeDisabled();
    for (const step of [2, 3, 4]) {
      await example
        .getByRole("button", { name: "Next step", exact: true })
        .click();
      await expect(example.getByRole("status").first()).toContainText(
        `Step ${step} of 4`,
      );
    }
    await expect(
      example.getByRole("button", { name: "Next step", exact: true }),
    ).toBeDisabled();
    if (slug === "truffle-camp") {
      await example
        .getByRole("radio", {
          name: "The token is active and a breach is confirmed.",
          exact: true,
        })
        .check();
      await expect(
        example.getByText("Try again.", { exact: false }),
      ).toBeVisible();
      await example
        .getByRole("radio", {
          name: "A possible credential was observed; validity and impact still require approved review.",
          exact: true,
        })
        .check();
      await expect(
        example.getByText("Correct.", { exact: false }),
      ).toBeVisible();
    }
    await example
      .getByRole("button", { name: "Previous step", exact: true })
      .click();
    await expect(example.getByRole("status").first()).toContainText(
      "Step 3 of 4",
    );
  });
}

test("professional requests retain context without granting private access", async ({
  page,
}) => {
  await page.goto("/work#people-leadership");
  const story = page.getByRole("article", {
    name: "Player-coach: coaching sellers while carrying a number",
    exact: true,
  });
  await expect(
    story.getByText("My role", { exact: true }),
  ).toBeVisible();
  await expect(
    story.getByText(
      "At Truffle Security, I supported the sales team through hiring input, onboarding and peer coaching. I coached AEs as team lead at Forcepoint and helped train sellers at Websense and Darktrace, all while carrying my own quota.",
      { exact: true },
    ),
  ).toBeVisible();
  await story
    .getByRole("link", { name: "Request more context", exact: false })
    .click();
  await expect(page).toHaveURL(/example=team-enablement/);
  const message = page.getByRole("textbox", { name: "Message", exact: true });
  await expect(message).toHaveValue(/Coaching and team development/);
  await expect(page.locator("form")).toHaveCount(1);
  await expect(page.getByRole("combobox")).toHaveCount(0);
  let submitted: Record<string, unknown> | undefined;
  await page.route("**/api/contact", async (route) => {
    submitted = route.request().postDataJSON();
    await route.fulfill({ json: { ok: true } });
  });
  await page.getByRole("textbox", { name: "Name", exact: true }).fill("Synthetic QA");
  await page.getByRole("textbox", { name: "Email", exact: true }).fill("qa@example.com");
  await page.getByRole("button", { name: "Send message", exact: true }).click();
  await expect(page.getByRole("status")).toContainText("Message sent");
  expect(submitted?.message).toContain("Coaching and team development");
});

test("Academy starting paths select existing lessons and keep navigation usable", async ({
  page,
}) => {
  await page.goto("/builder-academy");
  await page.getByText(/^Explore learning paths \(\d+\)$/).click();
  await page
    .getByRole("button", {
      name: "Start this path: Build a research workflow",
      exact: true,
    })
    .click();
  await expect(
    page.getByRole("heading", {
      name: "AI, models and assistants",
      exact: true,
    }),
  ).toBeVisible();
  const path = page.getByRole("navigation", {
    name: "Selected learning path",
    exact: true,
  });
  await expect(path).toBeVisible();
  await path
    .getByRole("button", {
      name: "Privacy, security and human oversight",
      exact: true,
    })
    .click();
  await expect(
    page.getByRole("heading", {
      name: "Privacy, security and human oversight",
      exact: true,
    }),
  ).toBeVisible();
  await path
    .getByRole("button", { name: "Leave this path", exact: true })
    .click();
  await expect(path).toHaveCount(0);
});
