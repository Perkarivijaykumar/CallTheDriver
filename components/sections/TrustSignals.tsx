import { Section, SectionHeading } from '@/components/ui/Section';
import { Icon, type IconName } from '@/components/ui/Icon';
import { siteConfig } from '@/lib/site';

const pillars: { icon: IconName; title: string; body: string }[] = [
  {
    icon: 'badge-check',
    title: 'Every driver is verified',
    body: 'Licence validation, police background check, address proof and a practical driving assessment — before a driver takes a single booking.',
  },
  {
    icon: 'shield',
    title: 'Your car stays yours',
    body: 'You travel in your own vehicle with your own insurance in force. Our drivers carry statutory cover on top.',
  },
  {
    icon: 'rupee',
    title: 'Published rates, no surge',
    body: 'The price you see before confirming is the price you pay. Late-night allowances are disclosed upfront, never added afterwards.',
  },
  {
    icon: 'support',
    title: 'Support that answers',
    body: `A real person on the line ${siteConfig.supportHours}, plus in-trip escalation if anything feels off.`,
  },
];

const stats = [
  { value: siteConfig.stats.rides, label: 'Rides completed' },
  { value: siteConfig.stats.drivers, label: 'Verified drivers' },
  { value: `${siteConfig.stats.rating} / 5`, label: 'Average rating' },
  { value: siteConfig.stats.avgArrival, label: 'Median arrival time' },
];

export function TrustSignals() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Why people trust us"
        title="Handing over your car keys is a big ask. We take it seriously."
        description="CallTheDriver was built for people who love their car and would rather not drive it right now — so verification, pricing and support are the product, not the afterthought."
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {pillars.map((pillar) => (
          <article key={pillar.title} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-600">
              <Icon name={pillar.icon} className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-lg font-semibold text-ink">{pillar.title}</h3>
              <p className="mt-1.5 text-pretty text-sm leading-relaxed text-ink-muted">{pillar.body}</p>
            </div>
          </article>
        ))}
      </div>

      <dl className="mt-10 grid grid-cols-2 gap-4 rounded-2xl bg-brand-950 p-6 text-center sm:p-8 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label}>
            <dt className="order-2 mt-1 text-sm text-slate-400">{stat.label}</dt>
            <dd className="order-1 text-2xl font-bold text-white sm:text-3xl">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
