/**
 * Site-wide security headers (KRU-405). Pages are statically rendered, so this uses the
 * Next.js "without nonces" approach (node_modules/next/dist/docs/01-app/02-guides/
 * content-security-policy.md).
 *
 * Enforced now: directives that cannot break page rendering. No other site may embed these
 * pages (clickjacking), no plugins, no <base> rewriting, and forms only post to this origin.
 *
 * Report-only for now: the full script/style/connect policy. Browsers log anything it would
 * block without blocking it. Move it to the enforced header once previews show no reports.
 * PostHog hosts are listed because analytics can be switched on by environment variable.
 */
const enforced = [
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
  "form-action 'self'",
];

const reportOnly = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://us-assets.i.posthog.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self' data:",
  "connect-src 'self' https://us.i.posthog.com https://us-assets.i.posthog.com",
  "frame-src 'self'",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  ...enforced,
];

export const enforcedCsp = enforced.join("; ");
export const reportOnlyCsp = reportOnly.join("; ");

export function siteSecurityHeaders(isDev: boolean) {
  return [
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    { key: "X-Frame-Options", value: "DENY" },
    { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
    { key: "Content-Security-Policy", value: enforcedCsp },
    // Development needs eval for fast refresh, so the report-only policy would only add noise.
    ...(isDev ? [] : [{ key: "Content-Security-Policy-Report-Only", value: reportOnlyCsp }]),
  ];
}
