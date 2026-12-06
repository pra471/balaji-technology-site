import { sendSubmissionEmails } from '@/lib/email/send';
import { MAX_REQUEST_BODY_BYTES } from '@/lib/file-rules';
import { generateReference, type FormType } from '@/lib/reference';
import {
  checkOptionalRateLimit,
  extractClientIp,
  isAllowedRequestOrigin,
  isFillTimeValid,
  isHoneypotTriggered,
  noStoreJson,
} from '@/lib/spam/checks';
import { verifyTurnstileToken } from '@/lib/spam/turnstile';
import { enquiryPayloadSchema, zodErrorsToFieldMap } from '@/lib/validation/enquiry';

export const runtime = 'nodejs';

const ALLOWED_ENQUIRY_TYPES = new Set<FormType>([
  'training',
  'marketing',
  'digitalization',
  'contact',
]);

export async function POST(request: Request) {
  if (!isAllowedRequestOrigin(request.headers)) {
    return noStoreJson({ ok: false, error: 'verification' }, 403);
  }

  const contentType = request.headers.get('content-type') ?? '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return noStoreJson({ ok: false, error: 'unsupported_media_type' }, 415);
  }

  const contentLength = Number(request.headers.get('content-length') ?? '0');
  if (Number.isFinite(contentLength) && contentLength > MAX_REQUEST_BODY_BYTES) {
    return noStoreJson({ ok: false, error: 'too_large' }, 413);
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return noStoreJson({ ok: false, error: 'validation', fieldErrors: {} }, 400);
  }

  if (Buffer.byteLength(rawText, 'utf8') > MAX_REQUEST_BODY_BYTES) {
    return noStoreJson({ ok: false, error: 'too_large' }, 413);
  }

  let body: Record<string, unknown>;
  try {
    const parsed = JSON.parse(rawText) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return noStoreJson({ ok: false, error: 'validation', fieldErrors: {} }, 400);
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return noStoreJson({ ok: false, error: 'validation', fieldErrors: {} }, 400);
  }

  // Step 2: Honeypot check
  if (isHoneypotTriggered(body.website)) {
    return noStoreJson({ ok: false, error: 'rejected' }, 400);
  }

  // Step 3: Fill time check
  if (!isFillTimeValid(body.startedAt)) {
    return noStoreJson({ ok: false, error: 'rejected' }, 400);
  }

  const remoteIp = extractClientIp(request.headers);

  // Optional rate limit
  const rateLimit = await checkOptionalRateLimit(remoteIp);
  if (!rateLimit.allowed) {
    return noStoreJson({ ok: false, error: 'rate_limited' }, 429);
  }

  // Step 4: Turnstile verification
  const rawFormType = typeof body.formType === 'string' ? body.formType : '';
  const expectedAction: FormType = ALLOWED_ENQUIRY_TYPES.has(rawFormType as FormType)
    ? (rawFormType as FormType)
    : 'contact';

  const turnstileToken = typeof body.turnstileToken === 'string' ? body.turnstileToken : '';
  const turnstileResult = await verifyTurnstileToken({
    token: turnstileToken,
    remoteIp,
    expectedAction,
  });
  if (!turnstileResult.ok) {
    return noStoreJson({ ok: false, error: 'verification' }, 403);
  }

  // Step 5: Zod validation
  const parsedPayload = enquiryPayloadSchema.safeParse(body);
  if (!parsedPayload.success) {
    return noStoreJson(
      {
        ok: false,
        error: 'validation',
        fieldErrors: zodErrorsToFieldMap(parsedPayload.error),
      },
      400,
    );
  }

  const validated = parsedPayload.data;

  // Step 7: Reference number
  const reference = generateReference(validated.formType);

  // Step 8 & 9: Team email (required) + optional visitor confirmation
  const { teamSent } = await sendSubmissionEmails({
    reference,
    data: validated,
    sourcePage: validated.sourcePage,
  });

  if (!teamSent) {
    console.error(`[api/enquiry] Delivery failed for ${reference} (${validated.formType})`);
    return noStoreJson({ ok: false, error: 'delivery' }, 502);
  }

  return noStoreJson({ ok: true, reference }, 200);
}
