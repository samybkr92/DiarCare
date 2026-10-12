// lib/currency.ts — Dual EUR/DZD currency helpers

const DEFAULT_RATE = 147.5; // EUR to DZD fallback

export function eurToDzd(eur: number, rate = DEFAULT_RATE): number {
  return Math.round(eur * rate);
}

export function dzdToEur(dzd: number, rate = DEFAULT_RATE): number {
  return Math.round((dzd / rate) * 100) / 100;
}

export function formatEur(amount: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDzd(amount: number): string {
  return new Intl.NumberFormat('fr-DZ', {
    style: 'currency',
    currency: 'DZD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/** Returns "€12 500 / 1 843 750 DA" */
export function formatDual(eur: number, rate = DEFAULT_RATE): string {
  return `${formatEur(eur)} / ${formatDzd(eurToDzd(eur, rate))}`;
}

export function formatCurrency(eur: number, currency: 'EUR' | 'DZD' | string = 'EUR', rate = DEFAULT_RATE): string {
  if (currency === 'DZD') {
    return formatDzd(eurToDzd(eur, rate));
  }
  return formatEur(eur);
}
