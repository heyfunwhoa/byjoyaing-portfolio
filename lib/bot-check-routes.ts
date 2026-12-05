/** Form endpoints protected by Vercel BotID (KRU-404). Shared by the client and server setup. */
export const botProtectedRoutes = [
  { path: "/api/contact", method: "POST" },
  { path: "/api/request-resume", method: "POST" },
] as const;
