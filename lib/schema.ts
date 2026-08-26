import { siteConfig } from './site';

const abs = (path: string) => new URL(path, siteConfig.url).toString();

export const organizationSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': abs('/#organization'),
  name: siteConfig.name,
  url: siteConfig.url,
  logo: abs('/logo.png'),
  email: siteConfig.email,
  telephone: siteConfig.phone,
  sameAs: Object.values(siteConfig.social),
  founder: { '@type': 'Organization', name: siteConfig.builtBy.name, url: siteConfig.builtBy.url },
});

export const websiteSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': abs('/#website'),
  url: siteConfig.url,
  name: siteConfig.name,
  description: siteConfig.description,
  publisher: { '@id': abs('/#organization') },
  inLanguage: 'en-IN',
});

/** LocalBusiness for the Hyderabad operation — the primary local-SEO entity. */
export const localBusinessSchema = () => ({
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'TaxiService'],
  '@id': abs('/#localbusiness'),
  name: siteConfig.name,
  image: abs('/opengraph-image'),
  url: siteConfig.url,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  priceRange: '₹₹',
  address: {
    '@type': 'PostalAddress',
    streetAddress: siteConfig.address.street,
    addressLocality: siteConfig.address.locality,
    addressRegion: siteConfig.address.region,
    postalCode: siteConfig.address.postalCode,
    addressCountry: siteConfig.address.country,
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: siteConfig.geo.latitude,
    longitude: siteConfig.geo.longitude,
  },
  areaServed: {
    '@type': 'City',
    name: 'Hyderabad',
    containedInPlace: { '@type': 'State', name: 'Telangana' },
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '06:00',
      closes: '00:00',
    },
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: siteConfig.stats.rating,
    reviewCount: '1840',
    bestRating: '5',
  },
});

export const serviceSchema = (args: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  areaServed?: string;
  offers?: { price: string; unit: string }[];
}) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': abs(`${args.path}#service`),
  name: args.name,
  description: args.description,
  serviceType: args.serviceType,
  url: abs(args.path),
  provider: { '@id': abs('/#localbusiness') },
  areaServed: { '@type': 'City', name: args.areaServed ?? 'Hyderabad' },
  ...(args.offers?.length
    ? {
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `${args.name} pricing`,
          itemListElement: args.offers.map((offer) => ({
            '@type': 'Offer',
            price: offer.price,
            priceCurrency: 'INR',
            unitText: offer.unit,
          })),
        },
      }
    : {}),
});

export const faqSchema = (faqs: { question: string; answer: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
});

export const breadcrumbSchema = (trail: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: trail.map((crumb, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: crumb.name,
    item: abs(crumb.path),
  })),
});

export const articleSchema = (args: {
  title: string;
  description: string;
  path: string;
  publishedAt: string;
  author: string;
}) => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: args.title,
  description: args.description,
  url: abs(args.path),
  datePublished: args.publishedAt,
  dateModified: args.publishedAt,
  author: { '@type': 'Organization', name: args.author },
  publisher: { '@id': abs('/#organization') },
  mainEntityOfPage: abs(args.path),
});
