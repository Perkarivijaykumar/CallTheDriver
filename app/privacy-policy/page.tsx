import type { Metadata } from 'next';
import { LegalPage } from '@/components/templates/LegalPage';
import { buildMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'Privacy Policy',
  description:
    'How CallTheDriver collects, uses, stores and protects your personal information when you book a driver or apply to drive with us.',
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      description="What we collect, why we collect it, and the control you have over your information."
      updatedAt="2026-08-24"
      trail={[{ name: 'Privacy Policy', path: '/privacy-policy' }]}
    >
      <p>
        This policy explains how {siteConfig.legalName} (&ldquo;CallTheDriver&rdquo;, &ldquo;we&rdquo;,
        &ldquo;us&rdquo;) handles personal information when you use our website, book a driver, or
        apply to drive with us. It is written to align with India&rsquo;s Digital Personal Data
        Protection Act, 2023.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>
          <strong>Booking details</strong> — your name, phone number, email address, pickup and drop
          locations, travel dates and vehicle details.
        </li>
        <li>
          <strong>Driver applications</strong> — name, contact details, driving licence number,
          address proof, experience and background verification results.
        </li>
        <li>
          <strong>Support conversations</strong> — messages, call notes and any information you
          share when you contact us.
        </li>
        <li>
          <strong>Technical data</strong> — device type, browser, approximate location derived from
          your IP address, and pages visited, collected through standard web analytics.
        </li>
      </ul>

      <h2>How we use your information</h2>
      <ul>
        <li>To match you with a driver and fulfil your booking.</li>
        <li>To confirm fares, issue invoices and process payments.</li>
        <li>To verify driver applicants and maintain safety standards on the platform.</li>
        <li>To respond to enquiries, complaints and support requests.</li>
        <li>To improve the service, and — where you have opted in — to send offers and updates.</li>
      </ul>

      <h2>Sharing your information</h2>
      <p>
        We share the minimum necessary information with the driver assigned to your booking (your
        name, phone number and pickup location), with payment processors to settle transactions, and
        with background verification agencies for driver onboarding. We do not sell your personal
        data. We may disclose information where required by law or a valid order of a court or
        government authority.
      </p>

      <h2>Data retention</h2>
      <p>
        Booking records are retained for as long as needed to provide the service and to meet tax,
        accounting and legal obligations — typically eight years for financial records. Driver
        verification records are retained for the duration of the engagement and for three years
        afterwards. You may ask us to delete data we are not legally required to keep.
      </p>

      <h2>Your rights</h2>
      <ul>
        <li>Access the personal data we hold about you.</li>
        <li>Ask us to correct information that is inaccurate or incomplete.</li>
        <li>Request erasure of data we no longer need to retain.</li>
        <li>Withdraw consent for marketing communications at any time.</li>
        <li>Nominate someone to exercise these rights on your behalf.</li>
      </ul>
      <p>
        To exercise any of these, email us at <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
        We respond to verified requests within 30 days.
      </p>

      <h2>Cookies and analytics</h2>
      <p>
        We use essential cookies to keep the site working and analytics cookies to understand how
        pages are used. You can block cookies in your browser settings; essential functionality will
        continue to work.
      </p>

      <h2>Security</h2>
      <p>
        Data is transmitted over encrypted connections and stored with access restricted to staff
        who need it. No system is perfectly secure, but we notify affected users and the relevant
        authority promptly if a breach occurs.
      </p>

      <h2>Children</h2>
      <p>
        Our services are not directed at children under 18. We do not knowingly collect their data.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this policy as the service evolves. Material changes will be announced on this
        page with a revised &ldquo;last updated&rdquo; date.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about privacy? Write to <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>{' '}
        or call <a href={`tel:${siteConfig.phoneHref}`}>{siteConfig.phone}</a>. Postal address:{' '}
        {siteConfig.address.street}, {siteConfig.address.locality}, {siteConfig.address.city}{' '}
        {siteConfig.address.postalCode}.
      </p>
    </LegalPage>
  );
}
