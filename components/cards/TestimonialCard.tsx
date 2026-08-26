import { Icon } from '@/components/ui/Icon';

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  area: string;
  rating: number;
};

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
      <div className="flex gap-0.5 text-accent-400" role="img" aria-label={`${testimonial.rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, index) => (
          <Icon
            key={index}
            name="star"
            className={index < testimonial.rating ? 'h-4 w-4' : 'h-4 w-4 text-slate-200'}
          />
        ))}
      </div>
      <blockquote className="mt-4 flex-1 text-pretty leading-relaxed text-ink">
        “{testimonial.quote}”
      </blockquote>
      <figcaption className="mt-5 border-t border-slate-100 pt-4 text-sm">
        <span className="font-semibold text-ink">{testimonial.name}</span>
        <span className="block text-ink-light">
          {testimonial.role} · {testimonial.area}
        </span>
      </figcaption>
    </figure>
  );
}
