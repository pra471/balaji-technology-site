'use client';

import { useSearchParams } from 'next/navigation';
import { Check, CheckCircle2, Copy } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button, ButtonLink } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { InfoCard } from '@/components/ui/info-card';
import { thankYouContent } from '@/content/status';

const REFERENCE_REGEX = /^(TRN|STU|MKT|DIG|GEN)-\d{4}-[A-HJ-NP-Z2-9]{6}$/;

type SubmissionType = keyof typeof thankYouContent.byType;

function resolveCopy(typeParam: string | null) {
  if (typeParam && typeParam in thankYouContent.byType) {
    return thankYouContent.byType[typeParam as SubmissionType];
  }
  return thankYouContent.byType.default;
}

export function ThankYouContent({
  confirmationEmailEnabled,
}: {
  confirmationEmailEnabled: boolean;
}) {
  const searchParams = useSearchParams();
  const typeParam = searchParams.get('type');
  const refParam = searchParams.get('ref');

  const copy = resolveCopy(typeParam);
  const validRef = refParam && REFERENCE_REGEX.test(refParam) ? refParam : null;
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function handleCopy() {
    if (!validRef) return;
    try {
      await navigator.clipboard.writeText(validRef);
      setCopied(true);
    } catch {
      // Clipboard API unavailable in restricted contexts; ignore silently.
    }
  }

  return (
    <Card className="mx-auto max-w-xl text-center">
      <div className="flex justify-center">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-success-50 text-success-700">
          <CheckCircle2 className="h-12 w-12" aria-hidden="true" />
        </span>
      </div>

      <h1 className="mt-5 text-3xl font-bold text-navy-900 text-balance">{copy.heading}</h1>
      <p className="mt-3 text-base text-ink-700">{copy.text}</p>

      {validRef ? (
        <div className="mt-6 rounded-xl border border-ink-200 bg-ink-50 p-5">
          <p className="text-sm font-semibold text-ink-600">{thankYouContent.referenceBox.label}</p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
            <span className="font-mono text-2xl font-bold tracking-wider text-navy-900">
              {validRef}
            </span>
            <Button type="button" variant="secondary" size="md" onClick={handleCopy}>
              {copied ? (
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-success-700" aria-hidden="true" />
                  {thankYouContent.referenceBox.copiedLabel}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5">
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  {thankYouContent.referenceBox.copyLabel}
                </span>
              )}
            </Button>
          </div>
          <p className="mt-3 text-sm text-ink-600">
            {thankYouContent.referenceBox.note}
            {confirmationEmailEnabled ? ` ${thankYouContent.referenceBox.emailedNote}` : ''}
          </p>
        </div>
      ) : null}

      <div className="mt-6 text-left">
        <InfoCard tone="info" title={thankYouContent.followUpCard.title} titleAs="h2">
          <p>
            {confirmationEmailEnabled ? `${thankYouContent.followUpCard.spamNote} ` : ''}
            {thankYouContent.followUpCard.text}
          </p>
        </InfoCard>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <ButtonLink
          href={thankYouContent.buttons.homeHref}
          variant="primary"
          size="lg"
          className="w-full sm:w-auto"
        >
          {thankYouContent.buttons.homeLabel}
        </ButtonLink>
        <ButtonLink
          href={thankYouContent.buttons.servicesHref}
          variant="secondary"
          size="lg"
          className="w-full sm:w-auto"
        >
          {thankYouContent.buttons.servicesLabel}
        </ButtonLink>
      </div>
    </Card>
  );
}
