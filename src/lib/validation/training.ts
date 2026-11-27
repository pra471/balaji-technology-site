import { z } from 'zod';
import {
  consentRule,
  emailRule,
  fullNameRule,
  hiddenMetaFields,
  optionalTextRule,
  phoneRule,
  requiredSelectRule,
} from '@/lib/validation/common';

export const TRAINING_OPTIONS = ['general', 'general_support'] as const;
export type TrainingOption = (typeof TRAINING_OPTIONS)[number];

export const trainingFieldsSchema = z.object({
  formType: z.literal('training'),
  fullName: fullNameRule,
  email: emailRule,
  phone: phoneRule,
  option: requiredSelectRule(TRAINING_OPTIONS),
  areaOfInterest: optionalTextRule('Area of interest', 150),
  message: optionalTextRule('Anything else we should know?', 3000),
  consent: consentRule,
});

export const trainingPayloadSchema = trainingFieldsSchema.extend(hiddenMetaFields);

export type TrainingFormValues = z.input<typeof trainingFieldsSchema>;
export type TrainingValidated = z.infer<typeof trainingFieldsSchema>;
