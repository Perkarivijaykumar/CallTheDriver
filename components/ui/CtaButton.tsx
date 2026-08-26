import Link from 'next/link';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'outline-inverse';
type Size = 'sm' | 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-not-allowed disabled:opacity-60';

const variants: Record<Variant, string> = {
  primary: 'bg-accent-500 text-white shadow-lift hover:bg-accent-600 active:scale-[.98]',
  secondary: 'bg-brand-600 text-white shadow-card hover:bg-brand-700 active:scale-[.98]',
  outline: 'border border-brand-200 bg-white text-brand-700 hover:border-brand-400 hover:bg-brand-50',
  'outline-inverse': 'border border-white/30 bg-transparent text-white hover:border-white hover:bg-white/10 hover:text-white',
  ghost: 'text-brand-700 hover:bg-brand-50',
};

const sizes: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm sm:text-base',
  lg: 'px-7 py-3.5 text-base sm:text-lg',
};

type CtaButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
  onClick?: () => void;
  /** Announce context to screen readers when the visible label is short. */
  ariaLabel?: string;
};

/**
 * The one CTA component used sitewide. Renders a Link when href is present,
 * a plain <a> for tel:/mailto:, and a <button> otherwise.
 */
export function CtaButton({
  children,
  href,
  variant = 'primary',
  size = 'md',
  className,
  type = 'button',
  disabled,
  onClick,
  ariaLabel,
}: CtaButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if (href) {
    const isExternal = /^(https?:|tel:|mailto:)/.test(href);
    if (isExternal) {
      return (
        <a
          href={href}
          className={classes}
          aria-label={ariaLabel}
          {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} disabled={disabled} onClick={onClick} aria-label={ariaLabel}>
      {children}
    </button>
  );
}

/** The site-wide primary conversion action. Kept in one place so copy stays consistent. */
export function BookDriverButton({
  size = 'lg',
  className,
  label = 'Book a Driver Now',
}: {
  size?: Size;
  className?: string;
  label?: string;
}) {
  return (
    <CtaButton href="/book" size={size} variant="primary" className={className}>
      {label}
      <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4 fill-current">
        <path d="M10.5 3.5a1 1 0 0 0-1.4 1.4L12.7 8.5H3a1 1 0 1 0 0 2h9.7l-3.6 3.6a1 1 0 0 0 1.4 1.4l5.3-5.3a1 1 0 0 0 0-1.4l-5.3-5.3Z" />
      </svg>
    </CtaButton>
  );
}
