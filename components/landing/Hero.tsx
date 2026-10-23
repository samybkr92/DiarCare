// components/landing/Hero.tsx — full-bleed residence at dusk, headline over the sky
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { MEDIA, HERO_VIDEO } from '@/lib/media';

export function Hero() {
  return (
    <section className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
      <Image
        src={MEDIA.hero.src}
        alt={MEDIA.hero.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-[68%_center]"
      />
      {HERO_VIDEO && (
        <video
          src={HERO_VIDEO}
          poster={MEDIA.hero.src}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover object-[68%_center]"
        />
      )}

      {/* legibility: darken the sky side and the base, a low crimson glow behind the type */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/25 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent" />
      <div className="pointer-events-none absolute -left-[15%] bottom-0 h-[70%] w-[70%] bg-[radial-gradient(ellipse_at_center,rgba(158,11,15,0.32),transparent_65%)]" />

      <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-end px-6 pb-16 sm:pb-24">
        <p className="eyebrow !text-zinc-300">Alger · Tizi Ouzou · Béjaïa</p>

        <h1 className="mt-6 max-w-5xl font-display text-[clamp(2.9rem,6.6vw,6.5rem)] font-normal leading-[0.95] tracking-[-0.02em] text-bone [text-wrap:normal]">
          Votre maison en Algérie,
          <br />
          <em>entre de bonnes mains.</em>
        </h1>

        <p className="mt-7 max-w-md text-[15px] leading-relaxed text-zinc-300 sm:text-base">
          Rénovation, conciergerie et démarches foncières, pilotées depuis la France par une seule équipe sur place.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
          <Link href="/auth/register" className="btn-primary">
            Demander une estimation
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a href="#methode" className="text-sm text-zinc-200 underline-offset-[6px] transition-colors hover:text-white hover:underline">
            Découvrir la méthode
          </a>
        </div>
      </div>
    </section>
  );
}
