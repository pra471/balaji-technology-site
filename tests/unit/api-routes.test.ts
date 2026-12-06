// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { POST as enquiryPost } from '@/app/api/enquiry/route';
import { POST as startupPost } from '@/app/api/startup-application/route';

const VALID_TOKEN = 'test-pass-token';
const FAIL_TOKEN = 'test-fail-token';

function makeJsonRequest(body: Record<string, unknown>, contentType = 'application/json') {
  return new Request('http://localhost:3000/api/enquiry', {
    method: 'POST',
    headers: {
      'content-type': contentType,
      'x-forwarded-for': '203.0.113.10',
    },
    body: JSON.stringify(body),
  });
}

function makeStartupRequest(
  fields: Record<string, string>,
  file?: { name: string; bytes: number[]; type?: string },
) {
  const formData = new FormData();
  for (const [k, v] of Object.entries(fields)) {
    formData.set(k, v);
  }
  if (file) {
    const blob = new File([new Uint8Array(file.bytes)], file.name, {
      type: file.type ?? 'application/pdf',
    });
    formData.set('presentation', blob);
  }
  return new Request('http://localhost:3000/api/startup-application', {
    method: 'POST',
    headers: {
      'x-forwarded-for': '203.0.113.10',
    },
    body: formData,
  });
}

const VALID_PDF_BYTES = [0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x34, 0x0a];

describe('API route integration tests', () => {
  beforeEach(() => {
    process.env.EMAIL_TRANSPORT = 'console';
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
      const url = typeof input === 'string' ? input : input.toString();
      if (url.includes('challenges.cloudflare.com/turnstile/v0/siteverify')) {
        const body = String(init?.body ?? '');
        const params = new URLSearchParams(body);
        const token = params.get('response') ?? '';
        const success = token === VALID_TOKEN;
        return new Response(JSON.stringify({ success, hostname: 'example.com' }), {
          status: 200,
          headers: { 'content-type': 'application/json' },
        });
      }
      throw new Error(`Unexpected fetch: ${url}`);
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
    process.env.EMAIL_TRANSPORT = 'console';
  });

  it('accepts valid submissions for all 5 forms and logs console emails', async () => {
    const infoSpy = vi.spyOn(console, 'info');
    const startedAt = Date.now() - 10_000;

    // 1. Training
    const trnRes = await enquiryPost(
      makeJsonRequest({
        formType: 'training',
        fullName: 'Asha Rao',
        email: 'asha@example.com',
        phone: '+91 98765 43210',
        option: 'general_support',
        areaOfInterest: 'Backend engineering',
        message: 'Looking for evening batch details.',
        consent: true,
        sourcePage: '/services/training-placement',
        startedAt,
        website: '',
        turnstileToken: VALID_TOKEN,
      }),
    );
    expect(trnRes.status).toBe(200);
    const trnBody = (await trnRes.json()) as { ok: boolean; reference: string };
    expect(trnBody.ok).toBe(true);
    expect(trnBody.reference).toMatch(/^TRN-\d{4}-[A-HJ-NP-Z2-9]{6}$/);

    // 2. Marketing
    const mktRes = await enquiryPost(
      makeJsonRequest({
        formType: 'marketing',
        fullName: 'Meera Iyer',
        businessName: 'Nilgiri Tea Co',
        email: 'meera@example.com',
        phone: '+91 98111 22233',
        option: 'm3',
        message: 'Launching retail packs across South India and seeking structured promotion.',
        consent: true,
        sourcePage: '/services/marketing',
        startedAt,
        website: '',
        turnstileToken: VALID_TOKEN,
      }),
    );
    expect(mktRes.status).toBe(200);
    const mktBody = (await mktRes.json()) as { ok: boolean; reference: string };
    expect(mktBody.reference).toMatch(/^MKT-\d{4}-[A-HJ-NP-Z2-9]{6}$/);

    // 3. Digitalization
    const digRes = await enquiryPost(
      makeJsonRequest({
        formType: 'digitalization',
        fullName: 'Rohan Kulkarni',
        businessName: 'Deccan Spices',
        email: 'rohan@example.com',
        phone: '+91 99887 76655',
        option: 'ecommerce',
        category: 'Spices and condiments',
        productCount: '11-50',
        currentPresence: 'Instagram page only',
        message: 'Need onboarding support for packaged spices.',
        consent: true,
        sourcePage: '/services/digitalization',
        startedAt,
        website: '',
        turnstileToken: VALID_TOKEN,
      }),
    );
    expect(digRes.status).toBe(200);
    const digBody = (await digRes.json()) as { ok: boolean; reference: string };
    expect(digBody.reference).toMatch(/^DIG-\d{4}-[A-HJ-NP-Z2-9]{6}$/);

    // 4. Contact
    const genRes = await enquiryPost(
      makeJsonRequest({
        formType: 'contact',
        fullName: 'Priya Menon',
        email: 'priya@example.com',
        phone: '+91 98222 33344',
        topic: 'General question',
        message: 'Could you confirm which service fits an early retail business?',
        consent: true,
        sourcePage: '/contact',
        startedAt,
        website: '',
        turnstileToken: VALID_TOKEN,
      }),
    );
    expect(genRes.status).toBe(200);
    const genBody = (await genRes.json()) as { ok: boolean; reference: string };
    expect(genBody.reference).toMatch(/^GEN-\d{4}-[A-HJ-NP-Z2-9]{6}$/);

    // 5. Startup
    const stuRes = await startupPost(
      makeStartupRequest(
        {
          fullName: 'Vikram Nair',
          email: 'vikram@example.com',
          phone: '+91 91234 56789',
          startupName: 'KisanGrid',
          ideaTitle: 'Cold-chain monitoring for rural produce',
          referralSource: 'Search',
          ideaSummary:
            'Affordable IoT temperature monitoring and alert workflows for rural farm cooperatives.',
          problem: 'Post-harvest spoilage during transit.',
          targetUsers: 'Regional farm cooperatives',
          pitchVideoUrl: 'https://example.com/pitch-video',
          consent: 'true',
          sourcePage: '/services/startup-support',
          startedAt: String(startedAt),
          website: '',
          turnstileToken: VALID_TOKEN,
        },
        { name: 'kisangrid-deck.pdf', bytes: VALID_PDF_BYTES },
      ),
    );
    expect(stuRes.status).toBe(200);
    const stuBody = (await stuRes.json()) as { ok: boolean; reference: string };
    expect(stuBody.reference).toMatch(/^STU-\d{4}-[A-HJ-NP-Z2-9]{6}$/);

    expect(infoSpy).toHaveBeenCalledTimes(5);
  });

  it('rejects honeypot, too-fast submit, Turnstile failure, bad fields, bad file, and email failure', async () => {
    const validStartedAt = Date.now() - 10_000;

    // Honeypot filled -> 400 rejected
    const hpRes = await enquiryPost(
      makeJsonRequest({
        formType: 'contact',
        fullName: 'Bot User',
        email: 'bot@example.com',
        topic: 'General question',
        message: 'Automated message long enough.',
        consent: true,
        startedAt: validStartedAt,
        website: 'https://spam.example',
        turnstileToken: VALID_TOKEN,
      }),
    );
    expect(hpRes.status).toBe(400);
    expect(await hpRes.json()).toEqual({ ok: false, error: 'rejected' });

    // Too fast -> 400 rejected
    const fastRes = await enquiryPost(
      makeJsonRequest({
        formType: 'contact',
        fullName: 'Fast User',
        email: 'fast@example.com',
        topic: 'General question',
        message: 'Automated message long enough.',
        consent: true,
        startedAt: Date.now() - 500,
        website: '',
        turnstileToken: VALID_TOKEN,
      }),
    );
    expect(fastRes.status).toBe(400);
    expect(await fastRes.json()).toEqual({ ok: false, error: 'rejected' });

    // Turnstile failure -> 403 verification
    const turnstileFail = await enquiryPost(
      makeJsonRequest({
        formType: 'contact',
        fullName: 'Human User',
        email: 'human@example.com',
        phone: '+91 98222 33344',
        topic: 'General question',
        message: 'Valid message content here.',
        consent: true,
        startedAt: validStartedAt,
        website: '',
        turnstileToken: FAIL_TOKEN,
      }),
    );
    expect(turnstileFail.status).toBe(403);
    expect(await turnstileFail.json()).toEqual({ ok: false, error: 'verification' });

    // Invalid fields -> 400 validation with fieldErrors
    const badFields = await enquiryPost(
      makeJsonRequest({
        formType: 'contact',
        fullName: 'A',
        email: 'not-an-email',
        phone: '',
        topic: '',
        message: 'hi',
        consent: false,
        startedAt: validStartedAt,
        website: '',
        turnstileToken: VALID_TOKEN,
      }),
    );
    expect(badFields.status).toBe(400);
    const badJson = (await badFields.json()) as {
      ok: boolean;
      error: string;
      fieldErrors: Record<string, string>;
    };
    expect(badJson.error).toBe('validation');
    expect(badJson.fieldErrors.fullName).toBe('Enter your full name');
    expect(badJson.fieldErrors.phone).toBe('Enter your phone number');

    // Startup wrong magic bytes -> 400 validation fieldErrors.presentation
    const badFileRes = await startupPost(
      makeStartupRequest(
        {
          fullName: 'Vikram Nair',
          email: 'vikram@example.com',
          phone: '+91 91234 56789',
          startupName: 'KisanGrid',
          ideaTitle: 'Cold-chain monitoring',
          ideaSummary:
            'Affordable IoT temperature monitoring and alert workflows for rural farm cooperatives.',
          pitchVideoUrl: 'https://example.com/pitch-video',
          consent: 'true',
          startedAt: String(validStartedAt),
          website: '',
          turnstileToken: VALID_TOKEN,
        },
        { name: 'bad.pdf', bytes: [0x4d, 0x5a, 0x90, 0x00, 0x03, 0x00] },
      ),
    );
    expect(badFileRes.status).toBe(400);
    const badFileJson = (await badFileRes.json()) as {
      error: string;
      fieldErrors: Record<string, string>;
    };
    expect(badFileJson.fieldErrors.presentation).toBe(
      'This file does not look like a valid PDF or PowerPoint file',
    );

    // EMAIL_TRANSPORT=fail -> 502 delivery
    process.env.EMAIL_TRANSPORT = 'fail';
    const errSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const failRes = await enquiryPost(
      makeJsonRequest({
        formType: 'contact',
        fullName: 'Priya Menon',
        email: 'priya@example.com',
        phone: '+91 98222 33344',
        topic: 'General question',
        message: 'Testing email failure handling.',
        consent: true,
        startedAt: validStartedAt,
        website: '',
        turnstileToken: VALID_TOKEN,
      }),
    );
    expect(failRes.status).toBe(502);
    expect(await failRes.json()).toEqual({ ok: false, error: 'delivery' });
    expect(errSpy).toHaveBeenCalled();
  });
});
