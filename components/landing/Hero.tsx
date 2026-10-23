// components/landing/Hero.tsx — pinned opening scene. On scroll the sky, hills,
// DIARCARE wordmark and house move at different speeds (see ScrollExperience)
import Link from 'next/link';
import { ArrowRight, CalendarCheck, Camera, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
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

// what a client sees arrive in their space, floating over the scene
const NOTES = [
  { icon: Camera, title: 'Rapport photo reçu', meta: 'Chantier · Hydra', pos: 'left-[6%] top-[52%]', delay: '0s' },
  { icon: ShieldCheck, title: 'Paiement libéré', meta: 'Après votre validation', pos: 'right-[6%] top-[56%]', delay: '1.2s' },
  { icon: CalendarCheck, title: 'Visite planifiée', meta: 'Demain · 9 h 30', pos: 'left-[38%] top-[74%]', delay: '0.6s' },
];

export function Hero() {
  return (
    <section data-hero className="relative px-3 pt-3 sm:px-4 sm:pt-4">
      <h1 className="sr-only">DiarCare, la gestion de votre maison en Algérie depuis la France</h1>
      <div className="relative mx-auto max-w-[1600px] overflow-hidden rounded-[28px] bg-night text-white ring-1 ring-white/[0.06]">
        <div className="relative aspect-[3/4] sm:aspect-[16/11] lg:aspect-[16/10]">
          {/* phones: one flat scene with a tighter crop */}
          <HouseScene uid="hero-sm" viewBox="460 120 680 907" className="absolute inset-0 sm:hidden" />

          {/* wider screens: four layers that move apart on scroll */}
          <div className="absolute inset-0 hidden sm:block">
            <div data-layer="sky" className="absolute inset-0 will-change-transform">
              <HouseScene uid="hero-sky" layers={['sky']} />
            </div>
            <div data-layer="hills" className="absolute inset-0 will-change-transform">
              <HouseScene uid="hero-hills" layers={['hills']} />
            </div>
            <div data-layer="word" className="absolute inset-0 will-change-transform">
              <HouseScene uid="hero-word" layers={['wordmark']} wordmark="DIARCARE" />
            </div>
            <div data-layer="house" className="absolute inset-0 origin-bottom will-change-transform">
              <HouseScene uid="hero-house" layers={['house']} />
            </div>
          </div>

          {/* floating notifications */}
          <div className="pointer-events-none absolute inset-0 z-10 hidden md:block">
            {NOTES.map((n) => {
              const Icon = n.icon;
              return (
                <div key={n.title} data-float className={`absolute ${n.pos}`}>
                  <div
                    className="animate-float flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 py-2.5 pl-2.5 pr-5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md"
                    style={{ animationDelay: n.delay }}
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-500/90">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block text-[13px] font-medium">{n.title}</span>
                      <span className="block text-[11px] text-white/60">{n.meta}</span>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* top bar */}
          <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-4 px-5 pt-5 sm:px-8 sm:pt-7">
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
          <div data-hero-copy className="absolute inset-x-0 top-[15%] z-10 hidden grid-cols-3 px-8 text-[15px] leading-snug text-white/85 sm:grid lg:top-[13%] lg:px-10">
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
          <div data-hero-copy className="absolute inset-x-0 bottom-0 z-20 flex flex-wrap items-end justify-between gap-3 px-5 pb-5 sm:px-8 sm:pb-7">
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
            <Link href="/auth/register" className="btn-primary !py-2.5 shadow-glow">
              Demander une estimation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
