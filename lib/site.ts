/**
 * Single source of truth for brand + contact details.
 * Anything the client may need to change later lives here (or in .env.local)
 * so copy edits never require hunting through components.
 */
export const siteConfig = {
  name: 'CallTheDriver',
  legalName: 'CallTheDriver',
  tagline: 'A verified driver at your door in minutes.',
  description:
    'CallTheDriver connects you with background-verified, professional drivers across Hyderabad — for instant city rides, outstation trips, and hourly or monthly driver hire. Book in under 60 seconds.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://callthedriver.in',
  locale: 'en_IN',
  twitterHandle: '@callthedriver',

  // Contact — override in .env.local (see .env.example)
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? '+91 8309170263',
  phoneHref: (process.env.NEXT_PUBLIC_CONTACT_PHONE ?? '+918309170263').replace(/[^\d+]/g, ''),
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '+918309170263',
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? 'info@callthedriver.com',
  supportHours: '6:00 AM – 12:00 AM, all 7 days',

  address: {
    street: 'Vision Thoughts, Hitech City Road',
    locality: 'Madhapur',
    region: 'Telangana',
    city: 'Hyderabad',
    postalCode: '500081',
    country: 'IN',
  },
  geo: { latitude: 17.4485, longitude: 78.3908 },

  builtBy: {
    name: 'Vision Thoughts',
    url: 'https://visionthoughts.in',
    blurb: 'A digital product agency based in Hyderabad.',
  },

  social: {
    instagram: 'https://instagram.com/callthedriver',
    facebook: 'https://facebook.com/callthedriver',
    linkedin: 'https://linkedin.com/company/callthedriver',
    x: 'https://x.com/callthedriver',
  },

  // Ops / trust numbers surfaced in the UI. Update as real data lands.
  stats: {
    drivers: '1,200+',
    rides: '85,000+',
    rating: '4.8',
    avgArrival: '12 min',
  },
} as const;

export type SiteConfig = typeof siteConfig;

/** Web3Forms endpoint + key. Key is public by design (it is a form target, not a secret). */
export const web3forms = {
  endpoint: 'https://api.web3forms.com/submit',
  accessKey: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? '',
};

export const isFormConfigured = () => Boolean(web3forms.accessKey);
