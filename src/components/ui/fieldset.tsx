import type { ReactNode } from 'react';

export interface FieldsetProps {
  legend: string;
  stepNumber?: number;
  className?: string;
  children: ReactNode;
}

export function Fieldset({ legend, stepNumber, className, children }: FieldsetProps) {
  return (
    <fieldset className={['border-0 p-0', className].filter(Boolean).join(' ')}>
      <legend className="flex items-center gap-2.5 text-xl font-semibold text-ink-900">
        {stepNumber !== undefined ? (
          <span
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy-900 text-sm font-bold text-white"
            aria-hidden="true"
          >
            {stepNumber}
          </span>
        ) : null}
        <span>{legend}</span>
      </legend>
      <div className="mt-4 space-y-5">{children}</div>
    </fieldset>
  );
}
