// components/landing/Hero.tsx — pinned opening scene. On scroll the sky, hills,
// DIARCARE wordmark and house move at different speeds (see ScrollExperience).
// Fills the screen on every device; phones and tablets get a centred composition.
import { ArrowRight, ArrowUpRight, CalendarCheck, Camera, FileText, Hammer, KeyRound, ShieldCheck, UserRound } from 'lucide-react';
import { LogoMark } from '@/components/brand/Logo';
import { AccountLink, StartLink } from '@/components/landing/AuthLinks';
import { HouseScene } from '@/components/landing/HouseScene';
import { MobileMenu } from '@/components/landing/MobileMenu';
import { LANDING_LINKS } from '@/components/landing/links';

const TABS = [
  { href: '#services', label: 'Rénovation', icon: Hammer },
  { href: '#services', label: 'Conciergerie', icon: KeyRound },
  { href: '#services', label: 'Papiers', icon: FileText },
];

// what a client sees arrive in their space, floating over the scene
const NOTES = [
  { icon: Camera, title: 'Rapport photo reçu', meta: 'Dans votre espace client', pos: 'left-3 top-[37%] sm:left-[5%] lg:left-[6%] lg:top-[52%]', delay: '0s' },
  { icon: ShieldCheck, title: 'Paiement libéré', meta: 'Après votre validation', pos: 'right-3 top-[45%] sm:right-[5%] lg:right-[6%] lg:top-[56%]', delay: '1.2s' },
  { icon: CalendarCheck, title: 'Visite planifiée', meta: 'À la date choisie', pos: 'hidden lg:block lg:left-[38%] lg:top-[74%]', delay: '0.6s' },
];

const glass = 'bg-[#0f1446]/60 ring-1 ring-white/15';

export function Hero() {
  return (
    <section data-hero className="relative px-3 pt-3 sm:px-4 sm:pt-4">
      <h1 className="sr-only">DiarCare, la gestion de votre maison en Algérie depuis la France</h1>
      <div className="grain relative mx-auto h-[calc(100svh-1.5rem)] min-h-[600px] max-w-[1600px] overflow-hidden rounded-[28px] bg-night text-white ring-1 ring-white/[0.06] sm:h-[calc(100svh-2rem)] lg:h-[min(calc(100svh-2rem),62.5vw)]">
        {/* sky and hills fill the card on every screen */}
        <div data-layer="sky" className="absolute inset-0 will-change-transform">
          <HouseScene uid="hero-sky" layers={['sky']} />
        </div>
        <div data-layer="hills" className="absolute inset-0 will-change-transform">
          <HouseScene uid="hero-hills" layers={['hills']} />
        </div>

        {/* wordmark: drawn into the scene on computers, set as text on narrower screens */}
        <div data-layer="word" className="absolute inset-0 hidden will-change-transform lg:block">
          <HouseScene uid="hero-word" layers={['wordmark']} wordmark="DIARCARE" />
        </div>
        <div data-layer="word" className="absolute inset-x-0 top-[14%] z-10 text-center will-change-transform sm:top-[15%] lg:hidden">
          <p aria-hidden="true" className="font-wide text-[13vw] leading-none text-[#f6efe3]">
            DIARCARE
          </p>
        </div>

        {/* house: whole scene on computers; on narrower screens the full house sits on the street band */}
        <div data-layer="house" className="absolute inset-0 hidden origin-bottom will-change-transform lg:block">
          <HouseScene uid="hero-house" layers={['house']} />
        </div>
        <div data-layer="house" className="absolute inset-x-0 bottom-[168px] top-0 origin-bottom will-change-transform sm:bottom-[200px] lg:hidden">
          <HouseScene uid="hero-house-m" layers={['house']} viewBox="300 340 1300 660" fit="bottom" />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-[170px] bg-[#1f2350] sm:h-[202px] lg:hidden" />

        {/* floating notifications */}
        <div className="pointer-events-none absolute inset-0 z-10">
          {NOTES.map((n) => (
            <div key={n.title} data-float className={`absolute ${n.pos}`}>
              <div
                className="animate-float flex items-center gap-2.5 rounded-2xl border border-white/15 bg-[#232a7a]/90 py-2 pl-2 pr-4 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)] sm:gap-3 sm:py-2.5 sm:pl-2.5 sm:pr-5"
                style={{ animationDelay: n.delay }}
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent-500/90 sm:h-9 sm:w-9">
                  <n.icon className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-[12px] font-medium sm:text-[13px]">{n.title}</span>
                  <span className="block text-[10px] text-white/60 sm:text-[11px]">{n.meta}</span>
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* top bar */}
        <div className="absolute inset-x-0 top-0 z-30 flex items-center justify-between gap-3 p-3 sm:p-5 lg:p-6">
          <a href="#" aria-label="DiarCare — haut de page" className="rounded-[14px] shadow-[0_8px_24px_-8px_rgba(0,0,0,0.5)] transition-transform hover:scale-105">
            <LogoMark size={46} />
          </a>

          <nav aria-label="Sections" className={`hidden items-center gap-1 rounded-full p-1.5 lg:flex ${glass}`}>
            {LANDING_LINKS.map((item) => (
              <a key={item.href} href={item.href} className="rounded-full px-4 py-2 text-[14px] text-white/80 transition-colors hover:bg-white hover:text-ink">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <AccountLink
              guestLabel="Espace client"
              className={`hidden h-12 items-center gap-2 rounded-full px-5 text-[14px] text-white transition-colors hover:bg-white hover:text-ink sm:inline-flex ${glass}`}
            >
              <UserRound className="h-4 w-4" />
            </AccountLink>
            <StartLink className="hidden h-12 items-center gap-3 rounded-full bg-white pl-5 pr-1.5 text-[14px] font-semibold text-ink transition-colors hover:bg-accent-100 lg:inline-flex">
              Devis gratuit
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-600 text-white">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </StartLink>
            <MobileMenu className="lg:hidden" />
          </div>
        </div>

        {/* computers: three short lines above the wordmark */}
        <div data-hero-copy className="absolute inset-x-0 top-[15%] z-10 hidden grid-cols-3 px-10 text-[15px] leading-snug text-white/85 lg:top-[13%] lg:grid">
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

        {/* phones and tablets: one centred line under the wordmark */}
        <p data-hero-copy className="absolute inset-x-0 top-[calc(14%+15vw)] z-10 mx-auto max-w-[20rem] px-6 text-center text-[15px] leading-snug text-white/85 sm:top-[calc(15%+15vw)] sm:max-w-md sm:text-lg lg:hidden">
          Votre maison en Algérie, rénovée et entretenue pendant que vous vivez en France.
        </p>

        {/* base: what we do, and the call to action */}
        <div
          data-hero-copy
          className="absolute inset-x-0 bottom-0 z-20 flex flex-col items-center gap-3 px-4 pb-5 sm:gap-4 sm:px-8 sm:pb-8 lg:flex-row lg:items-end lg:justify-between lg:pb-7"
        >
          <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
            {TABS.map((tab, i) => (
              <a
                key={tab.label}
                href={tab.href}
                className={
                  i === 0
                    ? 'inline-flex h-10 items-center gap-1.5 rounded-full bg-white px-2.5 text-[12px] font-semibold text-ink sm:h-11 sm:gap-2 sm:px-4 sm:text-sm'
                    : `inline-flex h-10 items-center gap-1.5 rounded-full px-2.5 text-[12px] text-white transition-colors hover:bg-white hover:text-ink sm:h-11 sm:gap-2 sm:px-4 sm:text-sm ${glass}`
                }
              >
                <tab.icon className="hidden h-4 w-4 min-[400px]:block" />
                {tab.label}
              </a>
            ))}
          </div>
          <StartLink className="btn-primary btn-lg w-full max-w-sm shadow-glow-lg sm:w-auto">
            Demander un devis gratuit
            <ArrowRight className="h-5 w-5" />
          </StartLink>
        </div>
      </div>
    </section>
  );
}
