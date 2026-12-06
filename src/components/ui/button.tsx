import Link, { type LinkProps } from 'next/link';
import { ArrowRight, Loader2 } from 'lucide-react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'link'
  | 'primary-inverted'
  | 'secondary-inverted';

export type ButtonSize = 'md' | 'lg';

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-navy-900 text-white hover:bg-navy-800 border border-transparent',
  secondary: 'bg-white text-navy-900 border border-ink-300 hover:bg-ink-50',
  link: 'text-navy-900 hover:underline px-0 min-h-11 bg-transparent border border-transparent',
  'primary-inverted': 'bg-white text-navy-900 hover:bg-navy-50 border border-transparent',
  'secondary-inverted':
    'bg-transparent text-white border border-white/80 hover:bg-white/10 focus-visible:outline-white',
};

const sizeStyles: Record<ButtonSize, string> = {
  md: 'min-h-11 px-4 text-sm',
  lg: 'min-h-12 px-6 text-base',
};

function getButtonClasses(
  variant: ButtonVariant,
  size: ButtonSize,
  fullWidth: boolean,
  className?: string,
): string {
  const base =
    'inline-flex max-w-full items-center justify-center gap-2 rounded-lg text-center font-semibold whitespace-normal sm:whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600 disabled:pointer-events-none disabled:opacity-60 cursor-pointer';
  const appliedSize = variant === 'link' ? 'min-h-11 text-sm' : sizeStyles[size];
  const widthClass = fullWidth ? 'w-full' : '';
  return [base, variantStyles[variant], appliedSize, widthClass, className]
    .filter(Boolean)
    .join(' ');
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
  loadingText?: string;
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  loadingText = 'Sending…',
  disabled,
  className,
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={getButtonClasses(variant, size, fullWidth, className)}
      {...props}
    >
      {loading ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          <span>{loadingText}</span>
        </>
      ) : (
        <>
          <span>{children}</span>
          {variant === 'link' ? <ArrowRight className="h-4 w-4" aria-hidden="true" /> : null}
        </>
      )}
    </button>
  );
}

export interface ButtonLinkProps extends Omit<LinkProps, 'className'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link className={getButtonClasses(variant, size, fullWidth, className)} {...props}>
      <span>{children}</span>
      {variant === 'link' ? <ArrowRight className="h-4 w-4" aria-hidden="true" /> : null}
    </Link>
  );
}
