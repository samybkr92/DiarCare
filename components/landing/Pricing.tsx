// components/landing/Pricing.tsx — Formules: three ways to work with us; every price is a free quote
import { ArrowRight, Check } from 'lucide-react';
import { StartLink } from '@/components/landing/AuthLinks';
import { cn } from '@/lib/utils';

const PLANS = [
  {
    name: 'À la demande',
    desc: 'Une visite, un ménage, une réparation : vous demandez, nous vous envoyons un devis.',
    features: ['Devis gratuit et sans engagement', 'Vous ne payez que ce que vous acceptez', 'Photos après chaque intervention'],
    featured: false,
  },
  {
    name: 'Suivi à l’année',
    desc: 'Nous veillons sur votre maison toute l’année, que vous soyez là ou non.',
    features: ['Visites régulières avec photos', 'Petites réparations gérées sur place', 'Préparation de vos séjours', 'Prix adapté à votre bien, sur devis'],
    featured: true,
  },
  {
    name: 'Travaux',
    desc: 'Rénovation complète ou partielle, suivie de près même à distance.',
    features: ['Devis détaillé, poste par poste', 'Chantier suivi en photos', 'Chaque étape payée après votre accord'],
    featured: false,
  },
];

export function Pricing() {
  return (
    <section id="formules" className="mx-auto max-w-[1600px] px-4 py-14 sm:px-8 sm:py-16">
      <div className="flex flex-col items-center gap-3 text-center lg:flex-row lg:items-end lg:justify-between lg:text-left">
        <div>
          <p className="eyebrow text-accent-300">Formules</p>
          <h2 className="font-wide mt-3 text-[clamp(2rem,4.5vw,3.75rem)] leading-none">SANS ENGAGEMENT.</h2>
        </div>
        <p className="max-w-sm text-sm text-white/55">Chaque maison est différente : le prix est fixé avec vous, après un devis gratuit.</p>
      </div>

      <div className="mx-auto mt-10 grid max-w-xl gap-3 lg:max-w-none lg:grid-cols-3">
        {PLANS.map((plan) => (
          <div key={plan.name} data-rise>
            <article
              className={cn(
                'flex h-full flex-col items-center rounded-[28px] p-7 text-center sm:p-8 lg:items-start lg:text-left',
                plan.featured ? 'bg-accent-700 text-white' : 'bg-zinc-900 ring-1 ring-white/[0.06]'
              )}
            >
              <h3 className="font-wide text-2xl">{plan.name}</h3>
              <p className={cn('mt-3 text-sm leading-relaxed', plan.featured ? 'text-white/80' : 'text-white/55')}>{plan.desc}</p>
              <ul className="mt-7 flex-1 space-y-3 text-left">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-3 text-sm">
                    <Check className={cn('mt-0.5 h-4 w-4 shrink-0', plan.featured ? 'text-white' : 'text-accent-300')} />
                    {f}
                  </li>
                ))}
              </ul>
              <StartLink className={cn('btn-lg mt-8 w-full', plan.featured ? 'btn-light' : 'btn-primary')}>
                Demander un devis gratuit
                <ArrowRight className="h-5 w-5" />
              </StartLink>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
