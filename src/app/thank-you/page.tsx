import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ThankYouContent } from '@/components/sections/thank-you-content';
import { Card } from '@/components/ui/card';
import { thankYouContent } from '@/content/status';
import { env } from '@/lib/env';

export const metadata: Metadata = {
  title: thankYouContent.seo.title,
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  const confirmationEmailEnabled = env.SEND_CONFIRMATION_EMAIL === 'true';

  return (
    <section className="bg-ink-50 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Suspense
          fallback={
            <Card className="mx-auto max-w-xl text-center">
              <h1 className="text-3xl font-bold text-navy-900">
                {thankYouContent.byType.default.heading}
              </h1>
              <p className="mt-3 text-base text-ink-700">{thankYouContent.byType.default.text}</p>
            </Card>
          }
        >
          <ThankYouContent confirmationEmailEnabled={confirmationEmailEnabled} />
        </Suspense>
      </div>
    </section>
  );
}
