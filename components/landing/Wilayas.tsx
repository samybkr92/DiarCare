// components/landing/Wilayas.tsx — one card per wilaya; on scroll each card pins
// and the next one slides over it, the previous shrinking back into the stack
import { ArrowRight } from 'lucide-react';
import { StartLink } from '@/components/landing/AuthLinks';
import { AlgerScene, BejaiaScene, KabylieScene } from '@/components/landing/WilayaScenes';

const WILAYAS = [
  {
    code: 'Wilaya 16',
    name: 'ALGER',
    short: 'Alger',
    note: 'Appartements, villas et locaux, du centre-ville aux hauteurs.',
    types: ['Appartements', 'Villas', 'Locaux'],
    Scene: AlgerScene,
  },
  {
    code: 'Wilaya 15',
    name: 'TIZI OUZOU',
    short: 'Tizi Ouzou',
    note: 'Maisons de village et villas, en ville comme en montagne.',
    types: ['Maisons de village', 'Villas', 'Terrains'],
    Scene: KabylieScene,
  },
  {
    code: 'Wilaya 06',
    name: 'BÉJAÏA',
    short: 'Béjaïa',
    note: 'Maisons et appartements, sur la côte comme à l’intérieur des terres.',
    types: ['Maisons', 'Appartements', 'Terrains'],
    Scene: BejaiaScene,
  },
];

export function Wilayas() {
  return (
    <section id="wilayas" className="mx-auto max-w-[1600px] px-3 pb-24 pt-16 sm:px-8">
      <div className="flex flex-col items-center gap-3 px-2 text-center lg:flex-row lg:items-end lg:justify-between lg:px-0 lg:text-left">
        <div>
          <p className="eyebrow text-accent-300">Où nous intervenons</p>
          <h2 className="font-wide mt-3 text-[clamp(2rem,4.5vw,3.75rem)] leading-none">TROIS WILAYAS.</h2>
        </div>
        <p className="max-w-sm text-sm text-white/55">Votre bien est à Alger, Tizi Ouzou ou Béjaïa ? Nous nous en occupons.</p>
      </div>

      <div className="mt-10 flex flex-col gap-6">
        {WILAYAS.map((w, i) => (
          <article
            key={w.name}
            data-stack-card
            className="sticky flex h-[calc(100svh-7rem)] max-h-[860px] min-h-[540px] flex-col overflow-hidden rounded-[28px] bg-zinc-900 ring-1 ring-white/[0.08] will-change-transform lg:grid lg:h-[72vh] lg:min-h-[520px] lg:grid-cols-2"
            style={{ top: `${84 + i * 16}px` }}
          >
            <div className="grain relative min-h-0 flex-1 lg:order-2">
              <w.Scene uid={`wilaya-${i}`} className="absolute inset-0" />
            </div>
            <div className="flex flex-col items-center gap-5 p-6 text-center sm:p-10 lg:order-1 lg:items-start lg:justify-between lg:text-left">
              <div className="flex flex-col items-center lg:items-start">
                <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-ink">{w.code}</span>
                <h3 className="font-wide mt-4 text-[clamp(2.25rem,5vw,4.75rem)] leading-none lg:mt-6">{w.name}</h3>
                <p className="mt-3 max-w-md text-sm text-white/60 sm:text-[15px]">{w.note}</p>
              </div>
              <div className="flex flex-col items-center gap-5 lg:items-start">
                <ul className="flex flex-wrap justify-center gap-2 lg:justify-start">
                  {w.types.map((t) => (
                    <li key={t} className="rounded-full border border-white/15 px-3.5 py-1.5 text-[13px] text-white/75">
                      {t}
                    </li>
                  ))}
                </ul>
                <StartLink className="btn-primary btn-lg">
                  Un bien à {w.short} ?
                  <ArrowRight className="h-5 w-5" />
                </StartLink>
              </div>
            </div>
            <div data-stack-shade className="pointer-events-none absolute inset-0 bg-black opacity-0" />
          </article>
        ))}
      </div>
    </section>
  );
}
