import { expect, test } from '@playwright/test';

const expectedOrigin = new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').origin;

test.describe('Phase 5 SEO and security headers', () => {
  test('home page returns security headers and SEO metadata + JSON-LD', async ({ page }) => {
    const response = await page.goto('/');
    expect(response).not.toBeNull();
    const headers = response!.headers();

    expect(headers['content-security-policy']).toContain("default-src 'self'");
    expect(headers['content-security-policy']).toContain('https://challenges.cloudflare.com');
    expect(headers['x-content-type-options']).toBe('nosniff');
    expect(headers['x-frame-options']).toBe('DENY');
    expect(headers['referrer-policy']).toBe('strict-origin-when-cross-origin');
    expect(headers['permissions-policy']).toContain('camera=()');
    expect(headers['strict-transport-security']).toBe('max-age=63072000; includeSubDomains');
    expect(headers['x-powered-by']).toBeUndefined();

    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      expectedOrigin,
    );
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'en_IN');
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
      'content',
      'summary_large_image',
    );

    const jsonLdRaw = await page.locator('script[type="application/ld+json"]').textContent();
    expect(jsonLdRaw).toBeTruthy();
    const jsonLd = JSON.parse(jsonLdRaw!) as Record<string, unknown>;
    expect(jsonLd['@type']).toBe('Organization');
    expect(jsonLd.name).toBe('Balaji Technologies');
    expect(jsonLd.email).toBe('enquiry@balajitechnologies.com');
    expect(jsonLd.telephone).toBe('+91 87620 51703');
    expect(jsonLd.address).toBe('Bengaluru, Karnataka, India');
    expect(jsonLd.aggregateRating).toBeUndefined();
  });

  test('sitemap.xml, robots.txt, and opengraph-image serve valid outputs', async ({ request }) => {
    const sitemapRes = await request.get('/sitemap.xml');
    expect(sitemapRes.status()).toBe(200);
    const sitemapXml = await sitemapRes.text();
    expect(sitemapXml).toContain(`${expectedOrigin}/services/startup-support`);
    expect(sitemapXml).toContain(`${expectedOrigin}/contact`);
    expect(sitemapXml).not.toContain('/thank-you');

    const robotsRes = await request.get('/robots.txt');
    expect(robotsRes.status()).toBe(200);
    const robotsTxt = await robotsRes.text();
    expect(robotsTxt).toContain('Disallow: /');

    const ogRes = await request.get('/opengraph-image');
    expect(ogRes.status()).toBe(200);
    expect(ogRes.headers()['content-type']).toContain('image/png');
  });
});
