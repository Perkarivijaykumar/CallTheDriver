import { PageHero } from '@/components/sections/PageHero';
import { Section } from '@/components/ui/Section';
import type { Crumb } from '@/components/ui/Breadcrumbs';

/**
 * Shared shell for policy pages. Placeholder copy — have a lawyer review
 * before launch; these are drafts, not legal advice.
 */
export function LegalPage({
  title,
  description,
  updatedAt,
  trail,
  children,
}: {
  title: string;
  description: string;
  updatedAt: string;
  trail: Crumb[];
  children: React.ReactNode;
}) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} description={description} trail={trail} />
      <Section>
        <div className="mx-auto max-w-3xl">
          <p className="rounded-xl bg-slate-50 px-4 py-3 text-sm text-ink-light">
            Last updated: <time dateTime={updatedAt}>{updatedAt}</time>
          </p>
          <div className="prose-ctd mt-8">{children}</div>
        </div>
      </Section>
    </>
  );
}
