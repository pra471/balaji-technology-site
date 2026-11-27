import type { Metadata } from 'next';
import Link from 'next/link';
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

  return (
    <>
      <PageHero heading={termsContent.heading} lead={termsContent.lead} />

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl space-y-8">
            {legal.lastUpdated === null ? (
              <InfoCard tone="info" title={termsContent.pendingReviewNotice.title} titleAs="h2">
                <p>{termsContent.pendingReviewNotice.text}</p>
              </InfoCard>
            ) : null}

            <div className="space-y-8 text-base leading-relaxed text-ink-700">
              <section className="space-y-3">
                <h2 className="text-2xl font-bold text-navy-900">
                  {termsContent.sections.whatThisSiteIs.heading}
                </h2>
                <p>{termsContent.sections.whatThisSiteIs.text}</p>
              </section>

              <section className="space-y-3">
                <h2 className="text-2xl font-bold text-navy-900">
                  {termsContent.sections.pricingAndScope.heading}
                </h2>
                <p>{termsContent.sections.pricingAndScope.text}</p>
              </section>

              <section className="space-y-3">
                <h2 className="text-2xl font-bold text-navy-900">
                  {termsContent.sections.whatWeDoNotGuarantee.heading}
                </h2>
                <p>{termsContent.sections.whatWeDoNotGuarantee.intro}</p>
                <ul className="list-disc space-y-2 pl-6">
                  {termsContent.sections.whatWeDoNotGuarantee.bullets.map((bullet) => (
                    <li key={bullet.label}>
                      <strong className="font-semibold text-ink-900">{bullet.label}</strong>{' '}
                      {bullet.text}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="text-2xl font-bold text-navy-900">
                  {termsContent.sections.yourIdeaAndContent.heading}
                </h2>
                {termsContent.sections.yourIdeaAndContent.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>

              <section className="space-y-3">
                <h2 className="text-2xl font-bold text-navy-900">
                  {termsContent.sections.acceptableUse.heading}
                </h2>
                <p>{termsContent.sections.acceptableUse.text}</p>
              </section>

              <section className="space-y-3">
                <h2 className="text-2xl font-bold text-navy-900">
                  {termsContent.sections.availability.heading}
                </h2>
                <p>{termsContent.sections.availability.text}</p>
              </section>

              <section className="space-y-3">
                <h2 className="text-2xl font-bold text-navy-900">
                  {termsContent.sections.yourData.heading}
                </h2>
                <p>
                  {termsContent.sections.yourData.beforeLink}
                  <Link
                    href={termsContent.sections.yourData.linkHref}
                    className="font-semibold text-navy-900 underline underline-offset-4 hover:text-navy-600"
                  >
                    {termsContent.sections.yourData.linkLabel}
                  </Link>
                  {termsContent.sections.yourData.afterLink}
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-2xl font-bold text-navy-900">
                  {termsContent.sections.whoYouAreDealingWith.heading}
                </h2>
                <p>
                  {legal.entityName
                    ? `Services are provided by ${legal.entityName}${
                        legal.jurisdiction ? `, registered in ${legal.jurisdiction}` : ''
                      }.`
                    : termsContent.sections.whoYouAreDealingWith.pendingText}
                </p>
              </section>
            </div>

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
