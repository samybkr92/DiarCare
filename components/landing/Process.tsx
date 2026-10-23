// components/landing/Process.tsx — how a project runs, in order
import { Reveal } from '@/components/motion/Reveal';

const STEPS = [
  { title: 'Visio gratuite', desc: 'Vous nous présentez le bien et ce que vous voulez en faire.' },
  { title: 'Visite & devis', desc: 'Un ingénieur visite sur place et vous envoie un devis ferme.' },
  { title: 'Travaux sécurisés', desc: 'Les fonds restent sous séquestre et sont libérés étape par étape.' },
  { title: 'Suivi en ligne', desc: 'Photos, vidéos et documents arrivent dans votre espace client.' },
];

export function Process() {
  return (
    <section className="px-3 sm:px-4">
      <div className="mx-auto max-w-[1600px] rounded-[28px] bg-night px-6 py-14 text-white ring-1 ring-white/[0.06] sm:px-10 sm:py-16">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="font-wide text-[clamp(2rem,4.5vw,3.75rem)] leading-none">COMMENT ÇA MARCHE.</h2>
            <p className="max-w-sm text-sm text-white/60">Quatre étapes, un seul interlocuteur du premier appel à la remise des clés.</p>
          </div>
        </Reveal>
        <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <li key={step.title} className="rounded-3xl bg-white/[0.06] p-6">
              <span className="font-wide text-5xl text-accent-300 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="font-wide mt-6 text-xl">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
