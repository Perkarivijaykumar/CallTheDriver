import { Badge } from '@/components/ui/Badge';
import { Container } from '@/components/ui/Container';
import { CtaButton } from '@/components/ui/CtaButton';
import { Icon } from '@/components/ui/Icon';
import { siteConfig } from '@/lib/site';

const trustPoints = [
  { icon: 'badge-check' as const, label: 'Background-verified drivers' },
  { icon: 'clock' as const, label: `Arrives in ~${siteConfig.stats.avgArrival}` },
  { icon: 'rupee' as const, label: 'No surge pricing, ever' },
];

const bookingOptions = [
  {
    icon: 'bolt' as const,
    slug: 'instant-ride',
    title: 'Instant city ride',
    meta: 'From ₹299 · 2 hours',
  },
  {
    icon: 'road' as const,
    slug: 'outstation',
    title: 'Outstation trip',
    meta: 'From ₹1,499 · per day',
  },
  {
    icon: 'calendar' as const,
    slug: 'hourly-monthly',
    title: 'Hourly or monthly',
    meta: 'From ₹199 · per hour',
  },
];

export function Hero() {
  return (
    <section className="relative min-h-[650px] overflow-hidden bg-brand-50">
      {/* ================= BACKGROUND VIDEO ================= */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <video
          aria-hidden="true"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="h-full w-full object-cover"
        >
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_081042_df7202bf-bd80-4b2b-bbc6-1f09ba2870e9.mp4"
            type="video/mp4"
          />
        </video>
      </div>

      {/* ================= READABILITY OVERLAY ================= */}

      {/* Light on left for text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-white/95 via-white/75 to-white/15"
      />

      {/* Slight top/bottom overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-white/10 via-transparent to-white/25"
      />

      {/* ================= DECORATIVE GLOW ================= */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-0 z-[2] h-[400px] w-[400px] rounded-full bg-accent-200/20 blur-3xl"
      />

      {/* ================= MAIN CONTENT ================= */}
      <Container className="relative z-[3] py-16 sm:py-24 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
          
          {/* ================= LEFT CONTENT ================= */}
          <div className="animate-fade-up">
            <Badge tone="accent">
              <Icon name="pin" className="h-3.5 w-3.5" />
              Serving all of Hyderabad
            </Badge>

            <h1 className="mt-5 text-balance text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              A verified driver
              <br />
              at your door
              <br />
              in{' '}
              <span className="text-brand-600">
                minutes
              </span>
              .
            </h1>

            <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-ink-muted">
              Book a professional driver for your own car — instant city rides,
              outstation trips, or a dedicated driver by the hour or month.
              Transparent rates, no surge, no surprises.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CtaButton href="/book" size="lg">
                Book a Driver Now
              </CtaButton>

              <CtaButton
                href={`tel:${siteConfig.phoneHref}`}
                variant="outline"
                size="lg"
              >
                <Icon name="phone" className="h-4 w-4" />
                Call {siteConfig.phone}
              </CtaButton>
            </div>

            <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3">
              {trustPoints.map((point) => (
                <li
                  key={point.label}
                  className="flex items-center gap-2 text-sm font-medium text-ink-muted"
                >
                  <Icon
                    name={point.icon}
                    className="h-4 w-4 text-emerald-600"
                  />
                  {point.label}
                </li>
              ))}
            </ul>
          </div>

          {/* ================= QUICK ESTIMATE CARD ================= */}
          <div className="relative">
            <div className="rounded-2xl border border-white/70 bg-white/90 p-6 shadow-lift backdrop-blur-md sm:p-7">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
                Quick estimate
              </p>

              <h2 className="mt-1 text-xl font-semibold text-ink">
                What do you need today?
              </h2>

              <ul className="mt-5 space-y-3">
                {bookingOptions.map((option) => (
                  <li key={option.title}>
                    <a
                      href={`/services/${option.slug}`}
                      className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white/70 p-3.5 transition-all duration-300 hover:translate-x-1 hover:border-brand-300 hover:bg-brand-50"
                    >
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600">
                        <Icon
                          name={option.icon}
                          className="h-5 w-5"
                        />
                      </span>

                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-ink">
                          {option.title}
                        </span>

                        <span className="block text-xs text-ink-light">
                          {option.meta}
                        </span>
                      </span>

                      <svg
                        aria-hidden="true"
                        viewBox="0 0 20 20"
                        className="ml-auto h-4 w-4 shrink-0 fill-slate-400"
                      >
                        <path d="M7.3 4.3 5.9 5.7 10.2 10l-4.3 4.3 1.4 1.4L13 10 7.3 4.3Z" />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>

              <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-slate-200/70 pt-5 text-center">
                <div>
                  <dt className="text-xs text-ink-light">
                    Drivers
                  </dt>

                  <dd className="text-lg font-bold text-ink">
                    {siteConfig.stats.drivers}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs text-ink-light">
                    Rides done
                  </dt>

                  <dd className="text-lg font-bold text-ink">
                    {siteConfig.stats.rides}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs text-ink-light">
                    Avg rating
                  </dt>

                  <dd className="text-lg font-bold text-ink">
                    {siteConfig.stats.rating}★
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}