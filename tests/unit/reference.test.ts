import { describe, expect, it } from 'vitest';
import {
  generateReference,
  getKolkataYearMonth,
  isValidReference,
  REFERENCE_REGEX,
} from '@/lib/reference';

describe('Reference number generator', () => {
  it('uses expected prefixes and valid format for all 5 form types', () => {
    const fixedDate = new Date('2026-11-26T20:00:00Z'); // 2026-11-27 01:30 IST -> 2611
    expect(getKolkataYearMonth(fixedDate)).toBe('2611');

    expect(generateReference('training', fixedDate)).toMatch(/^TRN-2611-[A-HJ-NP-Z2-9]{6}$/);
    expect(generateReference('startup', fixedDate)).toMatch(/^STU-2611-[A-HJ-NP-Z2-9]{6}$/);
    expect(generateReference('marketing', fixedDate)).toMatch(/^MKT-2611-[A-HJ-NP-Z2-9]{6}$/);
    expect(generateReference('digitalization', fixedDate)).toMatch(/^DIG-2611-[A-HJ-NP-Z2-9]{6}$/);
    expect(generateReference('contact', fixedDate)).toMatch(/^GEN-2611-[A-HJ-NP-Z2-9]{6}$/);
  });

  it('never generates ambiguous characters I, O, 0, or 1', () => {
    for (let i = 0; i < 100; i += 1) {
      const ref = generateReference('training');
      const suffix = ref.split('-')[2] ?? '';
      expect(suffix).not.toMatch(/[IO01]/);
      expect(REFERENCE_REGEX.test(ref)).toBe(true);
    }
  });

  it('validates and rejects malformed references', () => {
    expect(isValidReference('TRN-2611-K7M4QB')).toBe(true);
    expect(isValidReference('TRN-2611-I7M4QB')).toBe(false);
    expect(isValidReference('TRN-2611-O7M4QB')).toBe(false);
    expect(isValidReference('TRN-2611-07M4QB')).toBe(false);
    expect(isValidReference('TRN-2611-17M4QB')).toBe(false);
    expect(isValidReference('FOO-2611-K7M4QB')).toBe(false);
  });
});
