import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { indexableStaticPaths, noindexPaths } from "./indexing.ts";
import { capabilityViews } from "./capability-definitions.ts";
import { portfolioEntries } from "./portfolio-registry.ts";
import { reviewedVercelPublicPaths, isReviewedPublicPage } from "./analytics-routes.ts";
import { notebookAnalyticsConfig } from "./notebook-analytics.ts";
import { filterSpeedInsightsEvent, filterVercelEvent } from "./vercel-analytics.ts";

test("vercel pageviews keep reviewed routes and strip queries and hashes", () => {
  const result = filterVercelEvent({
    type: "pageview",
    url: "https://www.kristenaing.com/experience?token=secret#private",
  });
  assert.deepEqual(result, {
    type: "pageview",
    url: "https://www.kristenaing.com/experience",
  });
  assert.equal(JSON.stringify(result).includes("secret"), false);
  for (const url of [
    "https://www.kristenaing.com/work/private-client",
    "https://www.kristenaing.com/design-lab",
    "https://www.kristenaing.com/connect",
    "https://preview.vercel.app/experience",
    "http://www.kristenaing.com/experience",
    "invalid",
  ]) {
    assert.equal(filterVercelEvent({ type: "pageview", url }), null);
  }
  assert.equal(
    filterVercelEvent({
      type: "event",
      url: "https://www.kristenaing.com/contact",
    }),
    null,
  );
});

function memoryStorage() {
  const data = new Map<string, string>();
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
    removeItem: (key: string) => void data.delete(key),
  };
}

test("the dontcountme link stops and restarts counting for this browser", () => {
  const storage = memoryStorage();
  const page = {
    type: "pageview" as const,
    url: "https://www.kristenaing.com/experience",
  };
  assert.notEqual(filterVercelEvent(page, storage), null);
  assert.equal(
    filterVercelEvent(
      {
        type: "pageview",
        url: "https://www.kristenaing.com/experience?dontcountme=1",
      },
      storage,
    ),
    null,
  );
  assert.equal(filterVercelEvent(page, storage), null);
  assert.notEqual(
    filterVercelEvent(
      {
        type: "pageview",
        url: "https://www.kristenaing.com/experience?dontcountme=0",
      },
      storage,
    ),
    null,
  );
  assert.notEqual(filterVercelEvent(page, storage), null);
});

test("counting continues when storage is unavailable or throws", () => {
  const page = {
    type: "pageview" as const,
    url: "https://www.kristenaing.com/experience",
  };
  assert.notEqual(filterVercelEvent(page, undefined), null);
  const broken = {
    getItem: () => {
      throw new Error("blocked");
    },
    setItem: () => {
      throw new Error("blocked");
    },
    removeItem: () => {},
  };
  assert.notEqual(filterVercelEvent(page, broken), null);
});

test("explicit opt-out applies even when browser storage is unavailable or blocked", () => {
  for (const storage of [
    undefined,
    {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {
        throw new Error("blocked");
      },
      removeItem: () => {
        throw new Error("blocked");
      },
    },
  ]) {
    assert.equal(
      filterVercelEvent(
        {
          type: "pageview",
          url: "https://www.kristenaing.com/experience?dontcountme=1",
        },
        storage,
      ),
      null,
    );
    assert.deepEqual(
      filterVercelEvent(
        {
          type: "pageview",
          url: "https://www.kristenaing.com/experience?dontcountme=0#private",
        },
        storage,
      ),
      { type: "pageview", url: "https://www.kristenaing.com/experience" },
    );
  }
});

test("visible-time events allow only the approved name and canonical public page", () => {
  const url = "https://www.kristenaing.com/about?campaign=example#bio";
  for (const name of ["page_visible_30s", "page_visible_60s"]) {
    const event = { type: "event" as const, url, payload: { name, data: { page: "/about", extra: "drop" } } };
    assert.deepEqual(filterVercelEvent(event), {
      type: "event", url: "https://www.kristenaing.com/about", payload: { name, data: { page: "/about" } },
    });
    assert.equal(filterVercelEvent({ ...event, url: url.replace("/about", "/work/private") }), null);
    assert.equal(filterVercelEvent({ ...event, payload: { name, data: { page: "/experience" } } }), null);
    assert.equal(filterVercelEvent({ ...event, payload: { name: "something_else", data: { page: "/about" } } }), null);
    const storage = memoryStorage();
    storage.setItem("analytics-opt-out", "1");
    assert.equal(filterVercelEvent(event, storage), null);
    assert.equal(filterVercelEvent({ ...event, url: url.replace("campaign=example", "dontcountme=1") }), null);
  }
});

test("the Academy index and reviewed lessons are tracked while unapproved and retired routes are excluded", () => {
  const origin = "https://www.kristenaing.com";
  const page = (path: string) => filterVercelEvent({ type: "pageview", url: origin + path });
  assert.deepEqual(page("/builder-academy"), { type: "pageview", url: origin + "/builder-academy" });
  assert.deepEqual(page("/builder-academy/credential-risk"), { type: "pageview", url: origin + "/builder-academy/credential-risk" });
  assert.equal(page("/builder-academy/example"), null);
  assert.equal(page("/academy"), null);
});

test("Experience and Field Notes keep page views and milestones on reviewed paths only", () => {
  const origin = "https://www.kristenaing.com";
  for (const page of ["/experience", "/field-notes", "/field-notes/sales-coaching", "/work/competitive-intelligence-engine"]) {
    const url = origin + page;
    const visitUrl = url + "?ref=sample#intro";
    assert.deepEqual(filterVercelEvent({ type: "pageview", url: visitUrl }), { type: "pageview", url });
    for (const name of ["page_visible_30s", "page_visible_60s"]) {
      const payload = { name, data: { page } };
      const event = { type: "event" as const, url: visitUrl, payload };
      assert.deepEqual(filterVercelEvent(event), { type: "event", url, payload });
      assert.equal(filterVercelEvent({ ...event, url: url + "?dontcountme=1" }, memoryStorage()), null);
      assert.equal(filterVercelEvent({ ...event, url: url + "/detail" }), null);
    }
    assert.equal(filterVercelEvent({ type: "pageview", url: url + "/detail" }), null);
  }
});

test("project opens retain only a reviewed Work selection on the public Work page", () => {
  const origin = "https://www.kristenaing.com";
  const event = (project: string, page = "/experience", originUrl = origin) => ({
    type: "event" as const, url: originUrl + page + "?ref=sample#story",
    payload: { name: "project_opened", data: { page, project, extra: "drop" } },
  });
  for (const project of ["enterprise-sales", "people-leadership", "gtm-strategy", "competitive-intelligence-engine"]) {
    assert.deepEqual(filterVercelEvent(event(project)), {
      type: "event", url: origin + "/experience", payload: { name: "project_opened", data: { page: "/experience", project } },
    });
  }
  for (const project of ["private-client", "detector-coverage-atlas", "toString", ""]) {
    assert.equal(filterVercelEvent(event(project)), null);
  }
  assert.equal(filterVercelEvent(event("enterprise-sales", "/about")), null);
  assert.equal(filterVercelEvent(event("enterprise-sales", "/experience", "https://preview.vercel.app")), null);
  const storage = memoryStorage();
  storage.setItem("analytics-opt-out", "1");
  assert.equal(filterVercelEvent(event("enterprise-sales"), storage), null);
});

test("speed insights keep reviewed routes, strip queries and respect the opt-out", () => {
  assert.deepEqual(
    filterSpeedInsightsEvent({ type: "vital", url: "https://www.kristenaing.com/experience?token=secret#x", route: "/experience" }),
    { type: "vital", url: "https://www.kristenaing.com/experience", route: "/experience" },
  );
  assert.equal(filterSpeedInsightsEvent({ type: "vital", url: "https://www.kristenaing.com/design-lab" }), null);
  const optedOut = { getItem: () => "1", setItem: () => {}, removeItem: () => {} };
  assert.equal(filterSpeedInsightsEvent({ type: "vital", url: "https://www.kristenaing.com/experience" }, optedOut), null);
});

test("Vercel review inventory matches sitemap registrations and leaves PostHog unchanged", () => {
  const published = [
    ...indexableStaticPaths,
    ...capabilityViews.map(view => `/capabilities/${view.slug}`),
    ...portfolioEntries.filter(entry => entry.visibility === "listed").map(entry => entry.href),
  ];
  assert.deepEqual([...reviewedVercelPublicPaths].sort(), published.sort());
  for (const path of published) {
    const url = "https://www.kristenaing.com" + path;
    assert.deepEqual(filterVercelEvent({ type: "pageview", url: url + "?token=synthetic#private" }), { type: "pageview", url });
  }
  for (const path of [...noindexPaths, ...portfolioEntries.filter(entry => entry.visibility === "unlisted").map(entry => entry.href),
    "/privacy", "/connect/work", "/keystatic", "/api/contact", "/work/unknown", "/capabilities/unknown",
    "/field-notes/sales-coaching/private", "/builder-academy/credential-risk/extra"]) {
    const url = "https://www.kristenaing.com" + path;
    assert.equal(filterVercelEvent({ type: "pageview", url }), null, path);
    assert.equal(filterSpeedInsightsEvent({ type: "vital", url }), null, path);
  }
  assert.equal(isReviewedPublicPage(new URL("https://www.kristenaing.com/field-notes/sales-coaching")), false);
});

test("new custom events admit only reviewed pages, fixed names and fixed properties", () => {
  const origin = "https://www.kristenaing.com";
  for (const [name, page, data] of [
    ["contact_submitted", "/contact", {}],
    ["coaching_notes_opened", "/field-notes/sales-coaching", {}],
    ["social_profile_opened", "/experience", { profile: "linkedin" }],
    ["social_profile_opened", "/work/a-keys-day", { profile: "github" }],
  ] as const) {
    const url = origin + page;
    const event = { type: "event" as const, url: url + "?secret=synthetic#example", payload: {
      name, data: { page, ...data, email: "synthetic@example.invalid", answer: "private", destination: "private" },
    }};
    assert.deepEqual(filterVercelEvent(event), { type: "event", url, payload: { name, data: { page, ...data } } });
    assert.equal(filterVercelEvent({ ...event, url: origin + "/connect/work" }), null);
    assert.equal(filterVercelEvent({ ...event, url: url + "?dontcountme=1" }, memoryStorage()), null);
    assert.equal(filterVercelEvent({ ...event, payload: { name, data: { page: "/wrong" } } }), null);
  }
  const event = (name: string, page: string, data = {}) => ({
    type: "event" as const, url: origin + page, payload: { name, data: { page, ...data } },
  });
  assert.equal(filterVercelEvent(event("contact_submitted", "/about")), null);
  assert.equal(filterVercelEvent(event("coaching_notes_opened", "/field-notes")), null);
  assert.equal(filterVercelEvent(event("social_profile_opened", "/about", { profile: "private" })), null);
  assert.equal(filterVercelEvent(event("exercise_completed", "/field-notes/sales-coaching")), null);
});

test("notebook config never serializes remote URLs, arbitrary keys or credentials", () => {
  const config = notebookAnalyticsConfig(JSON.stringify({ analytics: {
    scriptSrc: "/dynamic/script.js", viewEndpoint: "/dynamic/view", eventEndpoint: "//untrusted.invalid/event",
    sessionEndpoint: "/dynamic/session?secret=synthetic", token: "synthetic",
  }}));
  assert.deepEqual(config, { scriptSrc: "/dynamic/script.js", viewEndpoint: "/dynamic/view", eventEndpoint: undefined, sessionEndpoint: undefined, endpoint: undefined });
  assert.equal(notebookAnalyticsConfig("bad").scriptSrc, "/_vercel/insights/script.js");
});
const notebookPath = "/field-notes/discovery-notebook";
const notebookSource = readFileSync(new URL("../public/notebooks/discovery/analytics.js", import.meta.url), "utf8");
function notebookHarness(href: string, optOut = false) {
  const location = { href };
  const storage = memoryStorage();
  if (optOut) storage.setItem("analytics-opt-out", "1");
  const window: { vaq?: [string, unknown][] } = {};
  const scripts: { src: string; dataset: Record<string, string> }[] = [];
  const callbacks = new Map<string, () => void>();
  let now = 0;
  let timeout: (() => void) | undefined;
  const document = {
    currentScript: { dataset: { config: encodeURIComponent(JSON.stringify(notebookAnalyticsConfig())) } },
    visibilityState: "visible",
    createElement: () => ({ src: "", dataset: {} }),
    head: { appendChild: (script: typeof scripts[number]) => scripts.push(script) },
    addEventListener: (name: string, callback: () => void) => callbacks.set(name, callback),
  };
  Object.assign(window, { addEventListener: (name: string, callback: () => void) => callbacks.set(name, callback) });
  vm.runInNewContext(notebookSource, {
    window, document, location, localStorage: storage, URL, performance: { now: () => now },
    setTimeout: (callback: () => void) => { timeout = callback; return 1; }, clearTimeout: () => { timeout = undefined; },
  });
  return { window, document, location, storage, scripts, callbacks, advance(ms: number) { now += ms; timeout?.(); } };
}

test("standalone notebook installs its filter first, records one pageview and visible milestones without notebook data", () => {
  const origin = "https://www.kristenaing.com";
  const h = notebookHarness(origin + notebookPath + "?token=synthetic#capture");
  assert.equal(h.scripts.length, 1);
  assert.equal(h.scripts[0].dataset.disableAutoTrack, "1");
  const queue = h.window.vaq!;
  assert.equal(queue[0][0], "beforeSend");
  assert.equal(queue[1][0], "pageview");
  const filter = queue[0][1] as (event: unknown) => unknown;
  assert.equal(JSON.stringify(filter({ type: "pageview", url: h.location.href })), JSON.stringify({ type: "pageview", url: origin + notebookPath }));
  assert.equal(filter({ type: "pageview", url: origin + "/private-work" }), null);
  assert.equal(filter({ type: "event", url: h.location.href, payload: { name: "answer", data: { page: notebookPath } } }), null);
  h.advance(10000);
  h.document.visibilityState = "hidden";
  h.callbacks.get("visibilitychange")!();
  h.advance(90000);
  assert.equal(queue.length, 2);
  h.document.visibilityState = "visible";
  h.callbacks.get("visibilitychange")!();
  h.advance(20000);
  h.advance(30000);
  assert.equal(queue.length, 4);
  assert.equal(JSON.stringify(queue.slice(2)), JSON.stringify([
    ["event", { name: "page_visible_30s", data: { page: notebookPath } }],
    ["event", { name: "page_visible_60s", data: { page: notebookPath } }],
  ]));
  h.location.href = origin + notebookPath + "?dontcountme=1";
  assert.equal(filter({ type: "pageview", url: h.location.href }), null);
  assert.equal(h.storage.getItem("analytics-opt-out"), "1");
});
test("notebook does not load analytics on preview, private routes or opted-out clients", () => {
  for (const [href, optedOut] of [
    ["https://preview.vercel.app" + notebookPath, false],
    ["https://www.kristenaing.com/private-work", false],
    ["https://www.kristenaing.com" + notebookPath, true],
    ["https://www.kristenaing.com" + notebookPath + "?dontcountme=1", false],
  ] as const) {
    assert.equal(notebookHarness(href, optedOut).scripts.length, 0);
  }
});
