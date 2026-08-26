import { cn } from '@/lib/utils';

export type IconName =
  | 'bolt'
  | 'road'
  | 'calendar'
  | 'shield'
  | 'badge-check'
  | 'clock'
  | 'rupee'
  | 'phone'
  | 'whatsapp'
  | 'mail'
  | 'pin'
  | 'star'
  | 'steering'
  | 'support'
  | 'route'
  | 'check';

const paths: Record<IconName, React.ReactNode> = {
  bolt: <path d="M13 2 4.5 13.2a.6.6 0 0 0 .48.96H10l-1 8.84 8.5-11.2a.6.6 0 0 0-.48-.96H12l1-8.84Z" />,
  road: <path d="M8.2 3h1.9l-.3 4h-2l.4-4Zm5.7 0h1.9l.4 4h-2l-.3-4ZM11 3h2v3.2h-2V3Zm0 5.4h2v3.2h-2V8.4Zm0 5.4h2V17h-2v-3.2Zm0 5.4h2V22h-2v-2.8ZM7.4 9h2l-.3 4h-2l.3-4Zm7.2 0h2l.3 4h-2l-.3-4ZM6.6 15h2l-.5 6h-2l.5-6Zm8.8 0h2l.5 6h-2l-.5-6Z" />,
  calendar: (
    <path d="M7 2a1 1 0 0 1 1 1v1h8V3a1 1 0 1 1 2 0v1h1a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1V3a1 1 0 0 1 1-1Zm12 7H5v10h14V9Zm-9 2v2H8v-2h2Zm4 0v2h-2v-2h2Zm4 0v2h-2v-2h2Zm-8 4v2H8v-2h2Zm4 0v2h-2v-2h2Z" />
  ),
  shield: (
    <path d="M12 2 4 5v6.2c0 4.9 3.3 9.5 8 10.8 4.7-1.3 8-5.9 8-10.8V5l-8-3Zm-1.2 13.6L7.6 12.4 9 11l1.8 1.8L15 8.6l1.4 1.4-5.6 5.6Z" />
  ),
  'badge-check': (
    <path d="m12 1.6 2.3 2 3-.3 1 2.9 2.6 1.6-1 2.9 1 2.9-2.6 1.6-1 2.9-3-.3-2.3 2-2.3-2-3 .3-1-2.9L3.1 14.6l1-2.9-1-2.9 2.6-1.6 1-2.9 3 .3 2.3-2Zm-1.2 13.1 5.3-5.3-1.4-1.4-3.9 3.9-1.8-1.8-1.4 1.4 3.2 3.2Z" />
  ),
  clock: (
    <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 5v5.3l3.7 2.2-1 1.7L11 13.4V7h2Z" />
  ),
  rupee: (
    <path d="M6 3h12v2h-4.1c.6.5 1 1.2 1.3 2H18v2h-2.8c-.4 2.3-2.3 4-4.7 4h-.6l6.3 6.3-1.4 1.4L6.6 13v-2h3.9c1.3 0 2.4-.8 2.8-2H6V7h7.3c-.5-1.2-1.6-2-2.8-2H6V3Z" />
  ),
  phone: (
    <path d="M6.6 3h3.1l1.6 4-2 1.4a12.4 12.4 0 0 0 5.3 5.3l1.4-2 4 1.6v3.1A2.6 2.6 0 0 1 17.4 19 14.4 14.4 0 0 1 5 6.6 2.6 2.6 0 0 1 6.6 3Z" />
  ),
  whatsapp: (
    <>
      <path
        d="M12 3.5a8.5 8.5 0 0 0-7.3 12.9L3.5 20.5l4.3-1.1A8.5 8.5 0 1 0 12 3.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M8.8 8.2c-.3 0-.6.2-.8.5-.2.3-.7.8-.7 1.9s.8 2.2.9 2.4c.1.2 1.6 2.5 4 3.4 2 .8 2.4.6 2.8.6.4-.1 1.3-.5 1.5-1.1.2-.5.2-1 .1-1.1-.1-.1-.3-.2-.6-.3l-1.7-.8c-.3-.1-.5-.2-.7.2l-.7.9c-.1.2-.3.2-.6.1-.3-.1-.9-.3-1.7-1-.6-.5-1-1.1-1.2-1.3-.1-.2 0-.4.1-.5l.4-.5c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.5l-.7-1.8c-.2-.5-.4-.5-.6-.5h-.6Z"
        fill="currentColor"
      />
    </>
  ),
  mail: <path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm9 8.1 8-5.3V7l-8 5.3L4 7v.8l8 5.3Z" />,
  pin: (
    <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
  ),
  star: <path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5-4.8-4.6 6.6-.9 2.9-6Z" />,
  steering: (
    <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 2a8 8 0 0 1 7.7 6H4.3A8 8 0 0 1 12 4Zm-1 8v7.8A8 8 0 0 1 4.1 12H11Zm2 0h6.9a8 8 0 0 1-6.9 7.8V12Z" />
  ),
  support: (
    <path d="M12 2a9 9 0 0 0-9 9v6a3 3 0 0 0 3 3h2v-8H5v-1a7 7 0 1 1 14 0v1h-3v8h2a3 3 0 0 0 3-3v-6a9 9 0 0 0-9-9Z" />
  ),
  route: (
    <path d="M6 2a3 3 0 0 0-1 5.8V11a5 5 0 0 0 5 5h4a3 3 0 0 1 3 3v.2a3 3 0 1 0 2 0V19a5 5 0 0 0-5-5h-4a3 3 0 0 1-3-3V7.8A3 3 0 0 0 6 2Z" />
  ),
  check: <path d="M9.6 16.6 5 12l1.4-1.4 3.2 3.2 8-8L19 7.2l-9.4 9.4Z" />,
};

export function Icon({
  name,
  className,
  title,
}: {
  name: IconName;
  className?: string;
  /** Provide when the icon carries meaning on its own; omit for decorative use. */
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn('h-5 w-5 fill-current', className)}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : 'true'}
      aria-label={title}
    >
      {title ? <title>{title}</title> : null}
      {paths[name]}
    </svg>
  );
}
