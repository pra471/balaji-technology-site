import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Layout shell (Phase 1)', () => {
  test('renders skip link, preview banner, header and footer with zero axe violations on desktop', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    await expect(page.getByRole('link', { name: 'Skip to main content' })).toBeAttached();
    await expect(
      page.getByText(
        'Preview version. Service details, pricing and legal terms are still being confirmed and are not an offer.',
      ),
    ).toBeVisible();
    await expect(page.getByRole('banner')).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Main' })).toBeVisible();
    await expect(page.getByRole('main')).toBeVisible();
    await expect(page.getByRole('contentinfo')).toBeVisible();
    await expect(
      page.getByText('We do not guarantee employment, funding, sales or marketplace approval.'),
    ).toBeVisible();

    const axeClosed = await new AxeBuilder({ page }).analyze();
    expect(axeClosed.violations).toEqual([]);

    // Open dropdown and run axe again
    const servicesBtn = page.getByRole('button', { name: 'Services' });
    await servicesBtn.click();
    await expect(page.locator('#services-dropdown-panel')).toBeVisible();

    const axeOpen = await new AxeBuilder({ page }).analyze();
    expect(axeOpen.violations).toEqual([]);
  });

  test('services dropdown works with mouse click and outside click', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');

    const servicesBtn = page.getByRole('button', { name: 'Services' });
    const panel = page.locator('#services-dropdown-panel');

    await expect(servicesBtn).toHaveAttribute('aria-expanded', 'false');
    await expect(panel).toBeHidden();

    await servicesBtn.click();
    await expect(servicesBtn).toHaveAttribute('aria-expanded', 'true');
    await expect(panel).toBeVisible();
    await expect(panel.getByRole('link', { name: /Training & Placement/ })).toBeVisible();
    await expect(panel.getByRole('link', { name: /Startup Support/ })).toBeVisible();
    await expect(panel.getByRole('link', { name: /Marketing Support/ })).toBeVisible();
    await expect(panel.getByRole('link', { name: /Digitalization/ })).toBeVisible();
    await expect(panel.getByRole('link', { name: /Compare all services/ })).toBeVisible();

    // Clicking outside closes the dropdown
    await page.locator('main').click();
    await expect(servicesBtn).toHaveAttribute('aria-expanded', 'false');
    await expect(panel).toBeHidden();
  });

  test('services dropdown works with keyboard (Enter, Space, Arrow keys, Esc restores focus)', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');

    const servicesBtn = page.getByRole('button', { name: 'Services' });
    const panel = page.locator('#services-dropdown-panel');

    // Open with Enter after hydration
    await page.waitForLoadState('networkidle');
    await servicesBtn.focus();
    await servicesBtn.press('Enter');
    await expect(servicesBtn).toHaveAttribute('aria-expanded', 'true');
    await expect(panel).toBeVisible();

    // Close with Escape and verify focus returns to the button
    await page.keyboard.press('Escape');
    await expect(servicesBtn).toHaveAttribute('aria-expanded', 'false');
    await expect(panel).toBeHidden();
    await expect(servicesBtn).toBeFocused();

    // Open with Space
    await page.keyboard.press('Space');
    await expect(servicesBtn).toHaveAttribute('aria-expanded', 'true');
    await expect(panel).toBeVisible();

    // Tab into first item, then Esc returns focus to button
    await page.keyboard.press('Tab');
    const firstLink = panel.getByRole('link', { name: /Training & Placement/ });
    await expect(firstLink).toBeFocused();

    await page.keyboard.press('ArrowDown');
    await expect(panel.getByRole('link', { name: /Startup Support/ })).toBeFocused();

    await page.keyboard.press('Escape');
    await expect(panel).toBeHidden();
    await expect(servicesBtn).toBeFocused();
  });

  test('services dropdown works with touch tap', async ({ browser }) => {
    const context = await browser.newContext({
      hasTouch: true,
      viewport: { width: 1280, height: 800 },
    });
    const page = await context.newPage();
    await page.goto('/');

    const servicesBtn = page.getByRole('button', { name: 'Services' });
    const panel = page.locator('#services-dropdown-panel');

    await servicesBtn.tap();
    await expect(servicesBtn).toHaveAttribute('aria-expanded', 'true');
    await expect(panel).toBeVisible();

    await servicesBtn.tap();
    await expect(servicesBtn).toHaveAttribute('aria-expanded', 'false');
    await expect(panel).toBeHidden();

    await context.close();
  });

  test('mobile menu works with zero axe violations and no horizontal overflow at 360px', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto('/');

    const hasHorizontalScroll = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(hasHorizontalScroll).toBe(false);

    const axeClosed = await new AxeBuilder({ page }).analyze();
    expect(axeClosed.violations).toEqual([]);

    const menuBtn = page.getByRole('button', { name: 'Open menu' });
    const box = await menuBtn.boundingBox();
    expect(box?.width).toBeGreaterThanOrEqual(44);
    expect(box?.height).toBeGreaterThanOrEqual(44);

    await menuBtn.click();
    await expect(page.locator('#mobile-navigation')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Close menu' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );

    const axeOpen = await new AxeBuilder({ page }).analyze();
    expect(axeOpen.violations).toEqual([]);

    await page.keyboard.press('Escape');
    await expect(page.locator('#mobile-navigation')).toBeHidden();
    await expect(page.getByRole('button', { name: 'Open menu' })).toBeFocused();
  });
});
