# Portfolio analytics — bounded rollout

**Status:** PostHog page analytics is implemented but disabled by default and not production-verified. No baseline exists. Vercel Web Analytics is mounted with the same public-route allowlist and query stripping; production page views were verified on December 9, 2026. [Tracking issue #74](https://github.com/heyfunwhoa/byjoyaing-portfolio/issues/74).

## Purpose and limits

Measure discovery of reviewed public landing pages. Pageviews are a proxy for discovery, not proof of hiring outcomes or successful contact. The reviewed paths are `/`, `/about`, `/experience`, `/work`, `/field-notes`, `/contact`, `/side-quests` and `/builder-academy`. Field Notes measures visits to the index. Individual notes and exercises are outside this scope. Other routes, including private work, dynamic case-study slugs and labs, are dropped. Extend the explicit allowlist only after route review.

On `/work`, Vercel also records `project_opened` when a reader opens a Selected work story or follows a professional case-study link. Its properties are `page` (`/work`) and `project` (a reviewed public slug). Closing a story or loading a deep link does not count as an open. The existing browser opt-out applies.

## Integration contract

One `instrumentation-client.ts` initializer serves both analytics and [error monitoring](../monitoring/posthog-errors.md). Each capability has an independent enable switch. A token alone enables neither. Both require a recognized US/EU ingestion host, a project token, production mode and Vercel production environment. Preview and local builds remain off.

Analytics requires `NEXT_PUBLIC_POSTHOG_ANALYTICS_ENABLED=true`; browser error monitoring requires `NEXT_PUBLIC_POSTHOG_MONITORING_ENABLED=true`. Server monitoring keeps its separate existing switch. All default to false.

Only `$pageview` events on reviewed production origins and paths are admitted for analytics. The filter reconstructs the payload with safe pathname/current URL and no person processing; it removes query strings, fragments, referrers, arbitrary properties, nested values and person updates. Exception events use their existing strict sanitizer and ten-per-minute instance budget, independently of analytics.

Click autocapture, pageleave, replay, heatmaps, surveys and performance capture remain off. Browser storage is disabled and identity is transient in memory; no person profiles are created. This is not a claim that network requests are anonymous: vendor/network metadata and billing/retention settings require review. Repeat-visitor and acquisition attribution are not supported by this bounded pilot.

Ingestion uses the configured PostHog host directly. The proposed `/relay` rewrite and global trailing-slash proxy were removed during reconciliation; site redirects and security headers stay unchanged. No additional PostHog SDK change is needed because main already includes PostHog.

Vercel Web Analytics records aggregate page views and two visible-time events on the same reviewed pages. `kristenaing.com` and `byjoyaing.com` redirect to `www.kristenaing.com` and share the `byjoyaing-portfolio` dashboard. Select Production, then open `page_visible_30s` or `page_visible_60s` under Events and group by `page`. Divide each count by page views for the same path and date range. Each milestone fires once per visit and pauses in a hidden tab. A visible tab can be idle.

The Vercel filter checks the origin, path and browser opt-out, strips the query and fragment, and rebuilds each allowed event with only the page pathname. Visiting `/?dontcountme=1` opts this browser out. Visiting `/?dontcountme=0` resumes counting.

## Activation and verification

1. Confirm the portfolio project, region, access, retention and billing limits; follow the monitoring rollout checklist. Keep Account Signal Engine research in its separate project.
2. Review the public privacy notice and collection basis before enabling page analytics.
3. Set the analytics switch only in Vercel Production after that review, with the existing public project token and recognized host. Rebuild because public variables are baked into the bundle. This PR does not change production variables.
4. Verify one controlled public landing-page view and navigation in browser network tools and PostHog. Confirm queries, person properties and private paths are absent. Confirm a monitoring-only configuration sends no pageviews and preview/local send nothing.
5. Record released SHA, observed payload and dashboard evidence before calling collection live. Production delivery and dashboard counts remain unverified.
6. Evaluate usefulness after 7–14 days or sufficient traffic, without inventing a baseline. Add explicit CTA events only through a separate reviewed contract.

## Rollback

Set `NEXT_PUBLIC_POSTHOG_ANALYTICS_ENABLED=false` and rebuild to stop analytics while retaining independently enabled error monitoring. To stop all monitoring as well, disable both browser/server monitoring switches and redeploy. Disabling code does not delete previously ingested data.

## Evidence

Unit tests cover the four capability combinations, production gates, payload redaction, route rejection, unapproved events and error flood limits. CI checks build, typecheck, lint, security and browser regressions. These do not prove live ingestion or legal compliance.

## Sources

- [PostHog SDK configuration](https://posthog.com/docs/libraries/js/config)
- [PostHog persistence](https://posthog.com/docs/libraries/js/persistence)
- [PostHog person profiles](https://posthog.com/docs/data/persons)
- [Portfolio success metrics](portfolio-success-metrics.md)
