import { createHash } from 'node:crypto';
import { NextResponse } from 'next/server';
import { env } from '@/lib/env';
import { extractHostname, getAllowedTurnstileHostnames } from '@/lib/spam/turnstile';

const MIN_FILL_TIME_MS = 3000;
const MAX_FILL_TIME_MS = 24 * 60 * 60 * 1000;

export function noStoreJson<T>(body: T, status: number): NextResponse<T> {
  return NextResponse.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store' },
  });
}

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

/**
 * Prefer Vercel's non-spoofable edge header (`x-vercel-forwarded-for`) and
 * `x-real-ip` before falling back to `x-forwarded-for`.
 */
export function extractClientIp(headers: Headers): string | undefined {
  const vercelIp = headers.get('x-vercel-forwarded-for')?.split(',')[0]?.trim();
  if (vercelIp) return vercelIp;

  const realIp = headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;

  const forwarded = headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }

  return undefined;
}

/** Reject cross-origin browser POSTs whose `Origin` does not match allowed hostnames. */
export function isAllowedRequestOrigin(
  headers: Headers,
  allowedHostnames: Set<string> = getAllowedTurnstileHostnames(),
): boolean {
  const origin = headers.get('origin')?.trim();
  if (!origin) {
    return true;
  }
  const host = extractHostname(origin);
  return Boolean(host && allowedHostnames.has(host));
}

export function hashIp(ip: string): string {
  return createHash('sha256').update(`${env.TURNSTILE_SECRET_KEY}:${ip}`).digest('hex');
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
      signal: AbortSignal.timeout(8000),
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
