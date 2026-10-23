'use client';
// components/landing/StickyNav.tsx — compact bar that takes over once the hero scrolls away
import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Logo, LogoMark } from '@/components/brand/Logo';
import { AccountLink, StartLink } from '@/components/landing/AuthLinks';
import { MobileMenu } from '@/components/landing/MobileMenu';
import { LANDING_LINKS } from '@/components/landing/links';
import { cn } from '@/lib/utils';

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
      <nav className="mx-auto flex max-w-[1600px] items-center justify-between gap-2 rounded-full bg-zinc-950/95 p-1.5 ring-1 ring-white/10 sm:pl-3">
        <a href="#" aria-label="DiarCare — haut de page" className="shrink-0">
          <span className="sm:hidden">
            <LogoMark size={40} />
          </span>
          <span className="hidden sm:block">
            <Logo size={34} />
          </span>
        </a>
        <div className="hidden items-center gap-1 lg:flex">
          {LANDING_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="rounded-full px-4 py-2 text-[14px] text-white/70 transition-colors hover:bg-white/10 hover:text-white">
              {l.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <AccountLink
            icon="sm"
            className="hidden h-11 items-center gap-2 rounded-full px-4 text-[14px] text-white/75 transition-colors hover:bg-white/10 hover:text-white md:inline-flex"
            signedInClassName="inline-flex h-11 items-center gap-2 rounded-full bg-paper px-4 text-[14px] font-semibold text-ink transition-colors hover:bg-white"
          />
          <StartLink
            className="inline-flex h-11 items-center gap-2.5 rounded-full bg-paper pl-5 pr-1.5 text-[15px] font-semibold text-ink transition-colors hover:bg-white"
            signedInClassName="hidden h-11 items-center gap-2.5 rounded-full bg-white/10 pl-5 pr-1.5 text-[15px] font-semibold text-white ring-1 ring-white/15 transition-colors hover:bg-white hover:text-ink sm:inline-flex"
          >
            Faire une demande
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-paper">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </StartLink>
          <MobileMenu className="!h-11 !w-11 lg:hidden" />
        </div>
      </nav>
    </div>
  );
}
