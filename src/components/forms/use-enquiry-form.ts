'use client';

import type { TurnstileInstance } from '@marsidev/react-turnstile';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  useForm,
  type DefaultValues,
  type FieldErrors,
  type FieldValues,
  type Path,
  type Resolver,
  type ResolverResult,
} from 'react-hook-form';
import type { ZodType } from 'zod';
import {
  getApiErrorMessage,
  type ApiErrorPayload,
  type ErrorSummaryItem,
  type FormErrorSummary,
} from '@/components/forms/form-shell';
import { formApiErrors } from '@/content/emails';
import type { FormType } from '@/lib/reference';

export interface FieldDescriptor {
  readonly id: string;
  readonly label: string;
}

export function buildErrorSummaryFromMap(
  fieldErrors: Record<string, string | undefined>,
  descriptors: Record<string, FieldDescriptor>,
  message: string,
): FormErrorSummary {
  const items: ErrorSummaryItem[] = [];
  for (const [key, meta] of Object.entries(descriptors)) {
    const errMsg = fieldErrors[key];
    if (errMsg) {
      items.push({ id: meta.id, label: meta.label, message: errMsg });
    }
  }
  return { message, items };
}

export function createLazyZodResolver<TValues extends FieldValues>(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- Zod schema output can differ from input due to transforms
  loadSchema: () => Promise<ZodType<any, TValues>>,
): Resolver<TValues> {
  return async (values, context, options) => {
    const [{ zodResolver }, schema] = await Promise.all([
      import('@hookform/resolvers/zod'),
      loadSchema(),
    ]);
    return zodResolver(schema)(values, context, options) as Promise<ResolverResult<TValues>>;
  };
}

export function useEnquiryForm<TValues extends FieldValues>({
  formType,
  loadSchema,
  defaultValues,
  fieldDescriptors,
}: {
  formType: Exclude<FormType, 'startup'>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- Zod schema output can differ from input due to transforms
  loadSchema: () => Promise<ZodType<any, TValues>>;
  defaultValues: DefaultValues<TValues>;
  fieldDescriptors: Record<string, FieldDescriptor>;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const startedAtRef = useRef<number>(0);
  const turnstileRef = useRef<TurnstileInstance | null>(null);
  const [honeypot, setHoneypot] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorSummary, setErrorSummary] = useState<FormErrorSummary | null>(null);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  function prewarmValidation() {
    void import('@hookform/resolvers/zod');
    void loadSchema();
  }

  const form = useForm<TValues>({
    resolver: createLazyZodResolver(loadSchema),
    defaultValues,
    mode: 'onTouched',
  });

  function resetTurnstile() {
    setTurnstileToken('');
    turnstileRef.current?.reset();
  }

  function handleInvalid(errors: FieldErrors<TValues>) {
    const map: Record<string, string | undefined> = {};
    for (const [key, err] of Object.entries(errors)) {
      if (err && typeof err.message === 'string') {
        map[key] = err.message;
      }
    }
    setErrorSummary(buildErrorSummaryFromMap(map, fieldDescriptors, formApiErrors.validation));
  }

  async function handleValid(values: TValues) {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setErrorSummary(null);

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          formType,
          sourcePage: pathname || '/',
          startedAt: startedAtRef.current || Date.now(),
          website: honeypot,
          turnstileToken,
        }),
      });

      const payload = (await response.json().catch(() => null)) as
        | { ok: true; reference: string }
        | ApiErrorPayload
        | null;

      if (response.ok && payload && payload.ok) {
        setIsSubmitted(true);
        router.push(`/thank-you?type=${formType}&ref=${encodeURIComponent(payload.reference)}`);
        return;
      }

      resetTurnstile();

      if (payload && !payload.ok) {
        if (payload.error === 'validation' && payload.fieldErrors) {
          for (const [field, msg] of Object.entries(payload.fieldErrors)) {
            if (field in fieldDescriptors) {
              form.setError(field as Path<TValues>, { type: 'server', message: msg });
            }
          }
          setErrorSummary(
            buildErrorSummaryFromMap(
              payload.fieldErrors,
              fieldDescriptors,
              formApiErrors.validation,
            ),
          );
          return;
        }

        setErrorSummary({
          message: getApiErrorMessage(payload.error),
          items: [],
        });
        return;
      }

      setErrorSummary({ message: formApiErrors.delivery, items: [] });
    } catch {
      resetTurnstile();
      setErrorSummary({ message: formApiErrors.network, items: [] });
    } finally {
      setIsSubmitting(false);
    }
  }

  return {
    form,
    honeypot,
    setHoneypot,
    turnstileRef,
    setTurnstileToken,
    isSubmitting,
    isSubmitted,
    errorSummary,
    prewarmValidation,
    submitHandler: (event: FormEvent<HTMLFormElement>) =>
      form.handleSubmit(handleValid, handleInvalid)(event),
  };
}
