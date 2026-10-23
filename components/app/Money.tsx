'use client';
// components/app/Money.tsx — an amount in the visitor's chosen currency
import { useCurrencyStore } from '@/lib/store';
import { formatCurrency } from '@/lib/currency';

export function Money({ eur, className }: { eur: number | null | undefined; className?: string }) {
  const currency = useCurrencyStore((s) => s.currency);
  return <span className={className}>{formatCurrency(Number(eur ?? 0), currency)}</span>;
}
