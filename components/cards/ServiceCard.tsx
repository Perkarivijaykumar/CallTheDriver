import Link from 'next/link';
import { Icon } from '@/components/ui/Icon';
import type { Service } from '@/lib/services';
import { cn } from '@/lib/utils';

export function ServiceCard({ service, className }: { service: Service; className?: string }) {
  return (
    <article
      className={cn(
        'group relative flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lift',
        className,
      )}
    >
      <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600">
        <Icon name={service.icon} className="h-6 w-6" />
      </span>

      <h3 className="mt-5 text-xl font-semibold text-ink">
        <Link href={`/services/${service.slug}`} className="after:absolute after:inset-0">
          {service.name}
        </Link>
      </h3>
      <p className="mt-2 text-sm font-medium text-brand-700">{service.tagline}</p>
      <p className="mt-3 flex-1 text-pretty text-sm leading-relaxed text-ink-muted">
        {service.description}
      </p>

      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
        <p className="text-sm text-ink-light">
          From <span className="text-lg font-semibold text-ink">₹{service.priceFrom}</span>
          <span className="ml-1 text-xs">/ {service.priceUnit}</span>
        </p>
        <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 transition-transform group-hover:translate-x-0.5">
          Details
          <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4 fill-current">
            <path d="M10.5 3.5a1 1 0 0 0-1.4 1.4L12.7 8.5H3a1 1 0 1 0 0 2h9.7l-3.6 3.6a1 1 0 0 0 1.4 1.4l5.3-5.3a1 1 0 0 0 0-1.4l-5.3-5.3Z" />
          </svg>
        </span>
      </div>
    </article>
  );
}
