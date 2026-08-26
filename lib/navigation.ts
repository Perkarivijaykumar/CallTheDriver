import { services } from './services';
import { locations } from './locations';

export type NavLink = { href: string; label: string; description?: string };

export const primaryNav: (NavLink & { children?: NavLink[] })[] = [
  { href: '/how-it-works', label: 'How It Works' },
  {
    href: '/services',
    label: 'Services',
    children: services.map((service) => ({
      href: `/services/${service.slug}`,
      label: service.name,
      description: service.tagline,
    })),
  },
  { href: '/pricing', label: 'Pricing' },
  { href: '/drivers', label: 'Drive With Us' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: 'Services',
    links: services.map((service) => ({
      href: `/services/${service.slug}`,
      label: service.name,
    })),
  },
  {
    title: 'Company',
    links: [
      { href: '/about', label: 'About Us' },
      { href: '/how-it-works', label: 'How It Works' },
      { href: '/drivers', label: 'Drive With Us' },
      { href: '/blog', label: 'Blog' },
      { href: '/contact', label: 'Contact' },
    ],
  },
  {
    title: 'Areas We Serve',
    links: locations.map((location) => ({
      href: `/locations/${location.slug}`,
      label: `Drivers in ${location.name}`,
    })),
  },
  {
    title: 'Support',
    links: [
      { href: '/faq', label: 'FAQ' },
      { href: '/pricing', label: 'Pricing' },
      { href: '/privacy-policy', label: 'Privacy Policy' },
      { href: '/terms', label: 'Terms & Conditions' },
      { href: '/refund-policy', label: 'Refund & Cancellation' },
    ],
  },
];
