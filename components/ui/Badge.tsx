// components/ui/Badge.tsx — Status badge component
import { cn, getStatusLabel, getStatusColor } from '@/lib/utils';

interface BadgeProps {
  status: string;
  className?: string;
}

export function StatusBadge({ status, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full',
        'border border-current/20',
        getStatusColor(status),
        className
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />
      {getStatusLabel(status)}
    </span>
  );
}

interface LabelBadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'gold' | 'outline';
  className?: string;
}

export function Badge({ children, variant = 'default', className }: LabelBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center text-xs font-medium px-2.5 py-1 rounded-full',
        variant === 'default' && 'bg-crimson-950/60 text-crimson-200 border border-crimson-900/50',
        variant === 'gold' && 'bg-gold/10 text-gold border border-gold/30',
        variant === 'outline' && 'border border-crimson-900/40 text-zinc-400',
        className
      )}
    >
      {children}
    </span>
  );
}
