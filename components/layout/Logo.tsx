import Link from 'next/link';
import Image from 'next/image';
import { siteConfig } from '@/lib/site';
import { cn } from '@/lib/utils';

export function Logo({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <Link
      href="/"
      className={cn('inline-flex items-center gap-2.5 font-semibold tracking-tight', className)}
      aria-label={`${siteConfig.name} home`}
    >
      <Image
        src="/logo.png"
        alt={`${siteConfig.name} logo`}
        width={192}
        height={128}
        className="h-12 w-auto object-contain"
        priority
      />
    </Link>
  );
}
