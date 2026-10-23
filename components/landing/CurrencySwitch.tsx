'use client';
// components/landing/CurrencySwitch.tsx — EUR / DZD segmented control
import { useCurrencyStore } from '@/lib/store';
import { cn } from '@/lib/utils';

export function CurrencySwitch({ className }: { className?: string }) {
  const { currency, setCurrency } = useCurrencyStore();

  return (
    <div role="group" aria-label="Devise" className={cn('inline-flex rounded-full bg-white p-1 shadow-sm', className)}>
      {(['EUR', 'DZD'] as const).map((c) => (
        <button
          key={c}
          type="button"
          onClick={() => setCurrency(c)}
          aria-pressed={currency === c}
          className={cn(
            'rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors',
            currency === c ? 'bg-ink text-paper' : 'text-ink/60 hover:text-ink'
          )}
        >
          {c === 'EUR' ? '€ EUR' : 'DA DZD'}
        </button>
      ))}
    </div>
  );
}
