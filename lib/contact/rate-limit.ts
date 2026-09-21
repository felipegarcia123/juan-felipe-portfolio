// Rate limiting abstraction for the contact form.
// The default limiter is in-memory and BEST-EFFORT only: every server instance keeps its own
// counters and they reset on restart or cold start (serverless). For production, implement
// RateLimiter with a shared store (e.g. Redis) or a platform firewall rule and export it here.
export interface RateLimiter {
  limit(key: string): Promise<{ ok: boolean }>;
}

export function createMemoryRateLimiter({ max, windowMs }: { max: number; windowMs: number }): RateLimiter {
  const hits = new Map<string, number[]>();
  return {
    async limit(key) {
      const now = Date.now();
      const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
      if (recent.length >= max) {
        hits.set(key, recent);
        return { ok: false };
      }
      recent.push(now);
      hits.set(key, recent);
      // Keep memory bounded on long-lived instances.
      if (hits.size > 5000) for (const [k, times] of hits) if (!times.some((time) => now - time < windowMs)) hits.delete(k);
      return { ok: true };
    },
  };
}

/** 5 submissions per 10 minutes per client key. Replace with a shared-store limiter in production. */
export const contactRateLimiter: RateLimiter = createMemoryRateLimiter({ max: 5, windowMs: 10 * 60 * 1000 });
