'use client';

import Link from 'next/link';
import { FormShell } from '@/components/forms/form-shell';
import { useEnquiryForm, type FieldDescriptor } from '@/components/forms/use-enquiry-form';
import { CheckboxField, SelectField, TextField, TextareaField } from '@/components/ui/field';
import { marketingServiceContent, sharedServiceContent } from '@/content/services';
import type { MarketingFormValues } from '@/lib/validation/marketing';

const FIELD_DESCRIPTORS: Record<string, FieldDescriptor> = {
  fullName: { id: 'marketing-fullName', label: 'Full name' },
  businessName: { id: 'marketing-businessName', label: 'Business name' },
  email: { id: 'marketing-email', label: 'Email address' },
  phone: { id: 'marketing-phone', label: 'Phone' },
  option: { id: 'marketing-option', label: 'Which engagement are you asking about?' },
  message: { id: 'marketing-message', label: 'What do you want to promote?' },
  consent: { id: 'marketing-consent', label: 'Consent' },
};

export function MarketingEnquiryForm() {
  const { heading, text, submitLabel, whatHappensNext, optionChoices } =
    marketingServiceContent.formSection;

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
  } = useEnquiryForm<MarketingFormValues>({
    formType: 'marketing',
    loadSchema: () => import('@/lib/validation/marketing').then((m) => m.marketingFieldsSchema),
    defaultValues: {
      formType: 'marketing',
      fullName: '',
      businessName: '',
      email: '',
      phone: '',
      option: 'undecided',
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
      formType="marketing"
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
          id="marketing-fullName"
          label="Full name"
          autoComplete="name"
          required
          error={errors.fullName?.message}
          {...register('fullName')}
        />
        <TextField
          id="marketing-businessName"
          label="Business name"
          autoComplete="organization"
          error={errors.businessName?.message}
          {...register('businessName')}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          id="marketing-email"
          type="email"
          label="Email address"
          autoComplete="email"
          required
          error={errors.email?.message}
          {...register('email')}
        />
        <TextField
          id="marketing-phone"
          type="tel"
          label="Phone"
          autoComplete="tel"
          required
          hint="Include your country code if you are outside India."
          error={errors.phone?.message}
          {...register('phone')}
        />
      </div>

      <SelectField
        id="marketing-option"
        label="Which engagement are you asking about?"
        options={optionChoices}
        hint="Choosing an engagement length is optional — select one or leave it as 'Not sure yet'."
        error={errors.option?.message}
        {...register('option')}
      />

      <TextareaField
        id="marketing-message"
        label="What do you want to promote?"
        rows={5}
        required
        hint="Your product or service, who you are trying to reach, and anything you have tried already."
        error={errors.message?.message}
        {...register('message')}
      />

      <CheckboxField
        id="marketing-consent"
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
