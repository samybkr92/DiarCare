'use client';
// components/landing/SkyClock.tsx — keeps the hero sky in step with the real time in Algiers.
// The server paints the first frame; this refreshes the colours every minute.
import { useEffect, useState } from 'react';
import { Moon, Sun, Sunrise, Sunset } from 'lucide-react';
import { algiersClock, momentFor, skyAt } from '@/lib/sky';

type Phase = 'night' | 'dawn' | 'day' | 'dusk';
const ICONS = { night: Moon, dawn: Sunrise, day: Sun, dusk: Sunset } as const;

export function SkyClock({ heure, initialClock, initialPhase, className }: { heure?: string; initialClock: string; initialPhase: Phase; className?: string }) {
  const [clock, setClock] = useState(initialClock);
  const [phase, setPhase] = useState<Phase>(initialPhase);

  useEffect(() => {
    const scene = document.querySelector<HTMLElement>('[data-hero-scene]');
    const update = () => {
      const moment = momentFor(heure);
      const sky = skyAt(moment);
      if (scene) Object.entries(sky.vars).forEach(([k, v]) => scene.style.setProperty(k, v));
      setClock(algiersClock(moment));
      setPhase(sky.phase);
    };
    update();
    if (heure) return; // a fixed preview time does not move
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, [heure]);

  const Icon = ICONS[phase];
  return (
    <span className={className} title="Le ciel suit l’heure réelle à Alger">
      <Icon className="h-4 w-4 text-accent-200" />
      <span className="tabular-nums">Alger · {clock}</span>
    </span>
  );
}
