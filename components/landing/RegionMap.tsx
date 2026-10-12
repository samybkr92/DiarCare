'use client';
// components/landing/RegionMap.tsx — Interactive logistics radar & regional coverage
import { useState } from 'react';
import { MapPin, Clock, Users, Wrench, Shield, ArrowUpRight, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface Region {
  id: string;
  name: string;
  nameAr: string;
  department: string;
  response: string;
  teams: number;
  services: number;
  desc: string;
  leadEngineer: string;
  districts: string[];
  x: string;
  y: string;
}

const REGIONS: Region[] = [
  {
    id: 'algiers',
    name: 'Alger',
    nameAr: 'الجزائر',
    department: 'Wilaya 16',
    response: '< 2h',
    teams: 14,
    services: 8,
    desc: 'Centre névralgique DiarCare. Supervision directe Hydra, El Biar, Sidi Yahia, Ben Aknoun, Bir Mourad Raïs et Bab El Oued.',
    leadEngineer: 'Ing. Karim M. (Ponts & Chaussées)',
    districts: ['Hydra', 'El Biar', 'Sidi Yahia', 'Dely Brahim', 'Draria'],
    x: '38%',
    y: '42%',
  },
  {
    id: 'tizi',
    name: 'Tizi Ouzou',
    nameAr: 'تيزي وزو',
    department: 'Wilaya 15',
    response: '< 4h',
    teams: 8,
    services: 7,
    desc: 'Couverture intégrale Grande Kabylie. Spécialistes en gros œuvre pierre, réfection de toitures traditionnelles et villas de montagne.',
    leadEngineer: 'Ing. Massinissa A. (Génie Civil)',
    districts: ['Taghzout', 'Azazga', 'Draa Ben Khedda', 'Boghni', 'Tigzirt'],
    x: '55%',
    y: '35%',
  },
  {
    id: 'bejaia',
    name: 'Béjaïa',
    nameAr: 'بجاية',
    department: 'Wilaya 06',
    response: '< 4h',
    teams: 7,
    services: 7,
    desc: 'Couverture du littoral et arrière-pays. Gestion de résidences côtières, protection anti-corrosion marine et intendance estivale.',
    leadEngineer: 'Ing. Yacine B. (Architecture)',
    districts: ['Cap Carbon', 'Tichy', 'Aokas', 'Akbou', 'Amizour'],
    x: '72%',
    y: '32%',
  },
];

export function RegionMap() {
  const [active, setActive] = useState<Region>(REGIONS[0]);

  return (
    <section id="regions" className="relative py-24 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col gap-4 mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-white/10 text-[11px] font-mono uppercase tracking-widest text-zinc-300 w-fit">
          <Sparkles className="w-3 h-3 text-gold" />
          RÉSEAU LOGISTIQUE TERRAIN
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-8">
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase leading-[1.08]">
              PRÉSENCE PERMANENTE DANS LES 3 WILAYAS STRATÉGIQUES.<br />
              <span className="text-zinc-400">RÉPONSE D&apos;URGENCE SOUS 2H À 4H.</span>
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Nos ingénieurs et artisans agréés opèrent sur place au quotidien avec un centre de dispatch régional connecté à votre application mobile.
            </p>
          </div>
        </div>
      </div>

      {/* Bento Map Container */}
      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Radar Map Panel */}
        <div className="lg:col-span-7 relative bg-zinc-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 flex flex-col justify-between overflow-hidden shadow-2xl min-h-[460px]">
          {/* Subtle Radar Scan line */}
          <div className="absolute inset-0 bg-radial-gradient opacity-20 pointer-events-none" />

          {/* Top Bar inside Map */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-xs font-mono text-zinc-300 tracking-wider uppercase">
                Radar Opérationnel • Nord Algérie
              </span>
            </div>
            <span className="text-[11px] font-mono text-zinc-400 bg-zinc-950/80 px-3 py-1 rounded-full border border-white/5">
              3 Pôles Actifs
            </span>
          </div>

          {/* Interactive Map Surface */}
          <div className="relative flex-1 my-6 flex items-center justify-center">
            {/* Grid Mesh */}
            <div
              className="absolute inset-0 opacity-15"
              style={{
                backgroundImage: 'radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)',
                backgroundSize: '32px 32px',
              }}
            />

            {/* Coastline visual line */}
            <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 100 100">
              <path
                d="M 15 50 Q 38 42 55 35 T 72 32 T 90 28"
                fill="none"
                stroke="#D4AF37"
                strokeWidth="1"
                strokeDasharray="2 3"
              />
            </svg>

            {/* Region Pins */}
            {REGIONS.map((region) => {
              const isCurrent = active.id === region.id;
              return (
                <button
                  key={region.id}
                  onClick={() => setActive(region)}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group z-20 transition-all duration-300"
                  style={{ left: region.x, top: region.y }}
                >
                  {/* Ping effect */}
                  <span
                    className={cn(
                      'absolute -inset-2 rounded-full animate-ping opacity-30',
                      isCurrent ? 'bg-gold' : 'bg-white/20'
                    )}
                  />

                  {/* Marker Core */}
                  <span
                    className={cn(
                      'relative flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all shadow-xl',
                      isCurrent
                        ? 'bg-white border-white scale-110 text-black'
                        : 'bg-zinc-900 border-white/20 text-zinc-300 hover:border-white'
                    )}
                  >
                    <MapPin className="w-4 h-4" />
                  </span>

                  {/* Floating Pill Label */}
                  <span
                    className={cn(
                      'absolute top-9 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-semibold px-2.5 py-1 rounded-full border transition-all shadow-md',
                      isCurrent
                        ? 'bg-white text-black border-white'
                        : 'bg-black/80 text-zinc-300 border-white/10 group-hover:text-white'
                    )}
                  >
                    {region.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Bottom Map Status */}
          <div className="relative z-10 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-zinc-400 font-mono">
            <span>Latitude 36.7° N · Longitude 3.0° E</span>
            <span className="text-white">Intervention moyenne : 2h45</span>
          </div>
        </div>

        {/* Right Active Region Card */}
        <div className="lg:col-span-5 bg-zinc-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl">
          <div>
            {/* Top Switcher Pills */}
            <div className="flex items-center gap-1.5 p-1 bg-zinc-950/80 rounded-full border border-white/5 mb-6">
              {REGIONS.map((r) => (
                <button
                  key={r.id}
                  onClick={() => setActive(r)}
                  className={cn(
                    'flex-1 py-1.5 text-xs font-semibold rounded-full transition-all text-center',
                    active.id === r.id
                      ? 'bg-white text-black shadow'
                      : 'text-zinc-400 hover:text-white'
                  )}
                >
                  {r.name}
                </button>
              ))}
            </div>

            {/* Region Title & Badge */}
            <div className="flex items-baseline justify-between mb-2">
              <h3 className="text-3xl font-black text-white tracking-tight uppercase">
                {active.name}
              </h3>
              <span className="text-sm font-mono text-gold font-bold">
                {active.department}
              </span>
            </div>

            <p className="text-xs text-zinc-500 font-mono mb-4">{active.nameAr}</p>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-light mb-6">
              {active.desc}
            </p>

            {/* Covered Districts Pills */}
            <div className="mb-6">
              <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block mb-2">
                Communes prioritaires :
              </span>
              <div className="flex flex-wrap gap-1.5">
                {active.districts.map((d) => (
                  <span
                    key={d}
                    className="text-xs px-2.5 py-1 rounded-full bg-zinc-800/80 border border-white/5 text-zinc-300"
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>

            {/* Lead Engineer Badge */}
            <div className="p-3.5 rounded-2xl bg-zinc-950/60 border border-white/5 flex items-center gap-3 mb-6">
              <div className="w-9 h-9 rounded-full bg-zinc-800 flex items-center justify-center text-gold font-bold text-xs">
                ENG
              </div>
              <div>
                <span className="text-[10px] text-zinc-500 uppercase font-mono block">Responsable de zone</span>
                <span className="text-xs font-semibold text-white">{active.leadEngineer}</span>
              </div>
            </div>
          </div>

          {/* Stats Bar & CTA */}
          <div>
            <div className="grid grid-cols-3 gap-3 mb-6 pt-4 border-t border-white/5">
              <div className="bg-zinc-950/80 p-3 rounded-2xl border border-white/5 text-center">
                <Clock className="w-4 h-4 text-gold mx-auto mb-1" />
                <span className="text-base font-bold text-white block">{active.response}</span>
                <span className="text-[10px] text-zinc-500 font-mono">Délai moyen</span>
              </div>
              <div className="bg-zinc-950/80 p-3 rounded-2xl border border-white/5 text-center">
                <Users className="w-4 h-4 text-white mx-auto mb-1" />
                <span className="text-base font-bold text-white block">{active.teams}</span>
                <span className="text-[10px] text-zinc-500 font-mono">Équipes terrain</span>
              </div>
              <div className="bg-zinc-950/80 p-3 rounded-2xl border border-white/5 text-center">
                <Wrench className="w-4 h-4 text-white mx-auto mb-1" />
                <span className="text-base font-bold text-white block">{active.services}</span>
                <span className="text-[10px] text-zinc-500 font-mono">Corps d&apos;état</span>
              </div>
            </div>

            <Link
              href="/auth/register"
              className="w-full bg-white text-black font-semibold text-xs py-3.5 rounded-full flex items-center justify-center gap-2 hover:bg-zinc-200 transition-colors shadow-lg"
            >
              <span>Vérifier l&apos;éligibilité de mon bien</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
