'use client';

import Link from 'next/link';
import { FormShell } from '@/components/forms/form-shell';
import { useEnquiryForm, type FieldDescriptor } from '@/components/forms/use-enquiry-form';
import { CheckboxField, SelectField, TextField, TextareaField } from '@/components/ui/field';
import { sharedServiceContent, trainingServiceContent } from '@/content/services';
import type { TrainingFormValues } from '@/lib/validation/training';

const FIELD_DESCRIPTORS: Record<string, FieldDescriptor> = {
  fullName: { id: 'training-fullName', label: 'Full name' },
  email: { id: 'training-email', label: 'Email address' },
  phone: { id: 'training-phone', label: 'Phone' },
  option: { id: 'training-option', label: 'Which option are you interested in?' },
  areaOfInterest: { id: 'training-areaOfInterest', label: 'Area of interest' },
  message: { id: 'training-message', label: 'Anything else we should know?' },
  consent: { id: 'training-consent', label: 'Consent' },
};

export function TrainingEnquiryForm() {
  const { heading, text, submitLabel, whatHappensNext, optionChoices } =
    trainingServiceContent.formSection;

  const {
    form,
    honeypot,
    setHoneypot,
    turnstileRef,
    setTurnstileToken,
    isSubmitting,
    isSubmitted,
    errorSummary,
    submitHandler,
  } = useEnquiryForm<TrainingFormValues>({
    formType: 'training',
    loadSchema: () => import('@/lib/validation/training').then((m) => m.trainingFieldsSchema),
    defaultValues: {
      formType: 'training',
      fullName: '',
      email: '',
      phone: '',
      option: '',
      areaOfInterest: '',
      message: '',
      consent: false,
    },
    fieldDescriptors: FIELD_DESCRIPTORS,
  });

  const {
    register,
    formState: { errors, isDirty },
  } = form;

  return (
    <FormShell
      formType="training"
      heading={heading}
      description={text}
      submitLabel={submitLabel}
      whatHappensNext={whatHappensNext}
      isDirty={isDirty}
      isSubmitting={isSubmitting}
      isSubmitted={isSubmitted}
      honeypotValue={honeypot}
      onHoneypotChange={setHoneypot}
      turnstileRef={turnstileRef}
      onTurnstileToken={setTurnstileToken}
      errorSummary={errorSummary}
      onSubmit={submitHandler}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          id="training-fullName"
          label="Full name"
          autoComplete="name"
          required
          error={errors.fullName?.message}
          {...register('fullName')}
        />
        <TextField
          id="training-email"
          type="email"
          label="Email address"
          autoComplete="email"
          required
          error={errors.email?.message}
          {...register('email')}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          id="training-phone"
          type="tel"
          label="Phone"
          autoComplete="tel"
          required
          hint="Include your country code if you are outside India."
          error={errors.phone?.message}
          {...register('phone')}
        />
        <SelectField
          id="training-option"
          label="Which option are you interested in?"
          required
          placeholder="Choose an option"
          options={optionChoices}
          error={errors.option?.message}
          {...register('option')}
        />
      </div>

      <TextField
        id="training-areaOfInterest"
        label="Area of interest"
        hint="For example: backend development, data engineering, cloud, QA."
        error={errors.areaOfInterest?.message}
        {...register('areaOfInterest')}
      />

      <TextareaField
        id="training-message"
        label="Anything else we should know?"
        rows={5}
        hint="Your current background, availability, or what you are aiming for."
        error={errors.message?.message}
        {...register('message')}
      />

      <CheckboxField
        id="training-consent"
        required
        error={errors.consent?.message}
        label={
          <>
            {sharedServiceContent.consent.text}{' '}
            <Link
              href={sharedServiceContent.consent.linkHref}
              className="font-semibold text-navy-900 underline underline-offset-4 hover:text-navy-600"
            >
              {sharedServiceContent.consent.linkLabel}
            </Link>
          </>
        }
        {...register('consent')}
      />
    </FormShell>
  );
}
