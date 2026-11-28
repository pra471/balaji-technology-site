import type { Metadata } from 'next';
import { Check } from 'lucide-react';
import { DigitalizationEnquiryForm } from '@/components/forms/service-forms';
import { DetailsWeConfirmCard } from '@/components/sections/details-we-confirm';
import { ServicePageTemplate } from '@/components/services/service-page-template';
import { Card } from '@/components/ui/card';
import { AppIcon } from '@/components/ui/icon';
import { InfoCard } from '@/components/ui/info-card';
import { digitalizationServiceContent } from '@/content/services';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: digitalizationServiceContent.seo.title,
  description: digitalizationServiceContent.seo.description,
  path: '/services/digitalization',
});

export default function DigitalizationPage() {
  const { shortName, hero, optionsSection, beforeEnquire, formSection } =
    digitalizationServiceContent;

  return (
    <ServicePageTemplate
      shortName={shortName}
      heading={hero.heading}
      lead={hero.text}
      primaryCtaLabel={hero.primaryCta.label}
      primaryCtaHref={hero.primaryCta.href}
      illustration="digitalization"
      optionsSection={
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-[65ch]">
              <h2 className="text-3xl font-bold text-navy-900">{optionsSection.heading}</h2>
              <p className="mt-3 text-lg text-ink-600">{optionsSection.intro}</p>
            </div>

            <div className="mt-10 space-y-6">
              {optionsSection.cards.map((card) => (
                <Card key={card.title}>
                  <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:gap-8">
                    <div>
                      <div className="flex items-center gap-3">
                        <span
                          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700"
                          aria-hidden="true"
                        >
                          <AppIcon name={card.icon} className="h-5 w-5" />
                        </span>
                        <h3 className="text-xl font-semibold text-ink-900">{card.title}</h3>
                      </div>

                      <p className="mt-4 max-w-[65ch] text-base text-ink-700">{card.text}</p>

                      <p className="mt-4 text-sm text-ink-700">
                        <span className="font-semibold text-ink-900">
                          {optionsSection.suitedToLabel}{' '}
                        </span>
                        {card.suitedTo}
                      </p>
                    </div>

                    <div className="border-t border-ink-200 pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                      <p className="text-sm font-semibold text-ink-900">
                        {optionsSection.whatWeDoLabel}
                      </p>
                      <ul className="mt-3 space-y-2.5 text-sm text-ink-700">
                        {card.whatWeDo.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-teal-600"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      }
      beforeEnquireHeading={beforeEnquire.hiddenHeading}
      beforeEnquireCards={
        <>
          <InfoCard
            tone={beforeEnquire.noticeCard.tone}
            iconNode={<AppIcon name={beforeEnquire.noticeCard.icon} className="h-5 w-5" />}
            title={beforeEnquire.noticeCard.title}
            className="h-full"
          >
            <p>{beforeEnquire.noticeCard.text}</p>
          </InfoCard>
          <DetailsWeConfirmCard items={beforeEnquire.detailsItems} className="h-full" />
        </>
      }
      formAnchorId={formSection.anchorId}
      formSection={<DigitalizationEnquiryForm />}
    />
  );
}
