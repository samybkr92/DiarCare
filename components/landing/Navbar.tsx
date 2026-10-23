'use client';
// components/landing/Navbar.tsx — floating glass bar, transparent over the hero
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const LINKS = [
  { href: '#methode', label: 'Méthode' },
  { href: '#maisons', label: 'Maisons' },
  { href: '#services', label: 'Services' },
  { href: '#tarifs', label: 'Tarifs' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const solid = scrolled || open;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav
        className={cn(
          'mx-auto flex max-w-6xl items-center justify-between rounded-full border py-2 pl-6 pr-2 transition-all duration-500',
          solid ? 'border-white/10 bg-black/40 backdrop-blur-md' : 'border-transparent bg-transparent'
        )}
      >
        <Link href="/" className="font-display text-[26px] leading-none text-bone">
          DiarCare
        </Link>

        <div className="hidden items-center gap-9 md:flex">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="text-[13px] text-zinc-300 transition-colors hover:text-white">
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <Link href="/auth/login" className="hidden px-4 py-2 text-[13px] text-zinc-300 transition-colors hover:text-white sm:inline-flex">
            Connexion
          </Link>
          <Link href="/auth/register" className="btn-primary !px-5 !py-2.5 !text-[13px]">
            Espace client
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            className="ml-1 flex h-10 w-10 items-center justify-center rounded-full text-zinc-200 hover:bg-white/10 md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="mx-auto mt-2 max-w-6xl rounded-3xl border border-white/10 bg-black/70 p-3 backdrop-blur-md md:hidden">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-2xl px-4 py-3 font-display text-2xl text-bone hover:bg-white/5"
            >
              {link.label}
            </a>
          ))}
          <Link href="/auth/login" className="block rounded-2xl px-4 py-3 text-sm text-zinc-400 hover:bg-white/5">
            Connexion
          </Link>
        </div>
      )}
    </header>
  );
}
