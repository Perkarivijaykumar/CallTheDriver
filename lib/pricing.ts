export type PricingPlan = {
  id: string;
  name: string;
  serviceSlug: string;
  price: string;
  unit: string;
  summary: string;
  features: string[];
  extras: { label: string; value: string }[];
  featured?: boolean;
};

/** Indicative Phase 1 pricing. Replace with live rate-card values before launch. */
export const pricingPlans: PricingPlan[] = [
  {
    id: 'instant',
    name: 'Instant City Ride',
    serviceSlug: 'instant-ride',
    price: '₹299',
    unit: 'first 2 hours',
    summary: 'Point-to-point trips anywhere inside Hyderabad, on demand.',
    features: [
      'Driver at your door in about 12 minutes',
      'Covers the first 2 hours of driving',
      'Background-verified driver, shared before pickup',
      '24x7 support during the trip',
    ],
    extras: [
      { label: 'Each additional hour', value: '₹149' },
      { label: 'Night allowance (11 PM – 6 AM)', value: '₹150' },
      { label: 'Free cancellation', value: 'Up to 60 min before' },
    ],
  },
  {
    id: 'outstation',
    name: 'Outstation Driver',
    serviceSlug: 'outstation',
    price: '₹1,499',
    unit: 'per day, up to 10 hours',
    summary: 'Highway-experienced drivers for round trips and one-way journeys.',
    features: [
      'Minimum five years of highway experience',
      'Same driver across multi-day trips',
      'Fixed quote confirmed before departure',
      'Return travel handled on one-way trips',
    ],
    extras: [
      { label: 'Each additional hour', value: '₹180' },
      { label: 'Night halt allowance', value: '₹400 per night' },
      { label: 'One-way return allowance', value: 'Included in quote' },
    ],
    featured: true,
  },
  {
    id: 'monthly',
    name: 'Monthly Driver',
    serviceSlug: 'hourly-monthly',
    price: '₹21,500',
    unit: 'per month, 26 days',
    summary: 'A dedicated driver for daily duty, with a verified standby.',
    features: [
      '12-hour shift across 26 working days',
      'Dedicated driver, replaceable at any time',
      'Standby driver on leave days at no extra cost',
      'Payroll and compliance handled by us',
    ],
    extras: [
      { label: 'Hourly hire (ad hoc)', value: '₹199 per hour' },
      { label: 'Extra day beyond package', value: '₹950' },
      { label: 'Overtime per hour', value: '₹130' },
    ],
  },
];

export const pricingNotes = [
  'All rates are indicative for Hyderabad city limits and exclude 18% GST.',
  'Fuel, tolls, parking and interstate permits are paid by the customer.',
  'Driver food and accommodation on outstation trips are billed at actuals or covered by the night halt allowance.',
  'Corporate and fleet rates are available on request — get in touch for a quote.',
];
