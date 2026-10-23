// components/landing/Process.tsx — how a project runs; a line draws through the steps on scroll
const STEPS = [
  { title: 'Visio gratuite', desc: 'Vous nous présentez le bien et ce que vous voulez en faire.' },
  { title: 'Visite & devis', desc: 'Un ingénieur visite sur place et vous envoie un devis ferme.' },
  { title: 'Travaux sécurisés', desc: 'Les fonds restent sous séquestre et sont libérés étape par étape.' },
  { title: 'Suivi en ligne', desc: 'Photos, vidéos et documents arrivent dans votre espace client.' },
];

export function Process() {
  return (
    <section data-process className="px-3 sm:px-4">
      <div className="relative mx-auto max-w-[1600px] overflow-hidden rounded-[28px] bg-night px-6 py-16 text-white ring-1 ring-white/[0.06] sm:px-10 sm:py-20">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[640px] glow-accent opacity-60 blur-2xl" />
        <div className="relative flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-wide text-[clamp(2rem,4.5vw,3.75rem)] leading-none">COMMENT ÇA MARCHE.</h2>
          <p className="max-w-sm text-sm text-white/60">Quatre étapes, un seul interlocuteur du premier appel à la remise des clés.</p>
        </div>

        <div className="relative mt-14">
          <div className="absolute left-0 right-0 top-[27px] hidden h-px bg-white/10 lg:block">
            <div data-process-line className="h-px w-full origin-left scale-x-0 bg-gradient-to-r from-accent-400 to-accent-200" />
          </div>
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {STEPS.map((step, i) => (
              <li key={step.title} data-step className="relative rounded-3xl bg-white/[0.04] p-6 lg:bg-transparent lg:p-0 lg:pr-6">
                <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-night font-wide text-lg tabular-nums ring-1 ring-accent-400/60">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="font-wide mt-6 text-xl">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
