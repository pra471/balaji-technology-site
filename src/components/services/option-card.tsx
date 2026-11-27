import { Check } from 'lucide-react';
import { Card } from '@/components/ui/card';

export interface OptionCardProps {
  title: string;
  badge?: string;
  summary: string;
  suitedToLabel?: string;
  suitedToText?: string;
  includesLabel?: string;
  includes?: readonly string[];
  footnote?: string;
  className?: string;
}

export function OptionCard({
  title,
  badge,
  summary,
  suitedToLabel,
  suitedToText,
  includesLabel,
  includes,
  footnote,
  className,
}: OptionCardProps) {
  return (
    <Card className={['flex h-full flex-col', className].filter(Boolean).join(' ')}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h3 className="text-xl font-semibold text-ink-900">{title}</h3>
        {badge ? (
          <span className="inline-flex items-center rounded-full bg-navy-50 px-3 py-1 text-xs font-semibold text-navy-900">
            {badge}
          </span>
        ) : null}
      </div>

      <p className="mt-3 text-base text-ink-700">{summary}</p>

      {suitedToText ? (
        <p className="mt-4 text-sm text-ink-700">
          {suitedToLabel ? (
            <span className="font-semibold text-ink-900">{suitedToLabel} </span>
          ) : null}
          {suitedToText}
        </p>
      ) : null}

      {includes && includes.length > 0 ? (
        <div className="mt-5">
          {includesLabel ? (
            <p className="text-sm font-semibold text-ink-900">{includesLabel}</p>
          ) : null}
          <ul className="mt-2.5 space-y-2 text-sm text-ink-700">
            {includes.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {footnote ? (
        <p className="mt-auto border-t border-ink-200 pt-4 text-xs text-ink-500">{footnote}</p>
      ) : null}
    </Card>
  );
}
