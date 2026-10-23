'use client';
// components/landing/StickyNav.tsx — compact bar that takes over once the hero scrolls away
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

const LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#wilayas', label: 'Wilayas' },
  { href: '#tarifs', label: 'Tarifs' },
  { href: '#contact', label: 'Contact' },
];

export function StickyNav() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={cn(
        'fixed inset-x-0 top-0 z-50 px-3 pt-3 transition-all duration-300 sm:px-4',
        shown ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-4 opacity-0'
      )}
    >
      <nav className="mx-auto flex max-w-[1600px] items-center justify-between rounded-full bg-white/85 py-2 pl-6 pr-2 shadow-sm backdrop-blur-md">
        <a href="#" className="font-wide text-lg text-ink">
          DIARCARE
        </a>
        <div className="hidden items-center gap-7 text-[13px] text-ink/70 md:flex">
          {LINKS.map((l) => (
            <a key={l.label} href={l.href} className="transition-colors hover:text-ink">
              {l.label}
            </a>
          ))}
        </div>
        <Link href="/auth/register" className="btn-ink !px-5 !py-2 !text-[13px]">
          Estimation
        </Link>
      </nav>
    </div>
  );
}
