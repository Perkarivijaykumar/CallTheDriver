import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { LocationPageTemplate } from '@/components/templates/LocationPageTemplate';
import { buildMetadata } from '@/lib/seo';
import { getLocation, locations } from '@/lib/locations';

type Params = { params: { city: string } };

/**
 * Statically renders every locality in lib/locations.ts.
 * dynamicParams=false keeps unknown slugs on the 404 rather than rendering thin pages.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return locations.map((location) => ({ city: location.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const location = getLocation(params.city);
  if (!location) return buildMetadata({ title: 'Area not found', description: '', noIndex: true });

  return buildMetadata({
    title: `Book a Driver in ${location.name}, Hyderabad`,
    description: `Hire a background-verified driver in ${location.name}, Hyderabad. Median arrival ${location.avgArrival}, ${location.driversNearby} drivers nearby. Instant rides, outstation trips and monthly packages.`,
    path: `/locations/${location.slug}`,
    keywords: [
      `driver in ${location.name}`,
      `acting driver ${location.name}`,
      `car driver ${location.name} Hyderabad`,
      `outstation driver ${location.name}`,
    ],
  });
}

export default function LocationPage({ params }: Params) {
  const location = getLocation(params.city);
  if (!location) notFound();

  return <LocationPageTemplate location={location} />;
}
