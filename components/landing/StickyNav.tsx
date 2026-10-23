'use client';
// components/landing/StickyNav.tsx — compact bar that takes over once the hero scrolls away
import { Logo } from '@/components/brand/Logo';
import { AccountLink, StartLink } from '@/components/landing/AuthLinks';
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

  // reads only scrollY, which forces no layout; the pinned hero rules out an IntersectionObserver
  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={cn(
        'fixed inset-x-0 top-0 z-50 px-3 pt-3 transition-[opacity,transform] duration-300 sm:px-4',
        shown ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-4 opacity-0'
      )}
    >
      <nav className="mx-auto flex max-w-[1600px] items-center justify-between gap-3 rounded-full bg-zinc-950/95 py-2 pl-3 pr-2 ring-1 ring-white/10 sm:pl-4">
        <a href="#" aria-label="DiarCare — haut de page">
          <Logo size={32} />
        </a>
        <div className="hidden items-center gap-7 text-[13px] text-white/65 md:flex">
          {LINKS.map((l) => (
            <a key={l.label} href={l.href} className="transition-colors hover:text-white">
              {l.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <AccountLink className="hidden rounded-full px-4 py-3 text-sm text-white/75 transition-colors hover:text-white sm:inline-flex" />
          <StartLink className="btn-primary !px-6 !py-3 !text-[15px]">Devis gratuit</StartLink>
        </div>
      </nav>
    </div>
  );
}
