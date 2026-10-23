// components/landing/Intro.tsx — one sentence on what DiarCare does, three figures
import { Reveal } from '@/components/motion/Reveal';

const FIGURES = [
  { value: '150+', label: 'chantiers supervisés' },
  { value: '24 h', label: 'pour intervenir sur place' },
  { value: '100 %', label: 'des paiements sous séquestre' },
];

export function Intro() {
  return (
    <section className="mx-auto max-w-[1600px] px-4 pb-6 pt-14 sm:px-8 sm:pt-16">
      <Reveal>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <p className="font-wide text-[clamp(1.6rem,3.2vw,2.75rem)] leading-[1.1] lg:col-span-7">
            Vous vivez en France, votre maison est en Algérie. Nous la rénovons, la surveillons et réglons ses papiers sur
            place.
          </p>
          <dl className="grid grid-cols-3 gap-4 lg:col-span-5">
            {FIGURES.map((f) => (
              <div key={f.label} className="rounded-3xl bg-zinc-900 p-4 ring-1 ring-white/[0.06] sm:p-5">
                <dt className="font-wide whitespace-nowrap text-xl tabular-nums sm:text-4xl">{f.value}</dt>
                <dd className="mt-2 text-xs leading-snug text-white/55 sm:text-[13px]">{f.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
    </section>
  );
}
