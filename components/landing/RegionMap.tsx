'use client';
// components/landing/RegionMap.tsx — Interactive operational map
import { useState } from 'react';
import { MapPin, Clock, Users, Wrench } from 'lucide-react';
import { cn } from '@/lib/utils';

const REGIONS = [
  {
    id: 'algiers',
    name: 'Alger',
    nameAr: 'الجزائر',
    response: '< 4h',
    teams: 12,
    services: 8,
    desc: 'Hub opérationnel principal. Couverture complète Alger-Centre, Hydra, Bir Mourad Raïs, Bab El Oued.',
    x: '38%',
    y: '42%',
  },
  {
    id: 'tizi',
    name: 'Tizi Ouzou',
    nameAr: 'تيزي وزو',
    response: '< 6h',
    teams: 6,
    services: 6,
    desc: 'Couverture Grande Kabylie. Spécialistes rénovation rurale, villas et maisons traditionnelles kabyles.',
    x: '55%',
    y: '35%',
  },
  {
    id: 'bejaia',
    name: 'Béjaïa',
    nameAr: 'بجاية',
    response: '< 8h',
    teams: 5,
    services: 6,
    desc: 'Couverture Béjaïa côtière et arrière-pays. Expertise biens balnéaires et propriétés avec vue mer.',
    x: '68%',
    y: '30%',
  },
];

export function RegionMap() {
  const [active, setActive] = useState(REGIONS[0]);

  return (
    <section id="regions" className="py-24 border-t border-zinc-800/50 bg-zinc-900/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-xl mb-12">
          <p className="section-label mb-3">Zones d&apos;Opération</p>
          <h2 className="heading-lg text-white">
            Présence terrain dans{' '}
            <span className="text-gold">3 wilayas</span> stratégiques.
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Map illustration */}
          <div className="relative bg-zinc-950 border border-zinc-800 aspect-[4/3]">
            {/* Stylized Algeria outline — CSS grid approximation */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-4/5 h-4/5">
                {/* Abstract region dots on a dark "map" bg */}
                <div className="absolute inset-0 opacity-5"
                  style={{
                    backgroundImage: 'radial-gradient(circle at 1px 1px, #52525b 1px, transparent 0)',
                    backgroundSize: '24px 24px'
                  }}
                />

                {REGIONS.map((region) => (
                  <button
                    key={region.id}
                    className={cn(
                      'absolute -translate-x-1/2 -translate-y-1/2 group',
                      'transition-all duration-300'
                    )}
                    style={{ left: region.x, top: region.y }}
                    onClick={() => setActive(region)}
                  >
                    {/* Pulse ring */}
                    <span className={cn(
                      'absolute inset-0 rounded-full animate-ping opacity-20',
                      active.id === region.id ? 'bg-gold' : 'bg-zinc-400'
                    )} />

                    <span className={cn(
                      'relative flex items-center justify-center w-4 h-4 rounded-full border-2 transition-all',
                      active.id === region.id
                        ? 'bg-gold border-gold scale-125'
                        : 'bg-zinc-800 border-zinc-600 hover:border-zinc-400'
                    )}>
                      <span className={cn(
                        'w-1.5 h-1.5 rounded-full',
                        active.id === region.id ? 'bg-black' : 'bg-zinc-400'
                      )} />
                    </span>

                    {/* Label */}
                    <span className={cn(
                      'absolute top-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-medium',
                      'transition-colors',
                      active.id === region.id ? 'text-gold' : 'text-zinc-500 group-hover:text-zinc-300'
                    )}>
                      {region.name}
                    </span>
                  </button>
                ))}

                {/* Connection lines */}
                <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 100 100">
                  <line x1="38" y1="42" x2="55" y2="35" stroke="#52525b" strokeWidth="0.5" strokeDasharray="2 2" />
                  <line x1="55" y1="35" x2="68" y2="30" stroke="#52525b" strokeWidth="0.5" strokeDasharray="2 2" />
                </svg>
              </div>
            </div>

            {/* Map label */}
            <div className="absolute bottom-3 left-3">
              <span className="text-xs text-zinc-700 font-mono">ALGÉRIE — NORD</span>
            </div>
          </div>

          {/* Region detail */}
          <div className="flex flex-col gap-6">
            {/* Region selector tabs */}
            <div className="flex gap-0">
              {REGIONS.map((r) => (
                <button
                  key={r.id}
                  onClick={() => setActive(r)}
                  className={cn(
                    'px-4 py-2.5 text-sm font-medium border-b-2 transition-all',
                    active.id === r.id
                      ? 'border-gold text-white'
                      : 'border-transparent text-zinc-500 hover:text-zinc-300'
                  )}
                >
                  {r.name}
                </button>
              ))}
            </div>

            {/* Active region details */}
            <div className="bg-zinc-900 border border-zinc-800 p-6 flex flex-col gap-6">
              <div>
                <h3 className="text-xl font-semibold text-white">{active.name}</h3>
                <p className="text-sm text-zinc-600 font-mono">{active.nameAr}</p>
              </div>

              <p className="text-sm text-zinc-400 leading-relaxed">{active.desc}</p>

              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-3 bg-zinc-950 border border-zinc-800">
                  <Clock className="w-4 h-4 text-gold mx-auto mb-1.5" />
                  <p className="text-lg font-semibold text-white">{active.response}</p>
                  <p className="text-xs text-zinc-600">Délai réponse</p>
                </div>
                <div className="text-center p-3 bg-zinc-950 border border-zinc-800">
                  <Users className="w-4 h-4 text-gold mx-auto mb-1.5" />
                  <p className="text-lg font-semibold text-white">{active.teams}</p>
                  <p className="text-xs text-zinc-600">Équipes actives</p>
                </div>
                <div className="text-center p-3 bg-zinc-950 border border-zinc-800">
                  <Wrench className="w-4 h-4 text-gold mx-auto mb-1.5" />
                  <p className="text-lg font-semibold text-white">{active.services}</p>
                  <p className="text-xs text-zinc-600">Services dispo.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
