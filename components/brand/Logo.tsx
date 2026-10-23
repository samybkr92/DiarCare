'use client';
// components/brand/Logo.tsx — the DiarCare mark: a house at dusk (violet roof, lit window,
// teal arched door) and the DIARCARE wordmark
import { useId } from 'react';
import { cn } from '@/lib/utils';

const WALLS = 'M9 22H39V42H9Z';
const ROOF = 'M4 23L24 6L44 23L40.5 26L24 12L7.5 26Z';
const DOOR = 'M27.8 42V35.72A4.2 4.2 0 1 1 34.2 35.72V42Z';

export function LogoMark({ size = 32, className }: { size?: number; className?: string }) {
  const uid = useId().replace(/:/g, '');
  return (
    <svg width={size} height={size} viewBox="1 1 46 46" className={cn('shrink-0', className)} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-roof`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b3a6ff" />
          <stop offset="1" stopColor="#5f4dcf" />
        </linearGradient>
        <linearGradient id={`${uid}-window`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd27a" />
          <stop offset="1" stopColor="#f2943c" />
        </linearGradient>
      </defs>
      <path d={WALLS} fill="#262a6b" />
      <path d={ROOF} fill={`url(#${uid}-roof)`} />
      <rect x="13" y="27" width="10" height="9" rx="1.2" fill={`url(#${uid}-window)`} />
      <path d="M17.6 27V36M13 31.3H23" stroke="#262a6b" strokeWidth="1.2" />
      <path d={DOOR} fill="#3cc2d3" />
      <rect x="31" y="9" width="4" height="8" fill="#8b7cf6" />
    </svg>
  );
}

export function Logo({ size = 32, className, wordmarkClassName }: { size?: number; className?: string; wordmarkClassName?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <LogoMark size={size} />
      <span
        className={cn('font-wide leading-none tracking-[0.05em] text-paper', wordmarkClassName)}
        style={{ fontSize: Math.round(size * 0.52) }}
      >
        <span style={{ fontWeight: 700 }}>DIAR</span>
        <span style={{ fontWeight: 400 }}>CARE</span>
      </span>
    </span>
  );
}
