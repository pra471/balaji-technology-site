import { createHash } from 'node:crypto';
import { env } from '@/lib/env';

const MIN_FILL_TIME_MS = 3000;
const MAX_FILL_TIME_MS = 24 * 60 * 60 * 1000;

export function isHoneypotTriggered(website: unknown): boolean {
  return typeof website === 'string' && website.trim().length > 0;
}

export function isFillTimeValid(startedAt: unknown, now: number = Date.now()): boolean {
  const numeric = typeof startedAt === 'number' ? startedAt : Number(startedAt);
  if (!Number.isFinite(numeric)) {
    return false;
  }
  const elapsed = now - numeric;
  return elapsed >= MIN_FILL_TIME_MS && elapsed <= MAX_FILL_TIME_MS;
}

export function extractClientIp(headers: Headers): string | undefined {
  const forwarded = headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  const realIp = headers.get('x-real-ip')?.trim();
  return realIp || undefined;
}

export function hashIp(ip: string): string {
  return createHash('sha256').update(ip).digest('hex');
}

/**
 * Optional Upstash Redis rate limiter: 5 submissions per hashed IP per 10 minutes.
 * Active only when UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN are set.
 */
export async function checkOptionalRateLimit(ip: string | undefined): Promise<{ allowed: boolean }> {
  if (!env.UPSTASH_REDIS_REST_URL || !env.UPSTASH_REDIS_REST_TOKEN || !ip) {
    return { allowed: true };
  }

  const key = `ratelimit:enquiry:${hashIp(ip)}`;
  const windowSeconds = 600;
  const maxRequests = 5;

  try {
    const response = await fetch(`${env.UPSTASH_REDIS_REST_URL}/pipeline`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.UPSTASH_REDIS_REST_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify([
        ['INCR', key],
        ['EXPIRE', key, windowSeconds, 'NX'],
      ]),
      cache: 'no-store',
    });

    if (!response.ok) {
      return { allowed: true };
    }

    const results = (await response.json()) as Array<{ result?: number }>;
    const count = results[0]?.result;
    if (typeof count === 'number' && count > maxRequests) {
      return { allowed: false };
    }
    return { allowed: true };
  } catch {
    return { allowed: true };
  }
}
