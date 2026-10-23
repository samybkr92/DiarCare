// components/app/PhaseSteps.tsx — the five stages of a renovation, current one highlighted
import { Check } from 'lucide-react';
import { RENOVATION_PHASES, phaseIndex } from '@/lib/labels';
import { cn } from '@/lib/utils';

export function PhaseSteps({ phase, done = false }: { phase: string; done?: boolean }) {
  const current = phaseIndex(phase);
  return (
    <ol className="grid grid-cols-5 gap-1.5 sm:gap-2">
      {RENOVATION_PHASES.map((p, i) => {
        const finished = done || i < current;
        const active = !done && i === current;
        return (
          <li key={p.value} className="flex flex-col gap-2">
            <span className={cn('h-1.5 rounded-full', finished ? 'bg-emerald-400/70' : active ? 'bg-accent-500' : 'bg-white/10')} />
            <span className={cn('flex items-start gap-1 text-[11px] leading-tight sm:text-xs', active ? 'text-paper' : finished ? 'text-white/55' : 'text-white/35')}>
              {finished && <Check className="mt-px hidden h-3 w-3 shrink-0 text-emerald-300 sm:block" />}
              {p.label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
