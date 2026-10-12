'use client';
// components/landing/ShowcaseSection.tsx — Archistudio inspired portfolio showcase
import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Key, Sparkles, Building2, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Project {
  id: string;
  title: string;
  subtitle: string;
  wilaya: string;
  category: string;
  specs: string;
  image: string;
}

const PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'VILLA MINIMAL HAVEN',
    subtitle: 'Rénovation lourde & domotique',
    wilaya: 'Alger • Hydra',
    category: 'Rénovation Complète',
    specs: '520 m² • 6 Suites • Livré 2025',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80',
  },
  {
    id: 'p2',
    title: 'LODGE DJURDJURA',
    subtitle: 'Construction pierre & cèdre',
    wilaya: 'Tizi Ouzou • Taghzout',
    category: 'Construction Neuve',
    specs: '380 m² • Vue Crêtes • En cours (Jalon 3)',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80',
  },
  {
    id: 'p3',
    title: 'DOMAINE CAP CARBON',
    subtitle: 'Villa de maître & piscine falaise',
    wilaya: 'Béjaïa • Bord de Mer',
    category: 'Gestion & Conciergerie',
    specs: '420 m² • Vue Mer 180° • Exploité',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80',
  },
  {
    id: 'p4',
    title: 'URBAN LOFT SIDI YAHIA',
    subtitle: 'Design contemporain & location',
    wilaya: 'Alger • Sidi Yahia',
    category: 'Aménagement & Brokerage',
    specs: '210 m² • Duplex • Rentabilité 11%',
    image: 'https://images.unsplash.com/photo-1555636222-cae831e670b3?w=1200&q=80',
  },
];

export function ShowcaseSection() {
  const [filterWilaya, setFilterWilaya] = useState<string>('all');

  const filtered = filterWilaya === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.wilaya.toLowerCase().includes(filterWilaya.toLowerCase()));

  return (
    <section id="showcase" className="relative py-20 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* ─── TOP EDITORIAL HEADER (Archistudio style) ─── */}
      <div className="flex flex-col gap-4 mb-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-white/10 text-[11px] font-mono uppercase tracking-widest text-zinc-300">
            <Sparkles className="w-3 h-3 text-gold" />
            PORTFOLIO D&apos;EXCEPTION
          </div>

          {/* Wilaya Filter Pills */}
          <div className="flex items-center gap-1.5 bg-zinc-900/90 border border-white/10 rounded-full p-1 text-xs">
            {['all', 'alger', 'tizi', 'bejaia'].map((w) => (
              <button
                key={w}
                onClick={() => setFilterWilaya(w)}
                className={cn(
                  'px-3.5 py-1.5 rounded-full capitalize font-medium transition-all',
                  filterWilaya === w
                    ? 'bg-white text-black font-semibold'
                    : 'text-zinc-400 hover:text-white'
                )}
              >
                {w === 'all' ? 'Toutes' : w === 'alger' ? 'Alger' : w === 'tizi' ? 'Tizi Ouzou' : 'Béjaïa'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-8">
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase leading-[1.08]">
              ARCHITECTURE, RÉNOVATION &<br />
              <span className="text-zinc-400">PATRIMOINE EN ALGÉRIE</span>
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Une direction de travaux rigoureuse, des artisans triés sur le volet et des protocoles de réception alignés sur les standards européens.
            </p>
          </div>
        </div>
      </div>

      {/* ─── ARCHISTUDIO TWO BENTO METRIC CARDS ─── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
        {/* Metric Card 1 */}
        <div className="relative bg-zinc-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-7 sm:p-9 flex flex-col justify-between overflow-hidden group hover:border-white/20 transition-all shadow-xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-radial-gradient opacity-10 pointer-events-none" />

          <div>
            <div className="w-12 h-12 rounded-2xl bg-zinc-800 border border-white/10 flex items-center justify-center text-white mb-6 group-hover:scale-105 transition-transform">
              <Key className="w-6 h-6 text-gold" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight uppercase leading-snug">
              +150 CHANTIERS SUPERVISÉS EN TOUTE CONFIANCE
            </h3>
            <p className="mt-2.5 text-xs sm:text-sm text-zinc-400 max-w-md leading-relaxed">
              Pour les familles et investisseurs de la diaspora. Chaque étape est documentée par photo 4K, vidéo et rapport de notre bureau d&apos;études.
            </p>
          </div>

          <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between">
            <span className="text-xs font-mono text-zinc-400">Alger • Tizi Ouzou • Béjaïa</span>
            <Link
              href="/auth/register"
              className="inline-flex items-center gap-2 bg-white text-black text-xs font-semibold px-5 py-2.5 rounded-full hover:bg-zinc-200 transition-colors shadow"
            >
              Découvrir la méthode <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Metric Card 2 */}
        <div className="relative bg-zinc-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-7 sm:p-9 flex flex-col justify-between overflow-hidden group hover:border-white/20 transition-all shadow-xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-radial-gradient opacity-10 pointer-events-none" />

          <div>
            <div className="w-12 h-12 rounded-2xl bg-zinc-800 border border-white/10 flex items-center justify-center text-white mb-6 group-hover:scale-105 transition-transform">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight uppercase leading-snug">
              50+ VILLAS & RÉSIDENCES EN GESTION ACTIVE
            </h3>
            <p className="mt-2.5 text-xs sm:text-sm text-zinc-400 max-w-md leading-relaxed">
              De l&apos;obtention du Livret Foncier jusqu&apos;à la conciergerie VIP saisonnière. Votre maison entretenue comme si vous y résidiez à l&apos;année.
            </p>
          </div>

          <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between">
            <span className="text-xs font-mono text-zinc-400">Rapport hebdomadaire en temps réel</span>
            <Link
              href="#services"
              className="inline-flex items-center gap-2 bg-zinc-800 border border-white/10 text-white text-xs font-semibold px-5 py-2.5 rounded-full hover:bg-zinc-700 transition-colors shadow"
            >
              Consulter nos services <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* ─── 4 TALL VERTICAL PORTRAIT ARCHITECTURAL CARDS (Archistudio signature) ─── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {filtered.map((project) => (
          <div
            key={project.id}
            className="group relative h-[440px] sm:h-[480px] rounded-3xl overflow-hidden border border-white/10 bg-zinc-950 flex flex-col justify-between p-6 hover:border-white/25 transition-all shadow-2xl cursor-pointer"
          >
            {/* Background Image with Zoom on hover */}
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: `url(${project.image})` }}
            />

            {/* Gradient shadow overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/30 pointer-events-none" />

            {/* Top Bar inside card: Wilaya tag + Circle arrow button */}
            <div className="relative z-10 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[10px] font-mono text-white">
                <MapPin className="w-2.5 h-2.5 text-gold" />
                {project.wilaya}
              </span>

              {/* Archistudio White Circular Arrow Button */}
              <div className="w-9 h-9 rounded-full bg-white text-black flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-zinc-200 transition-all">
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>

            {/* Bottom Info inside card */}
            <div className="relative z-10">
              <span className="text-[10px] font-mono uppercase tracking-wider text-gold font-semibold block mb-1">
                {project.category}
              </span>
              <h4 className="text-xl font-extrabold text-white tracking-tight uppercase leading-snug">
                {project.title}
              </h4>
              <p className="text-xs text-zinc-300 font-light mt-1">
                {project.subtitle}
              </p>
              <div className="mt-3 pt-3 border-t border-white/15 flex items-center justify-between text-[11px] font-mono text-zinc-400">
                <span>{project.specs}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
