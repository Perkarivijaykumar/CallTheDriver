import { cn } from '@/lib/utils';
import { Container } from './Container';

type SectionProps = {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  id?: string;
  /** Rendered as <section> by default; pass "div" inside an existing landmark. */
  as?: 'section' | 'div';
};

export function Section({
  children,
  className,
  containerClassName,
  id,
  as: Tag = 'section',
}: SectionProps) {
  return (
    <Tag id={id} className={cn('py-14 sm:py-20', className)}>
      <Container className={containerClassName}>{children}</Container>
    </Tag>
  );
}

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  /** Heading level — keeps the document outline correct per page. */
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  as: Tag = 'h2',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'max-w-2xl',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
        className,
      )}
    >
      {eyebrow ? (
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-brand-600">
          {eyebrow}
        </p>
      ) : null}
      <Tag
        className={cn(
          'text-balance font-semibold tracking-tight text-ink',
          Tag === 'h1' ? 'text-4xl sm:text-5xl' : 'text-3xl sm:text-4xl',
        )}
      >
        {title}
      </Tag>
      {description ? (
        <p className="mt-4 text-pretty text-base leading-relaxed text-ink-muted sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
