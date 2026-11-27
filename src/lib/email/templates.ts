import { emailContent } from '@/content/emails';
import { escapeHtml, isSafeHttpUrl, sanitizeHeader } from '@/lib/email/escape';
import type { FormType } from '@/lib/reference';
import type { ContactValidated } from '@/lib/validation/contact';
import type { DigitalizationValidated } from '@/lib/validation/digitalization';
import type { MarketingValidated } from '@/lib/validation/marketing';
import type { StartupValidated } from '@/lib/validation/startup';
import type { TrainingValidated } from '@/lib/validation/training';

export type ValidatedSubmission =
  | TrainingValidated
  | StartupValidated
  | MarketingValidated
  | DigitalizationValidated
  | ContactValidated;

export interface AttachmentMeta {
  filename: string;
  sizeBytes: number;
}

export interface EmailFieldEntry {
  label: string;
  value: string;
  kind?: 'text' | 'email' | 'phone' | 'url';
}

export interface BuiltEmail {
  subject: string;
  html: string;
  text: string;
}

export function formatIstTimestamp(date: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(date);

  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  return `${get('day')} ${get('month')} ${get('year')}, ${get('hour')}:${get('minute')} IST`;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getFieldEntries(
  data: ValidatedSubmission,
  attachment?: AttachmentMeta,
): { visitorFields: EmailFieldEntry[]; teamOnlyFields: EmailFieldEntry[] } {
  const notProvided = emailContent.notProvided;
  const labels = emailContent.fieldLabels;

  switch (data.formType) {
    case 'training': {
      const optionLabel = emailContent.optionLabels.training[data.option];
      return {
        visitorFields: [
          { label: labels.fullName, value: data.fullName },
          { label: labels.email, value: data.email, kind: 'email' },
          { label: labels.phone, value: data.phone ?? notProvided, kind: data.phone ? 'phone' : 'text' },
          { label: labels.trainingOption, value: optionLabel },
          { label: labels.areaOfInterest, value: data.areaOfInterest ?? notProvided },
          { label: labels.trainingMessage, value: data.message ?? notProvided },
        ],
        teamOnlyFields: [],
      };
    }
    case 'startup': {
      return {
        visitorFields: [
          { label: labels.yourFullName, value: data.fullName },
          { label: labels.email, value: data.email, kind: 'email' },
          { label: labels.phone, value: data.phone ?? notProvided, kind: data.phone ? 'phone' : 'text' },
          { label: labels.startupName, value: data.startupName },
          { label: labels.ideaTitle, value: data.ideaTitle },
          { label: labels.referralSource, value: data.referralSource ?? notProvided },
          { label: labels.ideaSummary, value: data.ideaSummary },
          { label: labels.problem, value: data.problem ?? notProvided },
          { label: labels.targetUsers, value: data.targetUsers ?? notProvided },
          { label: labels.pitchVideoUrl, value: data.pitchVideoUrl, kind: 'url' },
        ],
        teamOnlyFields: attachment
          ? [
              {
                label: labels.presentation,
                value: `${emailContent.teamBody.attachedPrefix}${attachment.filename} (${formatBytes(attachment.sizeBytes)})`,
              },
            ]
          : [],
      };
    }
    case 'marketing': {
      const optionLabel = emailContent.optionLabels.marketing[data.option];
      return {
        visitorFields: [
          { label: labels.fullName, value: data.fullName },
          { label: labels.businessName, value: data.businessName ?? notProvided },
          { label: labels.email, value: data.email, kind: 'email' },
          { label: labels.phone, value: data.phone ?? notProvided, kind: data.phone ? 'phone' : 'text' },
          { label: labels.marketingOption, value: optionLabel },
          { label: labels.marketingMessage, value: data.message },
        ],
        teamOnlyFields: [],
      };
    }
    case 'digitalization': {
      const optionLabel = emailContent.optionLabels.digitalization[data.option];
      const productCountLabel = data.productCount
        ? emailContent.optionLabels.productCount[data.productCount]
        : notProvided;
      return {
        visitorFields: [
          { label: labels.contactName, value: data.fullName },
          { label: labels.businessName, value: data.businessName },
          { label: labels.email, value: data.email, kind: 'email' },
          { label: labels.phone, value: data.phone ?? notProvided, kind: data.phone ? 'phone' : 'text' },
          { label: labels.digitalizationOption, value: optionLabel },
          { label: labels.category, value: data.category ?? notProvided },
          { label: labels.productCount, value: productCountLabel },
          { label: labels.currentPresence, value: data.currentPresence ?? notProvided },
          { label: labels.digitalizationMessage, value: data.message ?? notProvided },
        ],
        teamOnlyFields: [],
      };
    }
    case 'contact': {
      return {
        visitorFields: [
          { label: labels.fullName, value: data.fullName },
          { label: labels.email, value: data.email, kind: 'email' },
          { label: labels.phone, value: data.phone ?? notProvided, kind: data.phone ? 'phone' : 'text' },
          { label: labels.topic, value: data.topic },
          { label: labels.contactMessage, value: data.message },
        ],
        teamOnlyFields: [],
      };
    }
  }
}

export function buildTeamSubject(reference: string, data: ValidatedSubmission): string {
  const prefixes = emailContent.subjectPrefixes;
  let raw: string;

  switch (data.formType) {
    case 'training': {
      const optionLabel = emailContent.optionLabels.training[data.option];
      raw = `[${reference}] ${prefixes.training}: ${optionLabel} — ${data.fullName}`;
      break;
    }
    case 'startup': {
      raw = `[${reference}] ${prefixes.startup}: ${data.startupName} — ${data.fullName}`;
      break;
    }
    case 'marketing': {
      const optionLabel = emailContent.optionLabels.marketing[data.option];
      raw = `[${reference}] ${prefixes.marketing}: ${optionLabel} — ${data.fullName}`;
      break;
    }
    case 'digitalization': {
      const optionLabel = emailContent.optionLabels.digitalization[data.option];
      raw = `[${reference}] ${prefixes.digitalization}: ${optionLabel} — ${data.businessName}`;
      break;
    }
    case 'contact': {
      raw = `[${reference}] ${prefixes.contact}: ${data.topic} — ${data.fullName}`;
      break;
    }
  }

  return sanitizeHeader(raw, 150);
}

function renderHtmlValue(entry: EmailFieldEntry): string {
  const escaped = escapeHtml(entry.value).replace(/\r?\n/g, '<br />');
  if (entry.kind === 'email') {
    const safeHref = encodeURI(`mailto:${sanitizeHeader(entry.value, 254)}`);
    return `<a href="${escapeHtml(safeHref)}" style="color:#1e2a5a;text-decoration:underline;">${escaped}</a>`;
  }
  if (entry.kind === 'phone') {
    const safeHref = encodeURI(`tel:${sanitizeHeader(entry.value, 32)}`);
    return `<a href="${escapeHtml(safeHref)}" style="color:#1e2a5a;text-decoration:underline;">${escaped}</a>`;
  }
  if (entry.kind === 'url' && isSafeHttpUrl(entry.value)) {
    return `<a href="${escapeHtml(entry.value)}" style="color:#1e2a5a;text-decoration:underline;">${escaped}</a>`;
  }
  return escaped;
}

function renderRowsHtml(entries: readonly EmailFieldEntry[]): string {
  return entries
    .map(
      (entry) => `
      <tr>
        <td style="padding:8px 12px 8px 0;vertical-align:top;width:190px;font-weight:600;color:#171b20;border-bottom:1px solid #e4e7eb;">${escapeHtml(entry.label)}</td>
        <td style="padding:8px 0;vertical-align:top;color:#3a424a;border-bottom:1px solid #e4e7eb;word-break:break-word;">${renderHtmlValue(entry)}</td>
      </tr>`,
    )
    .join('');
}

export function buildTeamNotificationEmail({
  reference,
  data,
  sourcePage,
  submittedAt = new Date(),
  attachment,
}: {
  reference: string;
  data: ValidatedSubmission;
  sourcePage: string;
  submittedAt?: Date;
  attachment?: AttachmentMeta;
}): BuiltEmail {
  const formType: FormType = data.formType;
  const formLabel = emailContent.formLabels[formType];
  const timestamp = formatIstTimestamp(submittedAt);
  const subject = buildTeamSubject(reference, data);
  const { visitorFields, teamOnlyFields } = getFieldEntries(data, attachment);
  const allFields = [...visitorFields, ...teamOnlyFields];
  const heading = `${emailContent.teamBody.introPrefix}${formLabel}${emailContent.teamBody.introSuffix}`;

  const textLines = [
    heading,
    '',
    `${emailContent.teamBody.metaLabels.reference}:     ${reference}`,
    `${emailContent.teamBody.metaLabels.submitted}:     ${timestamp}`,
    `${emailContent.teamBody.metaLabels.page}:          ${sourcePage}`,
    '',
    ...allFields.map((f) => `${f.label}: ${f.value}`),
    '',
    `${emailContent.teamBody.metaLabels.consentGiven}: ${emailContent.teamBody.consentYesPrefix}${timestamp}`,
    '',
    `${emailContent.teamBody.replyLinePrefix}${sanitizeHeader(data.fullName, 100)}${emailContent.teamBody.replyLineSuffix}`,
  ];

  const metaRows: EmailFieldEntry[] = [
    { label: emailContent.teamBody.metaLabels.reference, value: reference },
    { label: emailContent.teamBody.metaLabels.submitted, value: timestamp },
    { label: emailContent.teamBody.metaLabels.page, value: sourcePage },
  ];

  const html = `<!doctype html>
<html lang="en">
<body style="margin:0;padding:24px;background-color:#f8f9fa;font-family:ui-sans-serif,system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;color:#3a424a;font-size:14px;line-height:1.6;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background-color:#ffffff;border:1px solid #e4e7eb;border-radius:8px;">
    <tr>
      <td style="padding:24px;">
        <h1 style="margin:0 0 16px;font-size:20px;line-height:1.3;color:#1e2a5a;">${escapeHtml(heading)}</h1>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;margin-bottom:16px;">
          ${renderRowsHtml(metaRows)}
        </table>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
          ${renderRowsHtml(allFields)}
        </table>
        <p style="margin:16px 0 8px;color:#3a424a;">
          <strong>${escapeHtml(emailContent.teamBody.metaLabels.consentGiven)}:</strong> ${escapeHtml(emailContent.teamBody.consentYesPrefix)}${escapeHtml(timestamp)}
        </p>
        <p style="margin:0;color:#4d5760;">
          ${escapeHtml(emailContent.teamBody.replyLinePrefix)}${escapeHtml(data.fullName)}${escapeHtml(emailContent.teamBody.replyLineSuffix)}
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return {
    subject,
    html,
    text: textLines.join('\n'),
  };
}

export function buildVisitorConfirmationEmail({
  reference,
  data,
  siteUrl,
}: {
  reference: string;
  data: ValidatedSubmission;
  siteUrl: string;
}): BuiltEmail {
  const formType: FormType = data.formType;
  const noun = emailContent.confirmationNouns[formType];
  const firstName = sanitizeHeader(data.fullName.trim().split(/\s+/)[0] || data.fullName, 60);
  const nextLine = emailContent.whatHappensNext[formType];
  const { visitorFields } = getFieldEntries(data);

  const subject = sanitizeHeader(
    `${emailContent.subjectPrefixes.confirmationPrefix}${noun} — ${reference}`,
    150,
  );

  const textLines = [
    `${emailContent.confirmationBody.greetingPrefix}${firstName},`,
    '',
    `${emailContent.confirmationBody.receivedPrefix}${noun}${emailContent.confirmationBody.receivedSuffix}`,
    '',
    `${emailContent.confirmationBody.referenceLabel}${reference}`,
    emailContent.confirmationBody.referenceHelp,
    '',
    emailContent.confirmationBody.nextHeading,
    nextLine,
    '',
    emailContent.confirmationBody.sentHeading,
    ...visitorFields.map((f) => `${f.label}: ${f.value}`),
    '',
    emailContent.confirmationBody.ignoreNote,
    '',
    emailContent.confirmationBody.signOffName,
    siteUrl,
  ];

  const html = `<!doctype html>
<html lang="en">
<body style="margin:0;padding:24px;background-color:#f8f9fa;font-family:ui-sans-serif,system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;color:#3a424a;font-size:14px;line-height:1.6;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background-color:#ffffff;border:1px solid #e4e7eb;border-radius:8px;">
    <tr>
      <td style="padding:24px;">
        <p style="margin:0 0 12px;">${escapeHtml(emailContent.confirmationBody.greetingPrefix)}${escapeHtml(firstName)},</p>
        <p style="margin:0 0 16px;">${escapeHtml(emailContent.confirmationBody.receivedPrefix)}${escapeHtml(noun)}${escapeHtml(emailContent.confirmationBody.receivedSuffix)}</p>
        <p style="margin:0 0 4px;"><strong>${escapeHtml(emailContent.confirmationBody.referenceLabel)}</strong>${escapeHtml(reference)}</p>
        <p style="margin:0 0 20px;color:#4d5760;">${escapeHtml(emailContent.confirmationBody.referenceHelp)}</p>
        <h2 style="margin:0 0 8px;font-size:16px;color:#1e2a5a;">${escapeHtml(emailContent.confirmationBody.nextHeading)}</h2>
        <p style="margin:0 0 20px;">${escapeHtml(nextLine)}</p>
        <h2 style="margin:0 0 8px;font-size:16px;color:#1e2a5a;">${escapeHtml(emailContent.confirmationBody.sentHeading)}</h2>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;margin-bottom:20px;">
          ${renderRowsHtml(visitorFields)}
        </table>
        <p style="margin:0 0 16px;color:#4d5760;">${escapeHtml(emailContent.confirmationBody.ignoreNote)}</p>
        <p style="margin:0;color:#171b20;">
          <strong>${escapeHtml(emailContent.confirmationBody.signOffName)}</strong><br />
          <span>${escapeHtml(siteUrl)}</span>
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return {
    subject,
    html,
    text: textLines.join('\n'),
  };
}
