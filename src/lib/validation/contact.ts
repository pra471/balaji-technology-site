import { z } from 'zod';
import {
  consentRule,
  emailRule,
  fullNameRule,
  hiddenMetaFields,
  phoneRule,
  requiredSelectRule,
  requiredTextRule,
} from '@/lib/validation/common';

export const CONTACT_TOPICS = [
  'General question',
  'Training & Placement',
  'Startup Support',
  'Marketing Support',
  'Digitalization',
  'Data request',
  'Something else',
] as const;
export type ContactTopic = (typeof CONTACT_TOPICS)[number];

export const contactFieldsSchema = z.object({
  formType: z.literal('contact'),
  fullName: fullNameRule,
  email: emailRule,
  phone: phoneRule,
  topic: requiredSelectRule(CONTACT_TOPICS),
  message: requiredTextRule('Message', 10, 3000),
  consent: consentRule,
});

export const contactPayloadSchema = contactFieldsSchema.extend(hiddenMetaFields);

export type ContactFormValues = z.input<typeof contactFieldsSchema>;
export type ContactValidated = z.infer<typeof contactFieldsSchema>;
