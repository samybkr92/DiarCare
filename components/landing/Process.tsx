// components/landing/Process.tsx — how a project runs; a line draws through the steps on scroll
// (across the page on computers, down the middle on phones and tablets)
const STEPS = [
  { title: 'Votre demande', desc: 'Vous décrivez votre besoin en ligne, nous vous envoyons un devis.' },
  { title: 'Visite sur place', desc: 'Nous passons voir le bien et précisons le devis si besoin.' },
  { title: 'Vous validez', desc: 'Chaque étape n’est payée qu’après votre accord.' },
  { title: 'Suivi en ligne', desc: 'Photos, vidéos et documents arrivent dans votre espace client.' },
];

export function Process() {
  return (
    <section data-process className="px-3 sm:px-4">
      <div className="relative mx-auto max-w-[1600px] overflow-hidden rounded-[28px] bg-night px-6 py-16 text-white ring-1 ring-white/[0.06] sm:px-10 sm:py-20">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[640px] glow-accent opacity-60" />
        <div className="relative flex flex-col items-center gap-4 text-center lg:flex-row lg:items-end lg:justify-between lg:text-left">
          <h2 className="font-wide text-[clamp(2rem,4.5vw,3.75rem)] leading-none">COMMENT ÇA MARCHE.</h2>
          <p className="max-w-sm text-sm text-white/60">Quatre étapes, et tout se suit depuis votre espace client.</p>
        </div>

        <div className="relative mx-auto mt-12 max-w-xl lg:mt-14 lg:max-w-none">
          {/* computers: horizontal line */}
          <div className="absolute left-0 right-0 top-[27px] hidden h-px bg-white/10 lg:block">
            <div data-process-line className="h-px w-full origin-left scale-x-0 bg-gradient-to-r from-accent-400 to-accent-200" />
          </div>
          {/* phones and tablets: vertical line */}
          <div className="absolute bottom-8 left-1/2 top-8 w-px -translate-x-1/2 bg-white/10 lg:hidden">
            <div data-process-vline className="h-full w-px origin-top scale-y-0 bg-gradient-to-b from-accent-400 to-accent-200" />
          </div>
          <ol className="flex flex-col gap-8 lg:grid lg:grid-cols-4 lg:gap-6">
            {STEPS.map((step, i) => (
              <li key={step.title} data-step className="relative flex flex-col items-center gap-3 text-center lg:block lg:pr-6 lg:text-left">
                <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-night font-wide text-lg tabular-nums ring-1 ring-accent-400/60">
                  <span data-step-fade>{String(i + 1).padStart(2, '0')}</span>
                </span>
                <div className="relative max-w-sm bg-night px-3 py-1 lg:max-w-none lg:bg-transparent lg:p-0">
                  <h3 data-step-fade className="font-wide text-xl lg:mt-6">{step.title}</h3>
                  <p data-step-fade className="mt-2 text-sm leading-relaxed text-white/60">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
