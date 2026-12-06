// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { checkPresentationFile } from '@/lib/file-check';
import { sanitizePresentationFilename, validatePresentationClient } from '@/lib/file-rules';

function makeFile(bytes: number[], name: string, type = 'application/octet-stream'): File {
  const uint8 = new Uint8Array(bytes);
  return new File([uint8], name, { type });
}

describe('Presentation file checks', () => {
  it('accepts valid PDF, PPTX, and PPT magic bytes', async () => {
    const pdf = makeFile([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x34], 'Deck (v1).pdf');
    const pptx = makeFile([0x50, 0x4b, 0x03, 0x04, 0x14, 0x00], 'Pitch.PPTX');
    const ppt = makeFile([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1], 'OldDeck.ppt');

    expect((await checkPresentationFile(pdf)).ok).toBe(true);
    expect((await checkPresentationFile(pptx)).ok).toBe(true);
    expect((await checkPresentationFile(ppt)).ok).toBe(true);
  });

  it('rejects renamed EXE or mismatched magic bytes', async () => {
    const fakePdf = makeFile([0x4d, 0x5a, 0x90, 0x00, 0x03, 0x00], 'malware.pdf');
    const result = await checkPresentationFile(fakePdf);
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.message).toBe('This file does not look like a valid PDF or PowerPoint file');
    }
  });

  it('rejects unsupported extensions and oversized files', async () => {
    const exe = makeFile([0x4d, 0x5a], 'app.exe');
    const exeRes = await checkPresentationFile(exe);
    expect(exeRes.ok).toBe(false);
    if (!exeRes.ok) {
      expect(exeRes.message).toBe('Upload a PDF, PPTX or PPT file');
    }

    expect(validatePresentationClient({ name: 'big.pdf', size: 5 * 1024 * 1024 }, 4)).toBe(
      'Presentation must be 4 MB or smaller',
    );
    expect(validatePresentationClient(null, 4)).toBe('Choose your presentation file');
  });

  it('sanitizes filenames and falls back when empty', () => {
    expect(sanitizePresentationFilename('My <Pitch> Deck!@# 2026.pdf')).toBe(
      'My Pitch Deck 2026.pdf',
    );
    expect(sanitizePresentationFilename('..htaccess.pdf')).toBe('htaccess.pdf');
    expect(sanitizePresentationFilename('!!!.pptx')).toBe('presentation.pptx');
  });
});
