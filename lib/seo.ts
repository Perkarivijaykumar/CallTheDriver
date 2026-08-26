import type { Metadata } from 'next';
import { siteConfig } from './site';

type SeoInput = {
  title: string;
  description: string;
  /** Path with leading slash, e.g. "/services/outstation". Omit for the homepage. */
  path?: string;
  keywords?: string[];
  /** Set true on thin/utility pages you do not want indexed. */
  noIndex?: boolean;
  ogImage?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
};

/**
 * Builds a complete Metadata object (canonical + Open Graph + Twitter card)
 * so every page ships consistent tags without repeating boilerplate.
 */
export function buildMetadata({
  title,
  description,
  path = '/',
  keywords,
  noIndex = false,
  ogImage,
  type = 'website',
  publishedTime,
}: SeoInput): Metadata {
  const url = new URL(path, siteConfig.url).toString();
  const fullTitle = path === '/' ? title : `${title} | ${siteConfig.name}`;
  // Absolute, so social crawlers never receive a localhost URL from a dev build.
  const image = new URL(ogImage ?? '/opengraph-image', siteConfig.url).toString();

  return {
    title: fullTitle,
    description,
    keywords,
    alternates: { canonical: url },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    openGraph: {
      type,
      url,
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      locale: siteConfig.locale,
      images: [{ url: image, width: 1200, height: 630, alt: fullTitle }],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      site: siteConfig.twitterHandle,
      creator: siteConfig.twitterHandle,
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
