// components/landing/Intro.tsx — one sentence that lights up word by word on scroll
const SENTENCE =
  'Vous vivez en France, votre maison est en Algérie. Nous la rénovons, la surveillons et réglons ses papiers sur place.';

const FIGURES = [
  { value: '150+', label: 'chantiers supervisés' },
  { value: '24 h', label: 'pour intervenir sur place' },
  { value: '100 %', label: 'des paiements sous séquestre' },
];

export function Intro() {
  return (
    <section data-intro className="relative mx-auto max-w-[1600px] px-4 pb-10 pt-20 sm:px-8 sm:pt-28">
      <div className="pointer-events-none absolute -left-40 top-10 h-[420px] w-[620px] glow-accent opacity-40 blur-2xl" />
      <p className="relative font-wide max-w-5xl text-[clamp(1.75rem,3.6vw,3.25rem)] leading-[1.08]">
        {SENTENCE.split(' ').map((word, i) => (
          <span key={i} data-word className="inline-block">
            {word}&nbsp;
          </span>
        ))}
      </p>
      <dl className="relative mt-14 grid max-w-3xl grid-cols-3 gap-3">
        {FIGURES.map((f) => (
          <div key={f.label} data-rise className="rounded-3xl bg-zinc-900 p-4 ring-1 ring-white/[0.06] sm:p-6">
            <dt className="font-wide whitespace-nowrap text-xl tabular-nums sm:text-4xl">{f.value}</dt>
            <dd className="mt-2 text-xs leading-snug text-white/55 sm:text-[13px]">{f.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
