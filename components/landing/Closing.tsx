// components/landing/Closing.tsx — last call to action over the residence at night
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { MEDIA } from '@/lib/media';
import { Reveal } from '@/components/motion/Reveal';

export function Closing() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-28">
      <Reveal>
        <div className="media-frame relative min-h-[520px] overflow-hidden rounded-3xl sm:min-h-[600px]">
          <Image src={MEDIA.hero.src} alt="" fill sizes="(min-width: 1152px) 1152px, 100vw" className="object-cover object-[80%_75%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10" />
          <div className="relative flex min-h-[520px] flex-col justify-end p-8 sm:min-h-[600px] sm:p-14">
            <h2 className="max-w-2xl font-display text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.95] tracking-[-0.02em] text-bone">
              Confiez-nous <em>les clés.</em>
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-zinc-300">
              Un premier échange vidéo, une visite de votre bien, un devis ferme. Sans engagement.
            </p>
            <div className="mt-9">
              <Link href="/auth/register" className="btn-glass">
                Demander une estimation
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
