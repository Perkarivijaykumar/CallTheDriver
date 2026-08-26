import { Container } from '@/components/ui/Container';
import { CtaButton } from '@/components/ui/CtaButton';
import { Icon } from '@/components/ui/Icon';
import { siteConfig } from '@/lib/site';

export function CtaBanner({
  title = 'Need a driver right now?',
  description = 'Book in under a minute and a verified professional will be on the way to your car.',
  primaryLabel = 'Book a Driver Now',
  primaryHref = '/book',
}: {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
}) {
  return (
    <section className="py-14 sm:py-20">
      <Container>
        <div className="relative overflow-hidden rounded-2xl bg-brand-600 px-6 py-12 text-center sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl"
          />
          <div className="relative">
            <h2 className="text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-brand-100">{description}</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <CtaButton href={primaryHref} size="lg">
                {primaryLabel}
              </CtaButton>
              <CtaButton
                href={`tel:${siteConfig.phoneHref}`}
                variant="outline-inverse"
                size="lg"
              >
                <Icon name="phone" className="h-4 w-4" />
                {siteConfig.phone}
              </CtaButton>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
