import { randomInt } from 'node:crypto';

export type FormType = 'training' | 'startup' | 'marketing' | 'digitalization' | 'contact';

const PREFIX_BY_FORM: Record<FormType, string> = {
  training: 'TRN',
  startup: 'STU',
  marketing: 'MKT',
  digitalization: 'DIG',
  contact: 'GEN',
};

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export const REFERENCE_REGEX = /^(TRN|STU|MKT|DIG|GEN)-\d{4}-[A-HJ-NP-Z2-9]{6}$/;

export function getKolkataYearMonth(date: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    year: '2-digit',
    month: '2-digit',
  }).formatToParts(date);

  const year = parts.find((p) => p.type === 'year')?.value ?? '00';
  const month = parts.find((p) => p.type === 'month')?.value ?? '01';
  return `${year}${month}`;
}

export function generateReference(formType: FormType, date: Date = new Date()): string {
  const prefix = PREFIX_BY_FORM[formType];
  const yymm = getKolkataYearMonth(date);
  let suffix = '';
  for (let i = 0; i < 6; i += 1) {
    suffix += ALPHABET[randomInt(ALPHABET.length)];
  }
  return `${prefix}-${yymm}-${suffix}`;
}

export function isValidReference(reference: string): boolean {
  return REFERENCE_REGEX.test(reference);
}
