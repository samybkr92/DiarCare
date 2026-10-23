'use client';
// components/landing/Services.tsx — on wide screens the section pins and the
// cards travel sideways as you scroll (see ScrollExperience); a grid on phones
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Hammer, KeyRound, FileText, Sun, Sparkles, Wrench, Trees, Video } from 'lucide-react';
import { useCurrencyStore } from '@/lib/store';
import { formatCurrency } from '@/lib/currency';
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
    <section id="services" data-hscroll className="relative overflow-hidden py-12 md:flex md:h-screen md:flex-col md:justify-center md:py-0">
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-accent-300">Services</p>
            <h2 className="font-wide mt-3 text-[clamp(2rem,4.5vw,3.75rem)] leading-none">TOUT, SUR PLACE.</h2>
          </div>
          <div className="flex items-center gap-4">
            <p className="hidden max-w-xs text-sm text-white/55 lg:block">
              Intervention ponctuelle ou suivi à l’année. Devis ferme sous deux heures ouvrées.
            </p>
            <CurrencySwitch />
          </div>
        </div>
      </div>

      <div className="mt-10 px-4 sm:px-8 md:mt-12">
        <div data-hscroll-track className="grid gap-3 sm:grid-cols-2 md:flex md:w-max md:gap-4 md:pr-8">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return (
              <Link
                key={s.title}
                href="/auth/register"
                className="group relative flex flex-col overflow-hidden rounded-[28px] bg-zinc-900 p-7 ring-1 ring-white/[0.06] transition-colors hover:bg-accent-700 md:h-[440px] md:w-[360px] md:shrink-0"
              >
                <span className="absolute right-6 top-5 font-wide text-6xl text-white/[0.05] tabular-nums transition-colors group-hover:text-white/10">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.06] text-accent-300 transition-colors group-hover:bg-white/15 group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="font-wide mt-auto pt-16 text-2xl">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/55 group-hover:text-white/80">{s.desc}</p>
                <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                  <span className="text-sm font-medium tabular-nums">
                    {s.fromEur === 0 ? 'Offert' : `dès ${formatCurrency(s.fromEur, currency)}`}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 transition-colors group-hover:border-transparent group-hover:bg-white group-hover:text-ink">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            );
          })}
          <Link
            href="/auth/register"
            className="flex flex-col justify-between rounded-[28px] bg-accent-600 p-7 transition-colors hover:bg-accent-500 md:h-[440px] md:w-[360px] md:shrink-0"
          >
            <p className="font-wide text-3xl leading-tight">UN BESOIN QUI N’EST PAS DANS LA LISTE&nbsp;?</p>
            <span className="mt-10 inline-flex items-center gap-2 text-sm font-medium">
              Décrivez-le, on vous répond sous 2 h
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </div>

      <div className="mx-auto mt-8 hidden w-full max-w-[1600px] px-8 md:block">
        <div className="h-px w-full bg-white/10">
          <div data-hscroll-progress className="h-px w-full origin-left scale-x-0 bg-accent-400" />
        </div>
      </div>
    </section>
  );
}
