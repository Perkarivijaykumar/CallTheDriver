import { Section, SectionHeading } from '@/components/ui/Section';
import { StepCard } from '@/components/cards/StepCard';

export const bookingSteps = [
  {
    title: 'Tell us what you need',
    body: 'Pick a service, share your pickup point and when you need the driver. It takes under a minute.',
  },
  {
    title: 'We match a verified driver',
    body: 'The nearest available professional is assigned. You get their name, photo and phone number instantly.',
  },
  {
    title: 'Track their arrival',
    body: 'Follow the driver on the way to you and call them directly if you need to adjust the pickup spot.',
  },
  {
    title: 'Hand over the keys',
    body: 'Verify the booking code, hand over your car, and travel. Pay by UPI, card or cash when the trip ends.',
  },
];

export function HowItWorks({
  heading = 'Booking a driver takes about 60 seconds',
  description = 'No calls to make, no negotiating on the street. Four steps from opening the site to being on the road.',
  steps = bookingSteps,
}: {
  heading?: string;
  description?: string;
  steps?: { title: string; body: string }[];
}) {
  return (
    <Section id="how-it-works" className="bg-slate-50">
      <SectionHeading eyebrow="How it works" title={heading} description={description} />
      <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <StepCard key={step.title} step={index + 1} title={step.title} body={step.body} />
        ))}
      </ol>
    </Section>
  );
}
