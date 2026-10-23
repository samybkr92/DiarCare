'use client';
// components/landing/CurrencySwitch.tsx — EUR / DZD segmented control
import { useCurrencyStore } from '@/lib/store';
import { cn } from '@/lib/utils';

export function CurrencySwitch({ className }: { className?: string }) {
  const { currency, setCurrency } = useCurrencyStore();

  return (
    <div role="group" aria-label="Devise" className={cn('inline-flex rounded-full border border-white/10 p-1', className)}>
      {(['EUR', 'DZD'] as const).map((c) => (
        <button
          key={c}
          type="button"
          onClick={() => setCurrency(c)}
          aria-pressed={currency === c}
          className={cn(
            'rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors',
            currency === c ? 'bg-bone text-black' : 'text-zinc-400 hover:text-white'
          )}
        >
          {c === 'EUR' ? '€ EUR' : 'DA DZD'}
        </button>
      ))}
    </div>
  );
}
