'use client';
// components/ui/ProgressBar.tsx
import { cn } from '@/lib/utils';

interface ProgressBarProps {
  value: number; // 0–100
  className?: string;
  showLabel?: boolean;
  variant?: 'default' | 'gold';
}

export function ProgressBar({ value, className, showLabel = false, variant = 'default' }: ProgressBarProps) {
  const clampedValue = Math.min(100, Math.max(0, value));

  return (
    <div className={cn('w-full', className)}>
      {showLabel && (
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-xs text-zinc-500">Progression</span>
          <span className={cn('text-xs font-semibold', variant === 'gold' ? 'text-gold' : 'text-zinc-300')}>
            {clampedValue}%
          </span>
        </div>
      )}
      <div className="w-full h-px bg-zinc-800">
        <div
          className={cn(
            'h-full transition-all duration-700',
            variant === 'gold' ? 'bg-gold' : 'bg-white'
          )}
          style={{ width: `${clampedValue}%` }}
        />
      </div>
    </div>
  );
}
