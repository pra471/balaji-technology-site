import { z } from 'zod';
import {
  consentRule,
  emailRule,
  fullNameRule,
  hiddenMetaFields,
  optionalTextRule,
  phoneRule,
  requiredSelectRule,
  requiredTextRule,
} from '@/lib/validation/common';

export const DIGITALIZATION_OPTIONS = ['ecommerce', 'quick_commerce', 'website', 'not_sure'] as const;
export type DigitalizationOption = (typeof DIGITALIZATION_OPTIONS)[number];

export const PRODUCT_COUNT_OPTIONS = ['1-10', '11-50', '51-200', '201-1000', '1000+', 'na'] as const;
export type ProductCountOption = (typeof PRODUCT_COUNT_OPTIONS)[number];

export const digitalizationFieldsSchema = z.object({
  formType: z.literal('digitalization'),
  fullName: fullNameRule,
  businessName: requiredTextRule('Business name', 2, 150),
  email: emailRule,
  phone: phoneRule,
  option: requiredSelectRule(DIGITALIZATION_OPTIONS),
  category: optionalTextRule('Product or service category', 150),
  productCount: z
    .string()
    .optional()
    .transform((v) => {
      const trimmed = v?.trim() ?? '';
      return trimmed ? trimmed : undefined;
    })
    .refine(
      (v): v is ProductCountOption | undefined =>
        v === undefined || (PRODUCT_COUNT_OPTIONS as readonly string[]).includes(v),
      { message: 'Choose an option' },
    ),
  currentPresence: optionalTextRule('Current online presence', 300),
  message: optionalTextRule('What do you need help with?', 3000),
  consent: consentRule,
});

export const digitalizationPayloadSchema = digitalizationFieldsSchema.extend(hiddenMetaFields);

export type DigitalizationFormValues = z.input<typeof digitalizationFieldsSchema>;
export type DigitalizationValidated = z.infer<typeof digitalizationFieldsSchema>;
