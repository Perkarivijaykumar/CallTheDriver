import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPage } from '@/components/templates/LegalPage';
import { buildMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'Terms & Conditions',
  description:
    'The terms that govern your use of CallTheDriver — bookings, payments, driver conduct, customer responsibilities, liability and dispute resolution.',
  path: '/terms',
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      description="The agreement between you and CallTheDriver when you book a driver or use this website."
      updatedAt="2026-08-24"
      trail={[{ name: 'Terms & Conditions', path: '/terms' }]}
    >
      <p>
        These terms govern your use of the {siteConfig.legalName} website and services. By booking a
        driver you accept them. If you do not agree, please do not use the service.
      </p>

      <h2>1. What we provide</h2>
      <p>
        CallTheDriver connects customers with verified professional drivers who operate the
        customer&rsquo;s own vehicle. We are a driver-hire and dispatch service. We do not provide
        vehicles, and we are not a transport operator or a taxi aggregator.
      </p>

      <h2>2. Eligibility</h2>
      <p>
        You must be at least 18 years old and legally able to enter into a contract. The vehicle you
        ask a driver to operate must be registered, roadworthy, and covered by valid insurance and a
        current pollution certificate.
      </p>

      <h2>3. Bookings</h2>
      <ul>
        <li>A booking is confirmed only when we assign a driver and notify you.</li>
        <li>Fare estimates are shown before confirmation and are based on the details you supply.</li>
        <li>
          If your requirements change materially on the day — a longer trip, a different route, a
          different vehicle — the fare may be revised, and we will tell you before proceeding.
        </li>
        <li>We may decline or cancel a booking where safety, legality or driver availability is in question.</li>
      </ul>

      <h2>4. Your responsibilities</h2>
      <ul>
        <li>Ensure the vehicle is in safe, legal, driveable condition with adequate fuel.</li>
        <li>Provide accurate pickup details and be available at the confirmed time.</li>
        <li>Pay fuel, tolls, parking, permits and any statutory charges incurred during the trip.</li>
        <li>Do not ask a driver to break traffic law, exceed permitted hours, or carry prohibited goods.</li>
        <li>Treat the driver with respect. Abuse, harassment or intoxicated conduct ends the booking.</li>
      </ul>

      <h2>5. Driver conduct</h2>
      <p>
        Drivers are verified and expected to arrive on time, in appropriate attire, carrying a valid
        licence, and to drive lawfully and safely. Report any lapse to support and we will
        investigate. Serious breaches result in removal from the platform.
      </p>

      <h2>6. Payments</h2>
      <ul>
        <li>Charges follow the published rate card at the time of booking.</li>
        <li>Additional hours, night allowances and waiting charges apply as disclosed before confirmation.</li>
        <li>All rates exclude 18% GST unless stated otherwise.</li>
        <li>Non-payment may result in suspension of your ability to book.</li>
      </ul>

      <h2>7. Cancellations and refunds</h2>
      <p>
        Cancellation windows, fees and refund timelines are set out in our{' '}
        <Link href="/refund-policy">refund and cancellation policy</Link>, which forms part of these
        terms.
      </p>

      <h2>8. Insurance and liability</h2>
      <p>
        Your own motor insurance remains the primary cover on your vehicle at all times. Our drivers
        carry statutory driver cover. To the maximum extent permitted by law, our liability arising
        from any booking is limited to the amount you paid for that booking. We are not liable for
        indirect or consequential losses, including missed flights, missed appointments or loss of
        business, except where caused by our gross negligence.
      </p>

      <h2>9. Personal belongings</h2>
      <p>
        Please do not leave valuables in the vehicle. We will help trace items reported lost, but we
        are not responsible for property left behind.
      </p>

      <h2>10. Suspension and termination</h2>
      <p>
        We may suspend or terminate access where these terms are breached, where payment is
        outstanding, or where continued service would be unsafe or unlawful.
      </p>

      <h2>11. Intellectual property</h2>
      <p>
        The CallTheDriver name, logo, site design and content belong to {siteConfig.legalName} and
        may not be copied or reused without written permission.
      </p>

      <h2>12. Governing law</h2>
      <p>
        These terms are governed by the laws of India. Disputes are subject to the exclusive
        jurisdiction of the courts at Hyderabad, Telangana. We ask that you contact us first — most
        issues are resolved without formal proceedings.
      </p>

      <h2>13. Changes</h2>
      <p>
        We may revise these terms. The version in force is the one published on this page at the
        time of your booking.
      </p>

      <h2>14. Contact</h2>
      <p>
        Questions about these terms: <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> or{' '}
        <a href={`tel:${siteConfig.phoneHref}`}>{siteConfig.phone}</a>.
      </p>
    </LegalPage>
  );
}
