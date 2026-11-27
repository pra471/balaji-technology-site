import type { Metadata } from 'next';
import { CtaBand } from '@/components/sections/cta-band';
import { ProcessSteps } from '@/components/sections/how-it-works';
import { PageHero } from '@/components/sections/page-hero';
import { ServiceCard } from '@/components/services/service-card';
import { homeServicesCards, howItWorksContent } from '@/content/home';
import { servicesOverviewContent } from '@/content/services';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: servicesOverviewContent.seo.title,
  description: servicesOverviewContent.seo.description,
  path: '/services',
});

export default function ServicesOverviewPage() {
  return (
    <>
      <PageHero heading={servicesOverviewContent.heading} lead={servicesOverviewContent.text} />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {homeServicesCards.map((service) => (
              <ServiceCard key={service.id} service={service} headingLevel="h2" />
            ))}
          </div>
        </div>
      </section>

      <ProcessSteps
        heading={howItWorksContent.heading}
        intro={howItWorksContent.intro}
        steps={howItWorksContent.steps}
      />

      <CtaBand />
    </>
  );
}
