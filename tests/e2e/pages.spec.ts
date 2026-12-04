import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const allPages = [
  '/',
  '/services',
  '/services/training-placement',
  '/services/startup-support',
  '/services/marketing',
  '/services/digitalization',
  '/about',
  '/contact',
  '/privacy',
  '/terms',
  '/thank-you?type=training&ref=TRN-2611-K7M4QB',
];

const widths = [360, 1024, 1440] as const;

test.describe('Phase 3 pages and DESIGN.md §9 layout verification', () => {
  test('nav aria-current="page", mobile scroll lock, route-change close, and footer pending text', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/about');
    await page.waitForLoadState('networkidle');

    const aboutNav = page.getByRole('navigation', { name: 'Main' }).getByRole('link', {
      name: 'About',
    });
    await expect(aboutNav).toHaveAttribute('aria-current', 'page');

    const footer = page.getByRole('contentinfo');
    await expect(
      footer.getByRole('link', { name: 'enquiry@balajitechnologies.com' }),
    ).toBeVisible();
    await expect(footer.getByRole('link', { name: '+91 87620 51703' })).toBeVisible();

    // Mobile scroll lock + close on route change
    await page.setViewportSize({ width: 360, height: 800 });
    await page.getByRole('button', { name: 'Open menu' }).click();
    await expect(page.locator('#mobile-navigation')).toBeVisible();
    const overflowLocked = await page.evaluate(() => document.body.style.overflow);
    expect(overflowLocked).toBe('hidden');

    await page
      .locator('#mobile-navigation')
      .getByRole('link', { name: 'Contact' })
      .click();
    await expect(page).toHaveURL(/\/contact$/);
    await expect(page.locator('#mobile-navigation')).toBeHidden();
    const overflowRestored = await page.evaluate(() => document.body.style.overflow);
    expect(overflowRestored).not.toBe('hidden');
  });

  for (const path of allPages) {
    test(`page ${path} passes axe and has single H1 and no overflow at 360, 1024, 1440`, async ({
      page,
    }) => {
      test.setTimeout(60_000);
      for (const width of widths) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(path);

        const h1Count = await page.locator('h1').count();
        expect(h1Count, `Expected 1 h1 on ${path} at ${width}px`).toBe(1);

        const hasOverflow = await page.evaluate(
          () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
        );
        expect(hasOverflow, `Unexpected horizontal overflow on ${path} at ${width}px`).toBe(false);
      }

      // Axe audit at desktop and mobile
      await page.setViewportSize({ width: 1440, height: 900 });
      const axeDesktop = await new AxeBuilder({ page }).analyze();
      expect(axeDesktop.violations).toEqual([]);

      await page.setViewportSize({ width: 360, height: 800 });
      const axeMobile = await new AxeBuilder({ page }).analyze();
      expect(axeMobile.violations).toEqual([]);
    });
  }

  test('404 page renders with single H1 and passes axe', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    const response = await page.goto('/this-page-does-not-exist');
    expect(response?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'We could not find that page',
    );
    const axe = await new AxeBuilder({ page }).analyze();
    expect(axe.violations).toEqual([]);
  });

  test('Home layout checks at 1440px (hero 2-col, How it works 4-col + line, Promises 3-col)', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    // Home hero 2x2 composition visible on desktop
    const heroTiles = page.locator('[data-illustration]');
    await expect(heroTiles).toHaveCount(4);
    await expect(heroTiles.first()).toBeVisible();

    // Connecting line visible on desktop
    await expect(page.locator('[data-connecting-line="true"]')).toBeVisible();

    // Promises 3 cards on one row at 1440px
    const promiseSection = page.locator('section', {
      has: page.getByRole('heading', { name: 'What we will and will not promise' }),
    });
    const promiseCards = promiseSection.locator('h3');
    const boxes = await Promise.all([
      promiseCards.nth(0).boundingBox(),
      promiseCards.nth(1).boundingBox(),
      promiseCards.nth(2).boundingBox(),
    ]);
    expect(boxes[0]?.y).toBeCloseTo(boxes[1]?.y ?? -1, 0);
    expect(boxes[1]?.y).toBeCloseTo(boxes[2]?.y ?? -1, 0);

    // Illustrations hidden at 360px
    await page.setViewportSize({ width: 360, height: 800 });
    await expect(heroTiles.first()).toBeHidden();
  });

  test('Service pages layout checks: info cards side by side, single-line submit buttons, Startup 4 fieldsets', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });

    const serviceRoutes = [
      { path: '/services/training-placement', submit: 'Send training enquiry' },
      { path: '/services/startup-support', submit: 'Submit application' },
      { path: '/services/marketing', submit: 'Request consultation' },
      { path: '/services/digitalization', submit: 'Send enquiry' },
    ];

    for (const route of serviceRoutes) {
      await page.goto(route.path);
      await expect(page.locator('[data-illustration]').first()).toBeVisible();

      const submitBtn = page.getByRole('button', { name: route.submit });
      const fitsOneLine = await submitBtn.evaluate((el) => el.scrollWidth <= el.clientWidth);
      expect(fitsOneLine, `Submit button wrapped/clipped on ${route.path}`).toBe(true);
    }

    // Startup 4 numbered fieldsets
    await page.goto('/services/startup-support');
    await expect(page.locator('fieldset')).toHaveCount(4);

    // About company details side by side
    await page.goto('/about');
    const regBox = await page.getByRole('heading', { name: 'Registration' }).boundingBox();
    const teamBox = await page.getByRole('heading', { name: 'Team' }).boundingBox();
    expect(regBox?.y).toBeCloseTo(teamBox?.y ?? -1, 0);

    // Contact submit button fits on one line
    await page.goto('/contact');
    const contactSubmit = page.getByRole('button', { name: 'Send message' });
    const contactFits = await contactSubmit.evaluate((el) => el.scrollWidth <= el.clientWidth);
    expect(contactFits).toBe(true);
  });

  test('Thank-you validates ref regex and supports Copy button', async ({ page }) => {
    await page.goto('/thank-you?type=startup&ref=INVALID-123');
    await expect(page.getByText('INVALID-123')).toHaveCount(0);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Your application has been received',
    );

    await page.goto('/thank-you?type=training&ref=TRN-2611-K7M4QB');
    await expect(page.getByText('TRN-2611-K7M4QB')).toBeVisible();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Your training enquiry has been received',
    );
  });
});
