'use client';
// components/landing/Pricing.tsx — two plans and an à-la-carte list
import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { useCurrencyStore } from '@/lib/store';
import { formatCurrency } from '@/lib/currency';
import { Reveal } from '@/components/motion/Reveal';
import { CurrencySwitch } from '@/components/landing/CurrencySwitch';
import { cn } from '@/lib/utils';

const PLANS = [
  {
    id: 'serenite',
    name: 'Sérénité',
    monthlyEur: 79,
    annualEur: 69,
    desc: 'Votre maison surveillée, vos clés en sécurité, un bilan chaque mois.',
    features: [
      'Inspection mensuelle',
      'Rapport photo et contrôle d’humidité',
      'Clés sous scellé d’huissier',
      'Taxes et courrier gérés sur place',
      'Une visio par trimestre',
    ],
    featured: false,
  },
  {
    id: 'prestige',
    name: 'Prestige',
    monthlyEur: 189,
    annualEur: 159,
    desc: 'Le suivi complet : chantiers, séquestre, notaire et conciergerie.',
    features: [
      'Tout Sérénité, inspections illimitées sous 24 h',
      'Supervision de chantier et séquestre',
      'Notaire et livret foncier',
      'Préparation de vos arrivées',
      'Un ingénieur dédié, 7 j/7',
    ],
    featured: true,
  },
];

const ON_DEMAND = [
  { service: 'Ménage complet (moins de 150 m²)', priceEur: 85 },
  { service: 'Inspection d’urgence sous 2 h', priceEur: 45 },
  { service: 'État des lieux locataire', priceEur: 50 },
  { service: 'Dépannage plomberie ou électricité', priceEur: 65 },
  { service: 'Préparation estivale', priceEur: 120 },
  { service: 'Rendez-vous notaire', priceEur: 90 },
];

export function Pricing() {
  const [annual, setAnnual] = useState(true);
  const { currency } = useCurrencyStore();

  return (
    <section id="tarifs" className="mx-auto max-w-[1600px] px-4 py-14 sm:px-8 sm:py-16">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-accent-600">Tarifs</p>
            <h2 className="font-wide mt-3 text-[clamp(2rem,4.5vw,3.75rem)] leading-none">SANS ENGAGEMENT.</h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div role="group" aria-label="Facturation" className="inline-flex rounded-full bg-white p-1 shadow-sm">
              {[
                { value: false, label: 'Mensuel' },
                { value: true, label: 'Annuel −15 %' },
              ].map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => setAnnual(opt.value)}
                  aria-pressed={annual === opt.value}
                  className={cn(
                    'rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors',
                    annual === opt.value ? 'bg-ink text-paper' : 'text-ink/60 hover:text-ink'
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <CurrencySwitch />
          </div>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-3 lg:grid-cols-12">
        {PLANS.map((plan) => {
          const price = annual ? plan.annualEur : plan.monthlyEur;
          return (
            <Reveal key={plan.id} className="lg:col-span-4">
              <article
                className={cn(
                  'flex h-full flex-col rounded-[28px] p-7 sm:p-8',
                  plan.featured ? 'bg-night text-white' : 'bg-white'
                )}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-wide text-2xl">{plan.name}</h3>
                  {plan.featured && <span className="rounded-full bg-accent-500 px-3 py-1 text-xs font-medium text-white">Le plus choisi</span>}
                </div>
                <p className={cn('mt-2 text-sm', plan.featured ? 'text-white/65' : 'text-ink/60')}>{plan.desc}</p>
                <p className="mt-8 flex items-baseline gap-2">
                  <span className="font-wide text-5xl tabular-nums">{formatCurrency(price, currency)}</span>
                  <span className={cn('text-sm', plan.featured ? 'text-white/60' : 'text-ink/50')}>/ mois</span>
                </p>
                <ul className="mt-7 flex-1 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex gap-3 text-sm">
                      <Check className={cn('mt-0.5 h-4 w-4 shrink-0', plan.featured ? 'text-accent-400' : 'text-accent-600')} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/auth/register" className={cn('mt-8 w-full', plan.featured ? 'btn-primary' : 'btn-ink')}>
                  Choisir {plan.name}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            </Reveal>
          );
        })}

        <Reveal className="lg:col-span-4">
          <article className="h-full rounded-[28px] bg-white p-7 sm:p-8">
            <h3 className="font-wide text-2xl">À la carte</h3>
            <p className="mt-2 text-sm text-ink/60">Sans abonnement, devis ferme sous 2 h.</p>
            <ul className="mt-6 divide-y divide-ink/10">
              {ON_DEMAND.map((item) => (
                <li key={item.service} className="flex items-baseline justify-between gap-4 py-3 text-sm">
                  <span>{item.service}</span>
                  <span className="shrink-0 font-medium tabular-nums">{formatCurrency(item.priceEur, currency)}</span>
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
