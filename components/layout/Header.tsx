'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from './Logo';
import { CtaButton } from '@/components/ui/CtaButton';
import { Icon } from '@/components/ui/Icon';
import { primaryNav } from '@/lib/navigation';
import { siteConfig } from '@/lib/site';
import { cn } from '@/lib/utils';

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile drawer whenever navigation happens.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/75">
      <div className="mx-auto flex h-30 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[72px] lg:px-8">
        <Logo />

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {primaryNav.map((item) => (
              <li key={item.href} className={item.children ? 'group relative' : undefined}>
                <Link
                  href={item.href}
                  className={cn(
                    'inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors',
                    isActive(item.href)
                      ? 'bg-brand-50 text-brand-700'
                      : 'text-ink-muted hover:bg-slate-100 hover:text-ink',
                  )}
                >
                  {item.label}
                  {item.children ? (
                    <svg aria-hidden="true" viewBox="0 0 20 20" className="h-3.5 w-3.5 fill-current">
                      <path d="M5.3 7.3 10 12l4.7-4.7 1.4 1.4-6.1 6.1-6.1-6.1 1.4-1.4Z" />
                    </svg>
                  ) : null}
                </Link>

                {item.children ? (
                  <div className="invisible absolute left-0 top-full w-80 pt-2 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    <ul className="rounded-2xl border border-slate-200 bg-white p-2 shadow-lift">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className="block rounded-xl px-3 py-2.5 hover:bg-brand-50"
                          >
                            <span className="block text-sm font-semibold text-ink">{child.label}</span>
                            {child.description ? (
                              <span className="mt-0.5 block text-xs leading-snug text-ink-light">
                                {child.description}
                              </span>
                            ) : null}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${siteConfig.phoneHref}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-ink-muted hover:text-brand-700"
          >
            <Icon name="phone" className="h-4 w-4" />
            {siteConfig.phone}
          </a>
          <CtaButton href="/book" size="sm">
            Book a Driver Now
          </CtaButton>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
            {open ? (
              <path d="M6.4 5 5 6.4 10.6 12 5 17.6 6.4 19 12 13.4 17.6 19 19 17.6 13.4 12 19 6.4 17.6 5 12 10.6 6.4 5Z" />
            ) : (
              <path d="M3 6h18v2H3V6Zm0 5h18v2H3v-2Zm0 5h18v2H3v-2Z" />
            )}
          </svg>
        </button>
      </div>

      {open ? (
        <div id="mobile-menu" className="border-t border-slate-200 bg-white lg:hidden">
          <nav aria-label="Mobile" className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
            <ul className="space-y-1">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      'block rounded-xl px-3 py-2.5 text-base font-medium',
                      isActive(item.href) ? 'bg-brand-50 text-brand-700' : 'text-ink',
                    )}
                  >
                    {item.label}
                  </Link>
                  {item.children ? (
                    <ul className="ml-3 border-l border-slate-200 pl-3">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className="block rounded-lg px-3 py-2 text-sm text-ink-muted"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-col gap-2 border-t border-slate-200 pt-4">
              <CtaButton href={`tel:${siteConfig.phoneHref}`} variant="outline" size="md">
                <Icon name="phone" className="h-4 w-4" />
                Call {siteConfig.phone}
              </CtaButton>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
