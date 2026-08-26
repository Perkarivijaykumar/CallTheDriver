import { Section, SectionHeading } from '@/components/ui/Section';
import { ServiceCard } from '@/components/cards/ServiceCard';
import { services } from '@/lib/services';

export function ServicesGrid({
  heading = 'Three ways to get a driver',
  description = 'Whether it is one trip across town, a weekend on the highway, or a driver you keep on retainer — pick the shape that fits.',
  eyebrow = 'Our services',
  className,
}: {
  heading?: string;
  description?: string;
  eyebrow?: string;
  className?: string;
}) {
  return (
    <Section className={className}>
      <SectionHeading eyebrow={eyebrow} title={heading} description={description} />
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {services.map((service) => (
          <ServiceCard key={service.slug} service={service} />
        ))}
      </div>
    </Section>
  );
}
