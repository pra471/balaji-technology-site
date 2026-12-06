import {
  getMaxPresentationMb,
  getPresentationExtension,
  sanitizePresentationFilename,
  type AllowedPresentationExt,
} from '@/lib/file-rules';

const MAGIC_SIGNATURES: Record<AllowedPresentationExt, readonly number[]> = {
  pdf: [0x25, 0x50, 0x44, 0x46, 0x2d], // %PDF-
  pptx: [0x50, 0x4b, 0x03, 0x04], // PK\x03\x04 (ZIP)
  ppt: [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1], // OLE2
};

export function hasMatchingMagicBytes(buffer: Uint8Array, ext: AllowedPresentationExt): boolean {
  const sig = MAGIC_SIGNATURES[ext];
  if (buffer.byteLength < sig.length) {
    return false;
  }
  for (let i = 0; i < sig.length; i += 1) {
    if (buffer[i] !== sig[i]) {
      return false;
    }
  }
  return true;
}

export type PresentationCheckResult =
  | {
      ok: true;
      filename: string;
      buffer: Buffer;
      sizeBytes: number;
      contentType: string;
    }
  | {
      ok: false;
      message: string;
    };

const CONTENT_TYPES: Record<AllowedPresentationExt, string> = {
  pdf: 'application/pdf',
  pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  ppt: 'application/vnd.ms-powerpoint',
};

export async function checkPresentationFile(
  file: File | null | undefined,
  maxMb = getMaxPresentationMb(),
): Promise<PresentationCheckResult> {
  if (!file || typeof file.arrayBuffer !== 'function' || file.size === 0 || !file.name) {
    return { ok: false, message: 'Choose your presentation file' };
  }

  const ext = getPresentationExtension(file.name);
  if (!ext) {
    return { ok: false, message: 'Upload a PDF, PPTX or PPT file' };
  }

  if (file.size > maxMb * 1024 * 1024) {
    return { ok: false, message: `Presentation must be ${maxMb} MB or smaller` };
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  if (buffer.byteLength === 0 || buffer.byteLength > maxMb * 1024 * 1024) {
    return { ok: false, message: `Presentation must be ${maxMb} MB or smaller` };
  }

  if (!hasMatchingMagicBytes(buffer, ext)) {
    return {
      ok: false,
      message: 'This file does not look like a valid PDF or PowerPoint file',
    };
  }

  return {
    ok: true,
    filename: sanitizePresentationFilename(file.name),
    buffer,
    sizeBytes: buffer.byteLength,
    contentType: CONTENT_TYPES[ext],
  };
}
