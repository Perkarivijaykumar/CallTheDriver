import type { Metadata } from 'next';
import Link from 'next/link';

import { Hero } from '@/components/sections/Hero';
import { ServicesGrid } from '@/components/sections/ServicesGrid';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { TrustSignals } from '@/components/sections/TrustSignals';
import { Testimonials } from '@/components/sections/Testimonials';
import { ServiceAreas } from '@/components/sections/ServiceAreas';
import { FaqSection } from '@/components/sections/FaqSection';
import { CtaBanner } from '@/components/sections/CtaBanner';
import { Section, SectionHeading } from '@/components/ui/Section';
import { buildMetadata } from '@/lib/seo';
import { allFaqs } from '@/lib/faqs';
import { getAllPosts, formatDate } from '@/lib/blog';

export const metadata: Metadata = buildMetadata({
  title: 'CallTheDriver — Book a Verified Driver in Hyderabad in Minutes',
  description:
    'Hire a background-verified professional driver for your own car in Hyderabad. Instant city rides, outstation trips, and hourly or monthly drivers. Published rates, no surge pricing.',
  path: '/',
  keywords: [
    'call the driver Hyderabad',
    'book a driver Hyderabad',
    'acting driver near me',
    'driver on demand Hyderabad',
  ],
});

export default function HomePage() {
  const posts = getAllPosts().slice(0, 3);
  const homeFaqs = allFaqs.slice(0, 6);

  return (
    <>
      <Hero />
      <ServicesGrid />
      <HowItWorks />
      <TrustSignals />
      <Testimonials />
      <ServiceAreas />

      {posts.length ? (
        <Section className="bg-slate-50">
          <SectionHeading
            eyebrow="From the blog"
            title="Driving in Hyderabad, explained"
            description="Route guides, cost breakdowns and practical advice for anyone who owns a car in the city."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="group relative flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-lift"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">
                  {post.category}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-ink">
                  <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">{post.description}</p>
                <p className="mt-4 text-xs text-ink-light">
                  <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time> ·{' '}
                  {post.readingTime}
                </p>
              </article>
            ))}
          </div>
        </Section>
      ) : null}

      <FaqSection
        faqs={homeFaqs}
        title="Questions people ask before their first booking"
        description="A quick primer on how CallTheDriver works, what it costs, and how we keep it safe."
      />

      <CtaBanner />
    </>
  );
}
