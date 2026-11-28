import type { Metadata } from 'next';
import Link from 'next/link';
import { CtaBand } from '@/components/sections/cta-band';
import { PageHero } from '@/components/sections/page-hero';
import { Card } from '@/components/ui/card';
import { AppIcon, ServiceTileIcon } from '@/components/ui/icon';
import { InfoCard } from '@/components/ui/info-card';
import { siteConfig } from '@/config/site';
import { aboutContent } from '@/content/about';
import { homeServicesCards } from '@/content/home';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: aboutContent.seo.title,
  description: aboutContent.seo.description,
  path: '/about',
});

export default function AboutPage() {
  const { legal } = siteConfig;
  const hasEntityDetails = Boolean(legal.entityName);

  return (
    <>
      <PageHero heading={aboutContent.hero.heading} lead={aboutContent.hero.text} />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-[65ch]">
            <h2 className="text-3xl font-bold text-navy-900">{aboutContent.whatWeDo.heading}</h2>
            <div className="mt-4 space-y-4 text-base text-ink-700">
              {aboutContent.whatWeDo.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {homeServicesCards.map((service) => (
              <Link
                key={service.id}
                href={service.href}
                className="group flex items-start gap-4 rounded-xl border border-ink-200 bg-white p-5 shadow-card transition-shadow duration-150 hover:shadow-raised focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600"
              >
                <ServiceTileIcon name={service.icon} />
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-semibold text-ink-900 group-hover:text-navy-900">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink-600">{service.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-ink-200 bg-ink-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-navy-900">{aboutContent.howWeWork.heading}</h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {aboutContent.howWeWork.items.map((item) => (
              <Card key={item.title} className="h-full">
                <h3 className="text-xl font-semibold text-ink-900">{item.title}</h3>
                <p className="mt-2.5 text-base text-ink-700">{item.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-[65ch]">
            <h2 className="text-3xl font-bold text-navy-900">
              {aboutContent.companyDetails.heading}
            </h2>
            <p className="mt-3 text-lg text-ink-600">{aboutContent.companyDetails.intro}</p>
          </div>

          <div className="mt-10 grid items-stretch gap-6 md:grid-cols-2">
            <InfoCard
              tone="neutral"
              iconNode={<AppIcon name="FileText" className="h-5 w-5" />}
              title={aboutContent.companyDetails.registration.title}
              className="h-full"
            >
              {hasEntityDetails ? (
                <dl className="space-y-2">
                  {legal.entityName ? (
                    <div>
                      <dt className="font-semibold text-ink-900">
                        {aboutContent.companyDetails.registration.labels.entityName}
                      </dt>
                      <dd>{legal.entityName}</dd>
                    </div>
                  ) : null}
                  {legal.registrationNumber ? (
                    <div>
                      <dt className="font-semibold text-ink-900">
                        {aboutContent.companyDetails.registration.labels.registrationNumber}
                      </dt>
                      <dd>{legal.registrationNumber}</dd>
                    </div>
                  ) : null}
                  {legal.jurisdiction ? (
                    <div>
                      <dt className="font-semibold text-ink-900">
                        {aboutContent.companyDetails.registration.labels.jurisdiction}
                      </dt>
                      <dd>{legal.jurisdiction}</dd>
                    </div>
                  ) : null}
                </dl>
              ) : (
                <p>{aboutContent.companyDetails.registration.pendingText}</p>
              )}
            </InfoCard>

            <InfoCard
              tone="neutral"
              iconNode={<AppIcon name="UserCheck" className="h-5 w-5" />}
              title={aboutContent.companyDetails.team.title}
              className="h-full"
            >
              <p>{aboutContent.companyDetails.team.text}</p>
            </InfoCard>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
