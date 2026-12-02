import { expect, test } from "@playwright/test";

test("workshop topics and illustration remain synchronized", async ({ page }) => {
  await page.goto("/about/workshop/automotive");
  const workshop = page.getByRole("region", { name: "Automotive systems" });
  await workshop.getByRole("button", { name: "2: Inspect Engine", exact: true }).click();
  await expect(workshop.getByRole("button", { name: "Engine", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(workshop.locator("[data-active-system]")).toHaveAttribute("data-active-system", "Engine");
  await expect(workshop.getByRole("heading", { name: "Engine", exact: true })).toBeVisible();
  await workshop.getByRole("button", { name: "Braking", exact: true }).focus();
  await page.keyboard.press("Enter");
  await expect(workshop.getByRole("button", { name: "4: Inspect Braking", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(workshop.locator("[data-active-system]")).toHaveAttribute("data-active-system", "Braking");
  await expect(workshop.getByRole("heading", { name: "Braking", exact: true })).toBeVisible();
});

test("deal scrubber and decision selection share state", async ({ page }) => {
  await page.goto("/field-notes/enterprise-deal");
  const scrubber = page.getByRole("slider", { name: /Explore the deal journey/ });
  await scrubber.focus();
  await page.keyboard.press("End");
  await expect(scrubber).toHaveValue("5");
  await expect(page.getByText("Decision 6 of 6", { exact: true })).toBeVisible();
  await page.keyboard.press("Home");
  await expect(scrubber).toHaveValue("0");
});

test("project layout adjusts within bounds and resets on desktop", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/projects#systems");
  await page.getByText("Explore how the systems connect", { exact: true }).click();
  const slider = page.getByRole("slider", { name: /System map width/ });
  await slider.focus();
  await page.keyboard.press("End");
  await expect(slider).toHaveValue("65");
  await page.getByRole("button", { name: "Reset layout", exact: true }).click();
  await expect(slider).toHaveValue("60");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("Workshop readers can open the automotive landing, choose a section, and return", async ({ page }, testInfo) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/about/workshop");
  const main = page.getByRole("main");
  await main.getByRole("link", { name: /Explore Automotive Maintenance & DIY/ }).press("Enter");
  await expect(page).toHaveURL(/\/about\/workshop\/automotive$/);
  await expect(main.getByRole("heading", { level: 1, name: "Automotive Maintenance & DIY" })).toBeVisible();
  await expect(main.getByRole("region", { name: "How It Started" }).locator("p")).toHaveCount(6);
  await expect(main.getByText("I'm still learning as I go, and that's part of the fun.")).toBeAttached();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);

  const breadcrumb = main.getByRole("navigation", { name: "Breadcrumb" });
  await expect(breadcrumb.locator('[aria-current="page"]')).toHaveText("Automotive");
  await expect(breadcrumb.getByRole("link", { name: "The workshop" })).toHaveAttribute("href", "/about/workshop");

  const contents = main.getByRole("navigation", { name: "On this page" });
  const mobile = testInfo.project.name === "site-mobile";
  if (mobile) await contents.locator("summary").press("Enter");
  await contents.getByRole("link", { name: "Automotive systems" }).press("Enter");
  await expect(page).toHaveURL(/#automotive-systems$/);
  const systems = main.getByRole("region", { name: "Automotive systems" });
  if (mobile) await expect(systems).toBeFocused();
  await systems.getByRole("button", { name: "Engine", exact: true }).press("Enter");
  await expect(systems.getByRole("button", { name: "2: Inspect Engine" })).toHaveAttribute("aria-pressed", "true");
  await expect(main.getByRole("heading", { name: "Garage notes and repair experiences" })).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

  const theme = page.getByRole("switch", { name: "Dark appearance" });
  await theme.click();
  await expect(page.locator("html")).toHaveClass(/\bdark\b/);
  await main.getByRole("link", { name: /Back to the Workshop/ }).click();
  await expect(page).toHaveURL(/\/about\/workshop$/);
});

test("the atlas list and both maps stay in sync, and visitors can suggest a place", async ({ page }) => {
  await page.goto("/about");
  await expect(page.getByRole("link", { name: /See the atlas/ })).toHaveAttribute("href", "/about/atlas");
  await page.goto("/about/atlas");
  const atlas = page.locator("[data-personal-atlas]");
  await expect(atlas.locator("svg[aria-hidden='true']")).toHaveCount(2);
  await expect(atlas.locator('[data-atlas-map="world"] path[data-visited]')).toHaveCount(14);
  await expect(atlas.locator('[data-atlas-map="europe"] path[data-visited]')).toHaveCount(9);
  const fill = (map: string, country: string) =>
    atlas.locator(`[data-atlas-map="${map}"] path[data-country="${country}"]`).evaluate((el) => getComputedStyle(el).fill);
  const accent = await page.evaluate(() => {
    const probe = document.createElement("span");
    probe.style.color = "var(--accent)";
    document.body.append(probe);
    const value = getComputedStyle(probe).color;
    probe.remove();
    return value;
  });
  const belgium = atlas.getByRole("button", { name: "Belgium", exact: true });
  await belgium.focus();
  await page.keyboard.press("Enter");
  await expect(belgium).toHaveAttribute("aria-pressed", "true");
  await expect(atlas).toHaveAttribute("data-selected", "Belgium");
  await expect.poll(() => fill("europe", "Belgium")).toBe(accent);
  await expect.poll(() => fill("world", "Belgium")).toBe(accent);
  await expect(atlas.getByText("Belgium: visited, Europe.")).toBeVisible();
  await atlas.getByRole("button", { name: "England", exact: true }).click();
  await expect(atlas).toHaveAttribute("data-selected", "England");
  await expect.poll(() => fill("europe", "United Kingdom")).toBe(accent);
  await expect.poll(() => fill("europe", "Belgium")).not.toBe(accent);
  await expect(atlas.getByText("Shown on the map as the United Kingdom outline.")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
  await page.getByRole("link", { name: "Suggest a place", exact: true }).click();
  await expect(page).toHaveURL(/\/contact\?suggest=place$/);
  await expect(page.getByText("Suggesting a place? Tell me where to go and what to do there.")).toBeVisible();
  await expect(page.getByLabel("Message")).toHaveValue("A place you should visit: \nWhat to do there: ");
});
