import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileCtaBar } from '@/components/layout/MobileCtaBar';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';
import { JsonLd } from '@/components/seo/JsonLd';
import { localBusinessSchema, organizationSchema, websiteSchema } from '@/lib/schema';
import { siteConfig } from '@/lib/site';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Book a Verified Driver in Hyderabad`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.builtBy.name, url: siteConfig.builtBy.url }],
  creator: siteConfig.builtBy.name,
  publisher: siteConfig.legalName,
  keywords: [
    'driver on call Hyderabad',
    'hire a driver Hyderabad',
    'call the driver',
    'outstation driver Hyderabad',
    'monthly driver Hyderabad',
    'acting driver Hyderabad',
    'instant driver booking',
  ],
  formatDetection: { telephone: true, address: true, email: true },
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    url: siteConfig.url,
    title: `${siteConfig.name} — Book a Verified Driver in Hyderabad`,
    description: siteConfig.description,
    images: [
      {
        url: new URL('/opengraph-image', siteConfig.url).toString(),
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — book a verified driver in Hyderabad`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: siteConfig.twitterHandle,
    images: [new URL('/opengraph-image', siteConfig.url).toString()],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
};

export const viewport: Viewport = {
  themeColor: '#1f47d6',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={inter.variable}>
      <body className="flex min-h-screen flex-col">
        <JsonLd id="org-schema" data={[organizationSchema(), websiteSchema(), localBusinessSchema()]} />

        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>

        <Header />
        <main id="main" className="flex-1 pb-20 lg:pb-0">
          {children}
        </main>
        <Footer />
        <MobileCtaBar />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
