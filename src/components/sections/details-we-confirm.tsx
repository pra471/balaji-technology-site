import { AppIcon } from '@/components/ui/icon';
import { InfoCard } from '@/components/ui/info-card';
import { sharedServiceContent, type DetailConfirmItem } from '@/content/services';

export function DetailsWeConfirmCard({
  items,
  className,
}: {
  items: readonly DetailConfirmItem[];
  className?: string;
}) {
  return (
    <InfoCard
      tone="info"
      title={sharedServiceContent.detailsWeConfirm.heading}
      className={className}
    >
      <p>{sharedServiceContent.detailsWeConfirm.text}</p>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item.text} className="flex items-center gap-3">
            <span
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-info-700"
              aria-hidden="true"
            >
              <AppIcon name={item.icon} className="h-4 w-4" />
            </span>
            <span className="text-sm text-ink-800">{item.text}</span>
          </li>
        ))}
      </ul>
    </InfoCard>
  );
}
