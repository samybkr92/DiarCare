// components/landing/Hero.tsx — MODUS-style opening: nav, three short lines,
// the DIARCARE wordmark tucked behind the house, category pills at the base
import Link from 'next/link';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { HouseScene } from '@/components/landing/HouseScene';

const NAV = [
  { href: '#services', label: 'Services' },
  { href: '#wilayas', label: 'Wilayas' },
  { href: '#tarifs', label: 'Tarifs' },
  { href: '#contact', label: 'Contact' },
];

const TABS = [
  { href: '#services', label: 'Rénovation' },
  { href: '#services', label: 'Conciergerie' },
  { href: '#services', label: 'Juridique' },
];

export function Hero() {
  return (
    <section className="px-3 pt-3 sm:px-4 sm:pt-4">
      <h1 className="sr-only">DiarCare, la gestion de votre maison en Algérie depuis la France</h1>
      <div className="relative mx-auto max-w-[1600px] overflow-hidden rounded-[28px] bg-night text-white ring-1 ring-white/[0.06]">
        <div className="relative aspect-[3/4] sm:aspect-[16/11] lg:aspect-[16/10]">
          {/* phones get a tighter crop; wider screens draw the wordmark inside the scene */}
          <HouseScene uid="hero-sm" viewBox="460 120 680 907" className="absolute inset-0 sm:hidden" />
          <HouseScene uid="hero" wordmark="DIARCARE" className="absolute inset-0 hidden sm:block" />

          {/* top bar */}
          <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-4 px-5 pt-5 sm:px-8 sm:pt-7">
            <nav className="flex items-center gap-6 text-[13px]">
              <span className="rounded-full bg-white px-4 py-1.5 font-medium text-ink">Accueil</span>
              {NAV.map((item) => (
                <a key={item.label} href={item.href} className="hidden text-white/80 transition-colors hover:text-white md:inline">
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="hidden items-center gap-2 text-[13px] tabular-nums text-white/85 lg:flex">
                <Phone className="h-3.5 w-3.5" />
                +33 1 89 70 00 00
              </span>
              <a
                href="#contact"
                aria-label="Nous écrire"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink transition-transform hover:scale-105"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <Link
                href="/auth/login"
                className="rounded-full border border-white/40 px-4 py-1.5 text-[13px] text-white transition-colors hover:bg-white hover:text-ink"
              >
                Espace client
              </Link>
            </div>
          </div>

          {/* three short lines above the wordmark */}
          <div className="absolute inset-x-0 top-[15%] z-10 hidden grid-cols-3 px-8 text-[15px] leading-snug text-white/85 sm:grid lg:top-[13%] lg:px-10">
            <p>
              Rénovez à distance,
              <br />
              vivez sereinement.
            </p>
            <p className="text-center">
              Votre maison
              <br />
              en Algérie.
            </p>
            <p className="text-right">
              Gérée depuis
              <br />
              la France.
            </p>
          </div>

          {/* phones: wordmark set as text over the sky */}
          <div className="absolute inset-x-0 top-[12%] z-10 px-5 sm:hidden">
            <p aria-hidden="true" className="font-wide text-[12.6vw] leading-none text-[#f6efe3]">
              DIARCARE
            </p>
            <p className="mt-3 text-[14px] leading-snug text-white/85">Votre maison en Algérie, gérée depuis la France.</p>
          </div>

          {/* base: category pills and call to action */}
          <div className="absolute inset-x-0 bottom-0 z-10 flex flex-wrap items-end justify-between gap-3 px-5 pb-5 sm:px-8 sm:pb-7">
            <div className="flex flex-wrap gap-2">
              {TABS.map((tab, i) => (
                <a
                  key={tab.label}
                  href={tab.href}
                  className={
                    i === 0
                      ? 'rounded-full bg-white px-4 py-2 text-[13px] font-medium text-ink'
                      : 'rounded-full bg-black/30 px-4 py-2 text-[13px] text-white backdrop-blur-md transition-colors hover:bg-black/50'
                  }
                >
                  {tab.label}
                </a>
              ))}
            </div>
            <Link href="/auth/register" className="btn-primary !py-2.5">
              Demander une estimation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
