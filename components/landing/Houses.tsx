// components/landing/Houses.tsx — four tiles stepped down like a staircase
import Image from 'next/image';
import { Reveal } from '@/components/motion/Reveal';
import { MEDIA, type MediaAsset } from '@/lib/media';
import { cn } from '@/lib/utils';

const HOUSES: { media: MediaAsset; title: string; note: string; arch: boolean; step: string }[] = [
  { media: MEDIA.terraces, title: 'Terrasses & façades', note: 'Ravalement, étanchéité, enduits', arch: false, step: 'lg:mt-0' },
  { media: MEDIA.archHouse, title: 'Entrées & arches', note: 'Menuiseries, ferronnerie, éclairage', arch: true, step: 'lg:mt-20' },
  { media: MEDIA.stairs, title: 'Escaliers extérieurs', note: 'Marches, garde-corps, revêtements', arch: false, step: 'lg:mt-40' },
  { media: MEDIA.roseHouse, title: 'Jardins & bassins', note: 'Entretien, arrosage, piscine', arch: true, step: 'lg:mt-60' },
];

export function Houses() {
  return (
    <section id="maisons" className="mx-auto max-w-6xl px-6 py-28 sm:py-36">
      <Reveal>
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="section-label">Les maisons</p>
            <h2 className="heading-lg mt-5 text-bone">
              Chaque bien, traité <em className="text-zinc-400">comme un monument.</em>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-zinc-400 lg:col-span-4 lg:col-start-9">
            Plans, photos, visite filmée et journal de chantier : chaque dossier est documenté et consultable à tout moment.
          </p>
        </div>
      </Reveal>

      <div className="mt-16 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
        {HOUSES.map((house, i) => (
          <Reveal key={house.title} delay={i * 90} className={house.step}>
            <figure>
              <div className={cn('media-frame zoom aspect-[3/4]', house.arch ? 'arch' : 'rounded-xl')}>
                <Image
                  src={house.media.src}
                  alt={house.media.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-4">
                <p className="font-display text-xl text-bone sm:text-2xl">{house.title}</p>
                <p className="mt-1 text-[13px] text-zinc-500">{house.note}</p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
