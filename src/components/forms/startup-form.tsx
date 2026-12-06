'use client';

import type { TurnstileInstance } from '@marsidev/react-turnstile';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { useForm, useWatch, type FieldErrors } from 'react-hook-form';
import {
  FormShell,
  getApiErrorMessage,
  type ApiErrorPayload,
  type FormErrorSummary,
} from '@/components/forms/form-shell';
import {
  buildErrorSummaryFromMap,
  createLazyZodResolver,
  type FieldDescriptor,
} from '@/components/forms/use-enquiry-form';
import {
  CheckboxField,
  FileField,
  TextField,
  TextareaField,
} from '@/components/ui/field';
import { Fieldset } from '@/components/ui/fieldset';
import { InfoCard } from '@/components/ui/info-card';
import { formApiErrors } from '@/content/emails';
import { startupServiceContent } from '@/content/services';
import { getMaxPresentationMb, validatePresentationClient } from '@/lib/file-rules';
import type { StartupFormValues } from '@/lib/validation/startup';

const FIELD_DESCRIPTORS: Record<string, FieldDescriptor> = {
  fullName: { id: 'startup-fullName', label: 'Your full name' },
  email: { id: 'startup-email', label: 'Email address' },
  phone: { id: 'startup-phone', label: 'Phone' },
  startupName: { id: 'startup-startupName', label: 'Startup or idea name' },
  ideaTitle: { id: 'startup-ideaTitle', label: 'Idea title' },
  referralSource: { id: 'startup-referralSource', label: 'How did you hear about us?' },
  ideaSummary: { id: 'startup-ideaSummary', label: 'Idea summary' },
  problem: { id: 'startup-problem', label: 'What problem does it solve?' },
  targetUsers: { id: 'startup-targetUsers', label: 'Target users or customers' },
  pitchVideoUrl: { id: 'startup-pitchVideoUrl', label: 'Pitch video link' },
  presentation: { id: 'startup-presentation', label: 'Presentation' },
  consent: { id: 'startup-consent', label: 'Consent' },
};

export function StartupApplicationForm() {
  const {
    heading,
    text,
    haveReadyTitle,
    haveReadyItems,
    sections,
    beforeSubmitTitle,
    beforeSubmitText,
    consentText,
    submitLabel,
    whatHappensNext,
  } = startupServiceContent.formSection;

  const router = useRouter();
  const pathname = usePathname();
  const startedAtRef = useRef<number>(0);
  const turnstileRef = useRef<TurnstileInstance | null>(null);

  const [honeypot, setHoneypot] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | undefined>(undefined);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorSummary, setErrorSummary] = useState<FormErrorSummary | null>(null);

  const maxMb = getMaxPresentationMb();

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  const form = useForm<StartupFormValues>({
    resolver: createLazyZodResolver(() =>
      import('@/lib/validation/startup').then((m) => m.startupFieldsSchema),
    ),
    defaultValues: {
      formType: 'startup',
      fullName: '',
      email: '',
      phone: '',
      startupName: '',
      ideaTitle: '',
      referralSource: '',
      ideaSummary: '',
      problem: '',
      targetUsers: '',
      pitchVideoUrl: '',
      consent: false,
    },
    mode: 'onTouched',
  });

  const {
    register,
    setError,
    formState: { errors, isDirty },
  } = form;

  const summaryValue =
    useWatch({ control: form.control, name: 'ideaSummary', defaultValue: '' }) ?? '';

  function resetTurnstile() {
    setTurnstileToken('');
    turnstileRef.current?.reset();
  }

  function handleFileChange(file: File | null) {
    setSelectedFile(file);
    const err = validatePresentationClient(file, maxMb);
    setFileError(err ?? undefined);
  }

  function buildCombinedErrors(
    zodErrors: FieldErrors<StartupFormValues>,
    presentationErr?: string,
  ): FormErrorSummary {
    const map: Record<string, string | undefined> = {};
    for (const [key, err] of Object.entries(zodErrors)) {
      if (err && typeof err.message === 'string') {
        map[key] = err.message;
      }
    }
    if (presentationErr) {
      map.presentation = presentationErr;
    }
    return buildErrorSummaryFromMap(map, FIELD_DESCRIPTORS, formApiErrors.validation);
  }

  function handleInvalid(zodErrors: FieldErrors<StartupFormValues>) {
    const presentationErr = validatePresentationClient(selectedFile, maxMb) ?? undefined;
    setFileError(presentationErr);
    setErrorSummary(buildCombinedErrors(zodErrors, presentationErr));
  }

  async function handleValid(values: StartupFormValues) {
    if (isSubmitting) return;

    const presentationErr = validatePresentationClient(selectedFile, maxMb) ?? undefined;
    if (presentationErr || !selectedFile) {
      setFileError(presentationErr ?? 'Choose your presentation file');
      setErrorSummary(
        buildCombinedErrors({}, presentationErr ?? 'Choose your presentation file'),
      );
      return;
    }

    setIsSubmitting(true);
    setFileError(undefined);
    setErrorSummary(null);

    try {
      const formData = new FormData();
      formData.set('formType', 'startup');
      formData.set('fullName', values.fullName);
      formData.set('email', values.email);
      formData.set('phone', values.phone ?? '');
      formData.set('startupName', values.startupName);
      formData.set('ideaTitle', values.ideaTitle);
      formData.set('referralSource', values.referralSource ?? '');
      formData.set('ideaSummary', values.ideaSummary);
      formData.set('problem', values.problem ?? '');
      formData.set('targetUsers', values.targetUsers ?? '');
      formData.set('pitchVideoUrl', values.pitchVideoUrl);
      formData.set('consent', String(values.consent));
      formData.set('presentation', selectedFile);
      formData.set('sourcePage', pathname || '/services/startup-support');
      formData.set('startedAt', String(startedAtRef.current || Date.now()));
      formData.set('website', honeypot);
      formData.set('turnstileToken', turnstileToken);

      const response = await fetch('/api/startup-application', {
        method: 'POST',
        body: formData,
      });

      const payload = (await response.json().catch(() => null)) as
        | { ok: true; reference: string }
        | ApiErrorPayload
        | null;

      if (response.ok && payload && payload.ok) {
        setIsSubmitted(true);
        router.push(`/thank-you?type=startup&ref=${encodeURIComponent(payload.reference)}`);
        return;
      }

      resetTurnstile();

      if (payload && !payload.ok) {
        if (payload.error === 'validation' && payload.fieldErrors) {
          for (const [field, msg] of Object.entries(payload.fieldErrors)) {
            if (field === 'presentation') {
              setFileError(msg);
            } else if (field in FIELD_DESCRIPTORS) {
              setError(field as keyof StartupFormValues, { type: 'server', message: msg });
            }
          }
          setErrorSummary(
            buildErrorSummaryFromMap(
              payload.fieldErrors,
              FIELD_DESCRIPTORS,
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

  return (
    <FormShell
      formType="startup"
      heading={heading}
      description={text}
      submitLabel={submitLabel}
      whatHappensNext={whatHappensNext}
      isDirty={isDirty || Boolean(selectedFile)}
      isSubmitting={isSubmitting}
      isSubmitted={isSubmitted}
      honeypotValue={honeypot}
      onHoneypotChange={setHoneypot}
      turnstileRef={turnstileRef}
      onTurnstileToken={setTurnstileToken}
      errorSummary={errorSummary}
      onSubmit={(event) => form.handleSubmit(handleValid, handleInvalid)(event)}
      topNotice={
        <InfoCard tone="info" title={haveReadyTitle} titleAs="h3">
          <ul className="list-disc space-y-1 pl-5">
            {haveReadyItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </InfoCard>
      }
      beforeSubmit={
        <InfoCard tone="info" title={beforeSubmitTitle} titleAs="h3">
          <p>{beforeSubmitText}</p>
        </InfoCard>
      }
    >
      <Fieldset legend={sections.personal} stepNumber={1}>
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            id="startup-fullName"
            label="Your full name"
            autoComplete="name"
            required
            error={errors.fullName?.message}
            {...register('fullName')}
          />
          <TextField
            id="startup-email"
            type="email"
            label="Email address"
            autoComplete="email"
            required
            error={errors.email?.message}
            {...register('email')}
          />
        </div>
        <TextField
          id="startup-phone"
          type="tel"
          label="Phone"
          autoComplete="tel"
          required
          hint="Include your country code if you are outside India."
          error={errors.phone?.message}
          {...register('phone')}
        />
      </Fieldset>

      <div className="border-t border-ink-200 pt-8">
        <Fieldset legend={sections.startup} stepNumber={2}>
          <div className="grid gap-5 sm:grid-cols-2">
            <TextField
              id="startup-startupName"
              label="Startup or idea name"
              required
              error={errors.startupName?.message}
              {...register('startupName')}
            />
            <TextField
              id="startup-ideaTitle"
              label="Idea title"
              required
              hint="One line that captures what you are building."
              error={errors.ideaTitle?.message}
              {...register('ideaTitle')}
            />
          </div>
          <TextField
            id="startup-referralSource"
            label="How did you hear about us?"
            error={errors.referralSource?.message}
            {...register('referralSource')}
          />
        </Fieldset>
      </div>

      <div className="border-t border-ink-200 pt-8">
        <Fieldset legend={sections.idea} stepNumber={3}>
          <TextareaField
            id="startup-ideaSummary"
            label="Idea summary"
            rows={6}
            required
            maxLength={3000}
            hint="A few sentences: what it is, who it is for, and what stage you are at."
            error={errors.ideaSummary?.message}
            footerNote={<span>{summaryValue.trim().length} / 3000</span>}
            {...register('ideaSummary')}
          />
          <TextareaField
            id="startup-problem"
            label="What problem does it solve?"
            rows={4}
            error={errors.problem?.message}
            {...register('problem')}
          />
          <TextField
            id="startup-targetUsers"
            label="Target users or customers"
            error={errors.targetUsers?.message}
            {...register('targetUsers')}
          />
        </Fieldset>
      </div>

      <div className="border-t border-ink-200 pt-8">
        <Fieldset legend={sections.pitch} stepNumber={4}>
          <TextField
            id="startup-pitchVideoUrl"
            type="url"
            label="Pitch video link"
            required
            hint="A link to your pitch video on any video platform. Make sure anyone with the link can view it."
            error={errors.pitchVideoUrl?.message}
            {...register('pitchVideoUrl')}
          />
          <FileField
            id="startup-presentation"
            name="presentation"
            label="Presentation"
            required
            accept=".pdf,.pptx,.ppt"
            acceptDescription={`PDF, PPTX or PPT, up to ${maxMb} MB`}
            selectedFile={
              selectedFile ? { name: selectedFile.name, sizeBytes: selectedFile.size } : null
            }
            hint={`PDF, PPTX or PPT, up to ${maxMb} MB. Sent only to the team reviewing applications.`}
            error={fileError}
            onChange={(e) => handleFileChange(e.target.files?.[0] ?? null)}
          />
        </Fieldset>
      </div>

      <CheckboxField
        id="startup-consent"
        required
        error={errors.consent?.message}
        label={consentText}
        {...register('consent')}
      />
    </FormShell>
  );
}
