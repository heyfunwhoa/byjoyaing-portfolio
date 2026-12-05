# Bot protection and AI crawler policy (KRU-404)

Owner decisions, 2026-12-02: block AI model-training crawlers; allow search engines and AI
search/answer bots; keep the contact confirmation reply on Resend, sent only after a bot check.

## In code

| Layer | Where | What it does |
| --- | --- | --- |
| Same-origin, honeypot, fill-time checks | `lib/email.ts` `rejectIfBot` | Existing. Rejects cross-site posts, filled hidden field, inhuman timing. |
| Vercel BotID (Basic) | `lib/bot-check.ts`, `instrumentation-client.ts` | Invisible check on `POST /api/contact` and `POST /api/request-resume`, before rate limiting and before any email. Runs only on Vercel (`VERCEL=1`). |
| Rate limits | `lib/email.ts` `rejectIfRateLimited` | Existing. 5/hour per connection, 3/day per address. In memory per instance, so not reliable on its own; see dashboard step 1. |
| Crawler rules | `lib/crawler-policy.ts` → `/robots.txt` | Blocks training crawlers, allows search/answer bots, keeps `/api/` out for all. |
| AI summary | `public/llms.txt` | Approved positioning and key links for AI assistants. Keep it in step with the homepage and brand guide. |

`/api/request-resume` has no page that calls it today, so with BotID it rejects every caller.
If a resume request form is added back, it works without further changes.

## Dashboard steps (owner)

1. **Vercel Firewall rate limit:** Project → Firewall → Rules → add a rule for path
   `/api/contact`, method POST, rate limit about 5 requests per 10 minutes per IP, action Deny.
   Publish. This is the durable limit the in-memory counters cannot provide.
2. **Optional AI Bots rule:** Firewall → Bot Management → AI Bots → Log first; switch to Deny if
   training crawlers ignore `robots.txt`. Check it does not block the search/answer bots you allow.
3. **Resend domain:** confirm SPF, DKIM and DMARC are verified for the sending domain, and watch
   bounces and complaints in the Resend dashboard.

## Checking it

- BotID cannot be exercised locally: development returns "human" and `next start` skips the check.
  On a preview, submit the contact form from the page (should succeed) and `curl -X POST` the
  endpoint (should get 403). Watch Firewall → Traffic filtered to BotID.
- `robots.txt` and `llms.txt` rules are covered by `lib/bot-policy.test.ts`.
