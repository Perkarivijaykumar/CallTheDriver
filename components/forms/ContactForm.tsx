'use client';

import { CtaButton } from '@/components/ui/CtaButton';
import { Field, FormAlert, Honeypot, Select, TextArea, TextInput } from './Fields';
import { useWeb3Form } from './useWeb3Form';

const topics = [
  'Booking a driver',
  'Outstation trip enquiry',
  'Monthly driver package',
  'Corporate / fleet enquiry',
  'Issue with a past booking',
  'Something else',
];

export function ContactForm() {
  const { status, message, configured, handleSubmit } = useWeb3Form({
    subject: 'New contact enquiry — CallTheDriver',
    formName: 'contact',
  });

  if (status === 'success') {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
        <h3 className="text-xl font-semibold text-emerald-900">Message received</h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-emerald-800">{message}</p>
        <p className="mt-4 text-sm text-emerald-800">
          Need something urgently? Call us and we will pick up.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate={false}>
      <Honeypot />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" htmlFor="contact-name" required>
          <TextInput
            id="contact-name"
            name="name"
            autoComplete="name"
            required
            placeholder="Ravi Kumar"
          />
        </Field>

        <Field label="Phone number" htmlFor="contact-phone" required>
          <TextInput
            id="contact-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            pattern="[0-9+\s-]{10,15}"
            placeholder="+91 98765 43210"
          />
        </Field>
      </div>

      <Field label="Email address" htmlFor="contact-email" required>
        <TextInput
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="you@example.com"
        />
      </Field>

      <Field label="What is this about?" htmlFor="contact-topic" required>
        <Select id="contact-topic" name="topic" required defaultValue="">
          <option value="" disabled>
            Choose a topic
          </option>
          {topics.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </Select>
      </Field>

      <Field label="Message" htmlFor="contact-message" required>
        <TextArea
          id="contact-message"
          name="message"
          required
          minLength={10}
          placeholder="Tell us what you need — pickup area, dates, and anything else that helps."
        />
      </Field>

      {!configured ? (
        <FormAlert tone="error">
          Form delivery is not configured yet. Add your Web3Forms access key to{' '}
          <code className="font-mono">.env.local</code> as{' '}
          <code className="font-mono">NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY</code>.
        </FormAlert>
      ) : null}

      {status === 'error' && message ? <FormAlert tone="error">{message}</FormAlert> : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <CtaButton type="submit" variant="secondary" size="lg" disabled={status === 'submitting'}>
          {status === 'submitting' ? 'Sending…' : 'Send message'}
        </CtaButton>
        <p className="text-xs text-ink-light">
          We reply within one working day. Your details are never sold or shared.
        </p>
      </div>
    </form>
  );
}
