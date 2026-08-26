import { cn } from '@/lib/utils';

export function Badge({
  children,
  className,
  tone = 'brand',
}: {
  children: React.ReactNode;
  className?: string;
  tone?: 'brand' | 'accent' | 'neutral' | 'success';
}) {
  const tones = {
    brand: 'bg-brand-50 text-brand-700 ring-brand-100',
    accent: 'bg-accent-50 text-accent-700 ring-accent-100',
    neutral: 'bg-slate-100 text-ink-muted ring-slate-200',
    success: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
  } as const;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
