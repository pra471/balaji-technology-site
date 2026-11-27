import { ButtonLink } from '@/components/ui/button';
import { ctaBandContent } from '@/content/home';

export function CtaBand() {
  return (
    <section className="bg-navy-900 py-16 text-white lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-[65ch]">
            <h2 className="text-3xl font-bold text-white">{ctaBandContent.heading}</h2>
            <p className="mt-3 text-lg text-navy-100">{ctaBandContent.text}</p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:shrink-0">
            <ButtonLink
              href={ctaBandContent.primaryCta.href}
              variant="primary-inverted"
              size="lg"
              className="w-full sm:w-auto"
            >
              {ctaBandContent.primaryCta.label}
            </ButtonLink>
            <ButtonLink
              href={ctaBandContent.secondaryCta.href}
              variant="secondary-inverted"
              size="lg"
              className="w-full sm:w-auto"
            >
              {ctaBandContent.secondaryCta.label}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
