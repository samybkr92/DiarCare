// components/landing/Intro.tsx — one sentence that lights up word by word on scroll
const SENTENCE =
  'Vous vivez en France, votre maison est en Algérie. Nous la rénovons, l’entretenons et suivons ses papiers sur place.';

// what the service is, not made-up numbers
const FIGURES = [
  { value: '3', label: 'wilayas : Alger, Tizi Ouzou, Béjaïa' },
  { value: '0 €', label: 'pour demander un devis' },
  { value: '1', label: 'espace en ligne pour tout suivre' },
];

export function Intro() {
  return (
    <section data-intro className="relative mx-auto max-w-[1600px] overflow-x-clip px-5 pb-10 pt-20 sm:px-8 sm:pt-28">
      <div className="pointer-events-none absolute -left-40 top-10 h-[420px] w-[620px] glow-accent opacity-40" />
      <p className="relative mx-auto max-w-5xl text-center font-wide text-[clamp(1.6rem,3.6vw,3.25rem)] leading-[1.1] lg:mx-0 lg:text-left">
        {SENTENCE.split(' ').map((word, i) => (
          <span key={i} data-word className="inline-block">
            {word}&nbsp;
          </span>
        ))}
      </p>
      <dl className="relative mx-auto mt-12 grid max-w-3xl grid-cols-3 gap-2.5 sm:mt-14 sm:gap-3 lg:mx-0">
        {FIGURES.map((f) => (
          <div key={f.label} data-rise className="rounded-3xl bg-zinc-900 p-4 text-center ring-1 ring-white/[0.06] sm:p-6 lg:text-left">
            <dt className="font-wide text-2xl tabular-nums sm:text-4xl">{f.value}</dt>
            <dd className="mt-2 text-[11px] leading-snug text-white/55 sm:text-[13px]">{f.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
