'use client';

import Link from 'next/link';
import { FormShell } from '@/components/forms/form-shell';
import { useEnquiryForm, type FieldDescriptor } from '@/components/forms/use-enquiry-form';
import { CheckboxField, SelectField, TextField, TextareaField } from '@/components/ui/field';
import { contactContent } from '@/content/contact';
import { sharedServiceContent } from '@/content/services';
import type { ContactFormValues } from '@/lib/validation/contact';

const FIELD_DESCRIPTORS: Record<string, FieldDescriptor> = {
  fullName: { id: 'contact-fullName', label: 'Full name' },
  email: { id: 'contact-email', label: 'Email address' },
  phone: { id: 'contact-phone', label: 'Phone' },
  topic: { id: 'contact-topic', label: 'What is this about?' },
  message: { id: 'contact-message', label: 'Message' },
  consent: { id: 'contact-consent', label: 'Consent' },
};

export function ContactEnquiryForm() {
  const { heading, text, submitLabel, topicOptions } = contactContent.formSection;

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
  } = useEnquiryForm<ContactFormValues>({
    formType: 'contact',
    loadSchema: () => import('@/lib/validation/contact').then((m) => m.contactFieldsSchema),
    defaultValues: {
      formType: 'contact',
      fullName: '',
      email: '',
      phone: '',
      topic: '',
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
      formType="contact"
      heading={heading}
      description={text}
      submitLabel={submitLabel}
      centred={false}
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
          id="contact-fullName"
          label="Full name"
          autoComplete="name"
          required
          error={errors.fullName?.message}
          {...register('fullName')}
        />
        <TextField
          id="contact-email"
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
          id="contact-phone"
          type="tel"
          label="Phone"
          autoComplete="tel"
          required
          hint="Include your country code if you are outside India."
          error={errors.phone?.message}
          {...register('phone')}
        />
        <SelectField
          id="contact-topic"
          label="What is this about?"
          required
          placeholder="Choose an option"
          options={topicOptions}
          error={errors.topic?.message}
          {...register('topic')}
        />
      </div>

      <TextareaField
        id="contact-message"
        label="Message"
        rows={6}
        required
        hint="The more context you give, the more useful our first reply will be."
        error={errors.message?.message}
        {...register('message')}
      />

      <CheckboxField
        id="contact-consent"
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
