import { cn } from '@/lib/utils';

const controlClasses =
  'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-ink placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20';

export function Field({
  label,
  htmlFor,
  hint,
  required,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  required?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={htmlFor} className="text-sm font-semibold text-ink">
        {label}
        {required ? (
          <span className="ml-1 text-accent-600" aria-hidden="true">
            *
          </span>
        ) : (
          <span className="ml-1 font-normal text-ink-light">(optional)</span>
        )}
      </label>
      {children}
      {hint ? (
        <p id={`${htmlFor}-hint`} className="text-xs text-ink-light">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function TextInput({
  id,
  name,
  type = 'text',
  hint,
  className,
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & { id: string; name: string; hint?: boolean }) {
  return (
    <input
      id={id}
      name={name}
      type={type}
      className={cn(controlClasses, className)}
      aria-describedby={hint ? `${id}-hint` : undefined}
      {...rest}
    />
  );
}

export function TextArea({
  id,
  name,
  rows = 5,
  className,
  ...rest
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { id: string; name: string }) {
  return (
    <textarea id={id} name={name} rows={rows} className={cn(controlClasses, className)} {...rest} />
  );
}

export function Select({
  id,
  name,
  children,
  className,
  ...rest
}: React.SelectHTMLAttributes<HTMLSelectElement> & { id: string; name: string }) {
  return (
    <select id={id} name={name} className={cn(controlClasses, 'appearance-none', className)} {...rest}>
      {children}
    </select>
  );
}

/** Honeypot field — Web3Forms drops submissions where this is filled. */
export function Honeypot() {
  return (
    <input
      type="checkbox"
      name="botcheck"
      tabIndex={-1}
      aria-hidden="true"
      className="hidden"
      defaultChecked={false}
    />
  );
}

export function FormAlert({ tone, children }: { tone: 'success' | 'error'; children: React.ReactNode }) {
  return (
    <p
      role="status"
      aria-live="polite"
      className={cn(
        'rounded-xl px-4 py-3 text-sm',
        tone === 'success'
          ? 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-100'
          : 'bg-red-50 text-red-800 ring-1 ring-red-100',
      )}
    >
      {children}
    </p>
  );
}
