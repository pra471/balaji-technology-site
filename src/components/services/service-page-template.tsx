import type { ReactNode } from 'react';
import { HeroIllustration, type IllustrationKey } from '@/components/sections/hero-illustration';
import { PageHero } from '@/components/sections/page-hero';
import { sharedServiceContent } from '@/content/services';

export interface ServicePageTemplateProps {
  shortName: string;
  heading: string;
  lead: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  illustration: IllustrationKey;
  optionsSection: ReactNode;
  beforeEnquireHeading: string;
  beforeEnquireCards: ReactNode;
  formAnchorId: string;
  formSection: ReactNode;
}

export function ServicePageTemplate({
  shortName,
  heading,
  lead,
  primaryCtaLabel,
  primaryCtaHref,
  illustration,
  optionsSection,
  beforeEnquireHeading,
  beforeEnquireCards,
  formAnchorId,
  formSection,
}: ServicePageTemplateProps) {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: sharedServiceContent.breadcrumbHome, href: '/' },
          { label: sharedServiceContent.breadcrumbServices, href: '/services' },
          { label: shortName },
        ]}
        heading={heading}
        lead={lead}
        primaryCta={{ label: primaryCtaLabel, href: primaryCtaHref }}
        secondaryCta={sharedServiceContent.compareAllCta}
        visual={<HeroIllustration name={illustration} />}
      />

      {optionsSection}

      <section className="border-t border-ink-200 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="sr-only">{beforeEnquireHeading}</h2>
          <div className="grid items-stretch gap-6 md:grid-cols-2">{beforeEnquireCards}</div>
        </div>
      </section>

      <section id={formAnchorId} className="scroll-mt-24 border-t border-ink-200 bg-ink-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{formSection}</div>
      </section>
    </>
  );
}
