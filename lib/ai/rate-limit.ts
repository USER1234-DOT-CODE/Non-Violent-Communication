import "server-only";

/**
 * Best-effort limit on AI calls per visitor, so a shared test link can't run up a big AI bill.
 * It's kept in memory, so each server instance counts on its own. Also set a monthly spend
 * limit in your Anthropic console; that is the real safety net.
 */
const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const LIMIT = Number(process.env.AI_REQUESTS_PER_10_MIN ?? 40);
const hits = new Map<string, number[]>();

export function rateLimited(request: Request): boolean {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= LIMIT) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // keep memory small
  return false;
}

export const RATE_LIMIT_MESSAGE = "You've practiced a lot in a short time! Take a short break and try again in a few minutes.";
