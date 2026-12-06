import { z } from 'zod';

const PHONE_REQUIRED_ERROR = 'Enter your phone number';
const PHONE_ERROR =
  'Enter a valid phone number. Include your country code if you are outside India.';
const EMAIL_ERROR = 'Enter a valid email address, like name@example.com';
const NAME_ERROR = 'Enter your full name';
const URL_ERROR = 'Enter a full link starting with https://';
const CONSENT_ERROR = 'Please confirm you agree so we can respond';
const SELECT_ERROR = 'Choose an option';

export function normalizeTrimmed(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

export function normalizePhone(value: string): string {
  return value.trim().replace(/[\s\-()]/g, '');
}

export const fullNameRule = z
  .string()
  .transform((v) => v.trim())
  .refine((v) => v.length >= 2 && v.length <= 100, { message: NAME_ERROR });

export const emailRule = z
  .string()
  .transform((v) => v.trim())
  .refine((v) => v.length > 0 && v.length <= 254 && z.string().email().safeParse(v).success, {
    message: EMAIL_ERROR,
  });

export const phoneRule = z
  .string()
  .transform((v) => normalizePhone(v))
  .superRefine((v, ctx) => {
    if (!v) {
      ctx.addIssue({
        code: 'custom',
        message: PHONE_REQUIRED_ERROR,
      });
    } else if (!/^\+?\d{7,15}$/.test(v)) {
      ctx.addIssue({
        code: 'custom',
        message: PHONE_ERROR,
      });
    }
  });

export function optionalTextRule(label: string, max: number) {
  return z
    .string()
    .optional()
    .transform((v) => {
      const trimmed = v?.trim() ?? '';
      return trimmed ? trimmed : undefined;
    })
    .refine((v) => v === undefined || v.length <= max, {
      message: `${label} must be ${max} characters or fewer`,
    });
}

export function requiredTextRule(label: string, min: number, max: number) {
  return z
    .string()
    .transform((v) => v.trim())
    .superRefine((v, ctx) => {
      if (v.length < min) {
        ctx.addIssue({
          code: 'custom',
          message: `${label} must be at least ${min} characters`,
        });
      } else if (v.length > max) {
        ctx.addIssue({
          code: 'custom',
          message: `${label} must be ${max} characters or fewer`,
        });
      }
    });
}

export const urlRule = z
  .string()
  .transform((v) => v.trim())
  .refine(
    (v) => {
      if (!v || v.length > 500) return false;
      if (!v.startsWith('https://') && !v.startsWith('http://')) return false;
      try {
        const parsed = new URL(v);
        return parsed.protocol === 'https:' || parsed.protocol === 'http:';
      } catch {
        return false;
      }
    },
    { message: URL_ERROR },
  );

export function requiredSelectRule<const T extends readonly [string, ...string[]]>(values: T) {
  return z
    .string()
    .refine((v): v is T[number] => (values as readonly string[]).includes(v), {
      message: SELECT_ERROR,
    });
}

export const consentRule = z
  .boolean()
  .refine((v) => v === true, { message: CONSENT_ERROR });

export const hiddenMetaFields = {
  sourcePage: z
    .string()
    .trim()
    .max(200)
    .default('/')
    .transform((val) => (/^\/(?!\/)[^\r\n]*$/.test(val) ? val : '/')),
  startedAt: z.coerce.number().finite(),
  website: z.string().optional().default(''),
  turnstileToken: z.string().optional().default(''),
};
