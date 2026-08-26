import type { Metadata } from 'next';

import { PageHero } from '@/components/sections/PageHero';
import { CtaBanner } from '@/components/sections/CtaBanner';
import { Section, SectionHeading } from '@/components/ui/Section';
import { Icon, type IconName } from '@/components/ui/Icon';
import { buildMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'About Us',
  description:
    'CallTheDriver is a Hyderabad-born driver booking platform built by Vision Thoughts. Learn why we started, how we verify drivers, and what we are building next.',
  path: '/about',
  keywords: ['about CallTheDriver', 'Vision Thoughts Hyderabad', 'driver booking company'],
});

const values: { icon: IconName; title: string; body: string }[] = [
  {
    icon: 'shield',
    title: 'Safety is the product',
    body: 'Verification is not a checkbox we tick at signup. Licences, backgrounds and ratings are re-checked on a rolling basis.',
  },
  {
    icon: 'rupee',
    title: 'Price you can predict',
    body: 'No surge multipliers, no dynamic pricing engine quietly working against you. Published rates, disclosed allowances.',
  },
  {
    icon: 'steering',
    title: 'Drivers are colleagues',
    body: 'Fair weekly payouts, no registration fees, and a helpline that takes their side when a booking goes wrong.',
  },
  {
    icon: 'pin',
    title: 'Built for Hyderabad first',
    body: 'We know the ORR at 6 PM and the KPHB flyover on a Monday. Depth in one city beats a thin presence in twenty.',
  },
];

const milestones = [
  { year: '2024', title: 'The idea', body: 'A Vision Thoughts team member kept hiring unvetted drivers off WhatsApp groups for airport runs. There had to be a better way.' },
  { year: '2025', title: 'Pilot in Madhapur', body: 'A small verified driver pool serving Hitech City and Gachibowli, run manually to learn what customers actually need.' },
  { year: '2026', title: 'CallTheDriver launches', body: 'Instant rides, outstation trips and monthly packages across Hyderabad, with published rates and 24x7 support.' },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="We built the driver service we could not find"
        description="CallTheDriver started because hiring someone to drive your own car in Hyderabad meant WhatsApp groups, unverified strangers and prices invented on the spot. We thought that deserved a proper platform."
        trail={[{ name: 'About Us', path: '/about' }]}
        primaryCta={{ href: '/book', label: 'Book a Driver Now' }}
        secondaryCta={{ href: '/contact', label: 'Talk to us' }}
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Our story"
              title="A Hyderabad problem, solved in Hyderabad"
              className="max-w-none"
            />
            <div className="prose-ctd mt-6">
              <p>
                Owning a car in Hyderabad is easy. Driving it is the hard part — the ORR at peak
                hour, a 5 AM airport run, a wedding across town where nobody wants to be the one
                staying sober. The usual answer was a phone number passed around a colony WhatsApp
                group, with no verification and no accountability.
              </p>
              <p>
                CallTheDriver replaces that with something you can actually rely on: professional
                drivers who have cleared a licence check, a police background check and a practical
                driving assessment, dispatched on demand at rates published in advance.
              </p>
              <p>
                We are deliberately narrow. One city, three services, done properly — rather than a
                dozen cities done thinly. Everything we ship is tested on Hyderabad roads first.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-ink">Where we are today</h3>
            <dl className="mt-6 grid grid-cols-2 gap-6">
              {[
                { label: 'Verified drivers', value: siteConfig.stats.drivers },
                { label: 'Rides completed', value: siteConfig.stats.rides },
                { label: 'Average rating', value: `${siteConfig.stats.rating} / 5` },
                { label: 'Median arrival', value: siteConfig.stats.avgArrival },
              ].map((stat) => (
                <div key={stat.label}>
                  <dd className="text-3xl font-bold text-ink">{stat.value}</dd>
                  <dt className="mt-1 text-sm text-ink-light">{stat.label}</dt>
                </div>
              ))}
            </dl>
            <p className="mt-6 border-t border-slate-200 pt-5 text-sm text-ink-muted">
              Operating across Hyderabad and Secunderabad, {siteConfig.supportHours.toLowerCase()}.
            </p>
          </div>
        </div>
      </Section>

      <Section className="bg-slate-50">
        <SectionHeading eyebrow="What we stand for" title="Four things we refuse to compromise on" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {values.map((value) => (
            <article key={value.title} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-6">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <Icon name={value.icon} className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-ink">{value.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{value.body}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Timeline" title="How we got here" />
        <ol className="mx-auto mt-12 max-w-2xl space-y-8 border-l-2 border-slate-200 pl-8">
          {milestones.map((milestone) => (
            <li key={milestone.year} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[41px] top-1 grid h-5 w-5 place-items-center rounded-full border-4 border-white bg-brand-600"
              />
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
                {milestone.year}
              </p>
              <h3 className="mt-1 text-lg font-semibold text-ink">{milestone.title}</h3>
              <p className="mt-1.5 text-ink-muted">{milestone.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section className="bg-slate-50">
        <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <h2 className="text-2xl font-semibold text-ink">Built by {siteConfig.builtBy.name}</h2>
          <p className="mx-auto mt-3 max-w-xl text-ink-muted">
            CallTheDriver is a product of {siteConfig.builtBy.name} — {siteConfig.builtBy.blurb} The
            same team designs, builds and operates the platform end to end.
          </p>
          <a
            href={siteConfig.builtBy.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-600 hover:underline"
          >
            Visit {siteConfig.builtBy.name}
            <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4 fill-current">
              <path d="M11 3h6v6h-2V6.4l-7.3 7.3-1.4-1.4L13.6 5H11V3ZM5 5h3v2H5v8h8v-3h2v5H3V5h2Z" />
            </svg>
          </a>
        </div>
      </Section>

      <CtaBanner />
    </>
  );
}
