import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { Container } from '@/components/ui/Container';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { CtaBanner } from '@/components/sections/CtaBanner';
import { MdxContent } from '@/components/blog/MdxContent';
import { JsonLd } from '@/components/seo/JsonLd';
import { buildMetadata } from '@/lib/seo';
import { articleSchema } from '@/lib/schema';
import { formatDate, getAllPosts, getPost } from '@/lib/blog';

type Params = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const post = getPost(params.slug);
  if (!post) return buildMetadata({ title: 'Post not found', description: '', noIndex: true });

  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: 'article',
    publishedTime: post.publishedAt,
    ogImage: post.ogImage,
  });
}

export default function BlogPostPage({ params }: Params) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const related = getAllPosts()
    .filter((item) => item.slug !== post.slug)
    .slice(0, 2);

  return (
    <>
      <JsonLd
        id="article-schema"
        data={articleSchema({
          title: post.title,
          description: post.description,
          path: `/blog/${post.slug}`,
          publishedAt: post.publishedAt,
          author: post.author,
        })}
      />

      <article className="py-10 sm:py-14">
        <Container className="max-w-3xl">
          <Breadcrumbs
            trail={[
              { name: 'Blog', path: '/blog' },
              { name: post.title, path: `/blog/${post.slug}` },
            ]}
          />

          <header className="mt-6 border-b border-slate-200 pb-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
              {post.category}
            </p>
            <h1 className="mt-3 text-balance text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              {post.title}
            </h1>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-ink-muted">
              {post.description}
            </p>
            <p className="mt-5 text-sm text-ink-light">
              By {post.author} ·{' '}
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time> ·{' '}
              {post.readingTime}
            </p>
          </header>

          <div className="mt-8">
            <MdxContent source={post.content} />
          </div>

          {related.length ? (
            <aside className="mt-14 border-t border-slate-200 pt-8">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-muted">
                Keep reading
              </h2>
              <ul className="mt-4 space-y-3">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/blog/${item.slug}`}
                      className="block rounded-xl border border-slate-200 p-4 transition-colors hover:border-brand-300"
                    >
                      <span className="block font-semibold text-ink">{item.title}</span>
                      <span className="mt-1 block text-sm text-ink-light">{item.description}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          ) : null}
        </Container>
      </article>

      <CtaBanner />
    </>
  );
}
