'use client';

import { Button, ButtonLink } from '@/components/ui/button';
import { errorPageContent } from '@/content/status';

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          <h1 className="text-4xl font-bold text-navy-900 text-balance">
            {errorPageContent.heading}
          </h1>
          <p className="mt-4 text-lg text-ink-600">{errorPageContent.text}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Button
              type="button"
              variant="primary"
              size="lg"
              onClick={() => reset()}
              className="w-full sm:w-auto"
            >
              {errorPageContent.retryLabel}
            </Button>
            <ButtonLink
              href={errorPageContent.homeHref}
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
            >
              {errorPageContent.homeLabel}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
