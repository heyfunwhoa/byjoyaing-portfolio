import { initBotId } from "botid/client/core";
import posthog from "posthog-js";
import { botProtectedRoutes } from "./lib/bot-check-routes";
import {
  posthogCapabilities,
  posthogClientOptions,
} from "./lib/posthog-browser";

const env = {
  enabled: process.env.NEXT_PUBLIC_POSTHOG_MONITORING_ENABLED,
  analyticsEnabled: process.env.NEXT_PUBLIC_POSTHOG_ANALYTICS_ENABLED,
  token: process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN,
  host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
  deployment: process.env.NEXT_PUBLIC_VERCEL_ENV,
  mode: process.env.NODE_ENV,
};
// Attach BotID challenge headers to the form endpoints that send email (KRU-404).
// Only on Vercel deployments, matching the server check (VERCEL=1): the challenge script
// is served from a Vercel-only path, so off Vercel (local, CI `next start`) the wrapped
// fetch would fail and the contact form could not send.
if (env.deployment) {
  try {
    initBotId({ protect: botProtectedRoutes.map((route) => ({ ...route })) });
  } catch {
    // Bot protection setup must not stop hydration; the server still applies its other checks.
  }
}

const capabilities = posthogCapabilities(env);
const isConnectionPage = /^\/connect(?:\/|$)/.test(window.location.pathname);
if (!isConnectionPage && (capabilities.monitoring || capabilities.analytics)) {
  try {
    posthog.init(env.token!, posthogClientOptions(env));
  } catch {
    // Telemetry must not stop hydration or application use.
  }
}
