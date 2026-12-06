'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { ServiceTileIcon } from '@/components/ui/icon';
import { headerNav, serviceNavItems } from '@/config/navigation';

export function ServicesMenu() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const setOpen = useCallback(
    (next: boolean | ((prev: boolean) => boolean)) => {
      setOpenPath((prevPath) => {
        const current = prevPath === pathname;
        const resolved = typeof next === 'function' ? next(current) : next;
        return resolved ? pathname : null;
      });
    },
    [pathname],
  );
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const isServicesActive = pathname === '/services' || pathname.startsWith('/services/');

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: PointerEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleFocusIn(event: globalThis.FocusEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('focusin', handleFocusIn);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('focusin', handleFocusIn);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, setOpen]);

  function handlePanelKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const links = containerRef.current?.querySelectorAll<HTMLAnchorElement>('[data-dropdown-link]');
    if (!links || links.length === 0) return;

    const items = Array.from(links);
    const currentIndex = items.indexOf(document.activeElement as HTMLAnchorElement);

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      const nextIndex = currentIndex < 0 ? 0 : (currentIndex + 1) % items.length;
      items[nextIndex]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      const prevIndex = currentIndex <= 0 ? items.length - 1 : currentIndex - 1;
      items[prevIndex]?.focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      items[0]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      items[items.length - 1]?.focus();
    }
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="services-dropdown-panel"
        onClick={() => setOpen((prev) => !prev)}
        className={`inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-lg px-3 text-sm font-semibold transition-colors duration-150 hover:bg-ink-50 hover:text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600 ${
          isServicesActive
            ? 'text-navy-900 underline decoration-navy-900 decoration-2 underline-offset-8'
            : 'text-ink-700'
        }`}
      >
        <span>{headerNav.servicesLabel}</span>
        <ChevronDown
          className={`h-4 w-4 transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div
          id="services-dropdown-panel"
          onKeyDown={handlePanelKeyDown}
          className="absolute top-full left-0 z-50 mt-2 w-[440px] rounded-xl border border-ink-200 bg-white p-2 shadow-raised"
        >
          <ul className="space-y-1">
            {serviceNavItems.map((item) => {
              const isItemActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    tabIndex={0}
                    data-dropdown-link="true"
                    aria-current={isItemActive ? 'page' : undefined}
                    onClick={() => setOpen(false)}
                    className={`flex min-h-16 items-center gap-3 rounded-lg p-3 transition-colors duration-150 hover:bg-ink-50 focus-visible:bg-ink-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600 ${
                      isItemActive ? 'bg-navy-50/60' : ''
                    }`}
                  >
                    <ServiceTileIcon name={item.icon} />
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-ink-900">{item.label}</span>
                      <span className="block truncate text-sm text-ink-600">
                        {item.description}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="my-1 border-t border-ink-200" />

          <Link
            href={headerNav.compareAllHref}
            tabIndex={0}
            data-dropdown-link="true"
            aria-current={pathname === headerNav.compareAllHref ? 'page' : undefined}
            onClick={() => setOpen(false)}
            className="flex min-h-11 items-center justify-between rounded-lg px-3 py-2 text-sm font-semibold text-navy-900 transition-colors duration-150 hover:bg-ink-50 focus-visible:bg-ink-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600"
          >
            <span>{headerNav.compareAllLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      ) : null}
    </div>
  );
}
