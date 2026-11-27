import type { Metadata } from 'next';
import Link from 'next/link';
import { ButtonLink } from '@/components/ui/button';
import { ServiceTileIcon } from '@/components/ui/icon';
import { serviceNavItems } from '@/config/navigation';
import { notFoundContent } from '@/content/status';

export const metadata: Metadata = {
  title: notFoundContent.seo.title,
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-sm font-semibold tracking-wide text-teal-700 uppercase">
            {notFoundContent.eyebrow}
          </p>
          <h1 className="mt-2 text-4xl font-bold text-navy-900 text-balance lg:text-5xl">
            {notFoundContent.heading}
          </h1>
          <p className="mt-4 text-lg text-ink-600">{notFoundContent.text}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <ButtonLink
              href={notFoundContent.primaryCta.href}
              variant="primary"
              size="lg"
              className="w-full sm:w-auto"
            >
              {notFoundContent.primaryCta.label}
            </ButtonLink>
            <ButtonLink
              href={notFoundContent.secondaryCta.href}
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
            >
              {notFoundContent.secondaryCta.label}
            </ButtonLink>
          </div>

          <div className="mt-12 border-t border-ink-200 pt-8 text-left">
            <h2 className="text-xl font-semibold text-navy-900">
              {notFoundContent.servicesHeading}
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {serviceNavItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex min-h-14 items-center gap-3 rounded-xl border border-ink-200 bg-white p-3.5 text-sm font-semibold text-ink-900 shadow-card transition-shadow duration-150 hover:shadow-raised focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600"
                  >
                    <ServiceTileIcon name={item.icon} size="sm" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
