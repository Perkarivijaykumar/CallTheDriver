import { cn } from '@/lib/utils';

/**
 * Native <details> accordion — fully server-rendered, so answers stay in the
 * HTML for crawlers and need no client JavaScript.
 */
export function Accordion({
  items,
  className,
  defaultOpenFirst = false,
}: {
  items: { question: string; answer: string }[];
  className?: string;
  defaultOpenFirst?: boolean;
}) {
  return (
    <div className={cn('divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white', className)}>
      {items.map((item, index) => (
        <details
          key={item.question}
          open={defaultOpenFirst && index === 0}
          className="group px-5 py-4 sm:px-6 sm:py-5 [&_summary::-webkit-details-marker]:hidden"
        >
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-left font-semibold text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-600">
            <span className="text-pretty">{item.question}</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              className="mt-1 h-4 w-4 shrink-0 fill-brand-600 transition-transform duration-200 group-open:rotate-45"
            >
              <path d="M9 3h2v6h6v2h-6v6H9v-6H3V9h6V3Z" />
            </svg>
          </summary>
          <p className="mt-3 max-w-3xl text-pretty leading-relaxed text-ink-muted">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
