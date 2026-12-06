import { expect, test } from '@playwright/test';

const VALID_PDF_BUFFER = Buffer.from('%PDF-1.4\n1 0 obj\n<<>>\nendobj\ntrailer\n<<>>\n%%EOF\n');

async function mockTurnstileAndWait(page: import('@playwright/test').Page, mode: 'pass' | 'fail' = 'pass') {
  // Stub Turnstile script so tests are deterministic and fast in headless CI without external network flakiness
  await page.route('https://challenges.cloudflare.com/turnstile/**', async (route) => {
    const token = mode === 'pass' ? '1x-mock-turnstile-token' : '';
    const script = `
      (function() {
        var savedOpts = null;
        function trigger() {
          if (!savedOpts) return;
          setTimeout(function() {
            if (${mode === 'pass'}) {
              savedOpts.callback && savedOpts.callback('${token}');
            } else {
              savedOpts['error-callback'] && savedOpts['error-callback']('fail');
            }
          }, 50);
        }
        window.turnstile = {
          render: function(container, opts) {
            savedOpts = opts;
            trigger();
            return 'widget-1';
          },
          reset: function() {
            trigger();
          },
          remove: function() {
            savedOpts = null;
          },
        };
      })();
    `;
    await route.fulfill({
      status: 200,
      contentType: 'application/javascript',
      body: script,
    });
  });
}

test.describe('Phase 4 forms, validation, spam checks, and email handling', () => {
  test('Training form: empty submit, wrong values, and valid submit', async ({ page }) => {
    await mockTurnstileAndWait(page, 'pass');
    await page.route('/api/enquiry', async (route, request) => {
      const data = request.postDataJSON();
      if (data.turnstileToken === '1x-mock-turnstile-token') {
        // Forward to real server? Or verify real server with stubbed Turnstile!
        // Let's fulfill only if testing server failure; otherwise let's test the real server when online, OR wait:
        // Since the real server calls challenges.cloudflare.com with 1x00...AA test secret,
        // wait: Cloudflare test secret 1x00...AA accepts ANY non-empty token OR real widget token!
        await route.continue();
      } else {
        await route.continue();
      }
    });

    await page.goto('/services/training-placement');
    await page.locator('form[data-hydrated="true"]').waitFor();
    const submitBtn = page.getByRole('button', { name: 'Send training enquiry' });

    // Empty submit -> error summary + field errors
    await submitBtn.click();
    await expect(page.getByText('Please fix the highlighted fields and try again.')).toBeVisible({
      timeout: 10_000,
    });
    await expect(page.getByRole('link', { name: /Full name: Enter your full name/ })).toBeVisible();

    // Wrong values
    await page.getByLabel(/Full name/).fill('A');
    await page.getByLabel(/Email address/).fill('not-valid');
    await page.getByLabel(/Phone/).fill('12');
    await submitBtn.click();
    await expect(
      page.getByText('Enter a valid email address, like name@example.com', { exact: true }),
    ).toBeVisible();

    // Wait >3s for fill-time check and submit valid data
    await page.waitForTimeout(3100);
    await page.getByLabel(/Full name/).fill('Asha Rao');
    await page.getByLabel(/Email address/).fill('asha@example.com');
    await page.getByLabel(/Phone/).fill('+91 98765 43210');
    await page.getByLabel(/Which option are you interested in?/).selectOption('general_support');
    await page.getByLabel(/I agree that the details/).check();
    await submitBtn.click();

    await expect(page).toHaveURL(/\/thank-you\?type=training&ref=TRN-\d{4}-[A-HJ-NP-Z2-9]{6}/, {
      timeout: 15_000,
    });
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Your training enquiry has been received',
    );
  });

  test('Marketing form: empty submit, short message, and valid submit', async ({ page }) => {
    await mockTurnstileAndWait(page, 'pass');
    await page.goto('/services/marketing');
    await page.locator('form[data-hydrated="true"]').waitFor();
    const submitBtn = page.getByRole('button', { name: 'Request consultation' });

    await submitBtn.click();
    await expect(page.getByText('Please fix the highlighted fields and try again.')).toBeVisible({
      timeout: 10_000,
    });

    await page.waitForTimeout(3100);
    await page.getByLabel(/Full name/).fill('Meera Iyer');
    await page.getByLabel(/Email address/).fill('meera@example.com');
    await page.getByLabel(/Phone/).fill('+91 98111 22233');
    await page.getByLabel(/What do you want to promote?/).fill('Short');
    await submitBtn.click();
    await expect(
      page.getByText('What do you want to promote? must be at least 10 characters').first(),
    ).toBeVisible();

    await page
      .getByLabel(/What do you want to promote?/)
      .fill('Launching our organic spice line across Bengaluru retail outlets.');
    await page.getByLabel(/I agree that the details/).check();
    await submitBtn.click();

    await expect(page).toHaveURL(/\/thank-you\?type=marketing&ref=MKT-\d{4}-[A-HJ-NP-Z2-9]{6}/, {
      timeout: 15_000,
    });
  });

  test('Digitalization form: empty submit and valid submit', async ({ page }) => {
    await mockTurnstileAndWait(page, 'pass');
    await page.goto('/services/digitalization');
    await page.locator('form[data-hydrated="true"]').waitFor();
    const submitBtn = page.getByRole('button', { name: 'Send enquiry' });

    await submitBtn.click();
    await expect(page.getByText('Please fix the highlighted fields and try again.')).toBeVisible({
      timeout: 10_000,
    });

    await page.waitForTimeout(3100);
    await page.getByLabel(/Contact name/).fill('Rohan Kulkarni');
    await page.getByLabel(/Business name/).fill('Deccan Spices');
    await page.getByLabel(/Email address/).fill('rohan@example.com');
    await page.getByLabel(/Phone/).fill('+91 99887 76655');
    await page.getByLabel(/Which option do you need?/).selectOption('ecommerce');
    await page.getByLabel(/Approximate number of products/).selectOption('11-50');
    await page.getByLabel(/I agree that the details/).check();
    await submitBtn.click();

    await expect(page).toHaveURL(
      /\/thank-you\?type=digitalization&ref=DIG-\d{4}-[A-HJ-NP-Z2-9]{6}/,
      { timeout: 15_000 },
    );
  });

  test('Contact form: empty submit, valid submit, and error state handling (502, 403, honeypot)', async ({
    page,
  }) => {
    await mockTurnstileAndWait(page, 'pass');
    await page.goto('/contact');
    await page.locator('form[data-hydrated="true"]').waitFor();
    const submitBtn = page.getByRole('button', { name: 'Send message' });

    // Empty submit
    await submitBtn.click();
    await expect(page.getByText('Please fix the highlighted fields and try again.')).toBeVisible({
      timeout: 10_000,
    });

    // Test 502 delivery failure keeps user values and shows danger card
    await page.route('/api/enquiry', async (route) => {
      await route.fulfill({
        status: 502,
        contentType: 'application/json',
        body: JSON.stringify({ ok: false, error: 'delivery' }),
      });
    });

    await page.waitForTimeout(3100);
    await page.getByLabel(/Full name/).fill('Priya Menon');
    await page.getByLabel(/Email address/).fill('priya@example.com');
    await page.getByLabel(/Phone/).fill('+91 98222 33344');
    await page.getByLabel(/What is this about?/).selectOption('General question');
    await page.getByLabel(/Message/).fill('Testing that typed details stay intact on server failure.');
    await page.getByLabel(/I agree that the details/).check();
    await submitBtn.click();

    await expect(
      page.getByText(
        'Your submission was not sent because of a problem on our side. Please try again in a few minutes.',
      ),
    ).toBeVisible();
    await expect(page.getByLabel(/Full name/)).toHaveValue('Priya Menon');
    await expect(page).toHaveURL(/\/contact$/);

    // Unroute, wait briefly for Turnstile reset callback, and do real valid submit -> thank-you
    await page.unroute('/api/enquiry');
    await page.waitForTimeout(200);
    await submitBtn.click();
    await expect(page).toHaveURL(/\/thank-you\?type=contact&ref=GEN-\d{4}-[A-HJ-NP-Z2-9]{6}/, {
      timeout: 15_000,
    });
  });

  test('Startup form: client-side 5 MB file check without server call, and valid PDF upload', async ({
    page,
  }) => {
    test.setTimeout(60_000);
    await mockTurnstileAndWait(page, 'pass');
    await page.goto('/services/startup-support');
    await page.locator('form[data-hydrated="true"]').waitFor();
    const submitBtn = page.getByRole('button', { name: 'Submit application' });

    // Empty submit
    await submitBtn.click();
    await expect(page.getByText('Choose your presentation file').first()).toBeVisible();

    // 5 MB file shows error immediately without server call
    let serverCalled = false;
    await page.route('/api/startup-application', async (route) => {
      serverCalled = true;
      await route.continue();
    });

    const fiveMbBuffer = Buffer.alloc(5 * 1024 * 1024, 0x41);
    await page.locator('#startup-presentation').setInputFiles({
      name: 'too-big.pdf',
      mimeType: 'application/pdf',
      buffer: fiveMbBuffer,
    });
    await expect(page.getByText('Presentation must be 4 MB or smaller')).toBeVisible();
    expect(serverCalled).toBe(false);

    // Replace with valid small PDF and fill all required fields
    await page.waitForTimeout(3100);
    await page.locator('#startup-presentation').setInputFiles({
      name: 'kisangrid-deck.pdf',
      mimeType: 'application/pdf',
      buffer: VALID_PDF_BUFFER,
    });
    await expect(page.getByText(/kisangrid-deck\.pdf/)).toBeVisible();

    await page.getByLabel(/Your full name/).fill('Vikram Nair');
    await page.getByLabel(/Email address/).fill('vikram@example.com');
    await page.getByLabel(/Phone/).fill('+91 91234 56789');
    await page.getByLabel(/Startup or idea name/).fill('KisanGrid');
    await page.getByLabel(/Idea title/).fill('Cold-chain monitoring for rural produce');
    await page
      .getByLabel(/Idea summary/)
      .fill(
        'Affordable IoT temperature monitoring and alert workflows for rural farm cooperatives.',
      );
    await page.getByLabel(/Pitch video link/).fill('https://example.com/pitch-video');
    await page.getByLabel(/I agree that my application/).check();

    await submitBtn.click();
    await expect(page).toHaveURL(/\/thank-you\?type=startup&ref=STU-\d{4}-[A-HJ-NP-Z2-9]{6}/, {
      timeout: 15_000,
    });
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Your application has been received',
    );
  });

  test('Spam rejections in browser: honeypot filled and Turnstile failure', async ({ page }) => {
    await mockTurnstileAndWait(page, 'fail');
    await page.goto('/contact');
    await page.locator('form[data-hydrated="true"]').waitFor();
    await page.waitForTimeout(3100);

    await page.getByLabel(/Full name/).fill('Priya Menon');
    await page.getByLabel(/Email address/).fill('priya@example.com');
    await page.getByLabel(/Phone/).fill('+91 98222 33344');
    await page.getByLabel(/What is this about?/).selectOption('General question');
    await page.getByLabel(/Message/).fill('Testing spam verification error message in browser.');
    await page.getByLabel(/I agree that the details/).check();

    // Missing/failed Turnstile -> 403 verification error
    await page.getByRole('button', { name: 'Send message' }).click();
    await expect(
      page.getByText(
        'We could not confirm this submission came from a person. Please complete the check and try again.',
      ),
    ).toBeVisible();

    // Filled honeypot -> 400 rejected error
    await page.locator('#website-hp').evaluate((el: HTMLInputElement) => {
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
      setter?.call(el, 'https://bot.example');
      el.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await page.getByRole('button', { name: 'Send message' }).click();
    await expect(
      page.getByText('Your submission could not be sent. Please check your details and submit again.'),
    ).toBeVisible();
  });
});
