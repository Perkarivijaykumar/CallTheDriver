import Link from 'next/link';
import { PageHero } from '@/components/sections/PageHero';
import { CtaBanner } from '@/components/sections/CtaBanner';
import { FaqSection } from '@/components/sections/FaqSection';
import { Section, SectionHeading } from '@/components/ui/Section';
import { ServiceCard } from '@/components/cards/ServiceCard';
import { Icon } from '@/components/ui/Icon';
import { JsonLd } from '@/components/seo/JsonLd';
import { serviceSchema } from '@/lib/schema';
import { services } from '@/lib/services';
import { locations, type Location } from '@/lib/locations';
import { siteConfig } from '@/lib/site';

/**
 * Reusable locality landing page. Add an entry to lib/locations.ts and a new
 * area page exists — no component changes needed.
 */
export function LocationPageTemplate({ location }: { location: Location }) {
  const others = locations.filter((item) => item.slug !== location.slug);

  const localFaqs = [
    {
      question: `How quickly can a driver reach me in ${location.name}?`,
      answer: `Median arrival across ${location.name} is ${location.avgArrival}, with around ${location.driversNearby} verified drivers operating in and around the area. Peak-hour and outer-lane pickups can take a little longer.`,
    },
    {
      question: `Do you cover the areas around ${location.name}?`,
      answer: `Yes — we serve ${location.neighbourhoods.slice(0, 5).join(', ')} and the surrounding localities, along with the rest of Hyderabad and Secunderabad.`,
    },
    {
      question: `Can I book an outstation driver from ${location.name}?`,
      answer: `Absolutely. Outstation drivers pick up from your address in ${location.name} and are available for both round trips and one-way journeys, with rates confirmed before departure.`,
    },
    {
      question: `Is pricing different in ${location.name}?`,
      answer:
        'No. Rates are the same across Hyderabad city limits, with no surge or area-based loading. A late-night allowance applies between 11 PM and 6 AM and is always shown before you confirm.',
    },
  ];

  return (
    <>
      <JsonLd
        id={`service-${location.slug}`}
        data={serviceSchema({
          name: `Driver hire in ${location.name}, Hyderabad`,
          description: location.intro,
          path: `/locations/${location.slug}`,
          serviceType: 'On-demand driver hire',
          areaServed: location.name,
        })}
      />

      <PageHero
        eyebrow={location.district}
        title={`Book a verified driver in ${location.name}`}
        description={location.intro}
        trail={[
          { name: 'Areas We Serve', path: '/locations' },
          { name: location.name, path: `/locations/${location.slug}` },
        ]}
        primaryCta={{ href: '/book', label: 'Book a Driver Now' }}
        secondaryCta={{ href: `tel:${siteConfig.phoneHref}`, label: `Call ${siteConfig.phone}` }}
      >
        <dl className="mt-8 grid grid-cols-2 gap-4 sm:max-w-md">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <dt className="text-xs uppercase tracking-wider text-ink-light">Median arrival</dt>
            <dd className="mt-1 text-2xl font-bold text-ink">{location.avgArrival}</dd>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <dt className="text-xs uppercase tracking-wider text-ink-light">Drivers nearby</dt>
            <dd className="mt-1 text-2xl font-bold text-ink">{location.driversNearby}</dd>
          </div>
        </dl>
      </PageHero>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_.8fr]">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Local coverage"
              title={`Neighbourhoods we cover around ${location.name}`}
              description={location.localAngle}
              className="max-w-none"
            />
            <ul className="mt-6 flex flex-wrap gap-2">
              {location.neighbourhoods.map((area) => (
                <li
                  key={area}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm text-ink-muted"
                >
                  <Icon name="pin" className="h-3.5 w-3.5 text-brand-500" />
                  {area}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-ink">
              <Icon name="route" className="h-5 w-5 text-brand-600" />
              Popular routes from {location.name}
            </h3>
            <ul className="mt-4 space-y-4">
              {location.popularRoutes.map((route) => (
                <li key={`${route.from}-${route.to}`} className="border-l-2 border-brand-200 pl-4">
                  <p className="font-semibold text-ink">
                    {route.from} → {route.to}
                  </p>
                  <p className="mt-0.5 text-sm text-ink-muted">{route.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section className="bg-slate-50">
        <SectionHeading
          eyebrow="Services"
          title={`What you can book in ${location.name}`}
          description="Every CallTheDriver service is available in this area, with the same published rates as the rest of Hyderabad."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </Section>

      <FaqSection
        faqs={localFaqs}
        title={`Driver hire in ${location.name} — common questions`}
        showAllLink
      />

      <Section className="border-t border-slate-200 py-10">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-muted">
          Other areas we serve
        </h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {others.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/locations/${item.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-ink-muted transition-colors hover:border-brand-300 hover:text-brand-700"
              >
                <Icon name="pin" className="h-3.5 w-3.5" />
                Drivers in {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBanner
        title={`Need a driver in ${location.name} right now?`}
        description={`Book in under a minute — a verified driver is typically ${location.avgArrival} away.`}
      />
    </>
  );
}
