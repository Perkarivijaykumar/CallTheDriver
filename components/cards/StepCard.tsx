export function StepCard({
  step,
  title,
  body,
}: {
  step: number;
  title: string;
  body: string;
}) {
  return (
    <li className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
      <span
        aria-hidden="true"
        className="grid h-11 w-11 place-items-center rounded-full bg-brand-600 text-lg font-bold text-white"
      >
        {step}
      </span>
      <h3 className="mt-4 text-lg font-semibold text-ink">
        <span className="sr-only">Step {step}: </span>
        {title}
      </h3>
      <p className="mt-2 text-pretty text-sm leading-relaxed text-ink-muted">{body}</p>
    </li>
  );
}
