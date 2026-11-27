import 'server-only';
import { z } from 'zod';

const optionalString = z
  .string()
  .optional()
  .transform((val) => {
    const trimmed = val?.trim();
    return trimmed ? trimmed : undefined;
  });

const optionalEmail = z
  .string()
  .optional()
  .transform((val) => {
    const trimmed = val?.trim();
    return trimmed ? trimmed : undefined;
  })
  .pipe(z.string().email('Must be a valid email address').optional());

const optionalUrl = z
  .string()
  .optional()
  .transform((val) => {
    const trimmed = val?.trim();
    return trimmed ? trimmed : undefined;
  })
  .pipe(z.string().url('Must be a valid URL').optional());

const envSchema = z
  .object({
    NEXT_PUBLIC_SITE_URL: z
      .string({ required_error: 'NEXT_PUBLIC_SITE_URL is required' })
      .trim()
      .url('NEXT_PUBLIC_SITE_URL must be a valid URL')
      .refine((url) => !url.endsWith('/'), {
        message: 'NEXT_PUBLIC_SITE_URL must not have a trailing slash',
      }),
    NEXT_PUBLIC_SITE_PREVIEW: z.enum(['true', 'false'], {
      required_error: 'NEXT_PUBLIC_SITE_PREVIEW must be "true" or "false"',
    }),
    EMAIL_TRANSPORT: z.enum(['resend', 'console', 'fail'], {
      required_error: 'EMAIL_TRANSPORT must be "resend", "console", or "fail"',
    }),
    RESEND_API_KEY: optionalString,
    EMAIL_FROM: z
      .string({ required_error: 'EMAIL_FROM is required' })
      .trim()
      .email('EMAIL_FROM must be a valid email address'),
    TEAM_INBOX_EMAIL: z
      .string({ required_error: 'TEAM_INBOX_EMAIL is required' })
      .trim()
      .min(1, 'TEAM_INBOX_EMAIL is required')
      .refine(
        (val) =>
          val
            .split(',')
            .map((part) => part.trim())
            .every((part) => z.string().email().safeParse(part).success),
        { message: 'TEAM_INBOX_EMAIL must contain valid comma-separated email addresses' },
      ),
    REPLY_TO_EMAIL: optionalEmail,
    SEND_CONFIRMATION_EMAIL: z.enum(['true', 'false'], {
      required_error: 'SEND_CONFIRMATION_EMAIL must be "true" or "false"',
    }),
    NEXT_PUBLIC_TURNSTILE_SITE_KEY: z
      .string({ required_error: 'NEXT_PUBLIC_TURNSTILE_SITE_KEY is required' })
      .trim()
      .min(1, 'NEXT_PUBLIC_TURNSTILE_SITE_KEY is required'),
    TURNSTILE_SECRET_KEY: z
      .string({ required_error: 'TURNSTILE_SECRET_KEY is required' })
      .trim()
      .min(1, 'TURNSTILE_SECRET_KEY is required'),
    NEXT_PUBLIC_MAX_PRESENTATION_MB: z
      .string()
      .optional()
      .transform((val) => {
        const parsed = Number(val?.trim() || '4');
        if (!Number.isFinite(parsed)) return 4;
        return Math.min(4, Math.max(1, Math.floor(parsed)));
      }),
    UPSTASH_REDIS_REST_URL: optionalUrl,
    UPSTASH_REDIS_REST_TOKEN: optionalString,
  })
  .superRefine((data, ctx) => {
    if (data.EMAIL_TRANSPORT === 'resend' && !data.RESEND_API_KEY) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['RESEND_API_KEY'],
        message: 'RESEND_API_KEY is required when EMAIL_TRANSPORT is "resend"',
      });
    }
  });

export type ServerEnv = z.infer<typeof envSchema>;

function parseEnv(): ServerEnv {
  const result = envSchema.safeParse(process.env);
  if (!result.success) {
    const issues = result.error.issues
      .map((issue) => `  - ${issue.path.join('.') || 'env'}: ${issue.message}`)
      .join('\n');
    throw new Error(`Invalid environment configuration:\n${issues}`);
  }
  return result.data;
}

export const env: ServerEnv = parseEnv();
