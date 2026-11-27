import { z } from 'zod';
import { contactPayloadSchema } from '@/lib/validation/contact';
import { digitalizationPayloadSchema } from '@/lib/validation/digitalization';
import { marketingPayloadSchema } from '@/lib/validation/marketing';
import { trainingPayloadSchema } from '@/lib/validation/training';

export const enquiryPayloadSchema = z.discriminatedUnion('formType', [
  trainingPayloadSchema,
  marketingPayloadSchema,
  digitalizationPayloadSchema,
  contactPayloadSchema,
]);

export type EnquiryPayload = z.infer<typeof enquiryPayloadSchema>;

export function zodErrorsToFieldMap(error: z.ZodError): Record<string, string> {
  const fieldErrors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === 'string' && !fieldErrors[key]) {
      fieldErrors[key] = issue.message;
    }
  }
  return fieldErrors;
}
