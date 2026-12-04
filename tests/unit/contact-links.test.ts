import { describe, expect, it } from 'vitest';
import { formatTelHref, formatWhatsappHref } from '@/lib/contact-links';

describe('contact link helpers', () => {
  it('formats WhatsApp numbers with and without +91 country code', () => {
    expect(formatWhatsappHref('+91 98765 43210')).toBe('https://wa.me/919876543210');
    expect(formatWhatsappHref('98765 43210')).toBe('https://wa.me/919876543210');
    expect(formatWhatsappHref('+1 (555) 234-5678')).toBe('https://wa.me/15552345678');
  });

  it('formats tel links cleanly while keeping optional leading +', () => {
    expect(formatTelHref('+91 98765 43210')).toBe('tel:+919876543210');
    expect(formatTelHref('080-4123-4567')).toBe('tel:08041234567');
  });
});
