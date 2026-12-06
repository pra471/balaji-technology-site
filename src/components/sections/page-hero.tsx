import Link from 'next/link';
import type { ReactNode } from 'react';
import { ButtonLink } from '@/components/ui/button';

export interface BreadcrumbItem {
  readonly label: string;
  readonly href?: string;
}

export interface HeroAction {
  readonly label: string;
  readonly href: string;
}

export interface PageHeroProps {
  heading: string;
  lead: string;
  eyebrow?: string;
  breadcrumbs?: readonly BreadcrumbItem[];
  primaryCta?: HeroAction;
  secondaryCta?: HeroAction;
  note?: string;
  visual?: ReactNode;
}

export function PageHero({
  heading,
  lead,
  eyebrow,
  breadcrumbs,
  primaryCta,
  secondaryCta,
  note,
  visual,
}: PageHeroProps) {
  const hasVisual = Boolean(visual);

  return (
    <section className="border-b border-ink-200 bg-gradient-to-b from-navy-50 to-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div
          className={
            hasVisual
              ? 'grid items-center gap-10 lg:min-h-[440px] lg:grid-cols-[1.15fr_1fr] lg:gap-16'
              : 'max-w-3xl'
          }
        >
          <div className="min-w-0">
            {breadcrumbs && breadcrumbs.length > 0 ? (
              <nav aria-label="Breadcrumb" className="mb-4">
                <ol className="flex flex-wrap items-center gap-1.5 text-sm text-ink-500">
                  {breadcrumbs.map((item, index) => {
                    const isLast = index === breadcrumbs.length - 1;
                    return (
                      <li key={item.label} className="inline-flex items-center gap-1.5">
                        {index > 0 ? <span aria-hidden="true">/</span> : null}
                        {isLast || !item.href ? (
                          <span
                            aria-current={isLast ? 'page' : undefined}
                            className="font-medium text-ink-700"
                          >
                            {item.label}
                          </span>
                        ) : (
                          <Link
                            href={item.href}
                            className="rounded hover:text-navy-900 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600"
                          >
                            {item.label}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </nav>
            ) : null}

            {eyebrow ? (
              <p className="mb-3 text-sm font-semibold tracking-wide text-teal-700 uppercase">
                {eyebrow}
              </p>
            ) : null}

            <h1 className="text-4xl font-bold text-navy-900 text-balance lg:text-5xl">{heading}</h1>
            <p className="mt-5 max-w-[60ch] text-lg text-ink-600">{lead}</p>

            {primaryCta || secondaryCta ? (
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {primaryCta ? (
                  <ButtonLink
                    href={primaryCta.href}
                    variant="primary"
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    {primaryCta.label}
                  </ButtonLink>
                ) : null}
                {secondaryCta ? (
                  <ButtonLink
                    href={secondaryCta.href}
                    variant="secondary"
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    {secondaryCta.label}
                  </ButtonLink>
                ) : null}
              </div>
            ) : null}

            {note ? <p className="mt-4 text-sm text-ink-500">{note}</p> : null}
          </div>

          {visual ?? null}
        </div>
      </div>
    </section>
  );
}
