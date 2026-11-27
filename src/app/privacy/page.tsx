import type { Metadata } from 'next';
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
            ) : null}

            <div className="space-y-8 text-base leading-relaxed text-ink-700">
              <section className="space-y-3">
                <h2 className="text-2xl font-bold text-navy-900">
                  {privacyContent.sections.whatWeCollect.heading}
                </h2>
                <p>{privacyContent.sections.whatWeCollect.intro}</p>
                <ul className="list-disc space-y-2 pl-6">
                  {privacyContent.sections.whatWeCollect.bullets.map((bullet) => (
                    <li key={bullet.label}>
                      <strong className="font-semibold text-ink-900">{bullet.label}</strong>{' '}
                      {bullet.text}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="text-2xl font-bold text-navy-900">
                  {privacyContent.sections.howHandled.heading}
                </h2>
                <p>{privacyContent.sections.howHandled.paragraph}</p>
                <p>{privacyContent.sections.howHandled.providersIntro}</p>
                <ul className="list-disc space-y-2 pl-6">
                  {privacyContent.sections.howHandled.providers.map((provider) => (
                    <li key={provider}>{provider}</li>
                  ))}
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="text-2xl font-bold text-navy-900">
                  {privacyContent.sections.whyWeCollect.heading}
                </h2>
                <p>{privacyContent.sections.whyWeCollect.text}</p>
              </section>

              <section className="space-y-3">
                <h2 className="text-2xl font-bold text-navy-900">
                  {privacyContent.sections.whoCanSee.heading}
                </h2>
                <p>{privacyContent.sections.whoCanSee.text}</p>
              </section>

              <section className="space-y-3">
                <h2 className="text-2xl font-bold text-navy-900">
                  {privacyContent.sections.howLongWeKeep.heading}
                </h2>
                <p>
                  {legal.dataRetentionPeriod
                    ? `We keep submissions for ${legal.dataRetentionPeriod}, then delete them.`
                    : privacyContent.sections.howLongWeKeep.pendingText}
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-2xl font-bold text-navy-900">
                  {privacyContent.sections.yourChoices.heading}
                </h2>
                <p>{privacyContent.sections.yourChoices.intro}</p>
                <p>
                  {legal.privacyContactEmail
                    ? `Write to ${legal.privacyContactEmail}.`
                    : privacyContent.sections.yourChoices.pendingContactText}
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-2xl font-bold text-navy-900">
                  {privacyContent.sections.cookiesAndTracking.heading}
                </h2>
                <p>{privacyContent.sections.cookiesAndTracking.text}</p>
              </section>

              <section className="space-y-3">
                <h2 className="text-2xl font-bold text-navy-900">
                  {privacyContent.sections.changes.heading}
                </h2>
                <p>{privacyContent.sections.changes.text}</p>
              </section>
            </div>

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
