import Link from 'next/link';
import { MDXRemote } from 'next-mdx-remote/rsc';
import type { MDXComponents } from 'mdx/types';
import { CtaButton } from '@/components/ui/CtaButton';

/** Shared MDX element mapping so posts inherit site styling automatically. */
const components: MDXComponents = {
  a: ({ href = '', children, ...rest }) => {
    const isInternal = href.startsWith('/');
    if (isInternal) {
      return (
        <Link href={href} {...rest}>
          {children}
        </Link>
      );
    }
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    );
  },
  // Post titles come from frontmatter, so an in-body h1 becomes an h2.
  h1: ({ children }) => <h2>{children}</h2>,
  // Authors can drop <CallToAction /> anywhere in a post.
  CallToAction: ({ label = 'Book a Driver Now', href = '/book' }: { label?: string; href?: string }) => (
    <span className="mt-8 flex justify-center">
      <CtaButton href={href} size="lg">
        {label}
      </CtaButton>
    </span>
  ),
};

export function MdxContent({ source }: { source: string }) {
  return (
    <div className="prose-ctd">
      <MDXRemote source={source} components={components} />
    </div>
  );
}
