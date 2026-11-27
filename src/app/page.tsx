import type { Metadata } from 'next';
import { CtaBand } from '@/components/sections/cta-band';
import { FaqSection } from '@/components/sections/faq';
import { HomeServicesComposition } from '@/components/sections/hero-illustration';
import { ProcessSteps } from '@/components/sections/how-it-works';
import { PageHero } from '@/components/sections/page-hero';
import { PromisesSection } from '@/components/sections/promises';
import { ServiceCard } from '@/components/services/service-card';
import { homeContent, homeServicesCards, howItWorksContent } from '@/content/home';

export const metadata: Metadata = {
  title: {
    absolute: homeContent.seo.title,
  },
  description: homeContent.seo.description,
};

export default function HomePage() {
  return (
    <>
      <PageHero
        eyebrow={homeContent.hero.eyebrow}
        heading={homeContent.hero.heading}
        lead={homeContent.hero.text}
        primaryCta={homeContent.hero.primaryCta}
        secondaryCta={homeContent.hero.secondaryCta}
        note={homeContent.hero.note}
        visual={<HomeServicesComposition />}
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-[65ch]">
            <h2 className="text-3xl font-bold text-navy-900">{homeContent.whatWeDo.heading}</h2>
            <p className="mt-3 text-lg text-ink-600">{homeContent.whatWeDo.intro}</p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {homeServicesCards.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      <ProcessSteps
        heading={howItWorksContent.heading}
        intro={howItWorksContent.intro}
        steps={howItWorksContent.steps}
      />

      <PromisesSection />

      <FaqSection />

      <CtaBand />
    </>
  );
}
