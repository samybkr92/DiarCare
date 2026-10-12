'use client';
// components/landing/Pricing.tsx — Luxury subscription & on-demand bento cards
import { useState } from 'react';
import Link from 'next/link';
import { Check, ArrowUpRight, Sparkles, ShieldCheck } from 'lucide-react';
import { useCurrencyStore } from '@/lib/store';
import { formatCurrency } from '@/lib/currency';
import { cn } from '@/lib/utils';

const PLANS = [
  {
    id: 'basic',
    name: 'Sérénité Essentielle',
    monthlyEur: 79,
    annualEur: 69,
    desc: 'La surveillance physique, le gardiennage de clés et les bilans mensuels de votre résidence.',
    features: [
      'Inspection mensuelle certifiée DiarGuard™',
      'Rapport photo 4K & contrôle d\'humidité',
      'Coffre-fort pour clés sous scellé d\'huissier',
      'Gestion des taxes & courriers sur place',
      '1 consultation vidéo trimestrielle',
      'Ligne WhatsApp directe 6j/7',
    ],
    cta: 'Choisir la Sérénité',
    featured: false,
  },
  {
    id: 'concierge',
    name: 'Intendance Prestige & Rénovation',
    monthlyEur: 189,
    annualEur: 159,
    desc: 'L\'expérience complète : suivi de chantier, paiements DiarEscrow™, conciergerie VIP et notaire.',
    features: [
      'Tout le forfait Essentiel inclus',
      'Inspections prioritaires illimitées sous 24h',
      'Supervision de chantier & DiarEscrow™ sécurisé',
      'Préparation de vos arrivées estivales (clim, frigo, eau)',
      'Accompagnement notarié (Livret Foncier & Actes)',
      'Gestion locative & encaissement sécurisé',
      'Interlocuteur unique & ingénieur dédié',
      'Assistance d\'urgence 24h/24 & 7j/7',
    ],
    cta: 'Démarrer Prestige',
    featured: true,
  },
];

const ON_DEMAND = [
  { service: 'Nettoyage Grand Confort (< 150m²)', priceEur: 85 },
  { service: 'Inspection d\'urgence DiarGuard™ sous 2h', priceEur: 45 },
  { service: 'Check-in / Check-out locataires avec état des lieux', priceEur: 50 },
  { service: 'Dépannage plomberie / électricité d\'urgence', priceEur: 65 },
  { service: 'Préparation estivale "Vacances Sans Soucis"', priceEur: 120 },
  { service: 'Consultation juridique avec notaire partenaire', priceEur: 90 },
];

export function Pricing() {
  const [annual, setAnnual] = useState(true);
  const { currency } = useCurrencyStore();

  return (
    <section id="tarifs" className="relative py-24 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col gap-4 mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-white/10 text-[11px] font-mono uppercase tracking-widest text-zinc-300 w-fit">
          <Sparkles className="w-3 h-3 text-gold" />
          TARIFS CLAIRS & SANS ENGAGEMENT
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase leading-[1.08]">
              UN FORFAIT TRANSPARENT,<br />
              <span className="text-zinc-400">RÉSILIEZ À TOUT MOMENT.</span>
            </h2>
          </div>

          {/* Billing Switcher Pill */}
          <div className="flex items-center bg-zinc-900/90 border border-white/10 p-1 rounded-full">
            <button
              onClick={() => setAnnual(false)}
              className={cn(
                'px-4 py-2 text-xs font-semibold rounded-full transition-all',
                !annual ? 'bg-white text-black shadow' : 'text-zinc-400 hover:text-white'
              )}
            >
              Mensuel
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={cn(
                'px-4 py-2 text-xs font-semibold rounded-full transition-all flex items-center gap-1.5',
                annual ? 'bg-white text-black shadow' : 'text-zinc-400 hover:text-white'
              )}
            >
              <span>Annuel</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-gold text-black font-bold">
                -15%
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Pricing Cards Bento */}
      <div className="grid md:grid-cols-2 gap-6 mb-12">
        {PLANS.map((plan) => {
          const price = annual ? plan.annualEur : plan.monthlyEur;
          return (
            <div
              key={plan.id}
              className={cn(
                'relative rounded-3xl p-8 sm:p-10 flex flex-col justify-between transition-all shadow-2xl',
                plan.featured
                  ? 'bg-zinc-900/90 border-2 border-white/30 hover:border-white/50'
                  : 'bg-zinc-900/60 border border-white/10 hover:border-white/20'
              )}
            >
              {plan.featured && (
                <div className="absolute -top-3.5 right-8">
                  <span className="bg-white text-black text-[10px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full shadow-lg border border-white/20">
                    Recommandé Diaspora
                  </span>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-2xl font-bold text-white tracking-tight">
                    {plan.name}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed mb-6">
                  {plan.desc}
                </p>

                {/* Price Display */}
                <div className="py-6 border-y border-white/10 flex items-baseline gap-2 mb-6">
                  <span className="text-4xl sm:text-5xl font-black text-white font-mono tracking-tight">
                    {formatCurrency(price, currency)}
                  </span>
                  <span className="text-xs text-zinc-400 font-mono">/ mois</span>
                  {annual && (
                    <span className="text-[11px] text-zinc-500 font-mono ml-auto">
                      Facturé annuellement
                    </span>
                  )}
                </div>

                {/* Features List */}
                <ul className="flex flex-col gap-3.5 mb-8">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3 text-xs sm:text-sm text-zinc-300">
                      <div className="w-5 h-5 rounded-full bg-zinc-800 flex items-center justify-center shrink-0 mt-0.5 text-white">
                        <Check className="w-3 h-3 text-gold" />
                      </div>
                      <span className="leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <Link
                href="/auth/register"
                className={cn(
                  'w-full py-4 rounded-full font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-xl group',
                  plan.featured
                    ? 'bg-white text-black hover:bg-zinc-200'
                    : 'bg-zinc-800 text-white hover:bg-zinc-700'
                )}
              >
                <span>{plan.cta}</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>
          );
        })}
      </div>

      {/* On-Demand Menu Bento */}
      <div className="bg-zinc-900/60 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h4 className="text-lg font-bold text-white tracking-tight uppercase">
              Interventions Ponctuelles À La Carte
            </h4>
            <p className="text-xs text-zinc-400">
              Besoin d&apos;une seule intervention sans abonnement ? Nos équipes interviennent sous devis ferme.
            </p>
          </div>
          <span className="text-[11px] font-mono text-zinc-400">
            Devis transmis sous 2h ouvrées
          </span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {ON_DEMAND.map((item) => (
            <div
              key={item.service}
              className="p-4 rounded-2xl bg-zinc-950/60 border border-white/5 flex items-center justify-between gap-3 hover:border-white/15 transition-all"
            >
              <span className="text-xs text-zinc-300">{item.service}</span>
              <span className="text-xs font-semibold text-white font-mono shrink-0">
                {formatCurrency(item.priceEur, currency)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
