import assert from "node:assert/strict";
import test from "node:test";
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

test("the current Builder Academy landing page is reviewed while lessons and the retired path are excluded", () => {
  const origin = "https://www.kristenaing.com";
  const page = (path: string) => filterVercelEvent({ type: "pageview", url: origin + path });
  assert.deepEqual(page("/builder-academy"), { type: "pageview", url: origin + "/builder-academy" });
  assert.equal(page("/builder-academy/example"), null);
  assert.equal(page("/academy"), null);
});

test("Experience and Field Notes count page views and milestones only on their landing pages", () => {
  const origin = "https://www.kristenaing.com";
  for (const page of ["/experience", "/field-notes"]) {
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
