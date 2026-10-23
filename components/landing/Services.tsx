'use client';
// components/landing/Services.tsx — every service, priced, four to a row
import Link from 'next/link';
import { ArrowUpRight, Hammer, KeyRound, FileText, Sun, Sparkles, Wrench, Trees, Video } from 'lucide-react';
import { useCurrencyStore } from '@/lib/store';
import { formatCurrency } from '@/lib/currency';
import { Reveal } from '@/components/motion/Reveal';
import { CurrencySwitch } from '@/components/landing/CurrencySwitch';

const SERVICES = [
  { icon: Hammer, title: 'Rénovation', desc: 'Chantier suivi par un ingénieur agréé, paiements sous séquestre.', fromEur: 450 },
  { icon: KeyRound, title: 'Clés & rondes', desc: 'Clés sous scellé, inspections régulières, intervention sous 24 h.', fromEur: 89 },
  { icon: FileText, title: 'Livret foncier', desc: 'Actes, cadastre, successions, représentation par procuration.', fromEur: 290 },
  { icon: Sun, title: 'Arrivée estivale', desc: 'Clim révisée, eau et gaz rétablis, ménage fait, frigo rempli.', fromEur: 140 },
  { icon: Sparkles, title: 'Ménage', desc: 'Après travaux ou saisonnier, contrôlé par un superviseur.', fromEur: 75 },
  { icon: Wrench, title: 'Dépannage', desc: 'Plomberie, électricité, climatisation, mises aux normes.', fromEur: 65 },
  { icon: Trees, title: 'Extérieurs', desc: 'Jardin, oliviers, façade anti-humidité, entretien de piscine.', fromEur: 95 },
  { icon: Video, title: 'Visio conseil', desc: 'Un échange avec votre chef de projet ou un juriste.', fromEur: 0 },
];

export function Services() {
  const { currency } = useCurrencyStore();

  return (
    <section id="services" className="mx-auto max-w-[1600px] px-4 py-12 sm:px-8 sm:py-14">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-accent-300">Services</p>
            <h2 className="font-wide mt-3 text-[clamp(2rem,4.5vw,3.75rem)] leading-none">TOUT, SUR PLACE.</h2>
          </div>
          <div className="flex items-center gap-4">
            <p className="hidden max-w-xs text-sm text-white/55 md:block">
              Intervention ponctuelle ou suivi à l’année. Devis ferme sous deux heures ouvrées.
            </p>
            <CurrencySwitch />
          </div>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((s, i) => {
          const Icon = s.icon;
          return (
            <Reveal key={s.title} delay={(i % 4) * 60}>
              <Link
                href="/auth/register"
                className="group flex h-full flex-col rounded-3xl bg-zinc-900 p-6 ring-1 ring-white/[0.06] transition-colors hover:bg-accent-700"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/[0.06] text-accent-300 transition-colors group-hover:bg-white/15 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 transition-colors group-hover:border-white/30 group-hover:bg-white group-hover:text-ink">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <h3 className="font-wide mt-8 text-xl">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-white/55 group-hover:text-white/80">{s.desc}</p>
                <p className="mt-6 text-sm font-medium tabular-nums">
                  {s.fromEur === 0 ? 'Offert' : `dès ${formatCurrency(s.fromEur, currency)}`}
                </p>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
