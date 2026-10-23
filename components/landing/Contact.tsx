// components/landing/Contact.tsx — closing call to action
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { StartLink } from '@/components/landing/AuthLinks';
import { HouseScene } from '@/components/landing/HouseScene';

export function Contact() {
  return (
    <section id="contact" className="px-3 pb-3 sm:px-4 sm:pb-4">
      <div data-rise>
        <div className="mx-auto grid max-w-[1600px] overflow-hidden rounded-[28px] bg-zinc-900 text-white ring-1 ring-white/[0.06] lg:grid-cols-2">
          <div className="flex flex-col items-center justify-between gap-10 p-7 text-center sm:p-12 lg:items-start lg:text-left">
            <div className="flex flex-col items-center lg:items-start">
              <p className="eyebrow text-accent-300">Contact</p>
              <h2 className="font-wide mt-3 text-[clamp(2rem,4vw,3.6rem)] leading-[0.95]">
                <span className="whitespace-nowrap">CONFIEZ-NOUS</span>
                <br />
                LES CLÉS.
              </h2>
              <p className="mt-6 max-w-md text-[15px] leading-relaxed text-white/70">
                Décrivez votre besoin en quelques minutes depuis votre espace. Le devis est gratuit et sans engagement.
              </p>
            </div>
            <div className="flex w-full flex-col items-center gap-4 lg:items-start">
              <StartLink className="btn-primary btn-lg w-full max-w-sm shadow-glow sm:w-auto">
                Demander un devis gratuit
                <ArrowRight className="h-5 w-5" />
              </StartLink>
              <p className="flex items-center gap-2 text-sm text-white/70">
                <CheckCircle2 className="h-4 w-4 text-accent-300" /> Gratuit, sans engagement.
              </p>
            </div>
          </div>
          <div className="grain relative min-h-[300px] overflow-hidden sm:min-h-[420px] lg:min-h-[560px]">
            <div data-parallax className="absolute -inset-y-[12%] inset-x-0 will-change-transform">
              <HouseScene uid="contact" palette="night" setting="coast" viewBox="300 160 1150 840" className="absolute inset-0" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
