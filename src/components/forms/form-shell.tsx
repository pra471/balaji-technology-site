'use client';

import type { TurnstileInstance } from '@marsidev/react-turnstile';
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
  type ReactNode,
} from 'react';
import { HoneypotField } from '@/components/forms/honeypot-field';
import { TurnstileField } from '@/components/forms/turnstile-field';
import { Button } from '@/components/ui/button';
import { InfoCard } from '@/components/ui/info-card';
import { formApiErrors } from '@/content/emails';
import { sharedServiceContent } from '@/content/services';
import type { FormType } from '@/lib/reference';

export interface ErrorSummaryItem {
  readonly id: string;
  readonly label: string;
  readonly message: string;
}

export interface FormErrorSummary {
  readonly message: string;
  readonly items: readonly ErrorSummaryItem[];
}

export interface ApiErrorPayload {
  ok: false;
  error?: 'validation' | 'rejected' | 'verification' | 'too_large' | 'rate_limited' | 'delivery';
  fieldErrors?: Record<string, string>;
}

export function getApiErrorMessage(code: ApiErrorPayload['error']): string {
  switch (code) {
    case 'validation':
      return formApiErrors.validation;
    case 'rejected':
      return formApiErrors.rejected;
    case 'verification':
      return formApiErrors.verification;
    case 'too_large':
      return formApiErrors.too_large;
    case 'rate_limited':
      return formApiErrors.rate_limited;
    case 'delivery':
      return formApiErrors.delivery;
    default:
      return formApiErrors.delivery;
  }
}

export interface FormShellProps {
  formType: FormType;
  heading: string;
  description: string;
  submitLabel: string;
  whatHappensNext?: string;
  topNotice?: ReactNode;
  beforeSubmit?: ReactNode;
  centred?: boolean;
  isDirty: boolean;
  isSubmitting: boolean;
  isSubmitted: boolean;
  honeypotValue: string;
  onHoneypotChange: (value: string) => void;
  turnstileRef: React.RefObject<TurnstileInstance | null>;
  onTurnstileToken: (token: string) => void;
  turnstileError?: string;
  errorSummary: FormErrorSummary | null;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  children: ReactNode;
}

const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function FormShell({
  formType,
  heading,
  description,
  submitLabel,
  whatHappensNext,
  topNotice,
  beforeSubmit,
  centred = true,
  isDirty,
  isSubmitting,
  isSubmitted,
  honeypotValue,
  onHoneypotChange,
  turnstileRef,
  onTurnstileToken,
  turnstileError,
  errorSummary,
  onSubmit,
  children,
}: FormShellProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const [shouldLoadTurnstile, setShouldLoadTurnstile] = useState(false);
  const hydrated = useSyncExternalStore(emptySubscribe, getClientSnapshot, getServerSnapshot);

  // Load Turnstile only when the form scrolls near the viewport or on first field focus.
  useEffect(() => {
    if (shouldLoadTurnstile) return;
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setShouldLoadTurnstile(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadTurnstile(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldLoadTurnstile]);

  // Warn before leaving with unsent changes.
  useEffect(() => {
    if (!isDirty || isSubmitting || isSubmitted) return;

    function handleBeforeUnload(event: BeforeUnloadEvent) {
      event.preventDefault();
      event.returnValue = '';
    }

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isDirty, isSubmitting, isSubmitted]);

  // Move focus to the error summary whenever a new summary appears.
  useEffect(() => {
    if (errorSummary) {
      errorSummaryRef.current?.focus();
    }
  }, [errorSummary]);

  return (
    <div
      ref={containerRef}
      className={`${
        centred ? 'mx-auto max-w-3xl' : 'w-full'
      } rounded-xl border border-ink-200 bg-white p-6 shadow-card sm:p-10`}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 border-b border-ink-200 pb-6">
        <div className="min-w-0 flex-1">
          <h2 className="text-3xl font-bold text-navy-900">{heading}</h2>
          <p className="mt-2 text-base text-ink-600">{description}</p>
        </div>
        <p className="shrink-0 text-sm text-ink-600">
          <span className="text-danger-700" aria-hidden="true">
            *
          </span>{' '}
          Required
        </p>
      </div>

      {topNotice ? <div className="mt-6">{topNotice}</div> : null}

      {errorSummary ? (
        <div
          ref={errorSummaryRef}
          tabIndex={-1}
          role="alert"
          aria-live="assertive"
          className="mt-6 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600"
        >
          <InfoCard tone="danger" title={formApiErrors.errorSummaryTitle} titleAs="h3">
            <p>{errorSummary.message}</p>
            {errorSummary.items.length > 0 ? (
              <ul className="mt-3 list-disc space-y-1 pl-5">
                {errorSummary.items.map((item) => (
                  <li key={`${item.id}-${item.message}`}>
                    <a
                      href={`#${item.id}`}
                      className="font-semibold underline underline-offset-4 hover:text-danger-700"
                    >
                      {item.label}: {item.message}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </InfoCard>
        </div>
      ) : null}

      <form
        onSubmit={onSubmit}
        onFocusCapture={() => {
          setShouldLoadTurnstile(true);
          void import('@hookform/resolvers/zod');
        }}
        data-hydrated={hydrated ? 'true' : 'false'}
        noValidate
        className="relative mt-6 space-y-6"
      >
        <HoneypotField value={honeypotValue} onChange={onHoneypotChange} />

        {children}

        {beforeSubmit ?? null}

        <TurnstileField
          formType={formType}
          shouldLoad={shouldLoadTurnstile}
          widgetRef={turnstileRef}
          onTokenChange={onTurnstileToken}
          error={turnstileError}
        />

        <div className="pt-2">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            loading={isSubmitting}
          >
            {submitLabel}
          </Button>
        </div>

        <div className="space-y-1 text-sm text-ink-600">
          {whatHappensNext ? <p>{whatHappensNext}</p> : null}
          <p>{sharedServiceContent.formFooterNote}</p>
        </div>
      </form>
    </div>
  );
}
