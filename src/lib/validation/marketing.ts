import { z } from 'zod';
import {
  consentRule,
  emailRule,
  fullNameRule,
  hiddenMetaFields,
  optionalTextRule,
  phoneRule,
  requiredTextRule,
} from '@/lib/validation/common';

export const MARKETING_OPTIONS = ['undecided', 'one_time', 'm3', 'm6', 'm8', 'm12'] as const;
export type MarketingOption = (typeof MARKETING_OPTIONS)[number];

export const marketingFieldsSchema = z.object({
  formType: z.literal('marketing'),
  fullName: fullNameRule,
  businessName: optionalTextRule('Business name', 150),
  email: emailRule,
  phone: phoneRule,
  option: z
    .string()
    .optional()
    .transform((v): MarketingOption => {
      if (v && (MARKETING_OPTIONS as readonly string[]).includes(v)) {
        return v as MarketingOption;
      }
      return 'undecided';
    }),
  message: requiredTextRule('What do you want to promote?', 10, 3000),
  consent: consentRule,
});

export const marketingPayloadSchema = marketingFieldsSchema.extend(hiddenMetaFields);

export type MarketingFormValues = z.input<typeof marketingFieldsSchema>;
export type MarketingValidated = z.infer<typeof marketingFieldsSchema>;
