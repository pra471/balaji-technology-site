import { z } from 'zod';
import {
  consentRule,
  emailRule,
  fullNameRule,
  hiddenMetaFields,
  optionalTextRule,
  phoneRule,
  requiredTextRule,
  urlRule,
} from '@/lib/validation/common';

export const startupFieldsSchema = z.object({
  formType: z.literal('startup'),
  fullName: fullNameRule,
  email: emailRule,
  phone: phoneRule,
  startupName: requiredTextRule('Startup or idea name', 2, 150),
  ideaTitle: requiredTextRule('Idea title', 4, 200),
  referralSource: optionalTextRule('How did you hear about us?', 150),
  ideaSummary: requiredTextRule('Idea summary', 40, 3000),
  problem: optionalTextRule('What problem does it solve?', 2000),
  targetUsers: optionalTextRule('Target users or customers', 500),
  pitchVideoUrl: urlRule,
  consent: consentRule,
});

export const startupPayloadSchema = startupFieldsSchema.extend(hiddenMetaFields);

export type StartupFormValues = z.input<typeof startupFieldsSchema>;
export type StartupValidated = z.infer<typeof startupFieldsSchema>;
