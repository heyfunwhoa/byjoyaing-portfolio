import { expect, test } from "@playwright/test";

// Use a synthetic canonical origin backed exclusively by the local test server.
// Never visit the real production site, send email, or call telemetry vendors.
test.skip(Boolean(process.env.SMOKE_BASE_URL), "Analytics contract tests are local and intercepted only.");
const canonical = "https://www.kristenaing.com";
type Observed = { type: string; url: string; payload?: { name: string; data: Record<string, string> } };

test("published analytics and contact/coaching actions respect filtering and opt-out", async ({ page, context }, testInfo) => {
  test.skip(testInfo.project.name !== "site-desktop", "Same analytics contract on all viewports; test once.");
  let accepted = false;
  await context.route("**/*", async route => {
    const url = new URL(route.request().url());
    if (url.origin !== canonical) return route.abort();
    if (url.pathname === "/api/contact") return route.fulfill(accepted
      ? { json: { ok: true } }
      : { status: 503, json: { error: "Synthetic failure" } });
    if (url.pathname.startsWith("/_vercel/")) return route.fulfill({ status: 200, contentType: "application/javascript", body: "" });
    if (route.request().method() !== "GET" && route.request().method() !== "HEAD") return route.abort();
    try {
      const response = await route.fetch({
        url: new URL(url.pathname + url.search, "http://127.0.0.1:3000").href,
        maxRedirects: 0,
      });
      await route.fulfill({ response });
    } catch {
      // A canceled prefetch or context teardown must never fall through to the live origin.
      await route.abort().catch(() => {});
    }
  });
  await context.addInitScript(() => {
    const recorded: Observed[] = [];
    let filter: (event: Observed) => Observed | null = () => null;
    const w = window as Window & {
      va?: (kind: string, payload: unknown) => void;
      __analyticsFixture?: Observed[];
    };
    w.__analyticsFixture = recorded;
    w.va = (kind, payload) => {
      if (kind === "beforeSend") { filter = payload as typeof filter; return; }
      if (kind !== "pageview" && kind !== "event") return;
      const result = filter({ type: kind, url: location.href, ...(kind === "event" ? { payload: payload as Observed["payload"] } : {}) });
      if (result) recorded.push(result);
    };
  });
  const observed = () => page.evaluate(() => (window as Window & { __analyticsFixture?: Observed[] }).__analyticsFixture ?? []);
  const names = async () => (await observed()).map(event => event.payload?.name).filter(Boolean);
  await page.goto(canonical + "/field-notes?test=synthetic#discovery-practice");
  await expect.poll(observed).toContainEqual({ type: "pageview", url: canonical + "/field-notes" });
  await page.getByRole("link", { name: "Coach this call" }).click();
  await expect(page).toHaveURL(canonical + "/field-notes/sales-coaching");
  await expect.poll(observed).toContainEqual({ type: "pageview", url: canonical + "/field-notes/sales-coaching" });
  const reveal = page.getByText("Compare your decision with the coaching notes");
  await reveal.click();
  await expect.poll(names).toContain("coaching_notes_opened");
  await reveal.click();
  await reveal.click();
  expect((await names()).filter(name => name === "coaching_notes_opened")).toHaveLength(1);
  await page.getByRole("link", { name: "Visit my LinkedIn profile (opens in a new tab)" }).first().click();
  await expect.poll(names).toContain("social_profile_opened");

  await page.goto(canonical + "/field-notes/discovery-notebook?test=synthetic");
  await expect.poll(observed).toEqual([{ type: "pageview", url: canonical + "/field-notes/discovery-notebook" }]);
  await page.getByRole("tab", { name: "Capture" }).click();
  await page.getByLabel("Problem in the buyer’s words").fill("Synthetic private fixture");
  await page.getByRole("tab", { name: "Review" }).click();
  expect(await observed()).toEqual([{ type: "pageview", url: canonical + "/field-notes/discovery-notebook" }]);

  await page.goto(canonical + "/contact");
  await expect.poll(observed).toContainEqual({ type: "pageview", url: canonical + "/contact" });
  await page.getByRole("textbox", { name: "Name", exact: true }).fill("Synthetic QA");
  await page.getByRole("textbox", { name: "Email", exact: true }).fill("qa@example.invalid");
  await page.getByRole("textbox", { name: "Message", exact: true }).fill("Synthetic contact fixture.");
  await page.getByRole("button", { name: "Send message", exact: true }).click();
  await expect(page.getByRole("status")).toContainText("Message not sent");
  expect(await names()).not.toContain("contact_submitted");
  accepted = true;
  await page.getByRole("button", { name: "Send message", exact: true }).click();
  await expect(page.getByRole("status")).toContainText("Message sent");
  await expect.poll(observed).toContainEqual({ type: "event", url: canonical + "/contact", payload: {
    name: "contact_submitted", data: { page: "/contact" },
  } });
  expect(JSON.stringify(await observed())).not.toContain("Synthetic contact fixture");

  await page.goto(canonical + "/?dontcountme=1");
  await expect.poll(() => page.evaluate(() => localStorage.getItem("analytics-opt-out"))).toBe("1");
  await page.goto(canonical + "/field-notes/discovery-notebook");
  expect(await observed()).toEqual([]);
  await page.goto(canonical + "/field-notes/sales-coaching");
  await reveal.click();
  expect(await observed()).toEqual([]);
  await page.goto(canonical + "/?dontcountme=0");
  await expect.poll(observed).toContainEqual({ type: "pageview", url: canonical + "/" });
  await page.goto(canonical + "/private-work");
  // Wait for SDK initialization before asserting that the route is excluded.
  await expect.poll(() => page.locator('script[src*="/insights/script.js"]').count()).toBe(1);
  expect(await observed()).toEqual([]);
});
