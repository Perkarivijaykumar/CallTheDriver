'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icon } from '@/components/ui/Icon';
import { siteConfig } from '@/lib/site';

/**
 * Sticky mobile conversion bar. Hidden on /book itself, where the form is the CTA.
 */
export function MobileCtaBar() {
  const pathname = usePathname();
  if (pathname === '/book') return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
      <div className="flex items-center gap-3 px-4 py-3">
        <a
          href={`tel:${siteConfig.phoneHref}`}
          className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-brand-200 text-brand-700"
          aria-label={`Call ${siteConfig.name} on ${siteConfig.phone}`}
        >
          <Icon name="phone" className="h-5 w-5" />
        </a>
        <Link
          href="/book"
          className="inline-flex h-12 flex-1 items-center justify-center rounded-full bg-accent-500 text-base font-semibold text-white shadow-lift active:scale-[.99]"
        >
          Book a Driver Now
        </Link>
      </div>
    </div>
  );
}
