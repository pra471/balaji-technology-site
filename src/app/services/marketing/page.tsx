import type { Metadata } from 'next';
import { MarketingEnquiryForm } from '@/components/forms/service-forms';
import { DetailsWeConfirmCard } from '@/components/sections/details-we-confirm';
import { OptionCard } from '@/components/services/option-card';
import { ServicePageTemplate } from '@/components/services/service-page-template';
import { AppIcon } from '@/components/ui/icon';
import { InfoCard } from '@/components/ui/info-card';
import { marketingServiceContent } from '@/content/services';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: marketingServiceContent.seo.title,
  description: marketingServiceContent.seo.description,
  path: '/services/marketing',
});

export default function MarketingSupportPage() {
  const { shortName, hero, optionsSection, beforeEnquire, formSection } = marketingServiceContent;

  return (
    <ServicePageTemplate
      shortName={shortName}
      heading={hero.heading}
      lead={hero.text}
      primaryCtaLabel={hero.primaryCta.label}
      primaryCtaHref={hero.primaryCta.href}
      illustration="marketing"
      optionsSection={
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-[65ch]">
              <h2 className="text-3xl font-bold text-navy-900">{optionsSection.heading}</h2>
              <p className="mt-3 text-lg text-ink-600">{optionsSection.intro}</p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
              {optionsSection.cards.map((card, index) => {
                let placementClass = 'lg:col-span-2';
                if (index === 3) {
                  placementClass = 'lg:col-span-2 lg:col-start-2';
                } else if (index === 4) {
                  placementClass = 'lg:col-span-2 lg:col-start-4 md:col-span-2';
                }

                return (
                  <OptionCard
                    key={card.name}
                    title={card.name}
                    badge={card.badge}
                    summary={card.summary}
                    suitedToLabel={optionsSection.bestSuitedLabel}
                    suitedToText={card.bestSuitedTo}
                    footnote={optionsSection.footnote}
                    className={placementClass}
                  />
                );
              })}
            </div>

            <p className="mt-8 text-center text-sm text-ink-600">{optionsSection.note}</p>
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
      formSection={<MarketingEnquiryForm />}
    />
  );
}
