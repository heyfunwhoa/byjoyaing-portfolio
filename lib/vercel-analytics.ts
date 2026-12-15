import type { BeforeSendEvent } from "@vercel/analytics/next";
import type { BeforeSendMiddleware } from "@vercel/speed-insights";

type SpeedInsightsEvent = Parameters<BeforeSendMiddleware>[0];
import { kindBySlug } from "./portfolio-kind.ts";
import { isReviewedVercelPublicPage } from "./analytics-routes.ts";

/** Visit any page with ?dontcountme=1 to stop counting this browser; ?dontcountme=0 turns counting back on. */
export const OPT_OUT_PARAM = "dontcountme";
export const OPT_OUT_KEY = "analytics-opt-out";

type OptOutStorage = Pick<Storage, "getItem" | "setItem" | "removeItem">;

function browserStorage(): OptOutStorage | undefined {
  try {
    return globalThis.localStorage;
  } catch {
    return undefined;
  }
}

/** Applies the opt-out link if present, then reports whether this browser is opted out. */
export function isOptedOut(url: URL, storage = browserStorage()): boolean {
  const value = url.searchParams.get(OPT_OUT_PARAM);
  if (value === "1" || value === "0") {
    try {
      if (value === "1") storage?.setItem(OPT_OUT_KEY, "1");
      else storage?.removeItem(OPT_OUT_KEY);
    } catch {
      // Persistence is best effort; honor the explicit choice for this pageview.
    }
    return value === "1";
  }
  try {
    return storage?.getItem(OPT_OUT_KEY) === "1";
  } catch {
    return false;
  }
}

// The hosted analytics script supplies payload on custom events. Fail closed when it is missing.
type AnalyticsEvent = BeforeSendEvent & {
  payload?: { name?: unknown; data?: unknown };
};

// The three Selected work cards and the published professional case-study links.
export function isWorkProject(value: unknown): value is string {
  return typeof value === "string" && (
    value === "enterprise-sales" || value === "people-leadership" || value === "gtm-strategy" ||
    (kindBySlug[value] === "work")
  );
}

export function filterVercelEvent(
  event: AnalyticsEvent,
  storage = browserStorage(),
): AnalyticsEvent | null {
  try {
    const url = new URL(event.url);
    if (isOptedOut(url, storage) || !isReviewedVercelPublicPage(url)) return null;
    const cleanUrl = url.origin + url.pathname;
    if (event.type === "pageview") return { type: "pageview", url: cleanUrl };

    const name = event.payload?.name;
    const data = event.payload?.data;
    if (!data || typeof data !== "object" || !("page" in data) || data.page !== url.pathname) return null;
    if (name === "project_opened") {
      if (url.pathname !== "/experience" || !("project" in data) || !isWorkProject(data.project)) return null;
      return { type: "event", url: cleanUrl, payload: { name, data: { page: "/experience", project: data.project } } };
    }
    if (name === "social_profile_opened") {
      if (!("profile" in data) || (data.profile !== "linkedin" && data.profile !== "github")) return null;
      return { type: "event", url: cleanUrl, payload: { name, data: { page: url.pathname, profile: data.profile } } };
    }
    if ((name === "contact_submitted" && url.pathname === "/contact") ||
        (name === "coaching_notes_opened" && url.pathname === "/field-notes/sales-coaching")) {
      return { type: "event", url: cleanUrl, payload: { name, data: { page: url.pathname } } };
    }
    if (name !== "page_visible_30s" && name !== "page_visible_60s") return null;
    return { type: "event", url: cleanUrl, payload: { name, data: { page: url.pathname } } };
  } catch {
    return null;
  }
}

/** Page speed (Core Web Vitals) follows the same rules as page views: reviewed public pages only, no query or hash, and the opt-out applies. */
export function filterSpeedInsightsEvent(
  event: SpeedInsightsEvent,
  storage = browserStorage(),
): SpeedInsightsEvent | null {
  try {
    const url = new URL(event.url);
    if (isOptedOut(url, storage) || !isReviewedVercelPublicPage(url)) return null;
    return { ...event, url: url.origin + url.pathname };
  } catch {
    return null;
  }
}
