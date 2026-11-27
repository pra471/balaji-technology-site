import { NextResponse } from 'next/server';
import { sendSubmissionEmails } from '@/lib/email/send';
import { checkPresentationFile } from '@/lib/file-check';
import { MAX_REQUEST_BODY_BYTES } from '@/lib/file-rules';
import { generateReference } from '@/lib/reference';
import {
  checkOptionalRateLimit,
  extractClientIp,
  isFillTimeValid,
  isHoneypotTriggered,
} from '@/lib/spam/checks';
import { verifyTurnstileToken } from '@/lib/spam/turnstile';
import { zodErrorsToFieldMap } from '@/lib/validation/enquiry';
import { startupPayloadSchema } from '@/lib/validation/startup';

export const runtime = 'nodejs';

function getFormString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === 'string' ? value : '';
}

export async function POST(request: Request) {
  const contentType = request.headers.get('content-type') ?? '';
  if (!contentType.toLowerCase().includes('multipart/form-data')) {
    return NextResponse.json({ ok: false, error: 'unsupported_media_type' }, { status: 415 });
  }

  const contentLength = Number(request.headers.get('content-length') ?? '0');
  if (Number.isFinite(contentLength) && contentLength > MAX_REQUEST_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: 'too_large' }, { status: 413 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'validation', fieldErrors: {} },
      { status: 400 },
    );
  }

  const website = getFormString(formData, 'website');
  const startedAt = getFormString(formData, 'startedAt');
  const turnstileToken = getFormString(formData, 'turnstileToken');

  // Step 2: Honeypot check
  if (isHoneypotTriggered(website)) {
    return NextResponse.json({ ok: false, error: 'rejected' }, { status: 400 });
  }

  // Step 3: Fill time check
  if (!isFillTimeValid(startedAt)) {
    return NextResponse.json({ ok: false, error: 'rejected' }, { status: 400 });
  }

  const remoteIp = extractClientIp(request.headers);

  // Optional rate limit
  const rateLimit = await checkOptionalRateLimit(remoteIp);
  if (!rateLimit.allowed) {
    return NextResponse.json({ ok: false, error: 'rate_limited' }, { status: 429 });
  }

  // Step 4: Turnstile verification
  const turnstileResult = await verifyTurnstileToken({
    token: turnstileToken,
    remoteIp,
    expectedAction: 'startup',
  });
  if (!turnstileResult.ok) {
    return NextResponse.json({ ok: false, error: 'verification' }, { status: 403 });
  }

  // Step 5 & 6: Zod validation + presentation file checks
  const consentRaw = getFormString(formData, 'consent');
  const payloadInput = {
    formType: 'startup',
    fullName: getFormString(formData, 'fullName'),
    email: getFormString(formData, 'email'),
    phone: getFormString(formData, 'phone'),
    startupName: getFormString(formData, 'startupName'),
    ideaTitle: getFormString(formData, 'ideaTitle'),
    referralSource: getFormString(formData, 'referralSource'),
    ideaSummary: getFormString(formData, 'ideaSummary'),
    problem: getFormString(formData, 'problem'),
    targetUsers: getFormString(formData, 'targetUsers'),
    pitchVideoUrl: getFormString(formData, 'pitchVideoUrl'),
    consent: consentRaw === 'true' || consentRaw === 'on',
    sourcePage: getFormString(formData, 'sourcePage') || '/services/startup-support',
    startedAt,
    website,
    turnstileToken,
  };

  const parsedPayload = startupPayloadSchema.safeParse(payloadInput);
  const rawFile = formData.get('presentation');
  const fileEntry = rawFile instanceof File ? rawFile : null;
  const fileResult = await checkPresentationFile(fileEntry);

  const fieldErrors: Record<string, string> = parsedPayload.success
    ? {}
    : zodErrorsToFieldMap(parsedPayload.error);

  if (!fileResult.ok) {
    fieldErrors.presentation = fileResult.message;
  }

  if (!parsedPayload.success || !fileResult.ok) {
    return NextResponse.json(
      { ok: false, error: 'validation', fieldErrors },
      { status: 400 },
    );
  }

  const validated = parsedPayload.data;

  // Step 7: Reference number
  const reference = generateReference('startup');

  // Step 8 & 9: Team email (with attachment) + optional confirmation
  const { teamSent } = await sendSubmissionEmails({
    reference,
    data: validated,
    sourcePage: validated.sourcePage,
    attachment: {
      filename: fileResult.filename,
      content: fileResult.buffer,
      contentType: fileResult.contentType,
    },
  });

  if (!teamSent) {
    console.error(`[api/startup-application] Delivery failed for ${reference} (startup)`);
    return NextResponse.json({ ok: false, error: 'delivery' }, { status: 502 });
  }

  return NextResponse.json({ ok: true, reference }, { status: 200 });
}
