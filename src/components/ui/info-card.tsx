import { AlertCircle, CheckCircle2, Info, ShieldAlert } from 'lucide-react';
import type { ReactNode } from 'react';

export type InfoCardTone = 'info' | 'neutral' | 'success' | 'danger';

const toneStyles: Record<
  InfoCardTone,
  {
    container: string;
    icon: string;
    title: string;
    body: string;
  }
> = {
  info: {
    container: 'bg-info-50 border-info-200',
    icon: 'text-info-700',
    title: 'text-info-900',
    body: 'text-ink-800',
  },
  neutral: {
    container: 'bg-ink-50 border-ink-200',
    icon: 'text-ink-600',
    title: 'text-ink-900',
    body: 'text-ink-700',
  },
  success: {
    container: 'bg-success-50 border-success-200',
    icon: 'text-success-700',
    title: 'text-success-900',
    body: 'text-success-900',
  },
  danger: {
    container: 'bg-danger-50 border-danger-200',
    icon: 'text-danger-700',
    title: 'text-danger-900',
    body: 'text-danger-900',
  },
};

function DefaultToneIcon({ tone }: { tone: InfoCardTone }) {
  switch (tone) {
    case 'info':
      return <Info className="h-5 w-5" aria-hidden="true" />;
    case 'neutral':
      return <ShieldAlert className="h-5 w-5" aria-hidden="true" />;
    case 'success':
      return <CheckCircle2 className="h-5 w-5" aria-hidden="true" />;
    case 'danger':
      return <AlertCircle className="h-5 w-5" aria-hidden="true" />;
  }
}

export interface InfoCardProps {
  tone: InfoCardTone;
  title: string;
  iconNode?: ReactNode;
  titleAs?: 'h2' | 'h3' | 'p';
  className?: string;
  children: ReactNode;
}

export function InfoCard({
  tone,
  title,
  iconNode,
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
          {iconNode ?? <DefaultToneIcon tone={tone} />}
        </span>
        <div className="min-w-0 flex-1">
          <TitleTag className={`text-base font-semibold ${styles.title}`}>{title}</TitleTag>
          <div className={`mt-2 text-sm leading-relaxed ${styles.body}`}>{children}</div>
        </div>
      </div>
    </div>
  );
}
