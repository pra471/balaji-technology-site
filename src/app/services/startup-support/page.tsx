import type { Metadata } from 'next';
import { StartupApplicationForm } from '@/components/forms/service-forms';
import { DetailsWeConfirmCard } from '@/components/sections/details-we-confirm';
import { ProcessSteps } from '@/components/sections/how-it-works';
import { ServicePageTemplate } from '@/components/services/service-page-template';
import { AppIcon } from '@/components/ui/icon';
import { InfoCard } from '@/components/ui/info-card';
import { startupServiceContent } from '@/content/services';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: startupServiceContent.seo.title,
  description: startupServiceContent.seo.description,
  path: '/services/startup-support',
});

export default function StartupSupportPage() {
  const { shortName, hero, processSection, beforeApply, formSection } = startupServiceContent;

  return (
    <ServicePageTemplate
      shortName={shortName}
      heading={hero.heading}
      lead={hero.text}
      primaryCtaLabel={hero.primaryCta.label}
      primaryCtaHref={hero.primaryCta.href}
      illustration="startup"
      optionsSection={
        <ProcessSteps
          heading={processSection.heading}
          intro={processSection.intro}
          steps={processSection.steps}
          background="white"
        />
      }
      beforeEnquireHeading={beforeApply.hiddenHeading}
      beforeEnquireCards={
        <>
          {beforeApply.cards.map((card) => (
            <InfoCard
              key={card.title}
              tone={card.tone}
              iconNode={<AppIcon name={card.icon} className="h-5 w-5" />}
              title={card.title}
              className="h-full"
            >
              <p>{card.text}</p>
            </InfoCard>
          ))}
          <DetailsWeConfirmCard items={beforeApply.detailsItems} className="h-full" />
        </>
      }
      formAnchorId={formSection.anchorId}
      formSection={<StartupApplicationForm />}
    />
  );
}
