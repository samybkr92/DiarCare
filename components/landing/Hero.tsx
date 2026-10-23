// components/landing/Hero.tsx — pinned opening scene. The sky follows the real sun over
// Algiers (lib/sky.ts): black and starry at night, orange at sunrise, blue by day, red at sunset.
// On scroll the sky, hills, DIARCARE wordmark and house move at different speeds (see ScrollExperience).
import type { CSSProperties } from 'react';
import { ArrowRight, ArrowUpRight, FileText, Hammer, KeyRound, UserRound } from 'lucide-react';
import { LogoMark } from '@/components/brand/Logo';
import { AccountLink, StartLink } from '@/components/landing/AuthLinks';
import { HouseScene } from '@/components/landing/HouseScene';
import { MobileMenu } from '@/components/landing/MobileMenu';
import { SkyClock } from '@/components/landing/SkyClock';
import { LANDING_LINKS } from '@/components/landing/links';
import { algiersClock, momentFor, skyAt } from '@/lib/sky';

const TABS = [
  { href: '#services', label: 'Rénovation', icon: Hammer },
  { href: '#services', label: 'Conciergerie', icon: KeyRound },
  { href: '#services', label: 'Papiers', icon: FileText },
];

const glass = 'bg-[#0b0e1f]/55 ring-1 ring-white/15';
// daylight drawing, darkened and warmed by the hour
const lightStyle: CSSProperties = { filter: 'brightness(var(--hs-bright)) saturate(var(--hs-sat)) sepia(var(--hs-warm))' };
const litStyle: CSSProperties = { opacity: 'var(--hs-lit)' };

export function Hero({ heure }: { heure?: string }) {
  const moment = momentFor(heure);
  const sky = skyAt(moment);

  return (
    <section data-hero className="relative px-3 pt-3 sm:px-4 sm:pt-4">
      <h1 className="sr-only">DiarCare, la gestion de votre maison en Algérie depuis la France</h1>
      <div
        data-hero-scene
        style={sky.vars as CSSProperties}
        className="grain relative mx-auto h-[calc(100svh-1.5rem)] min-h-[600px] max-w-[1600px] overflow-hidden rounded-[28px] bg-[var(--sky-0)] text-white ring-1 ring-white/[0.06] sm:h-[calc(100svh-2rem)] lg:h-[min(calc(100svh-2rem),62.5vw)]"
      >
        {/* sky, sun, moon, stars and clouds */}
        <div data-layer="sky" className="absolute inset-0 will-change-transform">
          <HouseScene uid="hero-sky" palette="live" layers={['sky']} />
        </div>

        {/* hills, with the village lights coming on at dusk */}
        <div data-layer="hills" className="absolute inset-0 will-change-transform">
          <div className="absolute inset-0" style={lightStyle}>
            <HouseScene uid="hero-hills" palette="live" layers={['hills']} />
          </div>
          <div className="absolute inset-0" style={litStyle}>
            <HouseScene uid="hero-village" palette="live" layers={['village']} />
          </div>
        </div>

        {/* black wordmark: drawn into the scene on computers, set as text on narrower screens */}
        <div data-layer="word" className="absolute inset-0 hidden will-change-transform lg:block">
          <HouseScene uid="hero-word" palette="live" layers={['wordmark']} wordmark="DIARCARE" />
        </div>
        <div data-layer="word" className="absolute inset-x-0 top-[14%] z-10 text-center will-change-transform sm:top-[15%] lg:hidden">
          <p aria-hidden="true" className="font-wide text-[13vw] leading-none text-[#06070c]" style={{ WebkitTextStroke: '1px var(--word-edge)' }}>
            DIARCARE
          </p>
        </div>

        {/* house in daylight colours, darkened by the hour, with its lights drawn on top */}
        <div data-layer="house" className="absolute inset-0 hidden origin-bottom will-change-transform lg:block">
          <div className="absolute inset-0" style={lightStyle}>
            <HouseScene uid="hero-house" palette="live" layers={['house']} />
          </div>
          <div className="absolute inset-0" style={litStyle}>
            <HouseScene uid="hero-lights" palette="live" layers={['lights']} />
          </div>
        </div>
        <div data-layer="house" className="absolute inset-x-0 bottom-[168px] top-0 origin-bottom will-change-transform sm:bottom-[200px] lg:hidden">
          <div className="absolute inset-0" style={lightStyle}>
            <HouseScene uid="hero-house-m" palette="live" layers={['house']} viewBox="300 340 1300 660" fit="bottom" />
          </div>
          <div className="absolute inset-0" style={litStyle}>
            <HouseScene uid="hero-lights-m" palette="live" layers={['lights']} viewBox="300 340 1300 660" fit="bottom" />
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-[170px] sm:h-[202px] lg:hidden" style={{ background: 'var(--band)' }} />

        {/* top bar */}
        <div className="absolute inset-x-0 top-0 z-30 flex items-center justify-between gap-2 p-3 sm:p-5 lg:p-6">
          <div className="flex items-center gap-2">
            <a href="#" aria-label="DiarCare — haut de page" className={`flex h-12 w-12 items-center justify-center rounded-full ${glass}`}>
              <LogoMark size={30} />
            </a>
            <SkyClock
              heure={heure}
              initialClock={algiersClock(moment)}
              initialPhase={sky.phase}
              className={`inline-flex h-12 items-center gap-2 rounded-full px-4 text-[13px] text-white sm:text-[14px] ${glass}`}
            />
          </div>

          <nav aria-label="Sections" className={`absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-full p-1.5 xl:flex ${glass}`}>
            {LANDING_LINKS.map((item) => (
              <a key={item.href} href={item.href} className="rounded-full px-4 py-2 text-[14px] text-white/85 transition-colors hover:bg-white hover:text-ink">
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
            <MobileMenu className="xl:hidden" />
          </div>
        </div>

        {/* computers: three short lines above the wordmark, dark by day and light by night */}
        <div
          data-hero-copy
          className="absolute inset-x-0 top-[15%] z-10 hidden grid-cols-3 px-10 text-[15px] font-medium leading-snug lg:top-[13%] lg:grid"
          style={{ color: 'var(--hero-ink)' }}
        >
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
        <p
          data-hero-copy
          className="absolute inset-x-0 top-[calc(14%+15vw)] z-10 mx-auto max-w-[20rem] px-6 text-center text-[15px] font-medium leading-snug sm:top-[calc(15%+15vw)] sm:max-w-md sm:text-lg lg:hidden"
          style={{ color: 'var(--hero-ink)' }}
        >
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
