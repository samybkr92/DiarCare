'use client';
// components/app/RequestButton.tsx — opens the "Demander un devis gratuit" form, optionally on a given need
import { useShellStore } from '@/lib/store';
import { cn } from '@/lib/utils';

export function RequestButton({
  preset,
  variant = 'primary',
  className,
  children,
}: {
  preset?: string;
  variant?: 'primary' | 'ghost';
  className?: string;
  children: React.ReactNode;
}) {
  const openRequest = useShellStore((s) => s.openRequest);
  return (
    <button type="button" onClick={() => openRequest(preset ?? null)} className={cn(variant === 'primary' ? 'btn-primary' : 'btn-ghost', className)}>
      {children}
    </button>
  );
}
