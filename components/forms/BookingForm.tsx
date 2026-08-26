'use client';

import { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { CtaButton } from '@/components/ui/CtaButton';
import { Icon } from '@/components/ui/Icon';
import { Field, FormAlert, Honeypot, Select, TextArea, TextInput } from './Fields';
import { useWeb3Form } from './useWeb3Form';
import { services } from '@/lib/services';
import { cn } from '@/lib/utils';

const steps = [
  { id: 1, title: 'Service', hint: 'What kind of driver do you need?' },
  { id: 2, title: 'Trip details', hint: 'Where and when.' },
  { id: 3, title: 'Your details', hint: 'So we can confirm the booking.' },
] as const;

const durations: Record<string, string[]> = {
  'instant-ride': ['2 hours (base)', '3 hours', '4 hours', '5+ hours'],
  outstation: ['1 day', '2 days', '3 days', '4+ days'],
  'hourly-monthly': ['Hourly (ad hoc)', '12-hour day', 'Monthly — 26 days', 'Custom schedule'],
};

const transmissions = ['Manual', 'Automatic', 'Either is fine'];

/**
 * Phase 1 booking shell: collects the request and hands it to Web3Forms as a
 * lead. Real-time matching, tracking and payment land in Phase 2.
 */
export function BookingForm() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get('service') ?? services[0].slug;

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [serviceSlug, setServiceSlug] = useState(
    services.some((service) => service.slug === initialService) ? initialService : services[0].slug,
  );

  const { status, message, configured, handleSubmit } = useWeb3Form({
    subject: 'New booking request — CallTheDriver',
    formName: 'booking-request',
  });

  const activeService = useMemo(
    () => services.find((service) => service.slug === serviceSlug) ?? services[0],
    [serviceSlug],
  );

  if (status === 'success') {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-600 text-white">
          <Icon name="check" className="h-7 w-7" />
        </span>
        <h2 className="mt-4 text-2xl font-semibold text-emerald-900">Booking request sent</h2>
        <p className="mx-auto mt-2 max-w-md text-emerald-800">
          Our dispatch team is matching a verified driver now and will call you on the number you
          gave us to confirm timings and the final fare.
        </p>
        <p className="mt-4 text-sm text-emerald-800">
          Reference this request when you call — we keep requests open for 24 hours.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lift sm:p-8">
      {/* Step indicator */}
      <ol className="mb-8 flex items-center gap-2" aria-label="Booking progress">
        {steps.map((item, index) => {
          const state = item.id === step ? 'current' : item.id < step ? 'done' : 'upcoming';
          return (
            <li key={item.id} className="flex flex-1 items-center gap-2">
              <span
                aria-current={state === 'current' ? 'step' : undefined}
                className={cn(
                  'grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-bold',
                  state === 'done' && 'bg-emerald-600 text-white',
                  state === 'current' && 'bg-brand-600 text-white',
                  state === 'upcoming' && 'bg-slate-100 text-ink-light',
                )}
              >
                {state === 'done' ? <Icon name="check" className="h-4 w-4" /> : item.id}
              </span>
              <span
                className={cn(
                  'hidden text-sm font-semibold sm:block',
                  state === 'upcoming' ? 'text-ink-light' : 'text-ink',
                )}
              >
                {item.title}
              </span>
              {index < steps.length - 1 ? (
                <span aria-hidden="true" className="h-px flex-1 bg-slate-200" />
              ) : null}
            </li>
          );
        })}
      </ol>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <Honeypot />

        {/* Step 1 — service selection */}
        <fieldset className={cn('flex flex-col gap-5', step !== 1 && 'hidden')}>
          <legend className="sr-only">Choose a service</legend>
          <p className="text-sm text-ink-muted">{steps[0].hint}</p>

          <div className="grid gap-3">
            {services.map((service) => (
              <label
                key={service.slug}
                className={cn(
                  'flex cursor-pointer items-start gap-4 rounded-xl border p-4 transition-colors',
                  serviceSlug === service.slug
                    ? 'border-brand-600 bg-brand-50 ring-1 ring-brand-600'
                    : 'border-slate-200 hover:border-brand-300',
                )}
              >
                <input
                  type="radio"
                  name="service"
                  value={service.name}
                  checked={serviceSlug === service.slug}
                  onChange={() => setServiceSlug(service.slug)}
                  className="mt-1 h-4 w-4 border-slate-300 text-brand-600 focus:ring-brand-500"
                />
                <span className="min-w-0">
                  <span className="flex flex-wrap items-baseline gap-x-2">
                    <span className="font-semibold text-ink">{service.name}</span>
                    <span className="text-xs text-ink-light">
                      from ₹{service.priceFrom} / {service.priceUnit}
                    </span>
                  </span>
                  <span className="mt-1 block text-sm text-ink-muted">{service.tagline}</span>
                </span>
              </label>
            ))}
          </div>

          <Field label="How long do you need the driver?" htmlFor="booking-duration" required>
            <Select id="booking-duration" name="duration" required defaultValue="">
              <option value="" disabled>
                Select duration
              </option>
              {durations[activeService.slug].map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </Select>
          </Field>
        </fieldset>

        {/* Step 2 — trip details */}
        <fieldset className={cn('flex flex-col gap-5', step !== 2 && 'hidden')}>
          <legend className="sr-only">Trip details</legend>
          <p className="text-sm text-ink-muted">{steps[1].hint}</p>

          <Field label="Pickup address" htmlFor="booking-pickup" required>
            <TextInput
              id="booking-pickup"
              name="pickup"
              required={step === 2}
              placeholder="Where is your car parked?"
              autoComplete="street-address"
            />
          </Field>

          <Field
            label="Drop / destination"
            htmlFor="booking-drop"
            hint="For outstation trips, list every city you plan to visit."
          >
            <TextInput
              id="booking-drop"
              name="drop"
              placeholder="Rajiv Gandhi International Airport"
              aria-describedby="booking-drop-hint"
            />
          </Field>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Date" htmlFor="booking-date" required>
              <TextInput id="booking-date" name="date" type="date" required={step === 2} />
            </Field>
            <Field label="Time" htmlFor="booking-time" required>
              <TextInput id="booking-time" name="time" type="time" required={step === 2} />
            </Field>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Car model" htmlFor="booking-car" required>
              <TextInput
                id="booking-car"
                name="car_model"
                required={step === 2}
                placeholder="e.g. Hyundai Creta"
              />
            </Field>
            <Field label="Transmission" htmlFor="booking-transmission" required>
              <Select id="booking-transmission" name="transmission" required={step === 2} defaultValue="">
                <option value="" disabled>
                  Select transmission
                </option>
                {transmissions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </Select>
            </Field>
          </div>
        </fieldset>

        {/* Step 3 — contact details */}
        <fieldset className={cn('flex flex-col gap-5', step !== 3 && 'hidden')}>
          <legend className="sr-only">Your details</legend>
          <p className="text-sm text-ink-muted">{steps[2].hint}</p>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Your name" htmlFor="booking-name" required>
              <TextInput
                id="booking-name"
                name="name"
                autoComplete="name"
                required={step === 3}
                placeholder="Ravi Kumar"
              />
            </Field>
            <Field label="Mobile number" htmlFor="booking-phone" required>
              <TextInput
                id="booking-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required={step === 3}
                pattern="[0-9+\s-]{10,15}"
                placeholder="+91 98765 43210"
              />
            </Field>
          </div>

          <Field label="Email address" htmlFor="booking-email">
            <TextInput
              id="booking-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
            />
          </Field>

          <Field label="Anything the driver should know?" htmlFor="booking-notes">
            <TextArea
              id="booking-notes"
              name="notes"
              rows={3}
              placeholder="Gate number, parking level, luggage, elderly passengers…"
            />
          </Field>

          <div className="rounded-xl bg-slate-50 p-4 text-sm">
            <p className="font-semibold text-ink">Booking summary</p>
            <p className="mt-1 text-ink-muted">
              {activeService.name} · from ₹{activeService.priceFrom} / {activeService.priceUnit}. A
              dispatcher confirms the exact fare on the call before any driver is assigned.
            </p>
          </div>

          {!configured ? (
            <FormAlert tone="error">
              Booking delivery is not configured yet. Add your Web3Forms access key to{' '}
              <code className="font-mono">.env.local</code> as{' '}
              <code className="font-mono">NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY</code>.
            </FormAlert>
          ) : null}

          {status === 'error' && message ? <FormAlert tone="error">{message}</FormAlert> : null}
        </fieldset>

        {/* Navigation */}
        <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-5">
          <CtaButton
            variant="ghost"
            size="md"
            onClick={() => setStep((current) => (current > 1 ? ((current - 1) as 1 | 2) : current))}
            disabled={step === 1}
          >
            Back
          </CtaButton>

          {step < 3 ? (
            <CtaButton
              variant="secondary"
              size="md"
              onClick={() => setStep((current) => (current + 1) as 2 | 3)}
            >
              Continue
            </CtaButton>
          ) : (
            <CtaButton type="submit" size="md" disabled={status === 'submitting'}>
              {status === 'submitting' ? 'Sending…' : 'Request my driver'}
            </CtaButton>
          )}
        </div>
      </form>
    </div>
  );
}
