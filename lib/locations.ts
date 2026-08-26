/**
 * Locality landing pages. Adding a new area is a data change only —
 * append an entry here and the route, sitemap entry and metadata follow.
 */
export type Location = {
  slug: string;
  name: string;
  /** Short descriptor used in headings: "drivers in {name}, {district}". */
  district: string;
  intro: string;
  /** Landmarks and sub-areas — good for long-tail local relevance. */
  neighbourhoods: string[];
  popularRoutes: { from: string; to: string; note: string }[];
  localAngle: string;
  avgArrival: string;
  driversNearby: string;
};

export const locations: Location[] = [
  {
    slug: 'kukatpally',
    name: 'Kukatpally',
    district: 'North-West Hyderabad',
    intro:
      'Kukatpally packs KPHB, JNTU and Forum Mall into a few dense kilometres, and the Nizampet stretch rarely moves quickly. A CallTheDriver professional takes over the wheel so the crawl down to Balanagar or the airport run is no longer your problem.',
    neighbourhoods: [
      'KPHB Colony',
      'Nizampet',
      'Moosapet',
      'Balanagar',
      'JNTU Road',
      'Bachupally',
      'Miyapur',
      'Pragathi Nagar',
    ],
    popularRoutes: [
      { from: 'KPHB', to: 'Rajiv Gandhi International Airport', note: 'Early-morning flights, roughly 75 minutes' },
      { from: 'Kukatpally', to: 'Hitech City', note: 'Peak-hour office commute via the Kukatpally flyover' },
      { from: 'Nizampet', to: 'Gachibowli', note: 'Daily IT-corridor run through Miyapur' },
    ],
    localAngle:
      'Most Kukatpally bookings are weekday commutes and airport transfers. We keep a larger standby pool near KPHB Colony and JNTU between 7 AM and 10 AM to hold arrival times down.',
    avgArrival: '11 min',
    driversNearby: '180+',
  },
  {
    slug: 'gachibowli',
    name: 'Gachibowli',
    district: 'West Hyderabad IT Corridor',
    intro:
      'Between the Financial District, DLF and the stadium stretch, Gachibowli runs on late meetings and longer commutes. Book a verified driver for the evening leg home, the client dinner, or the Sunday drive to Chevella.',
    neighbourhoods: [
      'Financial District',
      'Nanakramguda',
      'Kondapur',
      'Manikonda',
      'Tellapur',
      'Narsingi',
      'DLF Cyber City',
      'Gowlidoddi',
    ],
    popularRoutes: [
      { from: 'Financial District', to: 'Jubilee Hills', note: 'Evening commute over the Biodiversity flyover' },
      { from: 'Gachibowli', to: 'Shamshabad Airport', note: 'Straight down the ORR, about 45 minutes' },
      { from: 'Kondapur', to: 'Secunderabad', note: 'Cross-city run best handled by someone who knows it' },
    ],
    localAngle:
      'Gachibowli sees heavy 7 PM to 11 PM demand from the tech parks. Corporate and monthly packages are the most common booking here, often with a fixed driver for a fixed route.',
    avgArrival: '10 min',
    driversNearby: '210+',
  },
  {
    slug: 'hitech-city',
    name: 'Hitech City',
    district: 'Madhapur, West Hyderabad',
    intro:
      'Hitech City never really empties out. Whether it is the Cyber Towers junction at 6 PM or an airport dash after a late release, a background-verified CallTheDriver professional gets your own car moving while you stay off the wheel.',
    neighbourhoods: [
      'Madhapur',
      'Cyber Towers',
      'Raidurg',
      'Ayyappa Society',
      'Kavuri Hills',
      'Image Gardens',
      'Mindspace',
      'Durgam Cheruvu',
    ],
    popularRoutes: [
      { from: 'Mindspace', to: 'Banjara Hills', note: 'Short but slow — a classic peak-hour booking' },
      { from: 'Hitech City', to: 'Rajiv Gandhi International Airport', note: 'Roughly 50 minutes via the ORR' },
      { from: 'Madhapur', to: 'Vijayawada', note: 'Popular weekend outstation route on NH-65' },
    ],
    localAngle:
      'This is our busiest zone. Drivers are staged around Cyber Towers, Mindspace and Durgam Cheruvu through the day, which is why Hitech City has our shortest median arrival time.',
    avgArrival: '9 min',
    driversNearby: '240+',
  },
];

export const getLocation = (slug: string) => locations.find((location) => location.slug === slug);
