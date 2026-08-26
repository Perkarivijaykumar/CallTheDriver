import Link from 'next/link';
import { Accordion } from '@/components/ui/Accordion';
import { Section, SectionHeading } from '@/components/ui/Section';
import { JsonLd } from '@/components/seo/JsonLd';
import { faqSchema } from '@/lib/schema';
import type { Faq } from '@/lib/faqs';

export function FaqSection({
  faqs,
  title = 'Frequently asked questions',
  description,
  showAllLink = true,
  /** Set false when the page already emits FAQPage schema elsewhere. */
  withSchema = true,
  className,
}: {
  faqs: Faq[];
  title?: string;
  description?: string;
  showAllLink?: boolean;
  withSchema?: boolean;
  className?: string;
}) {
  return (
    <Section className={className}>
      {withSchema ? <JsonLd id="faq-schema" data={faqSchema(faqs)} /> : null}
      <SectionHeading eyebrow="Questions" title={title} description={description} />
      <div className="mx-auto mt-10 max-w-3xl">
        <Accordion items={faqs} defaultOpenFirst />
        {showAllLink ? (
          <p className="mt-6 text-center text-sm text-ink-muted">
            Still unsure?{' '}
            <Link href="/faq" className="font-semibold text-brand-600 hover:underline">
              Read the full FAQ
            </Link>{' '}
            or{' '}
            <Link href="/contact" className="font-semibold text-brand-600 hover:underline">
              talk to our team
            </Link>
            .
          </p>
        ) : null}
      </div>
    </Section>
  );
}
