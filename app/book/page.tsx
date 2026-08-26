import type { Metadata } from 'next';
import { Suspense } from 'react';

import { Container } from '@/components/ui/Container';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Icon } from '@/components/ui/Icon';
import { BookingForm } from '@/components/forms/BookingForm';
import { buildMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'Book a Driver',
  description:
    'Request a background-verified driver in Hyderabad. Choose your service, share pickup details, and our dispatch team confirms your booking within minutes.',
  path: '/book',
  keywords: ['book a driver Hyderabad', 'driver booking online'],
});

const reassurances = [
  { icon: 'badge-check' as const, text: 'Every driver is background-verified' },
  { icon: 'rupee' as const, text: 'Fare confirmed before a driver is assigned' },
  { icon: 'clock' as const, text: `Typical arrival ${siteConfig.stats.avgArrival}` },
  { icon: 'support' as const, text: `Support ${siteConfig.supportHours}` },
];

export default function BookPage() {
  return (
    <div className="bg-slate-50 py-10 sm:py-14">
      <Container>
        <Breadcrumbs trail={[{ name: 'Book a Driver', path: '/book' }]} />

        <div className="mt-6 grid gap-8 lg:grid-cols-[1.4fr_.6fr]">
          <div>
            <h1 className="text-balance text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Book a driver
            </h1>
            <p className="mt-3 max-w-xl text-pretty text-ink-muted">
              Three short steps. We confirm your driver and the final fare on a quick call — usually
              within a few minutes of your request.
            </p>

            <div className="mt-8">
              <Suspense fallback={<BookingFormSkeleton />}>
                <BookingForm />
              </Suspense>
            </div>
          </div>

          <aside className="h-fit space-y-5 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-semibold text-ink">What happens next</h2>
              <ol className="mt-4 space-y-4 text-sm">
                {[
                  'Our dispatch team reviews your request and confirms the fare.',
                  'We assign the nearest verified driver and share their details.',
                  'You track their arrival and hand over the keys.',
                ].map((item, index) => (
                  <li key={item} className="flex gap-3">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-600 text-xs font-bold text-white">
                      {index + 1}
                    </span>
                    <span className="text-ink-muted">{item}</span>
                  </li>
                ))}
              </ol>
            </div>

            <ul className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6">
              {reassurances.map((item) => (
                <li key={item.text} className="flex items-start gap-3 text-sm text-ink-muted">
                  <Icon name={item.icon} className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  {item.text}
                </li>
              ))}
            </ul>

            <div className="rounded-2xl bg-brand-950 p-6 text-center">
              <p className="text-sm text-slate-300">Prefer to talk to someone?</p>
              <a
                href={`tel:${siteConfig.phoneHref}`}
                className="mt-2 inline-flex items-center gap-2 text-lg font-semibold text-white hover:text-accent-300"
              >
                <Icon name="phone" className="h-4 w-4" />
                {siteConfig.phone}
              </a>
              <p className="mt-2 text-xs text-slate-400">{siteConfig.supportHours}</p>
            </div>
          </aside>
        </div>
      </Container>
    </div>
  );
}

function BookingFormSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="h-[520px] animate-pulse rounded-2xl border border-slate-200 bg-white"
    />
  );
}
