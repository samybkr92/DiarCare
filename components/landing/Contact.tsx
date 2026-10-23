// components/landing/Contact.tsx — closing call to action
import Link from 'next/link';
import { ArrowRight, Mail, Phone } from 'lucide-react';
import { HouseScene } from '@/components/landing/HouseScene';

export function Contact() {
  return (
    <section id="contact" className="px-3 pb-3 sm:px-4 sm:pb-4">
      <div data-rise>
        <div className="mx-auto grid max-w-[1600px] overflow-hidden rounded-[28px] bg-zinc-900 text-white ring-1 ring-white/[0.06] lg:grid-cols-2">
          <div className="flex flex-col justify-between gap-10 p-7 sm:p-12">
            <div>
              <p className="eyebrow text-accent-300">Contact</p>
              <h2 className="font-wide mt-3 text-[clamp(2rem,4vw,3.6rem)] leading-[0.95]">
                <span className="whitespace-nowrap">CONFIEZ-NOUS</span>
                <br />
                LES CLÉS.
              </h2>
              <p className="mt-6 max-w-md text-[15px] leading-relaxed text-white/70">
                Une visio pour faire connaissance, une visite de votre bien, un devis ferme. Sans engagement.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link href="/auth/register" className="btn-primary">
                Demander une estimation
                <ArrowRight className="h-4 w-4" />
              </Link>
              <div className="space-y-1 text-sm text-white/75">
                <p className="flex items-center gap-2 select-all">
                  <Phone className="h-3.5 w-3.5" /> +33 1 89 70 00 00
                </p>
                <p className="flex items-center gap-2 select-all">
                  <Mail className="h-3.5 w-3.5" /> contact@diarcare.dz
                </p>
              </div>
            </div>
          </div>
          <div className="grain relative min-h-[320px] overflow-hidden lg:min-h-[560px]">
            <div data-parallax className="absolute -inset-y-[12%] inset-x-0 will-change-transform">
              <HouseScene uid="contact" palette="night" setting="coast" viewBox="300 160 1150 840" className="absolute inset-0" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
