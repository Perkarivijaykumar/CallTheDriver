import type { Metadata } from 'next';
import Link from 'next/link';

import { PageHero } from '@/components/sections/PageHero';
import { CtaBanner } from '@/components/sections/CtaBanner';
import { Section } from '@/components/ui/Section';
import { Icon } from '@/components/ui/Icon';
import { buildMetadata } from '@/lib/seo';
import { locations } from '@/lib/locations';

export const metadata: Metadata = buildMetadata({
  title: 'Areas We Serve in Hyderabad',
  description:
    'CallTheDriver operates across Hyderabad and Secunderabad. Browse driver availability, median arrival times and popular routes by area.',
  path: '/locations',
  keywords: ['driver service areas Hyderabad', 'driver near me Hyderabad'],
});

export default function LocationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Coverage"
        title="Drivers across Hyderabad, area by area"
        description="We stage drivers around the city's busiest corridors so arrival times stay short. Pick your area for local routes, timings and driver availability."
        trail={[{ name: 'Areas We Serve', path: '/locations' }]}
        primaryCta={{ href: '/book', label: 'Book a Driver Now' }}
      />

      <Section>
        <ul className="grid gap-5 md:grid-cols-3">
          {locations.map((location) => (
            <li key={location.slug}>
              <article className="group relative h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition-all hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lift">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-50 text-accent-600">
                  <Icon name="pin" className="h-5 w-5" />
                </span>
                <h2 className="mt-4 text-lg font-semibold text-ink">
                  <Link href={`/locations/${location.slug}`} className="after:absolute after:inset-0">
                    Drivers in {location.name}
                  </Link>
                </h2>
                <p className="mt-1 text-sm text-ink-light">{location.district}</p>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink-muted">
                  {location.intro}
                </p>
                <dl className="mt-5 flex gap-6 border-t border-slate-100 pt-4 text-sm">
                  <div>
                    <dt className="text-ink-light">Median arrival</dt>
                    <dd className="font-semibold text-ink">{location.avgArrival}</dd>
                  </div>
                  <div>
                    <dt className="text-ink-light">Drivers nearby</dt>
                    <dd className="font-semibold text-ink">{location.driversNearby}</dd>
                  </div>
                </dl>
              </article>
            </li>
          ))}
        </ul>

        <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-ink-muted">
          Do not see your area? We serve all of Hyderabad and Secunderabad — including Banjara Hills,
          Jubilee Hills, Miyapur, Kondapur, Uppal, LB Nagar, Begumpet and Shamshabad. More area
          pages are on the way.
        </p>
      </Section>

      <CtaBanner />
    </>
  );
}
