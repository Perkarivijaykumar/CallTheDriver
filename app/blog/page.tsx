import type { Metadata } from 'next';
import Link from 'next/link';

import { PageHero } from '@/components/sections/PageHero';
import { CtaBanner } from '@/components/sections/CtaBanner';
import { Section } from '@/components/ui/Section';
import { Badge } from '@/components/ui/Badge';
import { buildMetadata } from '@/lib/seo';
import { formatDate, getAllPosts } from '@/lib/blog';

export const metadata: Metadata = buildMetadata({
  title: 'Blog',
  description:
    'Route guides, driver hire cost breakdowns and practical advice for car owners in Hyderabad — from the CallTheDriver team.',
  path: '/blog',
  keywords: ['Hyderabad driving guide', 'driver hire tips', 'outstation trip planning'],
});

export default function BlogIndexPage() {
  const posts = getAllPosts();
  const [featured, ...rest] = posts;

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Driving in Hyderabad, explained"
        description="Practical guides for people who own a car in this city — what routes actually cost, when to hire a driver, and how to plan a trip that does not fall apart."
        trail={[{ name: 'Blog', path: '/blog' }]}
      />

      <Section>
        {posts.length === 0 ? (
          <p className="text-center text-ink-muted">
            No posts yet. Add an <code className="font-mono">.mdx</code> file to{' '}
            <code className="font-mono">content/blog/</code> and it will appear here.
          </p>
        ) : (
          <>
            <article className="relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-brand-50 to-white p-8 shadow-card sm:p-10">
              <Badge tone="accent">Latest</Badge>
              <h2 className="mt-4 max-w-2xl text-balance text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                <Link href={`/blog/${featured.slug}`} className="after:absolute after:inset-0">
                  {featured.title}
                </Link>
              </h2>
              <p className="mt-3 max-w-2xl text-pretty text-ink-muted">{featured.description}</p>
              <p className="mt-5 text-sm text-ink-light">
                <time dateTime={featured.publishedAt}>{formatDate(featured.publishedAt)}</time> ·{' '}
                {featured.readingTime} · {featured.category}
              </p>
            </article>

            {rest.length ? (
              <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {rest.map((post) => (
                  <article
                    key={post.slug}
                    className="group relative flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-lift"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">
                      {post.category}
                    </p>
                    <h2 className="mt-2 text-lg font-semibold text-ink">
                      <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
                        {post.title}
                      </Link>
                    </h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                      {post.description}
                    </p>
                    <p className="mt-4 text-xs text-ink-light">
                      <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time> ·{' '}
                      {post.readingTime}
                    </p>
                  </article>
                ))}
              </div>
            ) : null}
          </>
        )}
      </Section>

      <CtaBanner />
    </>
  );
}
