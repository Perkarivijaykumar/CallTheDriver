export type Faq = { question: string; answer: string };

export type FaqGroup = { category: string; items: Faq[] };

export const faqGroups: FaqGroup[] = [
  {
    category: 'Booking a driver',
    items: [
      {
        question: 'How do I book a driver on CallTheDriver?',
        answer:
          'Choose your service, enter your pickup point and time, and confirm. You will receive your driver name, photo and contact number as soon as the booking is matched — typically within a minute.',
      },
      {
        question: 'How far in advance can I schedule a booking?',
        answer:
          'Instant rides can be booked for right now or up to 30 days ahead. Outstation trips and monthly packages can be scheduled up to 90 days in advance.',
      },
      {
        question: 'Which areas of Hyderabad do you cover?',
        answer:
          'We operate across Hyderabad and Secunderabad, including Hitech City, Gachibowli, Kukatpally, Banjara Hills, Jubilee Hills, Kondapur, Miyapur, Uppal, LB Nagar and the airport corridor. Coverage outside the ORR is available with advance notice.',
      },
      {
        question: 'Can I book a driver for someone else?',
        answer:
          'Yes. Add the traveller name and number while booking and we share driver details with both of you.',
      },
    ],
  },
  {
    category: 'Drivers and safety',
    items: [
      {
        question: 'Are your drivers verified?',
        answer:
          'Every driver clears a licence validation, a police background check, an address verification and a practical driving assessment before their first booking. Ratings are reviewed continuously and drivers below our threshold are removed.',
      },
      {
        question: 'What if I am not comfortable with the assigned driver?',
        answer:
          'Report it in the app or call support before the trip starts and we will reassign at no cost. Nothing is deducted from your booking.',
      },
      {
        question: 'Is my car insured while your driver is at the wheel?',
        answer:
          'Your existing motor insurance continues to apply, and our drivers carry the statutory driver cover. We recommend keeping your own policy current, since it remains the primary cover on your vehicle.',
      },
    ],
  },
  {
    category: 'Pricing and payments',
    items: [
      {
        question: 'How is the fare calculated?',
        answer:
          'Instant city rides start at a base slab covering the first two hours, then bill per additional hour. Outstation trips use a fixed per-day rate. Hourly and monthly packages are quoted upfront. Every estimate is shown before you confirm.',
      },
      {
        question: 'Do you charge surge pricing?',
        answer:
          'No. Rates are published and do not change with demand. A modest late-night allowance applies for trips between 11 PM and 6 AM, and it is always shown before you confirm.',
      },
      {
        question: 'What payment methods do you accept?',
        answer:
          'UPI, credit and debit cards, net banking, and cash to the driver. Monthly packages are invoiced with GST.',
      },
    ],
  },
  {
    category: 'Changes and cancellations',
    items: [
      {
        question: 'Can I cancel a booking?',
        answer:
          'Yes. Cancellations more than 60 minutes before the scheduled pickup are free. Later cancellations carry a small fee that covers the driver commute. Full details are on our refund and cancellation policy page.',
      },
      {
        question: 'What if my trip runs longer than booked?',
        answer:
          'Extra time is billed at the published per-hour rate for your service, subject to your driver being available. Long overruns are best flagged to support so we can plan the driver shift.',
      },
    ],
  },
  {
    category: 'For drivers',
    items: [
      {
        question: 'How do I join CallTheDriver as a driver?',
        answer:
          'Apply through the driver signup page with your licence and address details. Verification takes two to three working days, after which you can start accepting bookings.',
      },
      {
        question: 'What do drivers earn?',
        answer:
          'Earnings depend on the hours you accept and the services you opt into. Full-time drivers on monthly engagements typically earn a fixed monthly payout, while on-demand drivers are paid per completed booking with weekly settlement.',
      },
    ],
  },
];

/** Flattened list — used for FAQPage structured data. */
export const allFaqs: Faq[] = faqGroups.flatMap((group) => group.items);
