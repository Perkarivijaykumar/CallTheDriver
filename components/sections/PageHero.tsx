import { Badge } from '@/components/ui/Badge';
import { Container } from '@/components/ui/Container';
import { CtaButton } from '@/components/ui/CtaButton';
import { Breadcrumbs, type Crumb } from '@/components/ui/Breadcrumbs';

/** Standard inner-page header: breadcrumb trail, H1, intro, optional CTAs. */
export function PageHero({
  eyebrow,
  title,
  description,
  trail,
  primaryCta,
  secondaryCta,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  trail?: Crumb[];
  primaryCta?: { href: string; label: string };
  secondaryCta?: { href: string; label: string };
  children?: React.ReactNode;
}) {
  return (
    <section className="border-b border-slate-200 bg-gradient-to-b from-brand-50 to-white">
      <Container className="py-10 sm:py-14 lg:py-16">
        {trail ? <Breadcrumbs trail={trail} /> : null}
        <div className="mt-5 max-w-3xl">
          {eyebrow ? <Badge tone="brand">{eyebrow}</Badge> : null}
          <h1 className="mt-4 text-balance text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          {description ? (
            <p className="mt-4 text-pretty text-lg leading-relaxed text-ink-muted">{description}</p>
          ) : null}
          {primaryCta || secondaryCta ? (
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              {primaryCta ? (
                <CtaButton href={primaryCta.href} size="lg">
                  {primaryCta.label}
                </CtaButton>
              ) : null}
              {secondaryCta ? (
                <CtaButton href={secondaryCta.href} variant="outline" size="lg">
                  {secondaryCta.label}
                </CtaButton>
              ) : null}
            </div>
          ) : null}
          {children}
        </div>
      </Container>
    </section>
  );
}
