import { Resend } from 'resend';
import { emailContent } from '@/content/emails';
import { sanitizeHeader } from '@/lib/email/escape';
import {
  buildTeamNotificationEmail,
  buildVisitorConfirmationEmail,
  type ValidatedSubmission,
} from '@/lib/email/templates';
import { env } from '@/lib/env';
import type { FormType } from '@/lib/reference';

export interface EmailAttachmentInput {
  filename: string;
  content: Buffer;
  contentType: string;
}

export type EmailSendResult = { ok: true } | { ok: false };

interface SendMessageArgs {
  from: string;
  to: string[];
  replyTo: string[];
  subject: string;
  html: string;
  text: string;
  tags: Array<{ name: string; value: string }>;
  attachments?: EmailAttachmentInput[];
}

function getTransportMode(): 'resend' | 'console' | 'fail' {
  const override = process.env.EMAIL_TRANSPORT;
  if (override === 'console' || override === 'fail' || override === 'resend') {
    return override;
  }
  return env.EMAIL_TRANSPORT;
}

function parseAddressList(value: string): string[] {
  return value
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean);
}

async function deliverEmail(
  args: SendMessageArgs,
  context: { reference: string; formType: FormType; kind: 'team' | 'confirmation' },
): Promise<EmailSendResult> {
  const transport = getTransportMode();

  if (transport === 'fail') {
    console.error(`[email:fail] ${context.kind} email failed for ${context.reference} (${context.formType})`);
    return { ok: false };
  }

  if (transport === 'console') {
    const attachmentSummary =
      args.attachments && args.attachments.length > 0
        ? args.attachments.map((a) => `${a.filename} (${a.content.byteLength} bytes)`).join(', ')
        : 'None';

    console.info(
      [
        `=== [EMAIL_TRANSPORT=console] (${context.kind}) ===`,
        `From:       ${args.from}`,
        `To:         ${args.to.join(', ')}`,
        `Reply-To:   ${args.replyTo.join(', ')}`,
        `Subject:    ${args.subject}`,
        `Tags:       ${args.tags.map((t) => `${t.name}=${t.value}`).join(', ')}`,
        `Attachment: ${attachmentSummary}`,
        '---',
        args.text,
        '=== [END EMAIL] ===',
      ].join('\n'),
    );
    return { ok: true };
  }

  if (!env.RESEND_API_KEY) {
    console.error(`[email:resend] Missing RESEND_API_KEY for ${context.reference} (${context.formType})`);
    return { ok: false };
  }

  try {
    const resend = new Resend(env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: args.from,
      to: args.to,
      replyTo: args.replyTo,
      subject: args.subject,
      html: args.html,
      text: args.text,
      tags: args.tags,
      attachments: args.attachments?.map((att) => ({
        filename: att.filename,
        content: att.content,
        contentType: att.contentType,
      })),
    });

    if (error) {
      console.error(
        `[email:resend] Error sending ${context.kind} email for ${context.reference} (${context.formType}): ${error.name}`,
      );
      return { ok: false };
    }

    return { ok: true };
  } catch {
    console.error(
      `[email:resend] Exception sending ${context.kind} email for ${context.reference} (${context.formType})`,
    );
    return { ok: false };
  }
}

export async function sendSubmissionEmails({
  reference,
  data,
  sourcePage,
  attachment,
}: {
  reference: string;
  data: ValidatedSubmission;
  sourcePage: string;
  attachment?: EmailAttachmentInput;
}): Promise<{ teamSent: boolean }> {
  const teamRecipients = parseAddressList(env.TEAM_INBOX_EMAIL);
  const replyToVisitor = sanitizeHeader(data.email, 254);

  const teamEmail = buildTeamNotificationEmail({
    reference,
    data,
    sourcePage,
    attachment: attachment
      ? { filename: attachment.filename, sizeBytes: attachment.content.byteLength }
      : undefined,
  });

  const teamResult = await deliverEmail(
    {
      from: `${emailContent.teamFromName} <${env.EMAIL_FROM}>`,
      to: teamRecipients,
      replyTo: [replyToVisitor],
      subject: teamEmail.subject,
      html: teamEmail.html,
      text: teamEmail.text,
      tags: [{ name: 'form', value: data.formType }],
      attachments: attachment ? [attachment] : undefined,
    },
    { reference, formType: data.formType, kind: 'team' },
  );

  if (!teamResult.ok) {
    return { teamSent: false };
  }

  if (env.SEND_CONFIRMATION_EMAIL === 'true') {
    const confirmationEmail = buildVisitorConfirmationEmail({
      reference,
      data,
      siteUrl: env.NEXT_PUBLIC_SITE_URL,
    });

    const confirmationReplyTo = env.REPLY_TO_EMAIL
      ? [env.REPLY_TO_EMAIL]
      : teamRecipients;

    const confirmResult = await deliverEmail(
      {
        from: `${emailContent.visitorFromName} <${env.EMAIL_FROM}>`,
        to: [replyToVisitor],
        replyTo: confirmationReplyTo,
        subject: confirmationEmail.subject,
        html: confirmationEmail.html,
        text: confirmationEmail.text,
        tags: [{ name: 'form', value: data.formType }],
      },
      { reference, formType: data.formType, kind: 'confirmation' },
    );

    if (!confirmResult.ok) {
      console.error(
        `[email:confirmation] Confirmation failed for ${reference} (${data.formType}); team email already delivered`,
      );
    }
  }

  return { teamSent: true };
}
