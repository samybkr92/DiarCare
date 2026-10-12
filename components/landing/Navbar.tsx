'use client';
// components/landing/Navbar.tsx — Lumora / Nestora inspired glass header
import Link from 'next/link';
import { useState } from 'react';
import { Sparkles, ArrowUpRight, Search, Menu, X, User } from 'lucide-react';
import { useCurrencyStore } from '@/lib/store';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { href: '#concept', label: 'Concept' },
  { href: '#showcase', label: 'Propriétés' },
  { href: '#services', label: 'Services & Conciergerie' },
  { href: '#regions', label: 'Wilayas' },
  { href: '#tarifs', label: 'Tarifs' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Concept');
  const { currency, setCurrency } = useCurrencyStore();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 pt-4">
      <nav className="max-w-7xl mx-auto bg-zinc-950/80 backdrop-blur-2xl border border-white/10 rounded-full px-4 sm:px-6 py-2.5 flex items-center justify-between shadow-2xl shadow-black/80">
        {/* Left — Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-black shadow-md group-hover:scale-105 transition-transform">
            <Sparkles className="w-4 h-4 fill-black" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-white tracking-widest text-sm uppercase">
              DIARCARE
            </span>
            <span className="text-[9px] text-zinc-400 tracking-wider font-mono">
              ALGERIA CONCIERGE
            </span>
          </div>
        </Link>

        {/* Middle — Pill Tabs (Lumora style) */}
        <div className="hidden lg:flex items-center bg-zinc-900/90 border border-white/5 rounded-full p-1 gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeTab === link.label;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActiveTab(link.label)}
                className={cn(
                  'px-4 py-1.5 text-xs font-medium rounded-full transition-all duration-200',
                  isActive
                    ? 'bg-zinc-800 text-white shadow-sm'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
                )}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        {/* Right — Actions & User Profile */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Currency Toggle */}
          <button
            onClick={() => setCurrency(currency === 'EUR' ? 'DZD' : 'EUR')}
            className="hidden sm:flex items-center gap-1 text-[11px] font-mono px-3 py-1.5 rounded-full bg-zinc-900 border border-white/5 text-zinc-300 hover:text-white hover:border-white/20 transition-all"
            title="Basculer devise EUR / DZD"
          >
            <span className={cn(currency === 'EUR' ? 'text-white font-semibold' : 'text-zinc-500')}>EUR €</span>
            <span className="text-zinc-600">/</span>
            <span className={cn(currency === 'DZD' ? 'text-gold font-semibold' : 'text-zinc-500')}>DZD د.ج</span>
          </button>

          {/* Quick Contact pill */}
          <a
            href="tel:+33189700000"
            className="hidden xl:flex items-center text-[11px] text-zinc-400 hover:text-zinc-200 font-mono px-3 py-1.5 rounded-full border border-white/5"
          >
            +33 1 89 70 00 00
          </a>

          {/* Login Avatar Pill */}
          <Link
            href="/auth/login"
            className="flex items-center gap-2 text-xs font-medium text-zinc-300 hover:text-white px-3 py-1.5 rounded-full bg-zinc-900/80 border border-white/5 hover:border-white/20 transition-all"
          >
            <div className="w-5 h-5 rounded-full bg-zinc-800 flex items-center justify-center">
              <User className="w-3 h-3 text-zinc-400" />
            </div>
            <span className="hidden sm:inline">Connexion</span>
          </Link>

          {/* White Pill CTA + Arrow (Nestora / Lumora signature) */}
          <Link href="/auth/register" className="flex items-center gap-1 group">
            <span className="bg-white text-black text-xs font-semibold px-4 py-2 rounded-full hover:bg-zinc-200 transition-all shadow-md group-hover:shadow-white/20">
              Espace Client
            </span>
            <span className="w-8 h-8 rounded-full bg-white text-black hidden sm:flex items-center justify-center group-hover:bg-zinc-200 transition-all">
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </span>
          </Link>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 text-zinc-400 hover:text-white rounded-full bg-zinc-900"
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden mt-2 max-w-7xl mx-auto bg-zinc-950/95 backdrop-blur-2xl border border-white/10 rounded-3xl p-5 flex flex-col gap-3 shadow-2xl">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-zinc-300 hover:text-white py-2 px-3 rounded-xl hover:bg-zinc-900 transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 border-t border-zinc-800 flex items-center justify-between">
            <span className="text-xs text-zinc-500 font-mono">Devise: {currency}</span>
            <button
              onClick={() => setCurrency(currency === 'EUR' ? 'DZD' : 'EUR')}
              className="text-xs px-3 py-1 bg-zinc-900 rounded-full border border-zinc-700 text-white"
            >
              Basculer ({currency === 'EUR' ? 'DZD' : 'EUR'})
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
