/** Only public, same-origin Vercel intake paths may enter the standalone HTML document. */
export function notebookAnalyticsConfig(raw?: string, basePath?: string) {
  const safePath = (value: unknown): string | undefined =>
    typeof value === "string" && /^\/(?!\/)[A-Za-z0-9/_-]+(?:\.js)?$/.test(value) ? value : undefined;
  let config: Record<string, unknown> = {};
  try {
    const parsed = JSON.parse(raw ?? "{}")?.analytics;
    if (parsed && typeof parsed === "object") config = parsed;
  } catch {
    // The installed SDK likewise falls back to its default path.
  }
  const base = safePath(basePath);
  const scriptSrc = safePath(config.scriptSrc) ?? (base ? `${base}/insights/script.js` : "/_vercel/insights/script.js");
  return {
    scriptSrc,
    viewEndpoint: safePath(config.viewEndpoint),
    eventEndpoint: safePath(config.eventEndpoint),
    sessionEndpoint: safePath(config.sessionEndpoint),
    endpoint: safePath(config.endpoint) ?? (base ? `${base}/insights` : undefined),
  };
}
