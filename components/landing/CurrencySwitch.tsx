'use client';
// components/landing/CurrencySwitch.tsx — EUR / DZD segmented control
import { useCurrencyStore } from '@/lib/store';
import { cn } from '@/lib/utils';

export function CurrencySwitch({ className }: { className?: string }) {
  const { currency, setCurrency } = useCurrencyStore();

  return (
    <div role="group" aria-label="Devise" className={cn('inline-flex rounded-full bg-zinc-900 p-1 ring-1 ring-white/10', className)}>
      {(['EUR', 'DZD'] as const).map((c) => (
        <button
          key={c}
          type="button"
          onClick={() => setCurrency(c)}
          aria-pressed={currency === c}
          className={cn(
            'rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors',
            currency === c ? 'bg-paper text-ink' : 'text-white/60 hover:text-white'
          )}
        >
          {c === 'EUR' ? '€ EUR' : 'DA DZD'}
        </button>
      ))}
    </div>
  );
}
