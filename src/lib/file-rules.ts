export type AllowedPresentationExt = 'pdf' | 'pptx' | 'ppt';

export const ALLOWED_PRESENTATION_EXTENSIONS: readonly AllowedPresentationExt[] = [
  'pdf',
  'pptx',
  'ppt',
];

export const MAX_REQUEST_BODY_BYTES = 4.5 * 1024 * 1024; // 4.5 MB Vercel limit

export function getMaxPresentationMb(rawValue = process.env.NEXT_PUBLIC_MAX_PRESENTATION_MB): number {
  const parsed = Number((rawValue ?? '4').trim() || '4');
  if (!Number.isFinite(parsed)) return 4;
  return Math.min(4, Math.max(1, Math.floor(parsed)));
}

export function getMaxPresentationBytes(
  rawValue = process.env.NEXT_PUBLIC_MAX_PRESENTATION_MB,
): number {
  return getMaxPresentationMb(rawValue) * 1024 * 1024;
}

export function getPresentationExtension(filename: string): AllowedPresentationExt | null {
  const dotIndex = filename.lastIndexOf('.');
  if (dotIndex < 0) return null;
  const ext = filename.slice(dotIndex + 1).toLowerCase();
  if (ext === 'pdf' || ext === 'pptx' || ext === 'ppt') {
    return ext;
  }
  return null;
}

export function sanitizePresentationFilename(filename: string): string {
  const ext = getPresentationExtension(filename) ?? 'pdf';
  const dotIndex = filename.lastIndexOf('.');
  const rawBase = dotIndex >= 0 ? filename.slice(0, dotIndex) : filename;
  const cleanBase = rawBase
    .replace(/[^A-Za-z0-9._\- ]+/g, '')
    .trim()
    .replace(/^\.+/, '')
    .replace(/\s+/g, ' ');

  if (!cleanBase) {
    return `presentation.${ext}`;
  }

  const maxBaseLength = Math.max(1, 100 - ext.length - 1);
  const truncatedBase = cleanBase.slice(0, maxBaseLength).trim();
  if (!truncatedBase) {
    return `presentation.${ext}`;
  }

  return `${truncatedBase}.${ext}`;
}

export function validatePresentationClient(
  file: { name: string; size: number } | null | undefined,
  maxMb = getMaxPresentationMb(),
): string | null {
  if (!file || !file.name) {
    return 'Choose your presentation file';
  }
  const ext = getPresentationExtension(file.name);
  if (!ext) {
    return 'Upload a PDF, PPTX or PPT file';
  }
  if (file.size <= 0) {
    return 'Choose your presentation file';
  }
  if (file.size > maxMb * 1024 * 1024) {
    return `Presentation must be ${maxMb} MB or smaller`;
  }
  return null;
}
