// components/landing/Marquee.tsx — two bands of giant words that slide with the scroll
const ROW_A = ['RÉNOVATION', 'CONCIERGERIE', 'JURIDIQUE', 'CLÉS & RONDES'];
const ROW_B = ['ALGER', 'TIZI OUZOU', 'BÉJAÏA', 'DEPUIS LA FRANCE'];

function Row({ words, outline, dir }: { words: string[]; outline?: boolean; dir: 'left' | 'right' }) {
  const items = [...words, ...words, ...words];
  return (
    <div data-marquee={dir} className="flex w-max items-center gap-10 whitespace-nowrap will-change-transform">
      {items.map((w, i) => (
        <span key={i} className="flex items-center gap-10">
          <span
            className="font-wide text-[clamp(3rem,9vw,8.5rem)] leading-none"
            style={outline ? { color: 'transparent', WebkitTextStroke: '1.5px rgba(243,241,236,0.35)' } : undefined}
          >
            {w}
          </span>
          <span className="text-[clamp(1.5rem,3vw,3rem)] text-accent-400">✦</span>
        </span>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <section aria-hidden="true" className="overflow-hidden py-10 sm:py-14">
      <div className="flex flex-col gap-4">
        <Row words={ROW_A} dir="left" />
        <Row words={ROW_B} outline dir="right" />
      </div>
    </section>
  );
}
