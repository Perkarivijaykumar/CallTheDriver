import type { Metadata } from 'next';
import Link from 'next/link';

import { PageHero } from '@/components/sections/PageHero';
import { CtaBanner } from '@/components/sections/CtaBanner';
import { Section, SectionHeading } from '@/components/ui/Section';
import { ServiceCard } from '@/components/cards/ServiceCard';
import { Icon } from '@/components/ui/Icon';
import { buildMetadata } from '@/lib/seo';
import { services } from '@/lib/services';

export const metadata: Metadata = buildMetadata({
  title: 'Our Services',
  description:
    'Instant city rides, outstation drivers and hourly or monthly driver hire across Hyderabad. Compare CallTheDriver services, what each includes, and what they cost.',
  path: '/services',
  keywords: ['driver services Hyderabad', 'outstation driver', 'monthly driver hire'],
});

const comparisonRows = [
  { label: 'Typical use', values: ['One trip across the city', 'Highway travel, multi-day', 'Recurring daily duty'] },
  { label: 'Billing', values: ['Per 2-hour slab', 'Per day (10 hours)', 'Per hour or per month'] },
  { label: 'Starting price', values: ['₹299', '₹1,499', '₹199 / hour'] },
  { label: 'Notice needed', values: ['Instant', '24 hours preferred', '2 – 3 days'] },
  { label: 'Same driver each time', values: ['No', 'Yes, across the trip', 'Yes, dedicated'] },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Three ways to get a professional behind your wheel"
        description="Every service uses the same verified driver pool and the same published rates. The difference is how long you need them, and how far you are going."
        trail={[{ name: 'Services', path: '/services' }]}
        primaryCta={{ href: '/book', label: 'Book a Driver Now' }}
        secondaryCta={{ href: '/pricing', label: 'Compare pricing' }}
      />

      <Section>
        <div className="grid gap-5 md:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </Section>

      <Section className="bg-slate-50">
        <SectionHeading
          eyebrow="Side by side"
          title="Which service fits your situation?"
          description="A quick comparison if you are between two options."
        />
        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <caption className="sr-only">Comparison of CallTheDriver services</caption>
            <thead>
              <tr>
                <th scope="col" className="w-40 pb-4 pr-4 font-semibold text-ink-light">
                  &nbsp;
                </th>
                {services.map((service) => (
                  <th key={service.slug} scope="col" className="pb-4 pr-4 align-bottom">
                    <Link href={`/services/${service.slug}`} className="text-base font-semibold text-ink hover:text-brand-700">
                      {service.name}
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row) => (
                <tr key={row.label} className="border-t border-slate-200">
                  <th scope="row" className="py-4 pr-4 font-medium text-ink-muted">
                    {row.label}
                  </th>
                  {row.values.map((value, index) => (
                    <td key={`${row.label}-${index}`} className="py-4 pr-4 text-ink">
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Included in every booking"
          title="The parts we never charge extra for"
        />
        <ul className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2">
          {[
            'A background-verified driver with a valid commercial licence',
            'Driver details shared before pickup — name, photo, phone number',
            '24x7 support you can reach mid-trip',
            'Free cancellation up to 60 minutes before pickup',
            'Free driver reassignment if you are not comfortable',
            'GST invoice on request for every booking',
          ].map((item) => (
            <li key={item} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4">
              <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <span className="text-sm text-ink-muted">{item}</span>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBanner />
    </>
  );
}
