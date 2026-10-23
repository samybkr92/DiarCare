// components/landing/Wilayas.tsx — one card per wilaya; on scroll each card pins
// and the next one slides over it, the previous shrinking back into the stack
import { StartLink } from '@/components/landing/AuthLinks';
import { ArrowRight } from 'lucide-react';
import { AlgerScene, BejaiaScene, KabylieScene } from '@/components/landing/WilayaScenes';

const WILAYAS = [
  {
    code: 'Wilaya 16',
    name: 'ALGER',
    hub: 'Bureau à Hydra',
    note: 'Hydra, El Biar, Sidi Yahia, Ben Aknoun, Bir Mourad Raïs, Bab El Oued.',
    focus: ['Appartements et villas', 'Rénovation complète', 'Gestion locative'],
    Scene: AlgerScene,
  },
  {
    code: 'Wilaya 15',
    name: 'TIZI OUZOU',
    hub: 'Bureau à Taghzout',
    note: 'Toute la Grande Kabylie, des villages de montagne à la vallée.',
    focus: ['Maisons de pierre', 'Toitures traditionnelles', 'Successions familiales'],
    Scene: KabylieScene,
  },
  {
    code: 'Wilaya 06',
    name: 'BÉJAÏA',
    hub: 'Bureau à Cap Carbon',
    note: 'Le littoral et l’arrière-pays, de Tichy à Akbou.',
    focus: ['Résidences côtières', 'Protection contre l’air marin', 'Préparation estivale'],
    Scene: BejaiaScene,
  },
];

export function Wilayas() {
  return (
    <section id="wilayas" className="mx-auto max-w-[1600px] px-4 pb-24 pt-16 sm:px-8">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow text-accent-300">Où nous intervenons</p>
          <h2 className="font-wide mt-3 text-[clamp(2rem,4.5vw,3.75rem)] leading-none">TROIS WILAYAS.</h2>
        </div>
        <p className="max-w-sm text-sm text-white/55">Une équipe et un bureau dans chaque wilaya, pour être chez vous en moins de 24 heures.</p>
      </div>

      <div className="mt-10 flex flex-col gap-6">
        {WILAYAS.map((w, i) => (
          <article
            key={w.name}
            data-stack-card
            className="relative grid overflow-hidden rounded-[28px] bg-zinc-900 ring-1 ring-white/[0.08] md:sticky md:h-[72vh] md:min-h-[520px] md:grid-cols-2 md:will-change-transform"
            style={{ top: `${96 + i * 22}px` }}
          >
            <div className="flex flex-col justify-between gap-8 p-7 sm:p-10">
              <div>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-ink">{w.code}</span>
                <h3 className="font-wide mt-6 text-[clamp(2.5rem,5vw,4.75rem)] leading-none">{w.name}</h3>
                <p className="mt-4 text-[15px] text-white/80">{w.hub}</p>
                <p className="mt-1 max-w-md text-sm text-white/50">{w.note}</p>
              </div>
              <div>
                <ul className="flex flex-wrap gap-2">
                  {w.focus.map((f) => (
                    <li key={f} className="rounded-full border border-white/15 px-3.5 py-1.5 text-[13px] text-white/75">
                      {f}
                    </li>
                  ))}
                </ul>
                <StartLink className="btn-primary mt-6">
                  Un bien à {w.name.charAt(0) + w.name.slice(1).toLowerCase()} ?
                  <ArrowRight className="h-4 w-4" />
                </StartLink>
              </div>
            </div>
            <div className="grain relative aspect-[4/5] md:aspect-auto">
              <w.Scene uid={`wilaya-${i}`} className="absolute inset-0" />
            </div>
            <div data-stack-shade className="pointer-events-none absolute inset-0 bg-black opacity-0" />
          </article>
        ))}
      </div>
    </section>
  );
}
