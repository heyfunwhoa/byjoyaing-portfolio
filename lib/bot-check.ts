import { checkBotId } from "botid/server";

/**
 * Vercel BotID gate for form endpoints that send email (KRU-404). Runs before rate limiting
 * and any email, so a request classified as a bot never triggers the owner notification or
 * the confirmation reply to the submitted address.
 *
 * BotID needs Vercel's request context and OIDC token, so it only runs on Vercel
 * (VERCEL=1). Local development and the CI browser suite keep the existing honeypot,
 * timing, same-origin and rate-limit checks unchanged.
 */
export { botProtectedRoutes } from "./bot-check-routes.ts";

export async function rejectIfAutomated(
  env: Record<string, string | undefined> = process.env,
  check: typeof checkBotId = checkBotId,
): Promise<Response | null> {
  if (env.VERCEL !== "1") return null;
  const { isBot } = await check();
  if (isBot) return Response.json({ error: "Invalid request." }, { status: 403 });
  return null;
}
