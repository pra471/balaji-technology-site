import { describe, expect, it } from 'vitest';
import { escapeHtml, sanitizeHeader } from '@/lib/email/escape';
import {
  buildTeamNotificationEmail,
  buildVisitorConfirmationEmail,
} from '@/lib/email/templates';

describe('Email safety and templates', () => {
  it('escapes HTML special characters and strips CR/LF from headers', () => {
    expect(escapeHtml('<script>alert("xss")</script> & \'test\'')).toBe(
      '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt; &amp; &#39;test&#39;',
    );

    const header = sanitizeHeader('Hello\r\nBcc: evil@example.com\nNext line');
    expect(header).not.toMatch(/[\r\n]/);
    expect(header).toBe('Hello Bcc: evil@example.com Next line');
  });

  it('escapes injected script tags in team email HTML and strips CR/LF from subject', () => {
    const email = buildTeamNotificationEmail({
      reference: 'TRN-2611-K7M4QB',
      sourcePage: '/services/training-placement',
      submittedAt: new Date('2026-11-26T06:02:00Z'),
      data: {
        formType: 'training',
        fullName: 'Asha\r\nRao',
        email: 'asha@example.com',
        phone: '+919876543210',
        option: 'general_support',
        areaOfInterest: '<script>alert(1)</script>',
        message: undefined,
        consent: true,
      },
    });

    expect(email.subject).toBe('[TRN-2611-K7M4QB] Training enquiry: General Training + Support — Asha Rao');
    expect(email.subject).not.toMatch(/[\r\n]/);
    expect(email.html).toContain('&lt;script&gt;alert(1)&lt;/script&gt;');
    expect(email.html).not.toContain('<script>');
    expect(email.text).toContain('Phone: +919876543210');
    expect(email.text).toContain('Anything else we should know?: Not provided');
    expect(email.text).toContain('Submitted:     26 Nov 2026, 11:32 IST');
  });

  it('builds visitor confirmation email without marketing fluff', () => {
    const confirm = buildVisitorConfirmationEmail({
      reference: 'GEN-2611-K7M4QB',
      siteUrl: 'https://balajitech.example.in',
      data: {
        formType: 'contact',
        fullName: 'Priya Menon',
        email: 'priya@example.com',
        phone: '+919822233344',
        topic: 'General question',
        message: 'Could you share your training schedule details?',
        consent: true,
      },
    });

    expect(confirm.subject).toBe('We received your message — GEN-2611-K7M4QB');
    expect(confirm.text).toContain('Hello Priya,');
    expect(confirm.text).toContain('Your reference number: GEN-2611-K7M4QB');
    expect(confirm.text).toContain('What happens next');
  });
});
