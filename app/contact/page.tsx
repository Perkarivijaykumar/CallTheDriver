import type { Metadata } from 'next';

import { PageHero } from '@/components/sections/PageHero';
import { Section } from '@/components/ui/Section';
import { Icon } from '@/components/ui/Icon';
import { ContactForm } from '@/components/forms/ContactForm';
import { buildMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'Contact Us',
  description:
    'Get in touch with the CallTheDriver team in Hyderabad. Call us, email us, or send a message and we will reply within one working day.',
  path: '/contact',
  keywords: ['contact CallTheDriver', 'driver booking support Hyderabad'],
});

export default function ContactPage() {
  const contactChannels = [
    {
      icon: 'phone' as const,
      label: 'Call us',
      value: siteConfig.phone,
      href: `tel:${siteConfig.phoneHref}`,
      note: siteConfig.supportHours,
    },
    {
      icon: 'mail' as const,
      label: 'Email us',
      value: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
      note: 'We reply within one working day',
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to a real person"
        description="Booking questions, corporate enquiries, or something that went wrong on a trip — reach us however suits you and we will pick it up quickly."
        trail={[{ name: 'Contact', path: '/contact' }]}
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_.8fr]">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
            <h2 className="text-2xl font-semibold text-ink">Send us a message</h2>
            <p className="mt-2 text-sm text-ink-muted">
              Fill this in and the right person on our team will get back to you.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>

          <aside className="space-y-5">
            {contactChannels.map((channel) => (
              <a
                key={channel.label}
                href={channel.href}
                className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-brand-300"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon name={channel.icon} className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm text-ink-light">{channel.label}</span>
                  <span className="block text-lg font-semibold text-ink">{channel.value}</span>
                  <span className="mt-0.5 block text-xs text-ink-light">{channel.note}</span>
                </span>
              </a>
            ))}

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-ink">
                <Icon name="pin" className="h-5 w-5 text-brand-600" />
                Our office
              </h2>
              <address className="mt-3 text-sm not-italic leading-relaxed text-ink-muted">
                {siteConfig.legalName}
                <br />
                {siteConfig.address.street}
                <br />
                {siteConfig.address.locality}, {siteConfig.address.city}
                <br />
                {siteConfig.address.region} {siteConfig.address.postalCode}, India
              </address>
              <p className="mt-4 border-t border-slate-200 pt-4 text-xs text-ink-light">
                Walk-ins are by appointment only — please call ahead.
              </p>
            </div>

            <div className="rounded-2xl bg-brand-950 p-6">
              <h2 className="text-lg font-semibold text-white">Need a driver right now?</h2>
              <p className="mt-2 text-sm text-slate-300">
                Skip the form — booking online is faster than waiting for a reply.
              </p>
              <a
                href="/book"
                className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-accent-500 px-5 py-3 font-semibold text-white transition-colors hover:bg-accent-600"
              >
                Book a Driver Now
              </a>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
