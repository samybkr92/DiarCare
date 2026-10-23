// components/landing/Wilayas.tsx — the three wilayas, each with its own scene
import { HouseScene } from '@/components/landing/HouseScene';
import { Reveal } from '@/components/motion/Reveal';

const WILAYAS = [
  {
    code: 'Wilaya 16',
    name: 'ALGER',
    hub: 'Bureau à Hydra',
    note: 'Hydra, El Biar, Sidi Yahia, Ben Aknoun, Bir Mourad Raïs, Bab El Oued.',
    palette: 'dusk' as const,
    setting: 'city' as const,
    viewBox: '760 200 640 800',
  },
  {
    code: 'Wilaya 15',
    name: 'TIZI OUZOU',
    hub: 'Bureau à Taghzout',
    note: 'Toute la Grande Kabylie : maisons de pierre, toitures, villas de montagne.',
    palette: 'sunset' as const,
    setting: 'mountain' as const,
    viewBox: '300 200 640 800',
  },
  {
    code: 'Wilaya 06',
    name: 'BÉJAÏA',
    hub: 'Bureau à Cap Carbon',
    note: 'Littoral et arrière-pays : résidences côtières, protection contre l’air marin.',
    palette: 'night' as const,
    setting: 'coast' as const,
    viewBox: '0 200 640 800',
  },
];

export function Wilayas() {
  return (
    <section id="wilayas" className="mx-auto max-w-[1600px] px-4 pb-14 pt-6 sm:px-8 sm:pb-16">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-accent-600">Où nous intervenons</p>
            <h2 className="font-wide mt-3 text-[clamp(2rem,4.5vw,3.75rem)] leading-none">TROIS WILAYAS.</h2>
          </div>
          <p className="max-w-sm text-sm text-ink/60">Une équipe et un bureau dans chaque wilaya, pour être chez vous en moins de 24 heures.</p>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-3 md:grid-cols-3">
        {WILAYAS.map((w, i) => (
          <Reveal key={w.name} delay={i * 80}>
            <article className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-night text-white">
              <HouseScene uid={`wilaya-${i}`} palette={w.palette} setting={w.setting} viewBox={w.viewBox} className="absolute inset-0" title={`Illustration, ${w.name}`} />
              <div className="absolute inset-x-0 top-0 p-5">
                <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-ink">{w.code}</span>
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-6 pt-16">
                <h3 className="font-wide text-3xl">{w.name}</h3>
                <p className="mt-2 text-sm text-white/90">{w.hub}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-white/65">{w.note}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
