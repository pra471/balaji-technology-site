'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { MobileNav } from '@/components/layout/mobile-nav';
import { ServicesMenu } from '@/components/layout/services-menu';
import { ButtonLink } from '@/components/ui/button';
import { headerNav } from '@/config/navigation';
import { siteConfig } from '@/config/site';

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const mobileOpen = mobileOpenPath === pathname;
  const setMobileOpen = useCallback(
    (next: boolean | ((prev: boolean) => boolean)) => {
      setMobileOpenPath((prevPath) => {
        const current = prevPath === pathname;
        const resolved = typeof next === 'function' ? next(current) : next;
        return resolved ? pathname : null;
      });
    },
    [pathname],
  );
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function updateScroll() {
      setScrolled(window.scrollY > 0);
    }
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen, setMobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 h-[72px] border-b transition-colors duration-150 ${
        mobileOpen
          ? 'border-ink-200 bg-white'
          : scrolled
            ? 'border-ink-200 bg-white/95 backdrop-blur-sm'
            : 'border-transparent bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600"
        >
          <span className="inline-flex items-center rounded-lg bg-[#0e141f] px-2.5 py-1.5 shadow-sm ring-1 ring-navy-900/15">
            <Image
              src="/images/logo.png"
              alt={siteConfig.name}
              width={788}
              height={280}
              priority
              className="h-8 w-auto shrink-0 sm:h-9"
            />
          </span>
        </Link>

        <div className="hidden items-center gap-3 lg:flex">
          <nav aria-label="Main" className="flex items-center gap-1">
            <ServicesMenu />
            {headerNav.links.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold transition-colors duration-150 hover:bg-ink-50 hover:text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600 ${
                    isActive
                      ? 'text-navy-900 underline decoration-navy-900 decoration-2 underline-offset-8'
                      : 'text-ink-700'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <ButtonLink href={headerNav.ctaHref} variant="primary" size="md">
            {headerNav.ctaLabel}
          </ButtonLink>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg text-ink-900 transition-colors duration-150 hover:bg-ink-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600 lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </div>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
