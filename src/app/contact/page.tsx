import type { Metadata } from 'next';
import { ContactEnquiryForm } from '@/components/forms/service-forms';
import { PageHero } from '@/components/sections/page-hero';
import { Card } from '@/components/ui/card';
import { AppIcon } from '@/components/ui/icon';
import { InfoCard } from '@/components/ui/info-card';
import { SocialLinksList } from '@/components/ui/social-links';
import { siteConfig } from '@/config/site';
import { contactContent } from '@/content/contact';
import { formatTelHref, formatWhatsappHref } from '@/lib/contact-links';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: contactContent.seo.title,
  description: contactContent.seo.description,
  path: '/contact',
});

export default function ContactPage() {
  const { contact, legal, social } = siteConfig;
  const hasContactDetails = Boolean(
    contact.email || contact.phone || contact.whatsapp || contact.address || contact.hours,
  );

  return (
    <>
      <PageHero heading={contactContent.hero.heading} lead={contactContent.hero.text} />

      <section className="bg-ink-50 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.25fr]">
            <div className="order-2 min-w-0 space-y-6 lg:order-1">
              <h2 className="text-2xl font-bold text-navy-900">
                {contactContent.leftColumn.heading}
              </h2>

              {hasContactDetails ? (
                <Card>
                  <dl className="space-y-3 text-sm text-ink-700">
                    {contact.email ? (
                      <div>
                        <dt className="font-semibold text-ink-900">Email</dt>
                        <dd>
                          <a
                            href={`mailto:${contact.email}`}
                            className="text-navy-900 underline underline-offset-4 hover:text-navy-600"
                          >
                            {contact.email}
                          </a>
                        </dd>
                      </div>
                    ) : null}
                    {contact.phone ? (
                      <div>
                        <dt className="font-semibold text-ink-900">Phone</dt>
                        <dd>
                          <a
                            href={formatTelHref(contact.phone)}
                            className="text-navy-900 underline underline-offset-4 hover:text-navy-600"
                          >
                            {contact.phone}
                          </a>
                        </dd>
                      </div>
                    ) : null}
                    {contact.whatsapp ? (
                      <div>
                        <dt className="font-semibold text-ink-900">WhatsApp</dt>
                        <dd>
                          <a
                            href={formatWhatsappHref(contact.whatsapp)}
                            className="text-navy-900 underline underline-offset-4 hover:text-navy-600"
                          >
                            {contact.whatsapp}
                          </a>
                        </dd>
                      </div>
                    ) : null}
                    {contact.address ? (
                      <div>
                        <dt className="font-semibold text-ink-900">Office</dt>
                        <dd>{contact.address}</dd>
                      </div>
                    ) : null}
                    {contact.hours ? (
                      <div>
                        <dt className="font-semibold text-ink-900">Hours</dt>
                        <dd>{contact.hours}</dd>
                      </div>
                    ) : null}
                  </dl>
                </Card>
              ) : (
                <InfoCard
                  tone="info"
                  title={contactContent.leftColumn.pendingDirectContact.title}
                >
                  <p>{contactContent.leftColumn.pendingDirectContact.text}</p>
                </InfoCard>
              )}

              <SocialLinksList links={social} tone="light" className="gap-y-2" />

              <InfoCard
                tone="info"
                iconNode={<AppIcon name="MessageSquareText" className="h-5 w-5" />}
                title={contactContent.leftColumn.whatHappensNext.title}
              >
                <p>{contactContent.leftColumn.whatHappensNext.text}</p>
              </InfoCard>

              <InfoCard tone="success" title={contactContent.leftColumn.yourDetails.title}>
                <p>
                  {contactContent.leftColumn.yourDetails.baseText}{' '}
                  {legal.dataRetentionPeriod
                    ? `Messages are kept for ${legal.dataRetentionPeriod}.`
                    : contactContent.leftColumn.yourDetails.retentionPendingText}
                </p>
              </InfoCard>
            </div>

            <div className="order-1 min-w-0 lg:order-2">
              <ContactEnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
