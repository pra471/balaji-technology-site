import { randomUUID } from 'node:crypto';
import { env } from '@/lib/env';
import type { FormType } from '@/lib/reference';

const TURNSTILE_VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

const CLOUDFLARE_TEST_SECRETS = new Set([
  '1x0000000000000000000000000000000AA',
  '2x0000000000000000000000000000000AA',
  '3x0000000000000000000000000000000AA',
]);

interface TurnstileVerifyResponse {
  success: boolean;
  hostname?: string;
  action?: string;
}

export function extractHostname(value: string | undefined): string | null {
  const trimmed = value?.trim();
  if (!trimmed) return null;

  try {
    const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    return new URL(withProtocol).hostname.toLowerCase();
  } catch {
    return null;
  }
}

export function getAllowedTurnstileHostnames(options?: {
  siteUrl?: string;
  extraHostnames?: readonly string[];
  vercelUrl?: string;
  vercelBranchUrl?: string;
}): Set<string> {
  const siteUrl = options?.siteUrl ?? env.NEXT_PUBLIC_SITE_URL;
  const extraHostnames = options?.extraHostnames ?? env.TURNSTILE_ALLOWED_HOSTNAMES;
  const vercelUrl = options?.vercelUrl ?? process.env.VERCEL_URL;
  const vercelBranchUrl = options?.vercelBranchUrl ?? process.env.VERCEL_BRANCH_URL;

  const allowed = new Set<string>();

  const primaryHost = extractHostname(siteUrl);
  if (primaryHost) {
    allowed.add(primaryHost);
    if (primaryHost === 'localhost') {
      allowed.add('127.0.0.1');
    }
  }

  for (const raw of extraHostnames) {
    const host = extractHostname(raw);
    if (host) allowed.add(host);
  }

  const vercelHost = extractHostname(vercelUrl);
  if (vercelHost) allowed.add(vercelHost);

  const vercelBranchHost = extractHostname(vercelBranchUrl);
  if (vercelBranchHost) allowed.add(vercelBranchHost);

  return allowed;
}

export async function verifyTurnstileToken({
  token,
  remoteIp,
  expectedAction,
  secretOverride,
  allowedHostnamesOverride,
}: {
  token: string;
  remoteIp?: string;
  expectedAction: FormType;
  secretOverride?: string;
  allowedHostnamesOverride?: Set<string>;
}): Promise<{ ok: boolean }> {
  const trimmedToken = token.trim();
  if (!trimmedToken) {
    return { ok: false };
  }

  const secret = secretOverride ?? env.TURNSTILE_SECRET_KEY;
  const isTestKey = CLOUDFLARE_TEST_SECRETS.has(secret);

  const body = new URLSearchParams({
    secret,
    response: trimmedToken,
    idempotency_key: randomUUID(),
  });
  if (remoteIp) {
    body.set('remoteip', remoteIp);
  }

  try {
    const response = await fetch(TURNSTILE_VERIFY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      return { ok: false };
    }

    const data = (await response.json()) as TurnstileVerifyResponse;
    if (data.success !== true) {
      return { ok: false };
    }

    if (!isTestKey) {
      const allowedHosts = allowedHostnamesOverride ?? getAllowedTurnstileHostnames();
      const responseHost = data.hostname?.toLowerCase();
      if (!responseHost || !allowedHosts.has(responseHost)) {
        return { ok: false };
      }

      if (data.action !== expectedAction) {
        return { ok: false };
      }
    }

    return { ok: true };
  } catch {
    return { ok: false };
  }
}
