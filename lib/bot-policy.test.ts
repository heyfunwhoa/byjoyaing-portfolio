import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { aiSearchAndAnswerBots, aiTrainingCrawlers, crawlerRules } from "./crawler-policy.ts";
import { rejectIfAutomated } from "./bot-check.ts";
import { indexableStaticPaths } from "./indexing.ts";

test("robots blocks AI training crawlers, allows search and answer bots, and keeps /api/ out for everyone", () => {
  const rules = [crawlerRules()].flat();
  const groupFor = (agent: string) => rules.find((rule) => [rule.userAgent].flat().includes(agent));
  for (const bot of aiTrainingCrawlers) assert.equal(groupFor(bot)?.disallow, "/", bot);
  for (const bot of aiSearchAndAnswerBots) {
    assert.equal(groupFor(bot)?.allow, "/", bot);
    assert.equal(groupFor(bot)?.disallow, "/api/", bot);
  }
  assert.deepEqual(groupFor("*"), { userAgent: "*", allow: "/", disallow: "/api/" });
  for (const bot of aiSearchAndAnswerBots) assert.ok(!(aiTrainingCrawlers as readonly string[]).includes(bot));
});

test("llms.txt uses approved positioning, links only to indexable pages and states no figures", () => {
  const text = readFileSync(new URL("../public/llms.txt", import.meta.url), "utf8");
  assert.match(text, /^# Kristen Aing\n/);
  assert.match(text, /Revenue & GTM Leader\. Hands-on Operator\./);
  const links = [...text.matchAll(/\]\((https:\/\/www\.kristenaing\.com[^)]*)\)/g)].map((m) => new URL(m[1]).pathname);
  assert.ok(links.length >= 8);
  const indexable = new Set<string>(["/", ...indexableStaticPaths]);
  for (const path of links) assert.ok(indexable.has(path), `${path} is not an indexable page`);
  assert.doesNotMatch(text.replace("10+ years", ""), /\$|%|\d{2,}/);
});

test("the BotID gate only runs on Vercel and rejects bots before any email", async () => {
  let calls = 0;
  const human = async () => { calls++; return { isBot: false } as Awaited<ReturnType<typeof import("botid/server").checkBotId>>; };
  const bot = async () => { calls++; return { isBot: true } as Awaited<ReturnType<typeof import("botid/server").checkBotId>>; };
  assert.equal(await rejectIfAutomated({}, bot), null);
  assert.equal(calls, 0, "no check outside Vercel");
  assert.equal(await rejectIfAutomated({ VERCEL: "1" }, human), null);
  const blocked = await rejectIfAutomated({ VERCEL: "1" }, bot);
  assert.equal(blocked?.status, 403);
  for (const route of ["../app/api/contact/route.ts", "../app/api/request-resume/route.ts"]) {
    const source = readFileSync(new URL(route, import.meta.url), "utf8");
    const gate = source.indexOf("await rejectIfAutomated()");
    assert.ok(gate > 0, route);
    assert.ok(gate < source.indexOf("rejectIfRateLimited(request"), `${route}: gate before rate limit`);
    assert.ok(gate < source.indexOf("resend.emails.send"), `${route}: gate before email`);
  }
  const client = readFileSync(new URL("../instrumentation-client.ts", import.meta.url), "utf8");
  assert.match(client, /initBotId\(\{ protect: botProtectedRoutes/);
});

test("BotID client setup only runs on Vercel deployments", () => {
  // Off Vercel the challenge script path does not exist, so wrapping fetch would break the forms.
  const source = readFileSync("instrumentation-client.ts", "utf8");
  assert.match(source, /if \(env\.deployment\) \{\s*try \{\s*initBotId\(/);
});
