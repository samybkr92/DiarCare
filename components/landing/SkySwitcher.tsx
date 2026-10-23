'use client';
// components/landing/SkySwitcher.tsx — choose the sky: real time in Algiers, sunrise, day, sunset or night
import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Clock, Moon, Sun, Sunrise, Sunset, type LucideIcon } from 'lucide-react';
import { useSkyStore } from '@/lib/store';
import { useAccountHome } from '@/components/landing/AuthLinks';
import { algiersClock, momentFor, skyAt, type SkyMode, type SkyPhase } from '@/lib/sky';
import { cn } from '@/lib/utils';

const PHASE_ICON: Record<SkyPhase, LucideIcon> = { night: Moon, dawn: Sunrise, day: Sun, dusk: Sunset };

export const SKY_MODES: { value: SkyMode; label: string; icon: LucideIcon }[] = [
  { value: 'auto', label: 'Heure réelle à Alger', icon: Clock },
  { value: 'sunrise', label: 'Lever du soleil', icon: Sunrise },
  { value: 'day', label: 'Journée', icon: Sun },
  { value: 'sunset', label: 'Coucher du soleil', icon: Sunset },
  { value: 'night', label: 'Nuit', icon: Moon },
];

export function SkySwitcher({ initialClock, initialPhase, className }: { initialClock: string; initialPhase: SkyPhase; className?: string }) {
  const { mode, setMode } = useSkyStore();
  const [open, setOpen] = useState(false);
  const [clock, setClock] = useState(initialClock);
  const [phase, setPhase] = useState(initialPhase);
  const root = useRef<HTMLDivElement>(null);
  // signed in, the phone top bar also holds the dashboard button: keep this one to its icon
  const compact = Boolean(useAccountHome());

  // the clock label in real-time mode
  useEffect(() => {
    const tick = () => {
      const moment = momentFor(new URLSearchParams(window.location.search).get('heure'));
      setClock(algiersClock(moment));
      setPhase(skyAt(moment).phase);
    };
    tick();
    const timer = window.setInterval(tick, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', close);
    };
  }, [open]);

  const chosen = SKY_MODES.find((m) => m.value === mode) ?? SKY_MODES[0];
  const Icon = mode === 'auto' ? PHASE_ICON[phase] : chosen.icon;

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Changer l’ambiance du ciel"
        className={cn('inline-flex items-center gap-2', className)}
      >
        <Icon className="h-4 w-4 text-accent-200" />
        <span className={cn('tabular-nums', compact && 'hidden sm:inline')}>{mode === 'auto' ? `Alger · ${clock}` : chosen.label}</span>
        <ChevronDown className={cn('h-3.5 w-3.5 text-white/60 transition-transform', open && 'rotate-180')} />
      </button>
      {open && (
        <div role="menu" className="absolute left-0 top-full z-50 mt-2 w-64 rounded-2xl bg-black/90 p-1.5 ring-1 ring-white/15 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)]">
          <p className="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/40">Ambiance</p>
          {SKY_MODES.map((m) => (
            <button
              key={m.value}
              type="button"
              role="menuitemradio"
              aria-checked={mode === m.value}
              onClick={() => {
                setMode(m.value);
                setOpen(false);
              }}
              className={cn(
                'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[14px] transition-colors',
                mode === m.value ? 'bg-white/10 text-white' : 'text-white/75 hover:bg-white/[0.06] hover:text-white'
              )}
            >
              <m.icon className="h-4 w-4 shrink-0 text-accent-200" />
              <span className="flex-1">{m.label}</span>
              {mode === m.value && <Check className="h-4 w-4 text-white" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
