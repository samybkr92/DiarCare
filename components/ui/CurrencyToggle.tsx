'use client';
// components/ui/CurrencyToggle.tsx — EUR ↔ DZD switcher
import { useAppStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import { formatEur, formatDzd, eurToDzd } from '@/lib/currency';

export function CurrencyToggle() {
  const { showDzd, toggleCurrency } = useAppStore();

  return (
    <button
      onClick={toggleCurrency}
      className={cn(
        'flex items-center gap-2 text-xs font-medium px-3 py-1.5',
        'border border-crimson-900/30 text-zinc-400 hover:text-white hover:border-crimson-500/60 transition-colors'
      )}
    >
      <span className={cn(!showDzd && 'text-white')}>EUR</span>
      <span className="text-zinc-700">/</span>
      <span className={cn(showDzd && 'text-white')}>DZD</span>
    </button>
  );
}

interface PriceDisplayProps {
  eur: number;
  className?: string;
}

export function PriceDisplay({ eur, className }: PriceDisplayProps) {
  const { showDzd, eurToDzdRate } = useAppStore();

  return (
    <span className={className}>
      {showDzd ? formatDzd(eurToDzd(eur, eurToDzdRate)) : formatEur(eur)}
    </span>
  );
}
