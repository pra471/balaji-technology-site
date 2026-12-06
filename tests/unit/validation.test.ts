import { describe, expect, it } from 'vitest';
import { contactFieldsSchema, contactPayloadSchema } from '@/lib/validation/contact';
import { digitalizationFieldsSchema } from '@/lib/validation/digitalization';
import { marketingFieldsSchema } from '@/lib/validation/marketing';
import { startupFieldsSchema } from '@/lib/validation/startup';
import { trainingFieldsSchema } from '@/lib/validation/training';

describe('Form Zod validation schemas', () => {
  it('validates training enquiry and normalises phone', () => {
    const valid = trainingFieldsSchema.safeParse({
      formType: 'training',
      fullName: '  Asha Rao  ',
      email: 'asha@example.com',
      phone: '+91 98765-43210',
      option: 'general_support',
      areaOfInterest: '',
      message: '  ',
      consent: true,
    });
    expect(valid.success).toBe(true);
    if (valid.success) {
      expect(valid.data.fullName).toBe('Asha Rao');
      expect(valid.data.phone).toBe('+919876543210');
      expect(valid.data.areaOfInterest).toBeUndefined();
      expect(valid.data.message).toBeUndefined();
    }

    const bad = trainingFieldsSchema.safeParse({
      formType: 'training',
      fullName: 'A',
      email: 'bad-email',
      phone: '123',
      option: '',
      consent: false,
    });
    expect(bad.success).toBe(false);
    if (!bad.success) {
      const messages = Object.fromEntries(bad.error.issues.map((i) => [i.path[0], i.message]));
      expect(messages.fullName).toBe('Enter your full name');
      expect(messages.email).toBe('Enter a valid email address, like name@example.com');
      expect(messages.phone).toBe(
        'Enter a valid phone number. Include your country code if you are outside India.',
      );
      expect(messages.option).toBe('Choose an option');
      expect(messages.consent).toBe('Please confirm you agree so we can respond');
    }
  });

  it('validates startup application rules including URL and summary length', () => {
    const valid = startupFieldsSchema.safeParse({
      formType: 'startup',
      fullName: 'Vikram Nair',
      email: 'vikram@example.com',
      phone: '+91 91234 56789',
      startupName: 'KisanGrid',
      ideaTitle: 'Cold-chain monitoring for rural produce',
      referralSource: '',
      ideaSummary:
        'We build affordable temperature sensors and dispatch alerts for small farm cooperatives.',
      problem: '',
      targetUsers: '',
      pitchVideoUrl: 'https://example.com/pitch-video',
      consent: true,
    });
    expect(valid.success).toBe(true);

    const invalid = startupFieldsSchema.safeParse({
      formType: 'startup',
      fullName: 'Vikram Nair',
      email: 'vikram@example.com',
      phone: '',
      startupName: 'K',
      ideaTitle: 'Hey',
      ideaSummary: 'Too short',
      pitchVideoUrl: 'ftp://invalid.example.com/video',
      consent: false,
    });
    expect(invalid.success).toBe(false);
    if (!invalid.success) {
      const messages = Object.fromEntries(invalid.error.issues.map((i) => [i.path[0], i.message]));
      expect(messages.phone).toBe('Enter your phone number');
      expect(messages.startupName).toBe('Startup or idea name must be at least 2 characters');
      expect(messages.ideaTitle).toBe('Idea title must be at least 4 characters');
      expect(messages.ideaSummary).toBe('Idea summary must be at least 40 characters');
      expect(messages.pitchVideoUrl).toBe('Enter a full link starting with https://');
      expect(messages.consent).toBe('Please confirm you agree so we can respond');
    }
  });

  it('validates marketing enquiry with required message and optional engagement default', () => {
    const valid = marketingFieldsSchema.safeParse({
      formType: 'marketing',
      fullName: 'Meera Iyer',
      email: 'meera@example.com',
      phone: '+91 98765 43210',
      message: 'We want to launch our new herbal tea range across Bengaluru.',
      consent: true,
    });
    expect(valid.success).toBe(true);
    if (valid.success) {
      expect(valid.data.option).toBe('undecided');
    }

    const shortMsg = marketingFieldsSchema.safeParse({
      formType: 'marketing',
      fullName: 'Meera Iyer',
      email: 'meera@example.com',
      phone: '+91 98765 43210',
      message: 'Hi',
      consent: true,
    });
    expect(shortMsg.success).toBe(false);
    if (!shortMsg.success) {
      expect(shortMsg.error.issues[0]?.message).toBe(
        'What do you want to promote? must be at least 10 characters',
      );
    }
  });

  it('validates digitalization enquiry with required businessName and option', () => {
    const valid = digitalizationFieldsSchema.safeParse({
      formType: 'digitalization',
      fullName: 'Rohan Kulkarni',
      businessName: 'Deccan Spices',
      email: 'rohan@example.com',
      phone: '+91 99887 76655',
      option: 'ecommerce',
      productCount: '11-50',
      consent: true,
    });
    expect(valid.success).toBe(true);

    const missingBusiness = digitalizationFieldsSchema.safeParse({
      formType: 'digitalization',
      fullName: 'Rohan Kulkarni',
      businessName: '',
      email: 'rohan@example.com',
      phone: '+91 99887 76655',
      option: '',
      consent: true,
    });
    expect(missingBusiness.success).toBe(false);
    if (!missingBusiness.success) {
      const messages = Object.fromEntries(
        missingBusiness.error.issues.map((i) => [i.path[0], i.message]),
      );
      expect(messages.businessName).toBe('Business name must be at least 2 characters');
      expect(messages.option).toBe('Choose an option');
    }
  });

  it('validates contact form topic and message length', () => {
    const valid = contactFieldsSchema.safeParse({
      formType: 'contact',
      fullName: 'Priya Menon',
      email: 'priya@example.com',
      phone: '+91 98765 00000',
      topic: 'Data request',
      message: 'Please delete my earlier enquiry TRN-2611-K7M4QB from your inbox.',
      consent: true,
    });
    expect(valid.success).toBe(true);

    const invalid = contactFieldsSchema.safeParse({
      formType: 'contact',
      fullName: 'Priya Menon',
      email: 'priya@example.com',
      phone: '',
      topic: 'Unknown topic',
      message: 'Short',
      consent: true,
    });
    expect(invalid.success).toBe(false);
    if (!invalid.success) {
      const messages = Object.fromEntries(invalid.error.issues.map((i) => [i.path[0], i.message]));
      expect(messages.phone).toBe('Enter your phone number');
      expect(messages.topic).toBe('Choose an option');
      expect(messages.message).toBe('Message must be at least 10 characters');
    }
  });

  it('normalises external or protocol-relative sourcePage to "/"', () => {
    const validRel = contactPayloadSchema.safeParse({
      formType: 'contact',
      fullName: 'Priya Menon',
      email: 'priya@example.com',
      phone: '+91 98765 00000',
      topic: 'General question',
      message: 'Testing safe relative sourcePage normalization.',
      consent: true,
      startedAt: 1000,
      sourcePage: '/contact',
    });
    expect(validRel.success).toBe(true);
    if (validRel.success) expect(validRel.data.sourcePage).toBe('/contact');

    for (const badPage of ['https://phish.example/x', '//evil.example/x', 'javascript:alert(1)']) {
      const sanitized = contactPayloadSchema.safeParse({
        formType: 'contact',
        fullName: 'Priya Menon',
        email: 'priya@example.com',
        phone: '+91 98765 00000',
        topic: 'General question',
        message: 'Testing unsafe sourcePage normalization.',
        consent: true,
        startedAt: 1000,
        sourcePage: badPage,
      });
      expect(sanitized.success).toBe(true);
      if (sanitized.success) expect(sanitized.data.sourcePage).toBe('/');
    }
  });
});
