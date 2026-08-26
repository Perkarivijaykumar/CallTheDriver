export type Service = {
  slug: 'instant-ride' | 'outstation' | 'hourly-monthly';
  name: string;
  shortName: string;
  tagline: string;
  /** Used for meta descriptions and Service schema. */
  description: string;
  serviceType: string;
  priceFrom: string;
  priceUnit: string;
  icon: 'bolt' | 'road' | 'calendar';
  highlights: string[];
  bestFor: string[];
  howItWorks: { title: string; body: string }[];
  inclusions: string[];
  faqs: { question: string; answer: string }[];
};

export const services: Service[] = [
  {
    slug: 'instant-ride',
    name: 'Instant City Ride',
    shortName: 'Instant Ride',
    tagline: 'A verified driver at your door in about 12 minutes.',
    description:
      'On-demand professional drivers for point-to-point trips inside Hyderabad. Book in under 60 seconds and drive in your own car — airport runs, office commutes, late nights out.',
    serviceType: 'On-demand driver hire',
    priceFrom: '299',
    priceUnit: 'first 2 hours',
    icon: 'bolt',
    highlights: [
      'Average driver arrival of 12 minutes across core Hyderabad',
      'Drive in your own car — no unfamiliar cab, no surge pricing games',
      'Every driver background-verified with a valid commercial licence',
      'Live fare estimate before you confirm',
    ],
    bestFor: [
      'Airport drop-offs and pick-ups at odd hours',
      'Evenings out when you would rather not drive back',
      'Daily office commutes in heavy Hyderabad traffic',
      'Anyone recovering from an injury or without a licence at hand',
    ],
    howItWorks: [
      {
        title: 'Share pickup and time',
        body: 'Enter where your car is parked and when you need the driver.',
      },
      {
        title: 'Get matched instantly',
        body: 'We assign the nearest verified driver and share their details.',
      },
      {
        title: 'Track and go',
        body: 'Follow their arrival, hand over the keys, and ride along.',
      },
    ],
    inclusions: [
      'Driver fee for the booked duration',
      'Government-mandated driver insurance cover',
      '24x7 support line during your trip',
    ],
    faqs: [
      {
        question: 'How quickly can a driver reach me in Hyderabad?',
        answer:
          'Across core zones such as Hitech City, Gachibowli, Kukatpally, Banjara Hills and Secunderabad, the median arrival time is around 12 minutes. Outer areas may take 20 to 30 minutes.',
      },
      {
        question: 'Is the fare fixed before the ride starts?',
        answer:
          'You see an upfront estimate before confirming. The final amount only changes if the trip runs longer than the booked duration, and extra time is billed at a published per-hour rate.',
      },
    ],
  },
  {
    slug: 'outstation',
    name: 'Outstation Driver',
    shortName: 'Outstation',
    tagline: 'Your car, your route, a professional at the wheel.',
    description:
      'Hire an experienced highway driver for round trips and one-way journeys from Hyderabad — Vijayawada, Bengaluru, Warangal, Tirupati, Srisailam and beyond. Rested drivers, transparent day rates.',
    serviceType: 'Outstation driver hire',
    priceFrom: '1,499',
    priceUnit: 'per day (up to 10 hours)',
    icon: 'road',
    highlights: [
      'Highway-experienced drivers with a minimum of five years behind the wheel',
      'Transparent per-day rates with night allowance stated upfront',
      'Multi-day trips supported with the same driver throughout',
      'Driver return travel handled by us on one-way trips',
    ],
    bestFor: [
      'Weekend getaways to Srisailam, Nagarjuna Sagar or Pocharam',
      'Family trips to Vijayawada, Tirupati or Warangal',
      'Long corporate travel where you need to work en route',
      'Relocations and one-way car transfers',
    ],
    howItWorks: [
      {
        title: 'Tell us the route',
        body: 'Share your destination, travel dates and rough departure time.',
      },
      {
        title: 'Confirm the quote',
        body: 'We send a fixed day rate including allowances before you pay.',
      },
      {
        title: 'Meet your driver',
        body: 'They arrive at your address on the day, rested and ready.',
      },
    ],
    inclusions: [
      'Driver charges for the booked days',
      'Night allowance where the trip runs past 10 PM',
      'Driver food and stay coordination on multi-day trips',
    ],
    faqs: [
      {
        question: 'Do I pay for the return journey of the driver?',
        answer:
          'On round trips, no — the driver returns with you. On one-way trips, a return allowance is included in the quote you see upfront, so there is nothing extra to settle later.',
      },
      {
        question: 'How far in advance should I book an outstation driver?',
        answer:
          'We recommend 24 hours for a comfortable match, though same-day outstation bookings are usually possible from Hyderabad.',
      },
    ],
  },
  {
    slug: 'hourly-monthly',
    name: 'Hourly & Monthly Driver',
    shortName: 'Hourly / Monthly',
    tagline: 'A regular driver, without the hiring headache.',
    description:
      'Book a driver by the hour for errands and events, or retain a dedicated driver on a monthly package for daily school runs, office commutes and family duty — with a verified backup when yours is on leave.',
    serviceType: 'Hourly and monthly driver hire',
    priceFrom: '199',
    priceUnit: 'per hour',
    icon: 'calendar',
    highlights: [
      'Dedicated driver assigned on monthly plans, with a verified standby',
      'No payroll, PF or paperwork — we handle employment compliance',
      'Replace or swap your driver any time, at no extra charge',
      'Attendance and trip logs shared monthly',
    ],
    bestFor: [
      'Families needing daily school and tuition runs',
      'Senior citizens who need a dependable, familiar driver',
      'Business owners with a fixed office commute',
      'Weddings, events and shopping days billed by the hour',
    ],
    howItWorks: [
      {
        title: 'Pick your schedule',
        body: 'Choose hourly, or a 12-hour or 26-day monthly package.',
      },
      {
        title: 'Meet two candidates',
        body: 'We shortlist verified drivers who match your area and timings.',
      },
      {
        title: 'Start the engagement',
        body: 'Your driver begins on the agreed date; we handle the rest.',
      },
    ],
    inclusions: [
      'Driver salary and statutory compliance',
      'Background verification and licence checks',
      'Guaranteed replacement within 24 hours on leave days',
    ],
    faqs: [
      {
        question: 'What happens if my monthly driver takes leave?',
        answer:
          'A verified standby driver is arranged within 24 hours at no additional cost. Your package days are not consumed by our replacement delay.',
      },
      {
        question: 'Is there a lock-in on monthly packages?',
        answer:
          'No lock-in. Monthly packages run for the days you buy, and you can pause or stop at the end of any cycle with seven days notice.',
      },
    ],
  },
];

export const getService = (slug: string) => services.find((service) => service.slug === slug);
