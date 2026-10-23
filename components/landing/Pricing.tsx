'use client';
// components/landing/Pricing.tsx — two plans and an à-la-carte list
import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useCurrencyStore } from '@/lib/store';
import { formatCurrency } from '@/lib/currency';
import { Reveal } from '@/components/motion/Reveal';
import { CurrencySwitch } from '@/components/landing/CurrencySwitch';
import { cn } from '@/lib/utils';

const PLANS = [
  {
    id: 'essentiel',
    name: 'Sérénité',
    monthlyEur: 79,
    annualEur: 69,
    desc: 'La surveillance de votre maison, vos clés en sécurité et un bilan chaque mois.',
    features: [
      'Inspection mensuelle DiarGuard™',
      'Rapport photo et contrôle d’humidité',
      'Clés sous scellé d’huissier',
      'Taxes et courrier gérés sur place',
      'Une consultation vidéo par trimestre',
    ],
    cta: 'Choisir Sérénité',
    featured: false,
  },
  {
    id: 'prestige',
    name: 'Prestige',
    monthlyEur: 189,
    annualEur: 159,
    desc: 'Le suivi complet : chantiers, séquestre DiarEscrow™, notaire et conciergerie.',
    features: [
      'Tout Sérénité, avec inspections illimitées sous 24 h',
      'Supervision de chantier et paiements sous séquestre',
      'Accompagnement notarié et livret foncier',
      'Préparation de vos arrivées estivales',
      'Un ingénieur dédié, joignable 7 j/7',
    ],
    cta: 'Choisir Prestige',
    featured: true,
  },
];

const ON_DEMAND = [
  { service: 'Ménage grand confort (moins de 150 m²)', priceEur: 85 },
  { service: 'Inspection d’urgence sous 2 h', priceEur: 45 },
  { service: 'Entrée ou sortie de locataire avec état des lieux', priceEur: 50 },
  { service: 'Dépannage plomberie ou électricité', priceEur: 65 },
  { service: 'Préparation estivale complète', priceEur: 120 },
  { service: 'Consultation avec un notaire partenaire', priceEur: 90 },
];

export function Pricing() {
  const [annual, setAnnual] = useState(true);
  const { currency } = useCurrencyStore();

  return (
    <section id="tarifs" className="mx-auto max-w-6xl px-6 py-28 sm:py-36">
      <Reveal>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="section-label">Tarifs</p>
            <h2 className="heading-lg mt-5 text-bone">
              Un forfait clair, <em className="text-zinc-400">sans engagement.</em>
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div role="group" aria-label="Facturation" className="inline-flex rounded-full border border-white/10 p-1">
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
                    annual === opt.value ? 'bg-bone text-black' : 'text-zinc-400 hover:text-white'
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

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {PLANS.map((plan, i) => {
          const price = annual ? plan.annualEur : plan.monthlyEur;
          return (
            <Reveal key={plan.id} delay={i * 100}>
              <article
                className={cn(
                  'relative flex h-full flex-col overflow-hidden rounded-3xl border p-8 sm:p-10',
                  plan.featured ? 'border-crimson-700/70 bg-zinc-900' : 'border-white/10'
                )}
                style={plan.featured ? { boxShadow: '0 0 60px -20px rgba(220,38,38,0.45)' } : undefined}
              >
                {plan.featured && (
                  <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(158,11,15,0.35),transparent_70%)]" />
                )}
                <div className="relative flex items-center justify-between">
                  <h3 className="font-display text-4xl text-bone">{plan.name}</h3>
                  {plan.featured && (
                    <span className="rounded-full border border-crimson-700/60 px-3 py-1 text-[11px] text-crimson-200">
                      Le plus choisi
                    </span>
                  )}
                </div>
                <p className="relative mt-3 text-sm leading-relaxed text-zinc-400">{plan.desc}</p>

                <div className="relative mt-8 flex items-baseline gap-2 border-y border-white/10 py-7">
                  <span className="font-display text-6xl leading-none tabular-nums text-bone">
                    {formatCurrency(price, currency)}
                  </span>
                  <span className="text-sm text-zinc-500">/ mois</span>
                </div>

                <ul className="relative mt-7 flex-1 space-y-3.5">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-3 text-sm text-zinc-300">
                      <span className="mt-[9px] h-px w-3 shrink-0 bg-crimson-500" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/auth/register"
                  className={cn('relative mt-10 w-full', plan.featured ? 'btn-primary' : 'btn-secondary')}
                >
                  {plan.cta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            </Reveal>
          );
        })}
      </div>

      <Reveal>
        <div className="mt-16">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="font-display text-3xl text-bone">À la carte</h3>
            <p className="text-sm text-zinc-500">Sans abonnement, devis ferme sous 2 h ouvrées</p>
          </div>
          <ul className="mt-6 grid border-t border-white/10 sm:grid-cols-2 sm:gap-x-12">
            {ON_DEMAND.map((item) => (
              <li key={item.service} className="flex items-baseline justify-between gap-6 border-b border-white/10 py-4">
                <span className="text-sm text-zinc-300">{item.service}</span>
                <span className="shrink-0 text-sm tabular-nums text-zinc-400">{formatCurrency(item.priceEur, currency)}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
