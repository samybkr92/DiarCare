'use client';
// components/landing/Services.tsx
import {
  Hammer, Leaf, Zap, Sun, Shield, FileText,
  Home, Video, ArrowRight
} from 'lucide-react';

const SERVICES = [
  {
    icon: Hammer,
    title: 'Rénovation & Construction',
    desc: 'Suivi de chantier en temps réel, paiements jalons via DiarEscrow™, galerie photos/vidéos hebdomadaire.',
    badge: 'Populaire',
  },
  {
    icon: Home,
    title: 'Ménage & Nettoyage Grand Confort',
    desc: 'Nettoyage en profondeur, après travaux, remise en état saisonnière. Équipes certifiées.',
    badge: null,
  },
  {
    icon: Leaf,
    title: 'Jardinage & Entretien Extérieur',
    desc: 'Taille, arrosage, entretien de piscine, traitement de façade — géré depuis la France.',
    badge: null,
  },
  {
    icon: Zap,
    title: 'Plomberie, Électricité & Climatisation',
    desc: "Interventions d'urgence, maintenance préventive, installations conformes aux normes algériennes.",
    badge: null,
  },
  {
    icon: Sun,
    title: 'Préparation Saison "Vacances Sans Soucis"',
    desc: "Révision clim, remplissage citerne d'eau, nettoyage pré-arrivée, remplissage frigo sur liste.",
    badge: 'Estival',
  },
  {
    icon: Shield,
    title: 'DiarGuard™ Inspection & Gardiennage',
    desc: 'Visite physique sur demande, rapport photo, intervention en cas de signalement, trousseau de clés sécurisé.',
    badge: '24/7',
  },
  {
    icon: FileText,
    title: 'Démarches Administratives & Légales',
    desc: 'Livret Foncier, successions, procurations, fiscalité foncière, rendez-vous notaire.',
    badge: null,
  },
  {
    icon: Video,
    title: 'Consultations Vidéo (Zoom)',
    desc: "Réunions 1-on-1 avec votre responsable de région ou notre cabinet d'avocats partenaire.",
    badge: null,
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 border-t border-zinc-800/50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-xl mb-16">
          <p className="section-label mb-3">Nos Services</p>
          <h2 className="heading-lg text-white mb-4">
            Tout ce dont votre bien a besoin,{' '}
            <span className="text-zinc-400">sans que vous bougiez de France.</span>
          </h2>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-800">
          {SERVICES.map((svc) => {
            const Icon = svc.icon;
            return (
              <div
                key={svc.title}
                className="group bg-zinc-950 p-6 flex flex-col gap-4 hover:bg-zinc-900 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="p-2.5 border border-zinc-800 group-hover:border-zinc-700 transition-colors">
                    <Icon className="w-5 h-5 text-zinc-400 group-hover:text-white transition-colors" />
                  </div>
                  {svc.badge && (
                    <span className="text-xs font-medium text-gold border border-gold/30 px-2 py-0.5">
                      {svc.badge}
                    </span>
                  )}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white mb-2">{svc.title}</h3>
                  <p className="text-xs text-zinc-500 leading-relaxed">{svc.desc}</p>
                </div>
                <div className="mt-auto pt-4 border-t border-zinc-800/50">
                  <button className="flex items-center gap-1.5 text-xs text-zinc-600 group-hover:text-zinc-300 transition-colors">
                    En savoir plus <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
