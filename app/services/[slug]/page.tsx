import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { PageHero } from '@/components/sections/PageHero';
import { CtaBanner } from '@/components/sections/CtaBanner';
import { FaqSection } from '@/components/sections/FaqSection';
import { Section, SectionHeading } from '@/components/ui/Section';
import { StepCard } from '@/components/cards/StepCard';
import { Icon } from '@/components/ui/Icon';
import { JsonLd } from '@/components/seo/JsonLd';
import { buildMetadata } from '@/lib/seo';
import { serviceSchema } from '@/lib/schema';
import { getService, services } from '@/lib/services';
import { locations } from '@/lib/locations';
import { siteConfig } from '@/lib/site';

type Params = { params: { slug: string } };

/** Pre-renders /services/instant-ride, /services/outstation and /services/hourly-monthly. */
export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const service = getService(params.slug);
  if (!service) return buildMetadata({ title: 'Service not found', description: '', noIndex: true });

  return buildMetadata({
    title: `${service.name} in Hyderabad`,
    description: service.description,
    path: `/services/${service.slug}`,
    keywords: [`${service.name} Hyderabad`, service.serviceType, 'hire a driver Hyderabad'],
  });
}

export default function ServicePage({ params }: Params) {
  const service = getService(params.slug);
  if (!service) notFound();

  const otherServices = services.filter((item) => item.slug !== service.slug);

  return (
    <>
      <JsonLd
        id={`service-${service.slug}`}
        data={serviceSchema({
          name: service.name,
          description: service.description,
          path: `/services/${service.slug}`,
          serviceType: service.serviceType,
          offers: [{ price: service.priceFrom.replace(/,/g, ''), unit: service.priceUnit }],
        })}
      />

      <PageHero
        eyebrow={service.serviceType}
        title={`${service.name} in Hyderabad`}
        description={service.description}
        trail={[
          { name: 'Services', path: '/services' },
          { name: service.name, path: `/services/${service.slug}` },
        ]}
        primaryCta={{ href: `/book?service=${service.slug}`, label: `Book ${service.shortName}` }}
        secondaryCta={{ href: `tel:${siteConfig.phoneHref}`, label: `Call ${siteConfig.phone}` }}
      >
        <p className="mt-6 inline-flex items-baseline gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3">
          <span className="text-sm text-ink-light">Starting at</span>
          <span className="text-2xl font-bold text-ink">₹{service.priceFrom}</span>
          <span className="text-sm text-ink-light">/ {service.priceUnit}</span>
        </p>
      </PageHero>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.15fr_.85fr]">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Why book this"
              title={service.tagline}
              className="max-w-none"
            />
            <ul className="mt-6 space-y-3.5">
              {service.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3">
                  <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <span className="text-ink-muted">{highlight}</span>
                </li>
              ))}
            </ul>

            <h3 className="mt-10 text-xl font-semibold text-ink">Best suited for</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {service.bestFor.map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-ink-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <aside className="h-fit rounded-2xl border border-slate-200 bg-slate-50 p-6 lg:sticky lg:top-24">
            <h3 className="text-lg font-semibold text-ink">What the price includes</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {service.inclusions.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span className="text-ink-muted">{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-slate-200 pt-4 text-xs leading-relaxed text-ink-light">
              Fuel, tolls, parking and permits are paid by the customer. Rates exclude 18% GST. See
              the{' '}
              <Link href="/pricing" className="font-medium text-brand-600 hover:underline">
                full rate card
              </Link>
              .
            </p>
          </aside>
        </div>
      </Section>

      <Section className="bg-slate-50">
        <SectionHeading
          eyebrow="The process"
          title={`Booking ${service.shortName.toLowerCase()} works like this`}
        />
        <ol className="mt-12 grid gap-5 sm:grid-cols-3">
          {service.howItWorks.map((step, index) => (
            <StepCard key={step.title} step={index + 1} title={step.title} body={step.body} />
          ))}
        </ol>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Coverage"
          title={`${service.name} across Hyderabad`}
          description="Pick your area to see local arrival times and popular routes."
        />
        <ul className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-3">
          {locations.map((location) => (
            <li key={location.slug}>
              <Link
                href={`/locations/${location.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-ink-muted transition-colors hover:border-brand-300 hover:text-brand-700"
              >
                <Icon name="pin" className="h-3.5 w-3.5" />
                {location.name}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <FaqSection
        faqs={service.faqs}
        title={`${service.name} — questions we get asked`}
        className="bg-slate-50"
      />

      <Section className="border-t border-slate-200 py-10">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-muted">
          Looking for something else?
        </h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {otherServices.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/services/${item.slug}`}
                className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-brand-300"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600">
                  <Icon name={item.icon} className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-semibold text-ink">{item.name}</span>
                  <span className="block text-sm text-ink-light">{item.tagline}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBanner
        title={`Ready to book ${service.shortName.toLowerCase()}?`}
        primaryHref={`/book?service=${service.slug}`}
      />
    </>
  );
}
