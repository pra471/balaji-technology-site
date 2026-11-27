'use client';

import { Turnstile, type TurnstileInstance } from '@marsidev/react-turnstile';
import type { RefObject } from 'react';
import type { FormType } from '@/lib/reference';

export function TurnstileField({
  formType,
  shouldLoad,
  widgetRef,
  onTokenChange,
  error,
}: {
  formType: FormType;
  shouldLoad: boolean;
  widgetRef: RefObject<TurnstileInstance | null>;
  onTokenChange: (token: string) => void;
  error?: string;
}) {
  const siteKey =
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || '1x00000000000000000000AA';

  return (
    <div className="max-w-full space-y-1.5 overflow-x-auto">
      {shouldLoad ? (
        <Turnstile
          ref={widgetRef}
          siteKey={siteKey}
          options={{
            action: formType,
            size: 'normal',
            theme: 'light',
          }}
          onSuccess={(token) => onTokenChange(token)}
          onExpire={() => {
            onTokenChange('');
            widgetRef.current?.reset();
          }}
          onError={() => onTokenChange('')}
        />
      ) : (
        <div className="min-h-[65px] rounded-lg border border-ink-200 bg-ink-50" aria-hidden="true" />
      )}
      {error ? (
        <p role="alert" className="text-sm text-danger-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}
