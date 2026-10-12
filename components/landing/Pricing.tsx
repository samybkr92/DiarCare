'use client';
// components/landing/Pricing.tsx — Subscription + on-demand pricing
import Link from 'next/link';
import { Check, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useState } from 'react';
import { cn } from '@/lib/utils';

const PLANS = [
  {
    id: 'basic',
    name: 'Basic Care',
    monthlyEur: 79,
    annualEur: 69,
    desc: 'L\'essentiel pour protéger et surveiller votre bien à distance.',
    features: [
      'Inspection mensuelle DiarGuard™',
      'Rapport photo mensuel',
      'Gestion courrier & taxes',
      '1 consultation vidéo / trimestre',
      'Support WhatsApp horaires ouvrés',
      'Tableau de bord client',
    ],
    notIncluded: [
      'Rénovation & chantiers',
      'Services ménage illimités',
      'Gestion locative',
    ],
    cta: 'Démarrer Basic',
    featured: false,
  },
  {
    id: 'concierge',
    name: 'Full Concierge',
    monthlyEur: 189,
    annualEur: 159,
    desc: 'Gestion complète et sans compromis de votre patrimoine.',
    features: [
      'Tout Basic Care inclus',
      'Inspections illimitées DiarGuard™',
      'Suivi rénovation + DiarEscrow™',
      'Services ménage & jardinage (2x/mois)',
      'Gestion locative complète',
      '4 consultations vidéo / mois',
      'Représentation juridique & notariale',
      'Support prioritaire 24/7',
      'Gestionnaire dédié personnel',
    ],
    notIncluded: [],
    cta: 'Démarrer Full Concierge',
    featured: true,
  },
];

const ON_DEMAND = [
  { service: 'Nettoyage standard (< 80m²)', price: '45 €' },
  { service: 'Nettoyage grand confort (< 150m²)', price: '85 €' },
  { service: 'Inspection DiarGuard™ urgente', price: '35 €' },
  { service: 'Dépôt / récupération clés', price: '25 €' },
  { service: 'Intervention plomberie (urgence)', price: '65 €' },
  { service: 'Préparation arrivée saisonnière', price: '120 €' },
  { service: 'Consultation vidéo à la carte', price: '60 €' },
];

export function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="py-24 border-t border-zinc-800/50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-xl">
            <p className="section-label mb-3">Tarification Transparente</p>
            <h2 className="heading-lg text-white">
              Un prix clair, <span className="text-gold">aucune surprise.</span>
            </h2>
          </div>

          {/* Billing toggle */}
          <div className="flex items-center gap-3 text-sm">
            <span className={cn('text-sm', !annual ? 'text-white' : 'text-zinc-500')}>Mensuel</span>
            <button
              onClick={() => setAnnual((a) => !a)}
              className={cn(
                'relative w-11 h-6 border transition-colors',
                annual ? 'border-gold bg-gold/10' : 'border-zinc-700 bg-zinc-800'
              )}
            >
              <span
                className={cn(
                  'absolute top-1 w-4 h-4 transition-all',
                  annual ? 'left-6 bg-gold' : 'left-1 bg-zinc-400'
                )}
              />
            </button>
            <span className={cn('text-sm', annual ? 'text-white' : 'text-zinc-500')}>
              Annuel
              <span className="ml-1.5 text-xs text-gold border border-gold/30 px-1.5 py-0.5">-13%</span>
            </span>
          </div>
        </div>

        {/* Plan cards */}
        <div className="grid md:grid-cols-2 gap-px bg-zinc-800 mb-16">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={cn(
                'bg-zinc-950 p-8 flex flex-col gap-6',
                plan.featured && 'bg-zinc-900'
              )}
            >
              {/* Plan header */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-base font-semibold text-white">{plan.name}</h3>
                  {plan.featured && (
                    <span className="text-xs font-medium text-gold border border-gold/30 px-2.5 py-1">
                      Recommandé
                    </span>
                  )}
                </div>
                <p className="text-sm text-zinc-500">{plan.desc}</p>
              </div>

              {/* Price */}
              <div className="py-4 border-t border-b border-zinc-800">
                <span className={cn('text-4xl font-semibold', plan.featured ? 'text-gold' : 'text-white')}>
                  {annual ? plan.annualEur : plan.monthlyEur} €
                </span>
                <span className="text-sm text-zinc-500 ml-1">/mois</span>
                {annual && (
                  <p className="text-xs text-zinc-600 mt-1">
                    Facturé {(annual ? plan.annualEur : plan.monthlyEur) * 12} €/an
                  </p>
                )}
              </div>

              {/* Features */}
              <ul className="flex flex-col gap-2.5">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-zinc-300">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
                {plan.notIncluded.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-zinc-700 line-through">
                    <span className="w-4 h-4 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <div className="mt-auto">
                <Link href="/auth/register">
                  <Button
                    variant={plan.featured ? 'gold' : 'secondary'}
                    className="w-full group"
                  >
                    {plan.cta}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* On-demand table */}
        <div>
          <p className="section-label mb-6">Tarifs À La Demande</p>
          <div className="border border-zinc-800">
            {ON_DEMAND.map((item, i) => (
              <div
                key={item.service}
                className={cn(
                  'flex items-center justify-between px-5 py-3.5',
                  i < ON_DEMAND.length - 1 && 'border-b border-zinc-800'
                )}
              >
                <span className="text-sm text-zinc-400">{item.service}</span>
                <span className="text-sm font-semibold text-white">{item.price}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-zinc-600 mt-3">
            * Tarifs indicatifs hors frais de déplacement. Devis gratuit sous 2h.
          </p>
        </div>
      </div>
    </section>
  );
}
