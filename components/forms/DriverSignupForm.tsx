'use client';

import { CtaButton } from '@/components/ui/CtaButton';
import { Field, FormAlert, Honeypot, Select, TextArea, TextInput } from './Fields';
import { useWeb3Form } from './useWeb3Form';

const experienceBands = ['Less than 1 year', '1 – 3 years', '3 – 5 years', '5 – 10 years', '10+ years'];

const availability = [
  'Full time (monthly engagement)',
  'Part time / shifts',
  'On-demand bookings only',
  'Outstation trips only',
];

const areas = [
  'Hitech City / Madhapur',
  'Gachibowli / Financial District',
  'Kukatpally / KPHB',
  'Banjara Hills / Jubilee Hills',
  'Secunderabad / Begumpet',
  'Uppal / LB Nagar',
  'Other',
];

export function DriverSignupForm() {
  const { status, message, configured, handleSubmit } = useWeb3Form({
    subject: 'New driver application — CallTheDriver',
    formName: 'driver-signup',
  });

  if (status === 'success') {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
        <h3 className="text-xl font-semibold text-emerald-900">Application received</h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-emerald-800">
          Our onboarding team will call you within two working days to verify your documents and
          schedule a driving assessment.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <Honeypot />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" htmlFor="driver-name" required>
          <TextInput id="driver-name" name="name" autoComplete="name" required placeholder="As on your licence" />
        </Field>
        <Field label="Mobile number" htmlFor="driver-phone" required>
          <TextInput
            id="driver-phone"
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

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Driving licence number" htmlFor="driver-licence" required>
          <TextInput id="driver-licence" name="licence_number" required placeholder="TS0000000000000" />
        </Field>
        <Field label="Years of driving experience" htmlFor="driver-experience" required>
          <Select id="driver-experience" name="experience" required defaultValue="">
            <option value="" disabled>
              Select experience
            </option>
            {experienceBands.map((band) => (
              <option key={band} value={band}>
                {band}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Preferred area" htmlFor="driver-area" required>
          <Select id="driver-area" name="preferred_area" required defaultValue="">
            <option value="" disabled>
              Where do you want to work?
            </option>
            {areas.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Availability" htmlFor="driver-availability" required>
          <Select id="driver-availability" name="availability" required defaultValue="">
            <option value="" disabled>
              Select availability
            </option>
            {availability.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <Field
        label="Anything else we should know?"
        htmlFor="driver-notes"
        hint="Vehicle types you are comfortable with, languages you speak, past employers."
      >
        <TextArea id="driver-notes" name="notes" rows={4} aria-describedby="driver-notes-hint" />
      </Field>

      <div className="flex items-start gap-3 rounded-xl bg-slate-50 p-4">
        <input
          id="driver-consent"
          name="consent"
          type="checkbox"
          required
          value="Agreed to background verification"
          className="mt-1 h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
        />
        <label htmlFor="driver-consent" className="text-sm text-ink-muted">
          I agree to a licence and police background verification, and confirm the details above are
          accurate.
        </label>
      </div>

      {!configured ? (
        <FormAlert tone="error">
          Form delivery is not configured yet. Add your Web3Forms access key to{' '}
          <code className="font-mono">.env.local</code>.
        </FormAlert>
      ) : null}

      {status === 'error' && message ? <FormAlert tone="error">{message}</FormAlert> : null}

      <CtaButton type="submit" variant="secondary" size="lg" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Submitting…' : 'Apply to drive'}
      </CtaButton>
    </form>
  );
}
