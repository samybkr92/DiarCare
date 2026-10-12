'use client';
// components/landing/Hero.tsx — Lumora & Nestora inspired Bento Hero
import { useState } from 'react';
import Link from 'next/link';
import {
  Shield, CheckCircle2, Video, ArrowUpRight, Play, Eye,
  Sliders, Lock, Unlock, Camera, Sparkles, MapPin, ChevronRight, X
} from 'lucide-react';
import { ShowcaseViewer } from '@/components/ui/ShowcaseViewer';
import { cn } from '@/lib/utils';

interface PropertyPreset {
  id: string;
  tabLabel: string;
  wilaya: string;
  name: string;
  type: string;
  image: string;
  specs: string;
  camInfo: string;
  status: string;
  progress: number;
  hotspots: {
    id: string;
    label: string;
    detail: string;
    x: number; // percent
    y: number; // percent
    type: 'camera' | 'escrow' | 'legal' | 'security';
  }[];
}

const PRESETS: PropertyPreset[] = [
  {
    id: 'alger',
    tabLabel: 'Alger 01',
    wilaya: 'Alger • Hydra',
    name: 'Villa Panoramique Hydra',
    type: 'Rénovation Complète & Extension 480 m²',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=85',
    specs: '480 m² • 5 Suites • Piscine Infinity • Domotique',
    camInfo: 'Caméras de chantier 4K • Direct 14:00 - 18:00',
    status: 'Jalon 04/05 — Finitions & Domotique',
    progress: 82,
    hotspots: [
      {
        id: 'h1',
        label: 'Suivi Chantier 4K Live',
        detail: 'Rapport hebdomadaire validé par notre ingénieur génie civil à Alger.',
        x: 32,
        y: 42,
        type: 'camera',
      },
      {
        id: 'h2',
        label: 'DiarEscrow™ Séquestre',
        detail: '28 000 € bloqués en séquestre. Déblocage uniquement sur votre accord photo.',
        x: 64,
        y: 56,
        type: 'escrow',
      },
      {
        id: 'h3',
        label: 'Livret Foncier & Cadastre',
        detail: 'Acte notarié & conformité administrative vérifiés par Maître Belkacem.',
        x: 52,
        y: 28,
        type: 'legal',
      },
      {
        id: 'h4',
        label: 'DiarGuard™ 24/7',
        detail: 'Trousseau sous scellé coffre-fort & alarme connectée.',
        x: 78,
        y: 72,
        type: 'security',
      },
    ],
  },
  {
    id: 'tizi',
    tabLabel: 'Tizi Ouzou 02',
    wilaya: 'Tizi Ouzou • Taghzout',
    name: 'Domaine Djurdjura',
    type: 'Construction Contemporaine Pierre & Chêne',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=85',
    specs: '360 m² • 4 Niveaux • Vue Montagne • Isolation Thermo',
    camInfo: 'Inspection Drone & Grue • Jalon Structure',
    status: 'Jalon 03/05 — Gros Œuvre & Toiture',
    progress: 65,
    hotspots: [
      {
        id: 'h1',
        label: 'Charpente & Couverture',
        detail: 'Contrôle d\'étanchéité certifié par notre maître d\'œuvre régional.',
        x: 48,
        y: 25,
        type: 'camera',
      },
      {
        id: 'h2',
        label: 'Escrow Jalon 3',
        detail: 'Validation du coulage de dalle requise avant virement artisan.',
        x: 36,
        y: 60,
        type: 'escrow',
      },
      {
        id: 'h3',
        label: 'Procuration Notariée',
        detail: 'Représentation légale pour raccordement Sonelgaz et ADE.',
        x: 70,
        y: 45,
        type: 'legal',
      },
    ],
  },
  {
    id: 'bejaia',
    tabLabel: 'Béjaïa 03',
    wilaya: 'Béjaïa • Cap Carbon',
    name: 'Résidence Corniche Mer',
    type: 'Remise à Neuf & Conciergerie Saisonnière',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&q=85',
    specs: '290 m² • Terrasse Vue Baie • Climatisation Centralisée',
    camInfo: 'Capteurs d\'Humidité & Rondes DiarGuard™',
    status: 'Livraison Complète — Gestion Locative',
    progress: 100,
    hotspots: [
      {
        id: 'h1',
        label: 'Terrasse & Pergola bioclimatique',
        detail: 'Peinture anti-corrosion marine achevée avec garantie décennale.',
        x: 55,
        y: 52,
        type: 'camera',
      },
      {
        id: 'h2',
        label: 'Check-in Voyageur Sans Contact',
        detail: 'Boîtier connecté DiarGuard™ avec code unique généré pour chaque locataire.',
        x: 25,
        y: 68,
        type: 'security',
      },
      {
        id: 'h3',
        label: 'Contrat Bail Notarié',
        detail: 'Dossier locataire expatrié validé & encaissement loyers en Euros.',
        x: 75,
        y: 35,
        type: 'legal',
      },
    ],
  },
];

const SHOWCASE_360_FRAMES = [
  {
    url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=80',
    label: 'Salon Principal & Baies Vitrées — Hydra, Alger',
    alt: 'Salon contemporain Hydra',
  },
  {
    url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80',
    label: 'Suite Parentale — Tizi Ouzou',
    alt: 'Chambre Domaine Djurdjura',
  },
  {
    url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1600&q=80',
    label: 'Terrasse Panoramique Baie — Béjaïa',
    alt: 'Terrasse Cap Carbon',
  },
  {
    url: 'https://images.unsplash.com/photo-1555636222-cae831e670b3?w=1600&q=80',
    label: 'Vue Extérieure Façade — Hydra',
    alt: 'Façade contemporaine',
  },
];

export function Hero() {
  const [activePresetIndex, setActivePresetIndex] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);
  const [smartLockStep, setSmartLockStep] = useState<number>(1);
  const [modal360Open, setModal360Open] = useState(false);

  const preset = PRESETS[activePresetIndex];

  return (
    <section className="relative pt-24 pb-12 sm:pb-20 px-4 sm:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* ─── NESTORA-STYLE COLOSSAL BACKDROP TYPOGRAPHY ─── */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 select-none pointer-events-none opacity-[0.06] sm:opacity-[0.08] z-0 whitespace-nowrap">
        <span className="text-[20vw] font-black tracking-tighter text-white uppercase block leading-none">
          DIARCARE
        </span>
      </div>

      {/* ─── HERO CONTAINER (Lumora rounded tablet frame) ─── */}
      <div className="relative z-10 flex flex-col gap-5 sm:gap-6">
        {/* ─── 1. MAIN BENTO CARD (VILLA SHOWCASE + HOTSPOTS + IN-IMAGE HEADLINE) ─── */}
        <div className="relative w-full h-[540px] sm:h-[620px] lg:h-[680px] rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl bg-zinc-950 group">
          {/* Background Villa Image with smooth zoom transition */}
          <div
            className="absolute inset-0 bg-cover bg-center transition-all duration-1000 scale-100 group-hover:scale-105"
            style={{ backgroundImage: `url(${preset.image})` }}
          />

          {/* Luxury atmospheric gradient vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/60 pointer-events-none" />
          <div className="absolute inset-0 bg-radial-gradient pointer-events-none" />

          {/* Top Bar inside image: Wilaya badge + Room Tabs (Lumora style) */}
          <div className="absolute top-5 sm:top-7 left-5 sm:left-8 right-5 sm:right-8 flex flex-wrap items-center justify-between gap-3 z-20">
            {/* Wilaya tag */}
            <div className="flex items-center gap-2 bg-black/60 backdrop-blur-xl border border-white/10 px-3.5 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <MapPin className="w-3.5 h-3.5 text-zinc-300" />
              <span className="text-xs font-medium text-white tracking-wide">
                {preset.wilaya}
              </span>
            </div>

            {/* Room 01 / 02 / 03 Switcher Tabs (Lumora signature) */}
            <div className="flex items-center bg-black/70 backdrop-blur-xl border border-white/10 rounded-full p-1 gap-1">
              {PRESETS.map((p, idx) => (
                <button
                  key={p.id}
                  onClick={() => {
                    setActivePresetIndex(idx);
                    setActiveHotspot(null);
                  }}
                  className={cn(
                    'px-3.5 sm:px-4 py-1.5 text-xs font-semibold rounded-full transition-all duration-300',
                    activePresetIndex === idx
                      ? 'bg-white text-black shadow-lg scale-100'
                      : 'text-zinc-400 hover:text-white hover:bg-white/10'
                  )}
                >
                  {p.tabLabel}
                </button>
              ))}
            </div>
          </div>

          {/* ─── INTERACTIVE HOTSPOTS ON THE VILLA (Nestora & Lumora signature) ─── */}
          {preset.hotspots.map((spot) => {
            const isSelected = activeHotspot === spot.id;
            return (
              <div
                key={spot.id}
                className="absolute z-20"
                style={{ top: `${spot.y}%`, left: `${spot.x}%` }}
              >
                {/* Hotspot Pulsing Pin */}
                <button
                  onClick={() => setActiveHotspot(isSelected ? null : spot.id)}
                  className="relative group/pin flex items-center justify-center"
                  aria-label={spot.label}
                >
                  {/* Outer pulse wave */}
                  <span className="absolute w-8 h-8 rounded-full bg-white/20 animate-ping" />
                  {/* Pin core */}
                  <span className="relative w-7 h-7 rounded-full bg-white/90 backdrop-blur-md text-black flex items-center justify-center font-bold text-xs shadow-xl border border-white hover:scale-110 transition-transform">
                    <Sparkles className="w-3.5 h-3.5 text-black" />
                  </span>

                  {/* Micro label pill next to pin (Nestora style) */}
                  <span className="hidden sm:inline-block ml-2 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/10 text-[11px] font-medium text-white whitespace-nowrap shadow-lg">
                    {spot.label}
                  </span>
                </button>

                {/* Hotspot Popover Tooltip */}
                {isSelected && (
                  <div className="absolute bottom-9 left-1/2 -translate-x-1/2 w-64 sm:w-72 bg-zinc-950/95 backdrop-blur-2xl border border-white/20 rounded-2xl p-4 shadow-2xl z-30 animate-fade-in">
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <span className="text-xs font-semibold text-white">
                        {spot.label}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveHotspot(null);
                        }}
                        className="text-zinc-400 hover:text-white p-0.5"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-[12px] text-zinc-300 leading-relaxed">
                      {spot.detail}
                    </p>
                    <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-[10px] text-zinc-400 font-mono">
                      <span>✓ Contrôle certifié</span>
                      <Link
                        href="/auth/register"
                        className="text-white font-medium hover:underline flex items-center gap-0.5"
                      >
                        Détails <ArrowUpRight className="w-2.5 h-2.5" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {/* ─── IN-IMAGE HERO TYPOGRAPHY & CALL TO ACTION (Lumora style) ─── */}
          <div className="absolute bottom-6 sm:bottom-10 left-6 sm:left-10 max-w-xl z-20">
            {/* Category / Status pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[11px] font-medium text-zinc-200 mb-3 sm:mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
              {preset.type}
            </div>

            {/* Massive Punchy Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white uppercase leading-[1.05] drop-shadow-lg">
              VOTRE PATRIMOINE,
              <br />
              <span className="text-zinc-300">VOTRE SÉRÉNITÉ.</span>
            </h1>

            <p className="mt-2.5 sm:mt-3 text-xs sm:text-sm text-zinc-300 max-w-md font-light leading-relaxed drop-shadow">
              Supervisé en temps réel depuis la France • Suivi de chantier 4K, conciergerie haut de gamme et séquestre DiarEscrow™ sur Alger, Tizi Ouzou et Béjaïa.
            </p>

            {/* Actions: White Pill Button + Circle Arrow (Nestora signature) */}
            <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-3">
              <button
                onClick={() => setModal360Open(true)}
                className="flex items-center gap-2.5 bg-white text-black font-semibold text-xs sm:text-sm px-5 sm:px-6 py-3 rounded-full hover:bg-zinc-200 transition-all shadow-xl hover:scale-105 active:scale-95 group/btn"
              >
                <Play className="w-3.5 h-3.5 fill-black group-hover/btn:translate-x-0.5 transition-transform" />
                <span>Visite 360° Interactive</span>
              </button>

              <Link
                href="/auth/register"
                className="w-11 h-11 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-white hover:text-black transition-all hover:scale-105"
                title="Consulter le dossier complet"
              >
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <span className="text-[11px] text-zinc-400 font-mono hidden sm:inline ml-1">
                {preset.specs}
              </span>
            </div>
          </div>

          {/* ─── BOTTOM RIGHT LIVE CAMERA GLASS INSET (Lumora signature) ─── */}
          <div className="absolute bottom-6 right-6 hidden md:flex items-center gap-3 bg-black/60 backdrop-blur-2xl border border-white/15 rounded-2xl p-2.5 pr-4 shadow-2xl z-20 hover:bg-black/75 transition-all cursor-pointer group/cam">
            {/* Live Camera Thumbnail */}
            <div className="relative w-16 h-12 rounded-xl overflow-hidden border border-white/10 bg-zinc-900">
              <img
                src={preset.image}
                alt="Live camera thumbnail"
                className="w-full h-full object-cover group-hover/cam:scale-110 transition-transform duration-500"
              />
              <span className="absolute top-1 left-1 flex items-center gap-1 bg-red-600/90 text-[8px] font-mono font-bold text-white px-1.5 py-0.5 rounded-full">
                <span className="w-1 h-1 rounded-full bg-white animate-ping" />
                LIVE
              </span>
            </div>

            <div className="flex flex-col">
              <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-400">
                Caméras HD de Chantier
              </span>
              <span className="text-xs font-semibold text-white">
                {preset.name}
              </span>
              <span className="text-[10px] text-zinc-400">
                {preset.camInfo}
              </span>
            </div>

            <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-white group-hover/cam:bg-white group-hover/cam:text-black transition-colors ml-1">
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>

        {/* ─── 2. BENTO ROW UNDERNEATH (LUMORA & ARCHISTUDIO SIGNATURE) ─── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {/* ─── CARD 1: DIARGUARD SMART KEY & ACCESS (Lumora left bento) ─── */}
          <div className="bg-zinc-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-7 flex flex-col justify-between hover:border-white/20 transition-all group shadow-xl">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-2xl bg-zinc-800 border border-white/5 flex items-center justify-center text-zinc-200 group-hover:scale-105 transition-transform">
                  <Lock className="w-5 h-5 text-gold" />
                </div>
                <span className="text-[11px] font-mono tracking-wider text-zinc-500 uppercase px-2.5 py-1 rounded-full bg-zinc-800/80 border border-white/5">
                  DiarGuard™ Sécurité
                </span>
              </div>

              <h2 className="text-lg font-bold text-white tracking-tight">
                Remise de Clés & Coffre Sous Scellé
              </h2>
              <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
                Trousseau sécurisé, contrôle des accès artisans, gardiennage et rondes de vérification physique sous 24h.
              </p>
            </div>

            {/* Interactive Slider Dots (like Lumora smart lock toggle) */}
            <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-1.5 bg-zinc-950/80 border border-white/10 rounded-full px-3 py-1.5">
                <button
                  onClick={() => setSmartLockStep(1)}
                  className={cn(
                    'p-1 rounded-full transition-colors',
                    smartLockStep === 1 ? 'text-gold' : 'text-zinc-600'
                  )}
                  title="Coffre verrouillé"
                >
                  <Lock className="w-3.5 h-3.5" />
                </button>
                <span className="text-zinc-600 text-xs font-mono">›››</span>
                <button
                  onClick={() => setSmartLockStep(2)}
                  className={cn(
                    'p-1 rounded-full transition-colors',
                    smartLockStep === 2 ? 'text-white' : 'text-zinc-600'
                  )}
                  title="Check-in intervenant autorisé"
                >
                  <Unlock className="w-3.5 h-3.5" />
                </button>
              </div>

              <span className="text-[11px] font-mono text-zinc-400">
                {smartLockStep === 1 ? 'Protégé 24/7' : 'Accès Autorisé'}
              </span>
            </div>
          </div>

          {/* ─── CARD 2: DIARESCROW STAT & MILESTONES (Lumora middle bento 75%) ─── */}
          <div className="bg-zinc-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-7 flex flex-col justify-between hover:border-white/20 transition-all shadow-xl">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  98.4%
                </span>
                <Link
                  href="/auth/register"
                  className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:border-white/30 transition-all"
                  title="En savoir plus sur le séquestre"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>

              <p className="text-xs font-medium text-gold uppercase tracking-wider mb-2">
                DiarEscrow™ Séquestre Financier
              </p>

              <p className="text-xs text-zinc-400 leading-relaxed">
                Zéro mauvaise surprise. Les acomptes restent bloqués sur compte séquestre européen jusqu&apos;à validation vidéo de chaque étape.
              </p>
            </div>

            {/* Visual Progress Milestones Bar */}
            <div className="mt-6 pt-4 border-t border-white/5 flex flex-col gap-2">
              <div className="flex justify-between text-[11px] font-mono text-zinc-400">
                <span>Phase Déblocage</span>
                <span className="text-white font-semibold">{preset.status.split('—')[0]}</span>
              </div>
              <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-gold to-white rounded-full transition-all duration-700"
                  style={{ width: `${preset.progress}%` }}
                />
              </div>
            </div>
          </div>

          {/* ─── CARD 3: 360° LIVING ROOM WITH HOTSPOTS (Lumora right bento) ─── */}
          <div
            onClick={() => setModal360Open(true)}
            className="relative bg-zinc-900/80 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden p-6 sm:p-7 flex flex-col justify-between hover:border-white/20 transition-all cursor-pointer group shadow-xl"
          >
            {/* Background luxury bedroom / living preview */}
            <div
              className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:scale-105 group-hover:opacity-50 transition-all duration-700"
              style={{
                backgroundImage:
                  'url(https://images.unsplash.com/photo-1555636222-cae831e670b3?w=800&q=80)',
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent pointer-events-none" />

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase text-zinc-300 px-2.5 py-1 rounded-full bg-black/60 border border-white/10">
                  <Eye className="w-3 h-3 text-gold" />
                  Higgsfield 360°
                </span>
                <span className="w-2 h-2 rounded-full bg-white animate-ping" />
              </div>

              <h2 className="text-lg font-bold text-white tracking-tight">
                Immersion Spatiale 360°
              </h2>
              <p className="mt-1 text-xs text-zinc-300 leading-relaxed">
                Orbiting cinématique sans matériel drone requis. Contrôlez l&apos;avancement comme si vous y étiez.
              </p>
            </div>

            {/* Bottom button (Lumora "View" white pill) */}
            <div className="relative z-10 mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-[11px] text-zinc-400 font-mono">
                Alger • Tizi • Béjaïa
              </span>
              <span className="bg-white text-black text-xs font-semibold px-4 py-1.5 rounded-full group-hover:bg-zinc-200 transition-colors shadow">
                Explorer ↗
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ─── 360° HIGGSFIELD MODAL VIEWER ─── */}
      {modal360Open && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-8 animate-fade-in">
          <div className="relative w-full max-w-5xl bg-zinc-950 border border-white/15 rounded-3xl overflow-hidden shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-zinc-900/60">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-sm font-semibold text-white tracking-wide">
                  Visite Virtuelle 360° • {preset.name}
                </span>
                <span className="text-xs text-zinc-400 font-mono hidden sm:inline">
                  [{preset.wilaya}]
                </span>
              </div>
              <button
                onClick={() => setModal360Open(false)}
                className="w-8 h-8 rounded-full bg-zinc-800 text-zinc-300 hover:text-white flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Showcase Viewer */}
            <div className="p-4 sm:p-6 bg-black">
              <ShowcaseViewer
                frames={SHOWCASE_360_FRAMES}
                title={preset.name}
                autoPlay
              />
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-white/10 bg-zinc-900/40 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-400">
              <span>Glissez pour faire pivoter à 360° · Caméra fluide Higgsfield Orbit</span>
              <Link
                href="/auth/register"
                className="bg-white text-black font-semibold px-4 py-2 rounded-full hover:bg-zinc-200 transition-colors"
              >
                Demander une inspection personnalisée
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
