import type { Metadata } from 'next';
import { LegalMetadataCard, LegalSections } from '@/components/sections/legal-document';
import { PageHero } from '@/components/sections/page-hero';
import { ButtonLink } from '@/components/ui/button';
import { InfoCard } from '@/components/ui/info-card';
import { siteConfig } from '@/config/site';
import { termsContent } from '@/content/legal';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: termsContent.seo.title,
  description: termsContent.seo.description,
  path: '/terms',
});

export default function TermsPage() {
  const { legal } = siteConfig;
  const lead = legal.lastUpdated
    ? `${termsContent.lead} Last updated: ${legal.lastUpdated}.`
    : termsContent.lead;

  return (
    <>
      <PageHero heading={termsContent.heading} lead={lead} />

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl space-y-8">
            {legal.lastUpdated === null ? (
              <InfoCard tone="info" title={termsContent.pendingReviewNotice.title} titleAs="h2">
                <p>{termsContent.pendingReviewNotice.text}</p>
              </InfoCard>
            ) : (
              <LegalMetadataCard items={termsContent.metadata} />
            )}

            <LegalSections sections={termsContent.sections} />

            <div className="border-t border-ink-200 pt-6">
              <ButtonLink href={termsContent.privacyLinkHref} variant="link">
                {termsContent.privacyLinkLabel}
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
