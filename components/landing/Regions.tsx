// components/landing/Regions.tsx — the three wilayas we cover
import { Reveal } from '@/components/motion/Reveal';

const REGIONS = [
  { code: 'Wilaya 16', name: 'Alger', hub: 'Bureau à Hydra', areas: 'Hydra, El Biar, Sidi Yahia, Ben Aknoun, Bir Mourad Raïs, Bab El Oued' },
  { code: 'Wilaya 15', name: 'Tizi Ouzou', hub: 'Bureau à Taghzout', areas: 'Toute la Grande Kabylie : maisons de pierre, toitures traditionnelles, villas de montagne' },
  { code: 'Wilaya 06', name: 'Béjaïa', hub: 'Bureau à Cap Carbon', areas: 'Littoral et arrière-pays : résidences côtières, protection contre l’air marin' },
];

export function Regions() {
  return (
    <section id="wilayas" className="mx-auto max-w-6xl px-6 pb-28 sm:pb-36">
      <Reveal>
        <p className="section-label">Où nous intervenons</p>
        <div className="mt-10 grid border-y border-white/10 sm:grid-cols-3 sm:divide-x sm:divide-white/10">
          {REGIONS.map((region) => (
            <div key={region.name} className="border-b border-white/10 py-10 last:border-b-0 sm:border-b-0 sm:px-8 sm:first:pl-0">
              <p className="text-xs tabular-nums text-zinc-500">{region.code}</p>
              <h3 className="mt-3 font-display text-5xl leading-none text-bone">{region.name}</h3>
              <p className="mt-5 text-sm text-zinc-300">{region.hub}</p>
              <p className="mt-1 text-sm text-zinc-500">{region.areas}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
