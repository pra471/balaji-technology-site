// @vitest-environment node
import { afterEach, describe, expect, it, vi } from 'vitest';
import { getAllowedTurnstileHostnames, verifyTurnstileToken } from '@/lib/spam/turnstile';

describe('Turnstile hostname and action verification', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('collects NEXT_PUBLIC_SITE_URL, TURNSTILE_ALLOWED_HOSTNAMES, VERCEL_URL, and VERCEL_BRANCH_URL', () => {
    const allowed = getAllowedTurnstileHostnames({
      siteUrl: 'https://balajitech.in',
      extraHostnames: ['www.balajitech.in', 'custom-preview.vercel.app'],
      vercelUrl: 'balaji-git-feat.vercel.app',
      vercelBranchUrl: 'https://balaji-branch.vercel.app',
    });

    expect(allowed.has('balajitech.in')).toBe(true);
    expect(allowed.has('www.balajitech.in')).toBe(true);
    expect(allowed.has('custom-preview.vercel.app')).toBe(true);
    expect(allowed.has('balaji-git-feat.vercel.app')).toBe(true);
    expect(allowed.has('balaji-branch.vercel.app')).toBe(true);
  });

  it('accepts allowed hostnames and matching action for non-test keys, and rejects mismatched host/action', async () => {
    const allowed = getAllowedTurnstileHostnames({
      siteUrl: 'https://balajitech.in',
      extraHostnames: ['www.balajitech.in'],
      vercelUrl: 'balaji-preview.vercel.app',
      vercelBranchUrl: 'balaji-branch.vercel.app',
    });

    const fetchMock = vi.spyOn(globalThis, 'fetch');

    // Allowed Vercel preview hostname + matching action -> passes
    fetchMock.mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          success: true,
          hostname: 'balaji-preview.vercel.app',
          action: 'contact',
        }),
        { status: 200 },
      ),
    );
    const okRes = await verifyTurnstileToken({
      token: 'live-token',
      expectedAction: 'contact',
      secretOverride: '0x4AAAAAArealSecretKey',
      allowedHostnamesOverride: allowed,
    });
    expect(okRes.ok).toBe(true);

    // Allowed extra hostname + matching action -> passes
    fetchMock.mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          success: true,
          hostname: 'www.balajitech.in',
          action: 'startup',
        }),
        { status: 200 },
      ),
    );
    const extraRes = await verifyTurnstileToken({
      token: 'live-token',
      expectedAction: 'startup',
      secretOverride: '0x4AAAAAArealSecretKey',
      allowedHostnamesOverride: allowed,
    });
    expect(extraRes.ok).toBe(true);

    // Unallowed hostname -> rejected
    fetchMock.mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          success: true,
          hostname: 'evil.example.com',
          action: 'contact',
        }),
        { status: 200 },
      ),
    );
    const badHostRes = await verifyTurnstileToken({
      token: 'live-token',
      expectedAction: 'contact',
      secretOverride: '0x4AAAAAArealSecretKey',
      allowedHostnamesOverride: allowed,
    });
    expect(badHostRes.ok).toBe(false);

    // Mismatched action -> rejected
    fetchMock.mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          success: true,
          hostname: 'balajitech.in',
          action: 'marketing',
        }),
        { status: 200 },
      ),
    );
    const badActionRes = await verifyTurnstileToken({
      token: 'live-token',
      expectedAction: 'contact',
      secretOverride: '0x4AAAAAArealSecretKey',
      allowedHostnamesOverride: allowed,
    });
    expect(badActionRes.ok).toBe(false);
  });
});
