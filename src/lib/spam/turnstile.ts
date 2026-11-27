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

export async function verifyTurnstileToken({
  token,
  remoteIp,
  expectedAction,
  secretOverride,
}: {
  token: string;
  remoteIp?: string;
  expectedAction: FormType;
  secretOverride?: string;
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
    });

    if (!response.ok) {
      return { ok: false };
    }

    const data = (await response.json()) as TurnstileVerifyResponse;
    if (data.success !== true) {
      return { ok: false };
    }

    if (!isTestKey) {
      const expectedHost = new URL(env.NEXT_PUBLIC_SITE_URL).hostname;
      const allowedHosts =
        expectedHost === 'localhost' ? new Set(['localhost', '127.0.0.1']) : new Set([expectedHost]);

      if (!data.hostname || !allowedHosts.has(data.hostname)) {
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
