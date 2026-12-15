/* Standalone notebook: do not read form inputs, answer choices, hash sections or note text. */
(function () {
  "use strict";
  const page = "/field-notes/discovery-notebook";
  const origins = new Set(["https://kristenaing.com", "https://www.kristenaing.com"]);
  const isReviewed = url => origins.has(url.origin) && url.pathname === page;
  function optedOut(url) {
    const value = url.searchParams.get("dontcountme");
    try {
      if (value === "1") localStorage.setItem("analytics-opt-out", "1");
      else if (value === "0") localStorage.removeItem("analytics-opt-out");
      if (value === "1" || value === "0") return value === "1";
      return localStorage.getItem("analytics-opt-out") === "1";
    } catch {
      return value === "1";
    }
  }
  const url = new URL(location.href);
  if (!isReviewed(url) || optedOut(url)) return;

  // Standalone HTML does not execute the Next.js SDK. Use the documented queue,
  // with a strict beforeSend filter installed BEFORE loading the hosted script.
  let config;
  try { config = JSON.parse(decodeURIComponent(document.currentScript.dataset.config)); }
  catch { return; }
  const safePath = value => typeof value === "string" && /^\/(?!\/)[A-Za-z0-9/_-]+(?:\.js)?$/.test(value);
  if (!safePath(config?.scriptSrc)) return;
  window.va = window.va || function (...args) { (window.vaq = window.vaq || []).push(args); };
  window.va("beforeSend", event => {
    try {
      const current = new URL(location.href);
      const target = new URL(event.url);
      if (!isReviewed(current) || !isReviewed(target) || optedOut(current) || optedOut(target)) return null;
      const clean = target.origin + page;
      if (event.type === "pageview") return { type: "pageview", url: clean };
      const name = event.payload?.name;
      if (event.type !== "event" || event.payload?.data?.page !== page ||
          !["page_visible_30s", "page_visible_60s"].includes(name)) return null;
      return { type: "event", url: clean, payload: { name, data: { page } } };
    } catch { return null; }
  });
  const script = document.createElement("script");
  script.src = config.scriptSrc;
  script.defer = true;
  // Hash changes are notebook tab navigation, not additional pageviews.
  script.dataset.disableAutoTrack = "1";
  for (const key of ["viewEndpoint", "eventEndpoint", "sessionEndpoint", "endpoint"]) {
    if (safePath(config[key])) script.dataset[key] = config[key];
  }
  window.va("pageview", { route: page, path: page });
  document.head.appendChild(script);

  // Same visible-time semantics as the portfolio: once per document visit;
  // pause while hidden. No interactions or content are read from the notebook.
  const milestones = [30, 60];
  let elapsed = 0, started = null, timer, next = 0;
  function pause() {
    clearTimeout(timer);
    if (started === null) return;
    elapsed += performance.now() - started;
    started = null;
    while (next < milestones.length && elapsed >= milestones[next] * 1000) {
      const seconds = milestones[next++];
      const current = new URL(location.href);
      if (isReviewed(current) && !optedOut(current)) {
        window.va("event", { name: `page_visible_${seconds}s`, data: { page } });
      }
    }
  }
  function resume() {
    if (started !== null || next === milestones.length || document.visibilityState !== "visible") return;
    started = performance.now();
    timer = setTimeout(sync, milestones[next] * 1000 - elapsed);
  }
  function sync() { pause(); resume(); }
  document.addEventListener("visibilitychange", sync);
  window.addEventListener("pagehide", pause);
  window.addEventListener("pageshow", resume);
  resume();
})();
