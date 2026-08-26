import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { CtaButton } from '@/components/ui/CtaButton';

export default function NotFound() {
  return (
    <Container className="py-24 text-center sm:py-32">
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-600">404</p>
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        This page took a wrong turn
      </h1>
      <p className="mx-auto mt-4 max-w-md text-ink-muted">
        The page you were looking for does not exist or has moved. Let us get you back on the road.
      </p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <CtaButton href="/book" size="lg">
          Book a Driver Now
        </CtaButton>
        <CtaButton href="/" variant="outline" size="lg">
          Back to home
        </CtaButton>
      </div>
      <p className="mt-8 text-sm text-ink-light">
        Or browse our{' '}
        <Link href="/services" className="font-semibold text-brand-600 hover:underline">
          services
        </Link>
        ,{' '}
        <Link href="/pricing" className="font-semibold text-brand-600 hover:underline">
          pricing
        </Link>{' '}
        and{' '}
        <Link href="/faq" className="font-semibold text-brand-600 hover:underline">
          FAQ
        </Link>
        .
      </p>
    </Container>
  );
}
