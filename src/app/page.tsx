import type { Metadata } from 'next';
import { CtaBand } from '@/components/sections/cta-band';
import { FaqSection } from '@/components/sections/faq';
import { HomeServicesComposition } from '@/components/sections/hero-illustration';
import { ProcessSteps } from '@/components/sections/how-it-works';
import { PageHero } from '@/components/sections/page-hero';
import { PromisesSection } from '@/components/sections/promises';
import { ServiceCard } from '@/components/services/service-card';
import { siteConfig } from '@/config/site';
import { homeContent, homeServicesCards, howItWorksContent } from '@/content/home';
import { env } from '@/lib/env';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: homeContent.seo.title,
  description: homeContent.seo.description,
  path: '/',
  absoluteTitle: true,
});

function buildOrganizationJsonLd() {
  const org: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.name,
    url: env.NEXT_PUBLIC_SITE_URL,
    logo: `${env.NEXT_PUBLIC_SITE_URL}/images/logo-mark-square.png`,
  };

  if (siteConfig.contact.email) {
    org.email = siteConfig.contact.email;
  }
  if (siteConfig.contact.phone) {
    org.telephone = siteConfig.contact.phone;
  }
  if (siteConfig.contact.address) {
    org.address = siteConfig.contact.address;
  }
  if (siteConfig.social.length > 0) {
    org.sameAs = siteConfig.social.map((item) => item.href);
  }

  return org;
}

export default function HomePage() {
  const organizationJsonLd = buildOrganizationJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd).replace(/</g, '\\u003c'),
        }}
      />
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
