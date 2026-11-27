import { Check } from 'lucide-react';
import { ButtonLink } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ServiceTileIcon } from '@/components/ui/icon';
import type { HomeServiceCardData } from '@/content/home';

export function ServiceCard({
  service,
  headingLevel = 'h3',
}: {
  service: HomeServiceCardData;
  headingLevel?: 'h2' | 'h3';
}) {
  const HeadingTag = headingLevel;
  return (
    <Card hoverable className="flex h-full flex-col">
      <ServiceTileIcon name={service.icon} />
      <HeadingTag className="mt-4 text-xl font-semibold text-ink-900">{service.title}</HeadingTag>
      <p className="mt-2 text-base text-ink-700">{service.summary}</p>

      <ul className="mt-5 space-y-2.5 text-sm text-ink-700">
        {service.highlights.map((highlight) => (
          <li key={highlight} className="flex items-start gap-2.5">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" />
            <span>{highlight}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-6">
        <ButtonLink href={service.href} variant="link">
          {service.linkLabel}
        </ButtonLink>
      </div>
    </Card>
  );
}
