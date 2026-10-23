// components/landing/Statement.tsx — what DiarCare is, in one paragraph and three figures
import { Reveal } from '@/components/motion/Reveal';

const FIGURES = [
  { value: '150+', label: 'chantiers supervisés' },
  { value: '24 h', label: 'pour intervenir sur place' },
  { value: '100 %', label: 'des paiements sous séquestre DiarEscrow™' },
];

export function Statement() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-28 sm:py-36">
      <Reveal>
        <p className="section-label">La maison DiarCare</p>
        <p className="mt-8 max-w-4xl font-display text-[clamp(1.9rem,4vw,3.4rem)] leading-[1.1] tracking-[-0.01em] text-bone">
          Vous vivez en France, votre maison est en Algérie.{' '}
          <span className="text-zinc-500">
            Nous sommes sur place pour la rénover, la surveiller et régler ses papiers. Vous suivez tout en vidéo, depuis
            votre espace client.
          </span>
        </p>
      </Reveal>

      <Reveal delay={120}>
        <dl className="mt-20 grid grid-cols-1 gap-10 border-t border-white/10 pt-10 sm:grid-cols-3">
          {FIGURES.map((f) => (
            <div key={f.label}>
              <dt className="font-display text-6xl leading-none tracking-tight text-bone tabular-nums">{f.value}</dt>
              <dd className="mt-4 max-w-[16rem] text-sm text-zinc-400">{f.label}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
