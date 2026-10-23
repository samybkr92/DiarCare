// components/brand/Logo.tsx — the DiarCare mark: an arched doorway ("diar", homes) on a violet tile
import { cn } from '@/lib/utils';

export function LogoMark({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" className={cn('shrink-0', className)} aria-hidden="true">
      <defs>
        <linearGradient id="dc-mark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a99bfa" />
          <stop offset="1" stopColor="#5f4dcf" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#dc-mark)" />
      <path d="M10 31V18.5a10 10 0 0 1 20 0V31Z" fill="#fff" />
      <path d="M16.5 31v-9.5a3.5 3.5 0 0 1 7 0V31Z" fill="#6a58dc" />
      <rect x="7" y="30.5" width="26" height="2.5" rx="1.25" fill="#fff" />
    </svg>
  );
}

export function Logo({ size = 32, className, wordmarkClassName }: { size?: number; className?: string; wordmarkClassName?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <LogoMark size={size} />
      <span className={cn('font-wide leading-none tracking-tight', wordmarkClassName)} style={{ fontSize: size * 0.56 }}>
        DIARCARE
      </span>
    </span>
  );
}
