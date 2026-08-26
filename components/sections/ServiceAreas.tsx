import Link from 'next/link';
import { Section, SectionHeading } from '@/components/ui/Section';
import { Icon } from '@/components/ui/Icon';
import { locations } from '@/lib/locations';

/** Extra areas we serve but do not have a dedicated landing page for yet. */
const otherAreas = [
  'Banjara Hills',
  'Jubilee Hills',
  'Secunderabad',
  'Miyapur',
  'Kondapur',
  'Uppal',
  'LB Nagar',
  'Begumpet',
  'Ameerpet',
  'Manikonda',
  'Shamshabad',
  'Kompally',
];

export function ServiceAreas() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Where we operate"
        title="Drivers across Hyderabad and Secunderabad"
        description="We stage drivers around the busiest corridors so arrival times stay short. Pick your area to see local routes and timings."
      />

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {locations.map((location) => (
          <article
            key={location.slug}
            className="group relative rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition-all hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lift"
          >
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-50 text-accent-600">
              <Icon name="pin" className="h-5 w-5" />
            </span>
            <h3 className="mt-4 text-lg font-semibold text-ink">
              <Link href={`/locations/${location.slug}`} className="after:absolute after:inset-0">
                Drivers in {location.name}
              </Link>
            </h3>
            <p className="mt-1 text-sm text-ink-light">{location.district}</p>
            <dl className="mt-4 flex gap-6 text-sm">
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
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-muted">
          Also serving
        </h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {otherAreas.map((area) => (
            <li
              key={area}
              className="rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-ink-muted"
            >
              {area}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
