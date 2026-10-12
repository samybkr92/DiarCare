'use client';
// components/landing/Hero.tsx
import Link from 'next/link';
import { ArrowRight, MapPin, Shield, Clock } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ShowcaseViewer } from '@/components/ui/ShowcaseViewer';

const DEMO_FRAMES = [
  {
    url: 'https://images.unsplash.com/photo-1555636222-cae831e670b3?w=1600&q=80',
    label: 'Vue principale — Biens Alger',
    alt: 'Villa Alger',
  },
  {
    url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=80',
    label: 'Salon rénové — Tizi Ouzou',
    alt: 'Salon',
  },
  {
    url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1600&q=80',
    label: 'Terrasse — Béjaïa',
    alt: 'Terrasse vue mer',
  },
  {
    url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1600&q=80',
    label: 'Chambre principale — Alger',
    alt: 'Chambre',
  },
];

const REGION_BADGES = ['Alger', 'Tizi Ouzou', 'Béjaïa'];

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col pt-16">
      {/* Two-column layout */}
      <div className="flex-1 max-w-7xl mx-auto w-full px-6 grid lg:grid-cols-2 gap-12 items-center py-20">
        {/* Left — Copy */}
        <div className="flex flex-col gap-8">
          {/* Region badges */}
          <div className="flex flex-wrap gap-2">
            {REGION_BADGES.map((region) => (
              <span
                key={region}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 border border-zinc-800 px-3 py-1.5"
              >
                <MapPin className="w-3 h-3" />
                {region}
              </span>
            ))}
          </div>

          {/* Headline */}
          <h1 className="text-4xl lg:text-5xl xl:text-6xl font-semibold tracking-tight leading-[1.1] text-white">
            Gérez, rénovez et valorisez votre{' '}
            <span className="text-gold">patrimoine</span> en Algérie depuis la France{' '}
            <span className="text-zinc-400">en toute sérénité.</span>
          </h1>

          {/* Sub-copy */}
          <p className="text-base text-zinc-400 leading-relaxed max-w-lg">
            Plateforme de gestion premium pour la diaspora algérienne en France. Suivi de
            rénovation en temps réel, services à la demande, représentation légale, et
            consultations vidéo avec vos responsables de terrain.
          </p>

          {/* Trust signals */}
          <div className="flex flex-wrap gap-6 text-xs text-zinc-500">
            <span className="flex items-center gap-2">
              <Shield className="w-3.5 h-3.5 text-gold" />
              Paiements DiarEscrow™ sécurisés
            </span>
            <span className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-gold" />
              Intervention sous 24h
            </span>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3">
            <Link href="/auth/register">
              <Button variant="primary" size="lg" className="group">
                Créer mon espace
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="#showcase">
              <Button variant="secondary" size="lg">
                Voir les propriétés
              </Button>
            </Link>
          </div>

          {/* Social proof */}
          <div className="flex items-center gap-6 pt-4 border-t border-zinc-800">
            <div>
              <p className="text-xl font-semibold text-white">+340</p>
              <p className="text-xs text-zinc-500">Propriétaires gérés</p>
            </div>
            <div className="w-px h-8 bg-zinc-800" />
            <div>
              <p className="text-xl font-semibold text-white">3</p>
              <p className="text-xs text-zinc-500">Wilayas couvertes</p>
            </div>
            <div className="w-px h-8 bg-zinc-800" />
            <div>
              <p className="text-xl font-semibold text-gold">4.9★</p>
              <p className="text-xs text-zinc-500">Satisfaction client</p>
            </div>
          </div>
        </div>

        {/* Right — Showcase Viewer */}
        <div className="relative">
          <div className="border border-zinc-800">
            <ShowcaseViewer
              frames={DEMO_FRAMES}
              title="Propriétés DiarCare"
              autoPlay
            />
          </div>
          {/* Corner accent */}
          <div className="absolute -top-3 -right-3 w-6 h-6 border-t-2 border-r-2 border-gold" />
          <div className="absolute -bottom-3 -left-3 w-6 h-6 border-b-2 border-l-2 border-gold" />
          <p className="text-center text-xs text-zinc-600 mt-3">
            ← Glisser pour explorer · Cliquer pour agrandir →
          </p>
        </div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
    </section>
  );
}
