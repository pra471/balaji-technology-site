import type { Metadata } from 'next';
import { LegalMetadataCard, LegalSections } from '@/components/sections/legal-document';
import { PageHero } from '@/components/sections/page-hero';
import { ButtonLink } from '@/components/ui/button';
import { InfoCard } from '@/components/ui/info-card';
import { siteConfig } from '@/config/site';
import { privacyContent } from '@/content/legal';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: privacyContent.seo.title,
  description: privacyContent.seo.description,
  path: '/privacy',
});

export default function PrivacyPage() {
  const { legal } = siteConfig;
  const lead = legal.lastUpdated
    ? `${privacyContent.lead} Last updated: ${legal.lastUpdated}.`
    : privacyContent.lead;

  return (
    <>
      <PageHero heading={privacyContent.heading} lead={lead} />

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl space-y-8">
            {legal.lastUpdated === null ? (
              <InfoCard tone="info" title={privacyContent.pendingReviewNotice.title} titleAs="h2">
                <p>{privacyContent.pendingReviewNotice.text}</p>
              </InfoCard>
            ) : (
              <LegalMetadataCard items={privacyContent.metadata} />
            )}

            <LegalSections sections={privacyContent.sections} />

            <div className="border-t border-ink-200 pt-6">
              <ButtonLink href={privacyContent.termsLinkHref} variant="link">
                {privacyContent.termsLinkLabel}
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
