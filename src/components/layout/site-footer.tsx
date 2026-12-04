import Image from 'next/image';
import Link from 'next/link';
import { footerNav } from '@/config/navigation';
import { siteConfig } from '@/config/site';
import { SocialLinksList } from '@/components/ui/social-links';
import { formatTelHref, formatWhatsappHref } from '@/lib/contact-links';

export function SiteFooter() {
  const { contact, legal, social } = siteConfig;
  const hasContactDetails = Boolean(
    contact.email || contact.phone || contact.whatsapp || contact.address || contact.hours,
  );
  const currentYear = new Date().getFullYear();
  const copyrightOwner = legal.entityName ?? siteConfig.name;

  return (
    <footer className="bg-navy-950 text-navy-100">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span className="inline-flex items-center justify-center rounded-lg bg-white p-1">
                <Image
                  src="/images/logo-mark.png"
                  alt=""
                  width={38}
                  height={32}
                  className="h-8 w-auto shrink-0"
                />
              </span>
              <span className="text-lg font-bold tracking-tight text-white">{siteConfig.name}</span>
            </Link>

            <p className="max-w-md text-sm leading-relaxed text-navy-100">{footerNav.tagline}</p>

            {hasContactDetails ? (
              <dl className="space-y-1.5 pt-2 text-sm text-navy-100">
                {contact.email ? (
                  <div className="flex flex-wrap gap-x-2">
                    <dt className="font-semibold text-white">Email:</dt>
                    <dd>
                      <a
                        href={`mailto:${contact.email}`}
                        className="underline underline-offset-4 hover:text-white focus-visible:outline-white"
                      >
                        {contact.email}
                      </a>
                    </dd>
                  </div>
                ) : null}
                {contact.phone ? (
                  <div className="flex flex-wrap gap-x-2">
                    <dt className="font-semibold text-white">Phone:</dt>
                    <dd>
                      <a
                        href={formatTelHref(contact.phone)}
                        className="underline underline-offset-4 hover:text-white focus-visible:outline-white"
                      >
                        {contact.phone}
                      </a>
                    </dd>
                  </div>
                ) : null}
                {contact.whatsapp ? (
                  <div className="flex flex-wrap gap-x-2">
                    <dt className="font-semibold text-white">WhatsApp:</dt>
                    <dd>
                      <a
                        href={formatWhatsappHref(contact.whatsapp)}
                        className="underline underline-offset-4 hover:text-white focus-visible:outline-white"
                      >
                        {contact.whatsapp}
                      </a>
                    </dd>
                  </div>
                ) : null}
                {contact.address ? (
                  <div className="flex flex-wrap gap-x-2">
                    <dt className="font-semibold text-white">Office:</dt>
                    <dd>{contact.address}</dd>
                  </div>
                ) : null}
                {contact.hours ? (
                  <div className="flex flex-wrap gap-x-2">
                    <dt className="font-semibold text-white">Hours:</dt>
                    <dd>{contact.hours}</dd>
                  </div>
                ) : null}
              </dl>
            ) : (
              <p className="max-w-md pt-2 text-sm leading-relaxed text-navy-100">
                {footerNav.pendingContactNotice.beforeLink}
                <Link
                  href={footerNav.pendingContactNotice.linkHref}
                  className="font-semibold text-white underline underline-offset-4 hover:text-teal-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {footerNav.pendingContactNotice.linkLabel}
                </Link>
                {footerNav.pendingContactNotice.afterLink}
              </p>
            )}

            <SocialLinksList links={social} tone="dark" className="pt-1" />
          </div>

          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h2 className="text-sm font-semibold tracking-wide text-white uppercase">
                {footerNav.columns.services.heading}
              </h2>
              <ul className="mt-3 space-y-1">
                {footerNav.columns.services.links.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-11 items-center text-sm text-navy-100 transition-colors duration-150 hover:text-white hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-semibold tracking-wide text-white uppercase">
                {footerNav.columns.organisation.heading}
              </h2>
              <ul className="mt-3 space-y-1">
                {footerNav.columns.organisation.links.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-11 items-center text-sm text-navy-100 transition-colors duration-150 hover:text-white hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-semibold tracking-wide text-white uppercase">
                {footerNav.columns.legal.heading}
              </h2>
              <ul className="mt-3 space-y-1">
                {footerNav.columns.legal.links.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-11 items-center text-sm text-navy-100 transition-colors duration-150 hover:text-white hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-8 text-sm text-navy-100 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {copyrightOwner}. All rights reserved.
          </p>
          <p>{footerNav.bottomNote}</p>
        </div>
      </div>
    </footer>
  );
}
