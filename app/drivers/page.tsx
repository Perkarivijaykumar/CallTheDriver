import type { Metadata } from 'next';

import { PageHero } from '@/components/sections/PageHero';
import { FaqSection } from '@/components/sections/FaqSection';
import { Section, SectionHeading } from '@/components/ui/Section';
import { StepCard } from '@/components/cards/StepCard';
import { Icon, type IconName } from '@/components/ui/Icon';
import { DriverSignupForm } from '@/components/forms/DriverSignupForm';
import { buildMetadata } from '@/lib/seo';
import { faqGroups } from '@/lib/faqs';

export const metadata: Metadata = buildMetadata({
  title: 'Drive With Us — Driver Jobs in Hyderabad',
  description:
    'Join CallTheDriver as a professional driver in Hyderabad. Steady bookings, weekly payouts, flexible shifts and no commission surprises. Apply in two minutes.',
  path: '/drivers',
  keywords: ['driver jobs Hyderabad', 'acting driver job', 'car driver vacancy Hyderabad'],
});

const benefits: { icon: IconName; title: string; body: string }[] = [
  {
    icon: 'rupee',
    title: 'Weekly, on-time payouts',
    body: 'Earnings settle to your bank account every week. No held payments, no unexplained deductions.',
  },
  {
    icon: 'calendar',
    title: 'Choose your shifts',
    body: 'Take on-demand bookings around your day, or commit to a monthly engagement with fixed hours.',
  },
  {
    icon: 'badge-check',
    title: 'Verified customers',
    body: 'Every booking comes from a registered customer with a confirmed phone number.',
  },
  {
    icon: 'support',
    title: 'Support that backs you',
    body: 'A dedicated driver helpline for disputes, delays or anything that goes wrong on a trip.',
  },
];

const requirements = [
  'A valid Indian driving licence, held for at least two years',
  'Comfortable with both manual and automatic transmissions',
  'Aadhaar and a permanent address in or around Hyderabad',
  'A smartphone with an active data connection',
  'Clean police background check',
  'Working knowledge of Telugu, Hindi or English',
];

const onboardingSteps = [
  { title: 'Apply online', body: 'Fill the form below with your licence and contact details. It takes two minutes.' },
  { title: 'Document verification', body: 'We validate your licence, ID and address. This usually takes two working days.' },
  { title: 'Driving assessment', body: 'A short road test at our Madhapur centre on both transmission types.' },
  { title: 'Start earning', body: 'Once cleared, you go live on the platform and start receiving bookings.' },
];

export default function DriversPage() {
  return (
    <>
      <PageHero
        eyebrow="Drive with us"
        title="Steady driving work in Hyderabad, on your terms"
        description="CallTheDriver connects verified drivers with customers who need a professional at the wheel of their own car. You pick the shifts, we handle the bookings, payments and support."
        trail={[{ name: 'Drive With Us', path: '/drivers' }]}
        primaryCta={{ href: '#apply', label: 'Apply to drive' }}
      />

      <Section>
        <SectionHeading
          eyebrow="Why drive with CallTheDriver"
          title="Predictable work, predictable pay"
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {benefits.map((benefit) => (
            <article key={benefit.title} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-50 text-accent-600">
                <Icon name={benefit.icon} className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-ink">{benefit.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{benefit.body}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section className="bg-slate-50">
        <SectionHeading eyebrow="Getting started" title="Four steps from application to first booking" />
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {onboardingSteps.map((step, index) => (
            <StepCard key={step.title} step={index + 1} title={step.title} body={step.body} />
          ))}
        </ol>
      </Section>

      <Section id="apply">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Requirements"
              title="What you need to join"
              className="max-w-none"
            />
            <ul className="mt-6 space-y-3">
              {requirements.map((requirement) => (
                <li key={requirement} className="flex gap-3">
                  <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <span className="text-ink-muted">{requirement}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-xl bg-slate-50 p-4 text-sm text-ink-light">
              Applying is free. We never charge drivers a registration, training or placement fee —
              if anyone asks you for one, report it to us immediately.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
            <h2 className="text-2xl font-semibold text-ink">Apply to drive</h2>
            <p className="mt-2 text-sm text-ink-muted">
              Our onboarding team calls every applicant within two working days.
            </p>
            <div className="mt-6">
              <DriverSignupForm />
            </div>
          </div>
        </div>
      </Section>

      <FaqSection faqs={faqGroups[4].items} title="Driver questions" className="bg-slate-50" />
    </>
  );
}
