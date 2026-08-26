import type { Metadata } from 'next';
import Link from 'next/link';

import { PageHero } from '@/components/sections/PageHero';
import { CtaBanner } from '@/components/sections/CtaBanner';
import { FaqSection } from '@/components/sections/FaqSection';
import { Section, SectionHeading } from '@/components/ui/Section';
import { PricingCard } from '@/components/cards/PricingCard';
import { Icon } from '@/components/ui/Icon';
import { buildMetadata } from '@/lib/seo';
import { pricingNotes, pricingPlans } from '@/lib/pricing';
import { faqGroups } from '@/lib/faqs';

export const metadata: Metadata = buildMetadata({
  title: 'Pricing',
  description:
    'Transparent driver hire rates in Hyderabad. Instant city rides from ₹299, outstation drivers from ₹1,499 per day, and monthly driver packages from ₹21,500. No surge pricing.',
  path: '/pricing',
  keywords: ['driver charges Hyderabad', 'outstation driver rate', 'monthly driver salary Hyderabad'],
});

const surcharges = [
  { label: 'Late night (11 PM – 6 AM)', value: '₹150 flat', note: 'Applies to instant city rides only.' },
  { label: 'Waiting beyond 30 minutes', value: '₹80 per 30 min', note: 'Counted from your confirmed pickup time.' },
  { label: 'Outstation night halt', value: '₹400 per night', note: 'Covers driver stay and meals.' },
  { label: 'Late cancellation', value: '₹99', note: 'Within 60 minutes of pickup. Free before that.' },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Published rates. No surge, no haggling."
        description="What you see before confirming is what you pay. Every allowance and surcharge is listed here rather than sprung on you afterwards."
        trail={[{ name: 'Pricing', path: '/pricing' }]}
        primaryCta={{ href: '/book', label: 'Book a Driver Now' }}
        secondaryCta={{ href: '/contact', label: 'Get a corporate quote' }}
      />

      <Section>
        <div className="grid gap-6 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <PricingCard key={plan.id} plan={plan} />
          ))}
        </div>

        <ul className="mx-auto mt-10 max-w-3xl space-y-2 rounded-2xl bg-slate-50 p-6 text-sm text-ink-muted">
          {pricingNotes.map((note) => (
            <li key={note} className="flex gap-2.5">
              <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
              {note}
            </li>
          ))}
        </ul>
      </Section>

      <Section className="bg-slate-50">
        <SectionHeading
          eyebrow="Add-ons and allowances"
          title="The only things that change your final bill"
          description="Each of these is shown to you before the booking is confirmed."
        />
        <div className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <caption className="sr-only">Surcharges and allowances</caption>
            <thead className="bg-slate-50">
              <tr>
                <th scope="col" className="px-5 py-3 font-semibold text-ink">
                  Charge
                </th>
                <th scope="col" className="px-5 py-3 font-semibold text-ink">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody>
              {surcharges.map((item) => (
                <tr key={item.label} className="border-t border-slate-200">
                  <td className="px-5 py-4">
                    <span className="font-medium text-ink">{item.label}</span>
                    <span className="mt-0.5 block text-xs text-ink-light">{item.note}</span>
                  </td>
                  <td className="px-5 py-4 font-semibold text-ink">{item.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mx-auto mt-6 max-w-3xl text-center text-sm text-ink-muted">
          Refunds and cancellations are covered in full on our{' '}
          <Link href="/refund-policy" className="font-semibold text-brand-600 hover:underline">
            refund and cancellation policy
          </Link>{' '}
          page.
        </p>
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl rounded-2xl border border-brand-200 bg-brand-50 p-8 text-center">
          <h2 className="text-2xl font-semibold text-ink">Booking for a company or a fleet?</h2>
          <p className="mx-auto mt-3 max-w-xl text-ink-muted">
            We run monthly driver programmes for offices across Hitech City, Gachibowli and the
            Financial District — with consolidated GST invoicing, attendance reports and a named
            account manager.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-brand-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-brand-700"
            >
              Request a corporate quote
            </Link>
          </div>
        </div>
      </Section>

      <FaqSection
        faqs={faqGroups[2].items}
        title="Pricing questions"
        className="bg-slate-50"
      />

      <CtaBanner />
    </>
  );
}
