import type { ReactNode } from 'react';
import { AppIcon, type AppIconName } from '@/components/ui/icon';

export type InfoCardTone = 'info' | 'neutral' | 'success' | 'danger';

const toneStyles: Record<
  InfoCardTone,
  {
    container: string;
    icon: string;
    title: string;
    body: string;
    defaultIcon: AppIconName;
  }
> = {
  info: {
    container: 'bg-info-50 border-info-200',
    icon: 'text-info-700',
    title: 'text-info-900',
    body: 'text-ink-800',
    defaultIcon: 'Info',
  },
  neutral: {
    container: 'bg-ink-50 border-ink-200',
    icon: 'text-ink-600',
    title: 'text-ink-900',
    body: 'text-ink-700',
    defaultIcon: 'ShieldAlert',
  },
  success: {
    container: 'bg-success-50 border-success-200',
    icon: 'text-success-700',
    title: 'text-success-900',
    body: 'text-success-900',
    defaultIcon: 'CheckCircle2',
  },
  danger: {
    container: 'bg-danger-50 border-danger-200',
    icon: 'text-danger-700',
    title: 'text-danger-900',
    body: 'text-danger-900',
    defaultIcon: 'AlertCircle',
  },
};

export interface InfoCardProps {
  tone: InfoCardTone;
  title: string;
  icon?: AppIconName;
  titleAs?: 'h2' | 'h3' | 'p';
  className?: string;
  children: ReactNode;
}

export function InfoCard({
  tone,
  title,
  icon,
  titleAs = 'h3',
  className,
  children,
}: InfoCardProps) {
  const styles = toneStyles[tone];
  const TitleTag = titleAs;

  return (
    <div
      className={['rounded-xl border p-5 sm:p-6', styles.container, className]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="flex items-start gap-3">
        <span className={`mt-0.5 shrink-0 ${styles.icon}`}>
          <AppIcon name={icon ?? styles.defaultIcon} className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <TitleTag className={`text-base font-semibold ${styles.title}`}>{title}</TitleTag>
          <div className={`mt-2 text-sm leading-relaxed ${styles.body}`}>{children}</div>
        </div>
      </div>
    </div>
  );
}
