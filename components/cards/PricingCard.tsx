import { CtaButton } from '@/components/ui/CtaButton';
import { Icon } from '@/components/ui/Icon';
import type { PricingPlan } from '@/lib/pricing';
import { cn } from '@/lib/utils';

export function PricingCard({ plan }: { plan: PricingPlan }) {
  return (
    <article
      className={cn(
        'relative flex h-full flex-col rounded-2xl border bg-white p-6 shadow-card sm:p-7',
        plan.featured ? 'border-brand-600 ring-1 ring-brand-600' : 'border-slate-200',
      )}
    >
      {plan.featured ? (
        <span className="absolute -top-3 left-6 rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold text-white">
          Most booked
        </span>
      ) : null}

      <h3 className="text-lg font-semibold text-ink">{plan.name}</h3>
      <p className="mt-1.5 text-sm text-ink-muted">{plan.summary}</p>

      <p className="mt-5 flex items-baseline gap-1.5">
        <span className="text-3xl font-bold tracking-tight text-ink">{plan.price}</span>
        <span className="text-sm text-ink-light">/ {plan.unit}</span>
      </p>

      <ul className="mt-6 space-y-2.5 text-sm">
        {plan.features.map((feature) => (
          <li key={feature} className="flex gap-2.5">
            <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            <span className="text-ink-muted">{feature}</span>
          </li>
        ))}
      </ul>

      <dl className="mt-6 space-y-2 rounded-xl bg-slate-50 p-4 text-sm">
        {plan.extras.map((extra) => (
          <div key={extra.label} className="flex items-baseline justify-between gap-3">
            <dt className="text-ink-light">{extra.label}</dt>
            <dd className="shrink-0 font-semibold text-ink">{extra.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 flex flex-col gap-2 pt-2">
        <CtaButton
          href={`/book?service=${plan.serviceSlug}`}
          variant={plan.featured ? 'primary' : 'secondary'}
          size="md"
        >
          Book {plan.name}
        </CtaButton>
        <CtaButton href={`/services/${plan.serviceSlug}`} variant="ghost" size="sm">
          What is included
        </CtaButton>
      </div>
    </article>
  );
}
