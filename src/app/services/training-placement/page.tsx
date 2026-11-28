import type { Metadata } from 'next';
import { TrainingEnquiryForm } from '@/components/forms/service-forms';
import { DetailsWeConfirmCard } from '@/components/sections/details-we-confirm';
import { OptionCard } from '@/components/services/option-card';
import { ServicePageTemplate } from '@/components/services/service-page-template';
import { AppIcon } from '@/components/ui/icon';
import { InfoCard } from '@/components/ui/info-card';
import { trainingServiceContent } from '@/content/services';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: trainingServiceContent.seo.title,
  description: trainingServiceContent.seo.description,
  path: '/services/training-placement',
});

export default function TrainingPlacementPage() {
  const { shortName, hero, optionsSection, beforeEnquire, formSection } = trainingServiceContent;

  return (
    <ServicePageTemplate
      shortName={shortName}
      heading={hero.heading}
      lead={hero.text}
      primaryCtaLabel={hero.primaryCta.label}
      primaryCtaHref={hero.primaryCta.href}
      illustration="training"
      optionsSection={
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-[65ch]">
              <h2 className="text-3xl font-bold text-navy-900">{optionsSection.heading}</h2>
              <p className="mt-3 text-lg text-ink-600">{optionsSection.intro}</p>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {optionsSection.cards.map((card) => (
                <OptionCard
                  key={card.title}
                  title={card.title}
                  summary={card.text}
                  includesLabel={optionsSection.includesHeading}
                  includes={card.includes}
                  footnote={card.footnote}
                />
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
      formSection={<TrainingEnquiryForm />}
    />
  );
}
