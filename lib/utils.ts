/** Tiny class-name joiner — keeps conditional Tailwind classes readable without a dependency. */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}
