import Link from 'next/link';
import { Logo } from './Logo';
import { Icon } from '@/components/ui/Icon';
import { footerNav } from '@/lib/navigation';
import { siteConfig } from '@/lib/site';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-brand-950 text-slate-300">
      <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div>
            <Logo inverted />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              {siteConfig.description}
            </p>
            <ul className="mt-6 space-y-2.5 text-sm">
              <li>
                <a
                  href={`tel:${siteConfig.phoneHref}`}
                  className="inline-flex items-center gap-2 hover:text-white"
                >
                  <Icon name="phone" className="h-4 w-4 text-accent-400" />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 hover:text-white"
                >
                  <Icon name="mail" className="h-4 w-4 text-accent-400" />
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2 text-slate-400">
                <Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
                <address className="not-italic">
                  {siteConfig.address.street}, {siteConfig.address.locality},<br />
                  {siteConfig.address.city} {siteConfig.address.postalCode}
                </address>
              </li>
            </ul>
          </div>

          {footerNav.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
                {group.title}
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-slate-400 transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.legalName}. All rights reserved.
          </p>
          <p>
            Built by{' '}
            <a
              href={siteConfig.builtBy.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white hover:text-accent-300"
            >
              {siteConfig.builtBy.name}
            </a>
            , Hyderabad.
          </p>
        </div>
      </div>
    </footer>
  );
}
