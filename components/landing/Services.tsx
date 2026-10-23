'use client';
// components/landing/Services.tsx — the service menu as a clean priced list
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useCurrencyStore } from '@/lib/store';
import { formatCurrency } from '@/lib/currency';
import { Reveal } from '@/components/motion/Reveal';
import { CurrencySwitch } from '@/components/landing/CurrencySwitch';

const SERVICES = [
  { title: 'Rénovation & maîtrise d’œuvre', desc: 'Suivi de chantier par ingénieur agréé, paiements sous séquestre.', fromEur: 450 },
  { title: 'DiarGuard™ clés & rondes', desc: 'Clés sous scellé, inspections régulières, intervention sous 24 h.', fromEur: 89 },
  { title: 'Livret foncier & notaires', desc: 'Actes, cadastre, successions, représentation par procuration.', fromEur: 290 },
  { title: 'Préparation de l’arrivée', desc: 'Clim révisée, eau et gaz rétablis, ménage fait, frigo rempli.', fromEur: 140 },
  { title: 'Ménage grand confort', desc: 'Après travaux ou saisonnier, contrôlé par un superviseur.', fromEur: 75 },
  { title: 'Plomberie, électricité, climatisation', desc: 'Dépannage d’urgence et mises aux normes.', fromEur: 65 },
  { title: 'Jardins, façades & piscine', desc: 'Taille des oliviers, traitement anti-humidité, entretien du bassin.', fromEur: 95 },
  { title: 'Consultation vidéo', desc: 'Un échange avec votre chef de projet ou un juriste.', fromEur: 0 },
];

export function Services() {
  const { currency } = useCurrencyStore();

  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-28 sm:py-36">
      <div className="grid gap-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <p className="section-label">Services</p>
            <h2 className="heading-lg mt-5 text-bone">Tout ce dont votre bien a besoin.</h2>
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-zinc-400">
              Une intervention ponctuelle ou un suivi à l’année. Devis ferme sous deux heures ouvrées.
            </p>
            <CurrencySwitch className="mt-8" />
          </div>
        </Reveal>

        <ul className="border-t border-white/10 lg:col-span-8">
          {SERVICES.map((service) => (
            <li key={service.title} className="border-b border-white/10">
              <Link
                href="/auth/register"
                className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-2 py-7 transition-colors"
              >
                <h3 className="font-display text-[26px] leading-tight text-zinc-200 transition-colors group-hover:text-white sm:text-3xl">
                  {service.title}
                </h3>
                <span className="flex items-center gap-2 text-sm tabular-nums text-zinc-300">
                  {service.fromEur === 0 ? 'Offerte' : `dès ${formatCurrency(service.fromEur, currency)}`}
                  <ArrowUpRight className="h-4 w-4 text-crimson-500 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </span>
                <p className="col-span-2 max-w-xl text-sm text-zinc-500">{service.desc}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
