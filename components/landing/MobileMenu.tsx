'use client';
// components/landing/MobileMenu.tsx — full-screen menu for phones and tablets.
// The menu is drawn at the root of the page (a portal): the hero's top bar moves and fades on
// scroll, and anything fixed inside a moved element would be stuck inside that bar.
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Logo } from '@/components/brand/Logo';
import { AccountLink, StartLink } from '@/components/landing/AuthLinks';
import { LANDING_LINKS } from '@/components/landing/links';
import { cn } from '@/lib/utils';

export function MobileMenu({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  const menu = (
    <div
      className={cn(
        'fixed inset-0 z-[70] flex flex-col bg-zinc-950 px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-4 transition-[opacity,visibility] duration-300',
        open ? 'visible opacity-100' : 'invisible opacity-0'
      )}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
    >
      <div className="flex items-center justify-between">
        <Logo size={34} />
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Fermer le menu"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/15"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex flex-1 flex-col justify-center gap-2">
        {LANDING_LINKS.map((l, i) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            className={cn(
              'font-wide flex items-center justify-between border-b border-white/10 py-4 text-[clamp(1.75rem,8vw,2.75rem)] leading-none text-paper transition-[opacity,transform] duration-500',
              open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            )}
            style={{ transitionDelay: open ? `${80 + i * 60}ms` : '0ms' }}
          >
            {l.label}
            <ArrowUpRight className="h-6 w-6 text-accent-300" />
          </a>
        ))}
      </nav>

      <div className="flex flex-col gap-3">
        <AccountLink
          guestLabel="Espace client"
          signedInLabel="Retour au tableau de bord"
          icon="md"
          className="btn-ghost btn-lg order-2 w-full"
          signedInClassName="btn-primary btn-lg w-full shadow-glow"
        />
        <StartLink onClick={() => setOpen(false)} className="btn-primary btn-lg w-full shadow-glow" signedInClassName="btn-ghost btn-lg w-full">
          Faire une demande
        </StartLink>
      </div>
    </div>
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Ouvrir le menu"
        aria-expanded={open}
        className={cn(
          'flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink shadow-[0_8px_24px_-8px_rgba(0,0,0,0.5)] transition-transform active:scale-95',
          className
        )}
      >
        <Menu className="h-5 w-5" />
      </button>
      {mounted && createPortal(menu, document.body)}
    </>
  );
}
