'use client';

import Link from 'next/link';
import { FormShell } from '@/components/forms/form-shell';
import { useEnquiryForm, type FieldDescriptor } from '@/components/forms/use-enquiry-form';
import { CheckboxField, SelectField, TextField, TextareaField } from '@/components/ui/field';
import { digitalizationServiceContent, sharedServiceContent } from '@/content/services';
import type { DigitalizationFormValues } from '@/lib/validation/digitalization';

const FIELD_DESCRIPTORS: Record<string, FieldDescriptor> = {
  fullName: { id: 'digitalization-fullName', label: 'Contact name' },
  businessName: { id: 'digitalization-businessName', label: 'Business name' },
  email: { id: 'digitalization-email', label: 'Email address' },
  phone: { id: 'digitalization-phone', label: 'Phone' },
  option: { id: 'digitalization-option', label: 'Which option do you need?' },
  productCount: { id: 'digitalization-productCount', label: 'Approximate number of products' },
  category: { id: 'digitalization-category', label: 'Product or service category' },
  currentPresence: { id: 'digitalization-currentPresence', label: 'Current online presence' },
  message: { id: 'digitalization-message', label: 'What do you need help with?' },
  consent: { id: 'digitalization-consent', label: 'Consent' },
};

export function DigitalizationEnquiryForm() {
  const { heading, text, submitLabel, whatHappensNext, optionChoices, productCountChoices } =
    digitalizationServiceContent.formSection;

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
  } = useEnquiryForm<DigitalizationFormValues>({
    formType: 'digitalization',
    loadSchema: () =>
      import('@/lib/validation/digitalization').then((m) => m.digitalizationFieldsSchema),
    defaultValues: {
      formType: 'digitalization',
      fullName: '',
      businessName: '',
      email: '',
      phone: '',
      option: '',
      category: '',
      productCount: '',
      currentPresence: '',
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
      formType="digitalization"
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
          id="digitalization-fullName"
          label="Contact name"
          autoComplete="name"
          required
          error={errors.fullName?.message}
          {...register('fullName')}
        />
        <TextField
          id="digitalization-businessName"
          label="Business name"
          autoComplete="organization"
          required
          error={errors.businessName?.message}
          {...register('businessName')}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          id="digitalization-email"
          type="email"
          label="Email address"
          autoComplete="email"
          required
          error={errors.email?.message}
          {...register('email')}
        />
        <TextField
          id="digitalization-phone"
          type="tel"
          label="Phone"
          autoComplete="tel"
          required
          hint="Include your country code if you are outside India."
          error={errors.phone?.message}
          {...register('phone')}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <SelectField
          id="digitalization-option"
          label="Which option do you need?"
          required
          placeholder="Choose an option"
          options={optionChoices}
          error={errors.option?.message}
          {...register('option')}
        />
        <SelectField
          id="digitalization-productCount"
          label="Approximate number of products"
          placeholder="Choose a range"
          options={productCountChoices}
          error={errors.productCount?.message}
          {...register('productCount')}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          id="digitalization-category"
          label="Product or service category"
          hint="For example: groceries, apparel, handmade goods, services."
          error={errors.category?.message}
          {...register('category')}
        />
        <TextField
          id="digitalization-currentPresence"
          label="Current online presence"
          hint="A website, social page or existing marketplace listing, if you have one."
          error={errors.currentPresence?.message}
          {...register('currentPresence')}
        />
      </div>

      <TextareaField
        id="digitalization-message"
        label="What do you need help with?"
        rows={5}
        error={errors.message?.message}
        {...register('message')}
      />

      <CheckboxField
        id="digitalization-consent"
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
