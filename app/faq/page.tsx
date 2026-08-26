import type { Metadata } from 'next';
import Link from 'next/link';

import { PageHero } from '@/components/sections/PageHero';
import { CtaBanner } from '@/components/sections/CtaBanner';
import { Section } from '@/components/ui/Section';
import { Accordion } from '@/components/ui/Accordion';
import { JsonLd } from '@/components/seo/JsonLd';
import { buildMetadata } from '@/lib/seo';
import { faqSchema } from '@/lib/schema';
import { allFaqs, faqGroups } from '@/lib/faqs';

export const metadata: Metadata = buildMetadata({
  title: 'Frequently Asked Questions',
  description:
    'Answers about booking a driver in Hyderabad — pricing, driver verification, cancellations, insurance, monthly packages and driver applications.',
  path: '/faq',
  keywords: ['CallTheDriver FAQ', 'driver hire questions Hyderabad'],
});

const slugify = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export default function FaqPage() {
  return (
    <>
      <JsonLd id="faq-page-schema" data={faqSchema(allFaqs)} />

      <PageHero
        eyebrow="FAQ"
        title="Frequently asked questions"
        description="Everything people usually want to know before handing over their car keys. If your question is not here, our team is a call away."
        trail={[{ name: 'FAQ', path: '/faq' }]}
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[.28fr_.72fr]">
          <nav aria-label="FAQ categories" className="h-fit lg:sticky lg:top-24">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-light">
              Categories
            </h2>
            <ul className="mt-4 space-y-1">
              {faqGroups.map((group) => (
                <li key={group.category}>
                  <a
                    href={`#${slugify(group.category)}`}
                    className="block rounded-lg px-3 py-2 text-sm font-medium text-ink-muted transition-colors hover:bg-brand-50 hover:text-brand-700"
                  >
                    {group.category}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-12">
            {faqGroups.map((group) => (
              <section key={group.category} id={slugify(group.category)}>
                <h2 className="text-2xl font-semibold tracking-tight text-ink">{group.category}</h2>
                <Accordion items={group.items} className="mt-5" />
              </section>
            ))}

            <p className="rounded-2xl bg-slate-50 p-6 text-sm text-ink-muted">
              Still stuck? Read our{' '}
              <Link href="/terms" className="font-semibold text-brand-600 hover:underline">
                terms
              </Link>{' '}
              and{' '}
              <Link href="/refund-policy" className="font-semibold text-brand-600 hover:underline">
                refund policy
              </Link>
              , or{' '}
              <Link href="/contact" className="font-semibold text-brand-600 hover:underline">
                contact the team
              </Link>{' '}
              directly.
            </p>
          </div>
        </div>
      </Section>

      <CtaBanner />
    </>
  );
}
