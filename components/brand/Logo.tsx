'use client';
// components/brand/Logo.tsx — the DiarCare mark: a D drawn as a frame around a keyhole
// (the house we look after, the keys you leave with us), and the DIARCARE wordmark
import { useId } from 'react';
import { cn } from '@/lib/utils';

const D_OUTER = 'M11 5H25A21 21 0 0 1 25 47H11A4 4 0 0 1 7 43V9A4 4 0 0 1 11 5Z';
const D_INNER = 'M13 11H25A15 15 0 0 1 25 41H13Z';
const KEYHOLE = 'M23.1 26.34A5.2 5.2 0 1 1 26.9 26.34L28.7 34.5H21.3Z';

export function LogoMark({ size = 32, className, mono }: { size?: number; className?: string; mono?: string }) {
  const id = useId().replace(/:/g, '');
  const fill = mono ?? `url(#${id})`;
  return (
    <svg width={size} height={size} viewBox="4.5 4 44 44" className={cn('shrink-0', className)} aria-hidden="true">
      {!mono && (
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#c3b9ff" />
            <stop offset="0.5" stopColor="#8b7cf6" />
            <stop offset="1" stopColor="#5442d0" />
          </linearGradient>
        </defs>
      )}
      <path d={`${D_OUTER}${D_INNER}`} fill={fill} fillRule="evenodd" />
      <path d={KEYHOLE} fill={fill} />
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
