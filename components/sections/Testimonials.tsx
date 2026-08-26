import { Section, SectionHeading } from '@/components/ui/Section';
import { TestimonialCard, type Testimonial } from '@/components/cards/TestimonialCard';

/** Placeholder social proof — swap for real, attributed reviews before launch. */
export const testimonials: Testimonial[] = [
  {
    quote:
      'I book a driver every Friday for the drive back from Gachibowli. Same quality every time, and the fare never jumps because it is raining.',
    name: 'Sruthi R.',
    role: 'Product manager',
    area: 'Gachibowli',
    rating: 5,
  },
  {
    quote:
      'Took an outstation driver to Vijayawada and back. He knew the NH-65 stretch well, drove steadily, and the quote we agreed was exactly what we paid.',
    name: 'Anil K.',
    role: 'Business owner',
    area: 'Kukatpally',
    rating: 5,
  },
  {
    quote:
      'My father needed a regular driver for hospital visits. The monthly plan gave us the same person daily, and a replacement showed up on his day off.',
    name: 'Meghana P.',
    role: 'Consultant',
    area: 'Madhapur',
    rating: 4,
  },
];

export function Testimonials() {
  return (
    <Section className="bg-slate-50">
      <SectionHeading
        eyebrow="What riders say"
        title="Hyderabad drives with us every day"
        description="From late-night airport runs to daily school drops, here is what regular customers say about the service."
      />
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {testimonials.map((testimonial) => (
          <TestimonialCard key={testimonial.name} testimonial={testimonial} />
        ))}
      </div>
    </Section>
  );
}
