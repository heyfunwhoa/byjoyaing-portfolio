# Portfolio analytics — bounded rollout

**Status:** Vercel Web Analytics production pageviews were verified on December 9, 2026. The December 15 redesign audit found that only 7 of 32 sitemap paths were eligible for analytics. KRU-436 is the proposed expansion; live event delivery and a post-redesign baseline require independent release verification. PostHog remains disabled by default; its seven landing-page allowlist is unchanged. [Tracking issue #74](https://github.com/heyfunwhoa/byjoyaing-portfolio/issues/74).

## Purpose and limits

Understand aggregate discovery and meaningful engagement with published portfolio content, not visitor identity or hiring outcomes. Vercel admits exact reviewed production paths in `lib/analytics-routes.ts`: 24 static sitemap paths, five capability views and three listed case studies. The inventory test requires explicit route review when the sitemap changes. Unlisted cases, private work, connection pages, noindex labs, admin and APIs remain outside scope; no wildcard path rules. The legacy `/work` landing page redirects to `/experience`.

| Event | Scope / permitted properties | Interpretation |
| --- | --- | --- |
| Pageview | Reviewed published path only | Discovery, not a unique identified person |
| `page_visible_30s`, `page_visible_60s` | `page` on reviewed pages | Visible elapsed time; not proof of active reading |
| `project_opened` | `page=/experience`, reviewed professional story/project | Opening intent, not completion |
| `social_profile_opened` | `page`, `profile=linkedin\|github` for exact public profile links | Outbound click, not a confirmed visit or contact |
| `coaching_notes_opened` | `page=/field-notes/sales-coaching` | First reveal per page visit, not exercise completion |
| `contact_submitted` | `page=/contact`; accepted contact API response only | Accepted request, not a delivered reply or meeting |

No résumé-specific event: the public UI has no separate résumé-request form. No exercise completion inferred from a reveal, scroll or click. No individual answers, notebook responses, contact contents, emails, destinations, query strings or identifiers are sent as custom properties. The standalone Discovery Notebook uses a local script, a reviewed exact URL, the same browser opt-out and the same two visible milestones; it never reads notebook input values. Standalone Speed Insights is not added. Costs: expanded views and milestones may increase existing Vercel event usage; review the existing project quota before release. No plan changes, new provider or session replay.

## Integration contract

One `instrumentation-client.ts` initializer serves both analytics and [error monitoring](../monitoring/posthog-errors.md). Each capability has an independent enable switch. A token alone enables neither. Both require a recognized US/EU ingestion host, a project token, production mode and Vercel production environment. Preview and local builds remain off.

Analytics requires `NEXT_PUBLIC_POSTHOG_ANALYTICS_ENABLED=true`; browser error monitoring requires `NEXT_PUBLIC_POSTHOG_MONITORING_ENABLED=true`. Server monitoring keeps its separate existing switch. All default to false.

Only `$pageview` events on reviewed production origins and paths are admitted for analytics. The filter reconstructs the payload with safe pathname/current URL and no person processing; it removes query strings, fragments, referrers, arbitrary properties, nested values and person updates. Exception events use their existing strict sanitizer and ten-per-minute instance budget, independently of analytics.

Click autocapture, pageleave, replay, heatmaps, surveys and performance capture remain off. Browser storage is disabled and identity is transient in memory; no person profiles are created. This is not a claim that network requests are anonymous: vendor/network metadata and billing/retention settings require review. Repeat-visitor and acquisition attribution are not supported by this bounded pilot.

Ingestion uses the configured PostHog host directly. The proposed `/relay` rewrite and global trailing-slash proxy were removed during reconciliation; site redirects and security headers stay unchanged. No additional PostHog SDK change is needed because main already includes PostHog.

Vercel Web Analytics records aggregate page views and two visible-time events on its expanded reviewed published pages. `kristenaing.com` and `byjoyaing.com` redirect to `www.kristenaing.com` and share the `byjoyaing-portfolio` dashboard. Select Production, then open `page_visible_30s` or `page_visible_60s` under Events and group by `page`. Divide each count by page views for the same path and date range. Each milestone fires once per visit and pauses in a hidden tab. A visible tab can be idle.

The Vercel filter checks the origin, exact path and browser opt-out, strips query and fragment, and rebuilds each allowed event using the fixed properties above. The notebook handles this before loading the hosted script and disables automatic hash-navigation pageviews. Visiting `/?dontcountme=1` opts this browser out. Visiting `/?dontcountme=0` resumes counting.

## Vercel release verification (KRU-436)

1. Inspect exact deployed SHA and reviewed 32-path sitemap/analytics parity. Run unit tests, lint, production build, and representative browser acceptance with analytics and contact requests intercepted; no actual email or analytics calls in tests.
2. Check Vercel plan limits and confirm owner approves the revised public privacy notice before production promotion.
3. After separately approved merge, verify representative direct and client-navigation pageviews, 30/60-second visibility, notebook direct load and hash navigation, story opening, social profile click, and opt-out. Verify successful-contact event using an approved synthetic fixture rather than a real message. Check excluded routes, query/hash redaction and data minimization. Do not send real notebook/form contents. Dashboard counts may lag; never claim verified from a script alone.
4. Establish a dated forward-only baseline after the new deployment; do not reset or reinterpret older `/work` events. Report aggregate event counts with matching date ranges and note opt-out and tracker blocking. Roll back by reverting the focused PR; this will not delete previously ingested data.

## PostHog activation and verification (unchanged, separate approval)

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

- [Vercel Web Analytics quickstart, standalone HTML integration](https://vercel.com/docs/analytics/quickstart) (inspected December 15, 2026)
- [Vercel Web Analytics SDK configuration](https://vercel.com/docs/analytics/package) (inspected December 15, 2026)
- [Vercel custom events](https://vercel.com/docs/analytics/custom-events) (inspected December 15, 2026)
- [Vercel privacy and compliance](https://vercel.com/docs/analytics/privacy-policy) (inspected December 15, 2026)
- [PostHog SDK configuration](https://posthog.com/docs/libraries/js/config)
- [PostHog persistence](https://posthog.com/docs/libraries/js/persistence)
- [PostHog person profiles](https://posthog.com/docs/data/persons)
- [Portfolio success metrics](portfolio-success-metrics.md)
