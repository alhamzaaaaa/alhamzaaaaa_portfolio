import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const hasUpstash = Boolean(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN);
const upstash = hasUpstash
  ? new Ratelimit({ redis: Redis.fromEnv(), limiter: Ratelimit.slidingWindow(5, "1 h"), prefix: "contact" })
  : null;

// Fallback for local dev or a single instance. Per-instance only, so use Upstash in production.
const memory = new Map<string, number[]>();

export async function allow(key: string): Promise<boolean> {
  if (upstash) return (await upstash.limit(key)).success;
  const now = Date.now(), hour = 3_600_000;
  const hits = (memory.get(key) ?? []).filter((t) => now - t < hour);
  if (hits.length >= 5) return false;
  memory.set(key, [...hits, now]);
  return true;
}
