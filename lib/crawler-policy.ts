import type { MetadataRoute } from "next";

/**
 * Crawler policy (KRU-404). Owner decision, 2026-12-02: block AI model-training crawlers;
 * allow search engines and AI search/answer bots so assistants can find and cite the site.
 * A crawler that matches a named group ignores the "*" group, so every group repeats the
 * /api/ rule. Pages that should not be indexed use noindex metadata, not robots rules, so
 * crawlers can still read that instruction.
 */
export const aiTrainingCrawlers = [
  "GPTBot",
  "ClaudeBot",
  "anthropic-ai",
  "Google-Extended",
  "CCBot",
  "Applebot-Extended",
  "meta-externalagent",
  "Bytespider",
] as const;

export const aiSearchAndAnswerBots = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
] as const;

export function crawlerRules(): MetadataRoute.Robots["rules"] {
  return [
    { userAgent: "*", allow: "/", disallow: "/api/" },
    { userAgent: [...aiSearchAndAnswerBots], allow: "/", disallow: "/api/" },
    { userAgent: [...aiTrainingCrawlers], disallow: "/" },
  ];
}
