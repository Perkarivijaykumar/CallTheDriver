import type { Metadata } from 'next';
import { LegalPage } from '@/components/templates/LegalPage';
import { buildMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'Refund & Cancellation Policy',
  description:
    'Cancellation windows, fees and refund timelines for CallTheDriver bookings — instant city rides, outstation trips and monthly driver packages.',
  path: '/refund-policy',
});

export default function RefundPolicyPage() {
  return (
    <LegalPage
      title="Refund & Cancellation Policy"
      description="When you can cancel free of charge, what a late cancellation costs, and how quickly refunds reach you."
      updatedAt="2026-08-24"
      trail={[{ name: 'Refund & Cancellation Policy', path: '/refund-policy' }]}
    >
      <p>
        Plans change. This policy sets out exactly what happens when a booking is cancelled or cut
        short, by you or by us.
      </p>

      <h2>Instant city rides</h2>
      <ul>
        <li>
          <strong>More than 60 minutes before pickup</strong> — free cancellation, full refund of
          anything paid.
        </li>
        <li>
          <strong>Within 60 minutes of pickup</strong> — a ₹99 fee applies, covering the
          driver&rsquo;s commute. The rest is refunded.
        </li>
        <li>
          <strong>After the driver has arrived</strong> — 50% of the base fare is charged. The
          balance is refunded.
        </li>
        <li>
          <strong>No-show</strong> — if you are unreachable 30 minutes past the pickup time, the base
          fare is charged in full.
        </li>
      </ul>

      <h2>Outstation trips</h2>
      <ul>
        <li>
          <strong>More than 24 hours before departure</strong> — free cancellation, full refund.
        </li>
        <li>
          <strong>12 to 24 hours before departure</strong> — 25% of the first day&rsquo;s rate is
          charged.
        </li>
        <li>
          <strong>Under 12 hours before departure</strong> — 50% of the first day&rsquo;s rate is
          charged.
        </li>
        <li>
          <strong>Trip cut short mid-journey</strong> — completed days are billed in full, plus the
          driver&rsquo;s return allowance. Unused days are refunded.
        </li>
      </ul>

      <h2>Hourly and monthly packages</h2>
      <ul>
        <li>Hourly bookings follow the instant city ride rules above.</li>
        <li>
          Monthly packages can be stopped at the end of any cycle with seven days&rsquo; written
          notice. There is no lock-in and no exit penalty.
        </li>
        <li>
          Cancelling mid-cycle: unused whole days are refunded on a pro-rata basis after deducting
          days already served and any statutory dues.
        </li>
      </ul>

      <h2>When we cancel</h2>
      <p>
        If we cannot supply a driver, or we cancel for any reason within our control, you receive a
        100% refund with no deduction. Where a replacement driver is delayed on a monthly package,
        those days are not counted against your package.
      </p>

      <h2>Service issues</h2>
      <p>
        If a driver arrives late, behaves unprofessionally, or the service falls short of what was
        promised, raise it within 48 hours of the trip. Verified complaints are resolved with a
        partial or full refund, or a credit towards your next booking, depending on what happened.
      </p>

      <h2>How refunds are processed</h2>
      <ul>
        <li>Refunds go back to the original payment method.</li>
        <li>UPI and card refunds are initiated within 2 working days and typically settle in 5 to 7 working days.</li>
        <li>Cash payments are refunded by UPI or bank transfer to an account you nominate.</li>
        <li>GST already remitted on a cancelled booking is refunded along with the base amount.</li>
      </ul>

      <h2>How to cancel or request a refund</h2>
      <p>
        Cancel from your booking confirmation, call{' '}
        <a href={`tel:${siteConfig.phoneHref}`}>{siteConfig.phone}</a>, or email{' '}
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> with your booking reference. We
        acknowledge every request within one working day.
      </p>

      <h2>Force majeure</h2>
      <p>
        Cancellations caused by events beyond reasonable control — floods, civil unrest, bandhs,
        government restrictions or extreme weather — are refunded in full with no cancellation fee,
        for both sides.
      </p>
    </LegalPage>
  );
}
