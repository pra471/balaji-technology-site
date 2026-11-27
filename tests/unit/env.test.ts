// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { parseEnv } from '@/lib/env';

const BASE_PROD_ENV: NodeJS.ProcessEnv = {
  NODE_ENV: 'production',
  NEXT_PUBLIC_SITE_URL: 'https://balajitech.in',
  NEXT_PUBLIC_SITE_PREVIEW: 'false',
  EMAIL_TRANSPORT: 'resend',
  RESEND_API_KEY: 're_live_123456',
  EMAIL_FROM: 'enquiries@balajitech.in',
  TEAM_INBOX_EMAIL: 'team@balajitech.in',
  SEND_CONFIRMATION_EMAIL: 'true',
  NEXT_PUBLIC_TURNSTILE_SITE_KEY: '0x4AAAAAArealSiteKey',
  TURNSTILE_SECRET_KEY: '0x4AAAAAArealSecretKey',
  TURNSTILE_ALLOWED_HOSTNAMES: 'www.balajitech.in, preview.vercel.app',
};

describe('Environment validation production safety', () => {
  it('accepts valid live production configuration', () => {
    const parsed = parseEnv(BASE_PROD_ENV);
    expect(parsed.EMAIL_TRANSPORT).toBe('resend');
    expect(parsed.TURNSTILE_ALLOWED_HOSTNAMES).toEqual(['www.balajitech.in', 'preview.vercel.app']);
  });

  it('rejects non-resend EMAIL_TRANSPORT when VERCEL_ENV=production or NEXT_PUBLIC_SITE_PREVIEW=false', () => {
    expect(() =>
      parseEnv({
        ...BASE_PROD_ENV,
        EMAIL_TRANSPORT: 'console',
      }),
    ).toThrow(/EMAIL_TRANSPORT must be "resend" in live production/);

    expect(() =>
      parseEnv({
        ...BASE_PROD_ENV,
        NEXT_PUBLIC_SITE_PREVIEW: 'true',
        VERCEL_ENV: 'production',
        EMAIL_TRANSPORT: 'fail',
      }),
    ).toThrow(/EMAIL_TRANSPORT must be "resend" in live production/);
  });

  it('rejects Cloudflare test keys (1x, 2x, 3x) in live production', () => {
    for (const prefix of ['1x', '2x', '3x']) {
      expect(() =>
        parseEnv({
          ...BASE_PROD_ENV,
          TURNSTILE_SECRET_KEY: `${prefix}0000000000000000000000000000000AA`,
        }),
      ).toThrow(/TURNSTILE_SECRET_KEY cannot be a Cloudflare test key in live production/);

      expect(() =>
        parseEnv({
          ...BASE_PROD_ENV,
          NEXT_PUBLIC_SITE_PREVIEW: 'true',
          VERCEL_ENV: 'production',
          NEXT_PUBLIC_TURNSTILE_SITE_KEY: `${prefix}00000000000000000000AA`,
        }),
      ).toThrow(
        /NEXT_PUBLIC_TURNSTILE_SITE_KEY cannot be a Cloudflare test key in live production/,
      );
    }
  });

  it('allows console transport and test keys in non-production preview mode', () => {
    const parsed = parseEnv({
      ...BASE_PROD_ENV,
      VERCEL_ENV: 'preview',
      NEXT_PUBLIC_SITE_PREVIEW: 'true',
      EMAIL_TRANSPORT: 'console',
      RESEND_API_KEY: '',
      NEXT_PUBLIC_TURNSTILE_SITE_KEY: '1x00000000000000000000AA',
      TURNSTILE_SECRET_KEY: '1x0000000000000000000000000000000AA',
    });
    expect(parsed.EMAIL_TRANSPORT).toBe('console');
  });
});
