'use client';
// components/landing/Services.tsx — Luxury Bento services with Lumora aesthetics
import {
  Hammer, Sparkles, Leaf, Zap, Sun, Shield, FileText,
  Home, Video, ArrowUpRight, CheckCircle2
} from 'lucide-react';
import Link from 'next/link';
import { useCurrencyStore } from '@/lib/store';
import { formatCurrency } from '@/lib/currency';
import { cn } from '@/lib/utils';

const SERVICES = [
  {
    icon: Hammer,
    title: 'Rénovation & Maîtrise d\'Œuvre',
    desc: 'Suivi de chantier par ingénieurs agréés, rapports hebdomadaires photo/vidéo 4K et déblocage progressif sous séquestre DiarEscrow™.',
    badge: 'Populaire',
    baseEur: 450,
    wilayas: 'Alger • Tizi Ouzou • Béjaïa',
  },
  {
    icon: Shield,
    title: 'DiarGuard™ Conciergerie & Clés',
    desc: 'Coffre-fort sécurisé sous scellé, rondes régulières d\'inspection, levée de doute et intervention physique sous 24h sur alerte.',
    badge: '24/7 Sécurité',
    baseEur: 89,
    wilayas: 'Alger • Tizi Ouzou • Béjaïa',
  },
  {
    icon: FileText,
    title: 'Livret Foncier & Démarches Notariées',
    desc: 'Obtention d\'actes de propriété, régularisation cadastrale, successions complexes et représentation légale par procuration.',
    badge: 'Officiel',
    baseEur: 290,
    wilayas: 'Cadastre & Notaires Partenaires',
  },
  {
    icon: Sun,
    title: 'Préparation "Vacances Sans Soucis"',
    desc: 'Arrivez l\'esprit libre : révision clim, nettoyage approfondi, mise en eau/gaz, contrôle chauffe-eau et frigo garni sur liste.',
    badge: 'Estival',
    baseEur: 140,
    wilayas: 'Livraison pré-arrivée',
  },
  {
    icon: Home,
    title: 'Ménage & Nettoyage Grand Confort',
    desc: 'Nettoyage minutieux après travaux ou saisonnier. Équipes formées, produits écologiques et contrôle qualité par notre superviseur.',
    badge: null,
    baseEur: 75,
    wilayas: 'Sur réservation 48h',
  },
  {
    icon: Zap,
    title: 'Plomberie, Électricité & Climatisation',
    desc: 'Dépannage d\'urgence, pose de surpresseur, réfection de tableaux électriques et conformité selon normes de sécurité.',
    badge: 'Urgence 24h',
    baseEur: 65,
    wilayas: 'Artisans Vérifiés',
  },
  {
    icon: Leaf,
    title: 'Jardinage, Extérieurs & Façades',
    desc: 'Taille d\'arbres fruitiers, entretien d\'oliviers kabyles, traitement de façade anti-humidité et maintenance de piscine.',
    badge: null,
    baseEur: 95,
    wilayas: 'Saisonnier & Annuel',
  },
  {
    icon: Video,
    title: 'Consultations Vidéo & Expertise',
    desc: 'Visio-conférence 1-on-1 avec votre chef de projet dédié ou nos juristes spécialisés en droit foncier algérien.',
    badge: 'Visio Directe',
    baseEur: 0,
    wilayas: 'Depuis la France',
  },
];

export function Services() {
  const { currency } = useCurrencyStore();

  return (
    <section id="services" className="relative py-24 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col gap-4 mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-white/10 text-[11px] font-mono uppercase tracking-widest text-zinc-300 w-fit">
          <Sparkles className="w-3 h-3 text-gold" />
          CONCIERGERIE & INTENDANCE
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-8">
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase leading-[1.08]">
              TOUT CE DONT VOTRE BIEN A BESOIN,<br />
              <span className="text-zinc-400">GÉRÉ DEPUIS LA FRANCE SANS EFFORT.</span>
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Fini les allers-retours coûteux et les imprévus. Nous assurons la présence physique, la supervision technique et la protection juridique de vos biens.
            </p>
          </div>
        </div>
      </div>

      {/* Luxury Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {SERVICES.map((svc) => {
          const Icon = svc.icon;
          return (
            <div
              key={svc.title}
              className="bg-zinc-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 flex flex-col justify-between hover:border-white/20 transition-all group shadow-xl hover:-translate-y-1 duration-300"
            >
              <div>
                {/* Top row: Icon + Badge */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-zinc-800/90 border border-white/5 flex items-center justify-center text-white group-hover:scale-105 group-hover:border-white/20 transition-all">
                    <Icon className="w-5 h-5 text-zinc-200 group-hover:text-gold transition-colors" />
                  </div>
                  {svc.badge && (
                    <span className="text-[10px] font-mono tracking-wider text-gold px-2.5 py-1 rounded-full bg-gold/10 border border-gold/20 font-semibold">
                      {svc.badge}
                    </span>
                  )}
                </div>

                {/* Title & Desc */}
                <h3 className="text-base font-bold text-white tracking-tight mb-2">
                  {svc.title}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed font-light">
                  {svc.desc}
                </p>
              </div>

              {/* Bottom row: Pricing & Action */}
              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-zinc-500 font-mono block">Tarif estimé</span>
                  <span className="text-xs font-semibold text-white font-mono">
                    {svc.baseEur === 0
                      ? 'Inclus'
                      : `Dès ${formatCurrency(svc.baseEur, currency)}`}
                  </span>
                </div>

                <Link
                  href="/auth/register"
                  className="w-8 h-8 rounded-full bg-zinc-800 border border-white/5 flex items-center justify-center text-zinc-300 group-hover:bg-white group-hover:text-black transition-all"
                  title="Réserver ce service"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
