'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { ButtonLink } from '@/components/ui/button';
import { ServiceTileIcon } from '@/components/ui/icon';
import { headerNav, serviceNavItems } from '@/config/navigation';

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
}

export function MobileNav({ open, onClose }: MobileNavProps) {
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  if (!open) {
    return null;
  }

  return (
    <div
      id="mobile-navigation"
      className="absolute inset-x-0 top-full z-40 h-[calc(100dvh-72px)] overflow-y-auto border-t border-ink-200 bg-white lg:hidden"
    >
      <nav aria-label="Mobile" className="mx-auto max-w-7xl px-4 py-5 sm:px-6">
        <p className="px-3 text-xs font-semibold tracking-wide text-ink-500 uppercase">
          {headerNav.servicesLabel}
        </p>
        <ul className="mt-2 space-y-1">
          {serviceNavItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={onClose}
                  className={`flex min-h-14 items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold transition-colors duration-150 hover:bg-ink-50 ${
                    isActive ? 'bg-navy-50 text-navy-900' : 'text-ink-900'
                  }`}
                >
                  <ServiceTileIcon name={item.icon} />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="my-4 border-t border-ink-200" />

        <ul className="space-y-1">
          {headerNav.links.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={onClose}
                  className={`flex min-h-11 items-center rounded-lg px-3 text-base font-semibold transition-colors duration-150 hover:bg-ink-50 ${
                    isActive ? 'text-navy-900 underline decoration-navy-900 decoration-2 underline-offset-4' : 'text-ink-900'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-6">
          <ButtonLink href={headerNav.ctaHref} variant="primary" size="lg" fullWidth onClick={onClose}>
            {headerNav.ctaLabel}
          </ButtonLink>
        </div>
      </nav>
    </div>
  );
}
