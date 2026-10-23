'use client';
// components/landing/Chapters.tsx — the method in three steps.
// Each image pins to the viewport while its glass card scrolls past over it.
import Image from 'next/image';
import { useScrollProgress } from '@/components/motion/useScrollProgress';
import { Reveal } from '@/components/motion/Reveal';
import { MEDIA, type MediaAsset } from '@/lib/media';
import { cn } from '@/lib/utils';

interface Chapter {
  step: string;
  kicker: string;
  title: string;
  body: string;
  points: string[];
  media: MediaAsset;
  align: 'left' | 'right';
}

const CHAPTERS: Chapter[] = [
  {
    step: '01',
    kicker: 'Maîtrise d’œuvre',
    title: 'Rénover',
    body: 'Un ingénieur agréé pilote votre chantier sur place, du devis à la réception des travaux.',
    points: [
      'Rapport photo et vidéo chaque semaine',
      'Artisans vérifiés, devis comparés',
      'Fonds débloqués après votre validation',
    ],
    media: MEDIA.entrance,
    align: 'left',
  },
  {
    step: '02',
    kicker: 'DiarGuard™',
    title: 'Veiller',
    body: 'Vos clés sous scellé, des rondes régulières et une présence physique sous 24 heures en cas d’alerte.',
    points: ['Inspection mensuelle certifiée', 'Contrôle humidité, eau et électricité', 'Maison prête avant votre arrivée'],
    media: MEDIA.roses,
    align: 'right',
  },
  {
    step: '03',
    kicker: 'Livret foncier',
    title: 'Sécuriser',
    body: 'Actes de propriété, cadastre et successions, traités par nos notaires partenaires par procuration.',
    points: ['Régularisation cadastrale', 'Successions et indivisions', 'Chaque pièce dans votre espace client'],
    media: MEDIA.study,
    align: 'left',
  },
];

export function Chapters() {
  return (
    <section id="methode" className="relative">
      <div className="mx-auto max-w-6xl px-6 pb-16">
        <Reveal>
          <p className="section-label">La méthode</p>
          <h2 className="heading-lg mt-5 text-bone">
            Trois gestes,
            <br />
            <em className="text-zinc-400">un seul interlocuteur.</em>
          </h2>
        </Reveal>
      </div>

      {CHAPTERS.map((chapter) => (
        <ChapterPanel key={chapter.step} chapter={chapter} />
      ))}
    </section>
  );
}

function ChapterPanel({ chapter }: { chapter: Chapter }) {
  const { ref, progress } = useScrollProgress<HTMLDivElement>();

  return (
    <div ref={ref} className="relative">
      {/* pinned image */}
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div
          className="absolute inset-0 will-change-transform"
          style={{ transform: `scale(${1.12 - progress * 0.12})` }}
        >
          <Image src={chapter.media.src} alt={chapter.media.alt} fill sizes="100vw" className="object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/25 to-black/65" />
        <span className="absolute bottom-8 right-6 font-display text-[22vw] leading-none text-white/[0.06] sm:right-10 sm:text-[16vw]">
          {chapter.step}
        </span>
      </div>

      {/* text that travels over it */}
      <div className="relative z-10 -mt-[100svh]">
        <div className="h-[65svh]" />
        <div className={cn('mx-auto flex max-w-6xl px-6', chapter.align === 'right' ? 'justify-end' : 'justify-start')}>
          <article className="glass-card w-full max-w-md p-8 sm:p-10">
            <div className="flex items-baseline justify-between">
              <p className="section-label">{chapter.kicker}</p>
              <span className="text-xs tabular-nums text-zinc-500">{chapter.step} / 03</span>
            </div>
            <h3 className="mt-5 font-display text-6xl leading-none text-bone">{chapter.title}</h3>
            <p className="mt-5 text-[15px] leading-relaxed text-zinc-300">{chapter.body}</p>
            <ul className="mt-7 space-y-3 border-t border-white/10 pt-6">
              {chapter.points.map((point) => (
                <li key={point} className="flex items-center gap-3 text-sm text-zinc-300">
                  <span className="h-px w-4 shrink-0 bg-crimson-500" />
                  {point}
                </li>
              ))}
            </ul>
          </article>
        </div>
        <div className="h-[75svh]" />
      </div>
    </div>
  );
}
