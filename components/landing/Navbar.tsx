'use client';
// components/landing/Navbar.tsx
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#showcase', label: 'Propriétés' },
  { href: '#regions', label: 'Régions' },
  { href: '#pricing', label: 'Tarifs' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lang, setLang] = useState<'fr' | 'ar'>('fr');

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-900/80 bg-zinc-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-7 h-7 bg-white flex items-center justify-center">
            <span className="text-black text-xs font-black">DC</span>
          </div>
          <span className="font-semibold text-white tracking-tight">DiarCare</span>
          <span className="hidden sm:block text-xs text-zinc-600 border-l border-zinc-800 pl-2.5 ml-0.5">
            Gestion Patrimoniale
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-zinc-400 hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          {/* Language switcher */}
          <button
            onClick={() => setLang((l) => (l === 'fr' ? 'ar' : 'fr'))}
            className="hidden sm:flex items-center gap-1.5 text-xs text-zinc-500 hover:text-white transition-colors border border-zinc-800 px-2.5 py-1.5"
          >
            {lang === 'fr' ? '🇫🇷 FR' : '🇩🇿 عر'}
          </button>

          <Link href="/auth/login">
            <Button variant="secondary" size="sm">Connexion</Button>
          </Link>
          <Link href="/auth/register">
            <Button variant="primary" size="sm">Commencer</Button>
          </Link>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-1 text-zinc-400"
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-zinc-800 bg-zinc-950 px-6 py-4 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-zinc-400 hover:text-white py-1 transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
