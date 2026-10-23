'use client';
// components/ui/Button.tsx — DiarCare button primitive
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';
import { ButtonHTMLAttributes, forwardRef } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'gold' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  children: React.ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', loading, className, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          'inline-flex items-center justify-center gap-2 font-medium transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-crimson-500 disabled:opacity-50 disabled:pointer-events-none',
          // sizes
          size === 'sm' && 'text-xs px-3 py-1.5',
          size === 'md' && 'text-sm px-5 py-2.5',
          size === 'lg' && 'text-base px-7 py-3',
          // variants
          variant === 'primary' && 'bg-crimson-700 text-white hover:bg-crimson-500 shadow-glow rounded-full',
          variant === 'secondary' && 'rounded-full border border-crimson-900/40 text-zinc-300 hover:border-crimson-500/60 hover:text-white',
          variant === 'gold' && 'rounded-full bg-gold text-black hover:bg-gold-light shadow-glow-gold',
          variant === 'ghost' && 'rounded-full text-zinc-400 hover:text-white hover:bg-crimson-950/60',
          variant === 'danger' && 'rounded-full border border-crimson-700 text-crimson-300 hover:bg-crimson-950',
          className
        )}
        {...props}
      >
        {loading && <Loader2 className="w-4 h-4 animate-spin" />}
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';
