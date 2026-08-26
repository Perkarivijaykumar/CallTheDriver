import type { Metadata } from 'next';

import { PageHero } from '@/components/sections/PageHero';
import { CtaBanner } from '@/components/sections/CtaBanner';
import { FaqSection } from '@/components/sections/FaqSection';
import { Section, SectionHeading } from '@/components/ui/Section';
import { StepCard } from '@/components/cards/StepCard';
import { Icon, type IconName } from '@/components/ui/Icon';
import { bookingSteps } from '@/components/sections/HowItWorks';
import { buildMetadata } from '@/lib/seo';
import { faqGroups } from '@/lib/faqs';

export const metadata: Metadata = buildMetadata({
  title: 'How It Works',
  description:
    'Booking a driver on CallTheDriver takes about 60 seconds. See how matching, verification, pricing and payment work — from request to handing over your keys.',
  path: '/how-it-works',
  keywords: ['how to hire a driver in Hyderabad', 'book acting driver process'],
});

const verificationSteps: { icon: IconName; title: string; body: string }[] = [
  {
    icon: 'badge-check',
    title: 'Licence and identity check',
    body: 'We validate the driving licence against RTO records and match it to a government ID before anything else.',
  },
  {
    icon: 'shield',
    title: 'Police background verification',
    body: 'Every applicant goes through a police check and address verification at their stated residence.',
  },
  {
    icon: 'steering',
    title: 'Practical driving assessment',
    body: 'A road test on both manual and automatic vehicles, scored on control, road sense and defensive habits.',
  },
  {
    icon: 'star',
    title: 'Continuous rating review',
    body: 'Ratings are reviewed weekly. Drivers who slip below our threshold are retrained or removed from the platform.',
  },
];

const paymentPoints = [
  'You see an estimate before you confirm — no fare reveals after the trip.',
  'Pay by UPI, card, net banking, or cash directly to the driver.',
  'Extra time beyond the booked slab is billed at a published per-hour rate.',
  'Monthly packages are invoiced with GST and settled at the start of each cycle.',
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title="From request to road in about 60 seconds"
        description="CallTheDriver is deliberately simple: you tell us what you need, we send a verified professional to drive your car, and you pay a rate you saw before confirming."
        trail={[{ name: 'How It Works', path: '/how-it-works' }]}
        primaryCta={{ href: '/book', label: 'Book a Driver Now' }}
        secondaryCta={{ href: '/pricing', label: 'See pricing' }}
      />

      <Section>
        <SectionHeading
          eyebrow="The booking flow"
          title="Four steps, no phone calls required"
          description="Every step happens on the site or in the app. Support is a tap away if you would rather talk to someone."
        />
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {bookingSteps.map((step, index) => (
            <StepCard key={step.title} step={index + 1} title={step.title} body={step.body} />
          ))}
        </ol>
      </Section>

      <Section className="bg-slate-50">
        <SectionHeading
          eyebrow="Driver verification"
          title="What a driver clears before their first booking"
          description="Four checks, all of them before a driver ever sees a customer request. No exceptions, no fast-tracking."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {verificationSteps.map((step) => (
            <article key={step.title} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-6">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <Icon name={step.icon} className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-ink">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{step.body}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Pricing and payment"
              title="You always know the number before you commit"
              description="Rates are published, not negotiated. There is no surge multiplier and no post-trip surprise."
              className="max-w-none"
            />
            <ul className="mt-6 space-y-3">
              {paymentPoints.map((point) => (
                <li key={point} className="flex gap-3">
                  <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <span className="text-ink-muted">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
            <h3 className="text-lg font-semibold text-ink">If something goes wrong</h3>
            <ol className="mt-5 space-y-5">
              {[
                {
                  title: 'Call support, any time during the trip',
                  body: 'A real person answers and can reach the driver directly.',
                },
                {
                  title: 'Driver reassignment at no cost',
                  body: 'Not comfortable with the assigned driver? Tell us before the trip starts and we swap them out free.',
                },
                {
                  title: 'Free cancellation up to 60 minutes before',
                  body: 'Plans change. Cancel in time and there is nothing to pay.',
                },
              ].map((item, index) => (
                <li key={item.title} className="flex gap-4">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-slate-100 text-sm font-bold text-ink-muted">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-ink">{item.title}</p>
                    <p className="mt-1 text-sm text-ink-muted">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      <FaqSection
        faqs={faqGroups[0].items}
        title="Questions about booking"
        description="The most common things people ask before their first ride."
        className="bg-slate-50"
      />

      <CtaBanner />
    </>
  );
}
