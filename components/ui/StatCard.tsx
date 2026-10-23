// components/ui/StatCard.tsx — Dashboard KPI card
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  subValue?: string;
  icon: LucideIcon;
  trend?: { value: number; label: string };
  accent?: boolean;
  className?: string;
}

export function StatCard({
  label,
  value,
  subValue,
  icon: Icon,
  trend,
  accent,
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        'bg-zinc-900 border border-crimson-900/30 rounded-2xl p-5 flex flex-col gap-4 transition-colors hover:border-crimson-700/50',
        accent && 'border-crimson-600/50 shadow-glow',
        className
      )}
    >
      <div className="flex items-start justify-between">
        <p className="text-xs font-medium text-zinc-500 tracking-wide uppercase">{label}</p>
        <div
          className={cn(
            'p-2 border',
            accent ? 'border-crimson-600/50 text-crimson-400' : 'border-crimson-900/30 text-zinc-500'
          )}
        >
          <Icon className="w-4 h-4" />
        </div>
      </div>

      <div>
        <p className={cn('font-display text-4xl leading-none tabular-nums', accent && 'text-gold')}>{value}</p>
        {subValue && <p className="text-xs text-zinc-600 mt-0.5">{subValue}</p>}
      </div>

      {trend && (
        <div className="flex items-center gap-1.5 text-xs">
          <span className={trend.value >= 0 ? 'text-emerald-400' : 'text-red-400'}>
            {trend.value >= 0 ? '+' : ''}{trend.value}%
          </span>
          <span className="text-zinc-600">{trend.label}</span>
        </div>
      )}
    </div>
  );
}
