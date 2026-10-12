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
          'inline-flex items-center justify-center gap-2 font-medium transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-zinc-500 disabled:opacity-50 disabled:pointer-events-none',
          // sizes
          size === 'sm' && 'text-xs px-3 py-1.5',
          size === 'md' && 'text-sm px-5 py-2.5',
          size === 'lg' && 'text-base px-7 py-3',
          // variants
          variant === 'primary' && 'bg-white text-black hover:bg-zinc-200',
          variant === 'secondary' && 'border border-zinc-700 text-zinc-300 hover:bg-zinc-800 hover:text-white',
          variant === 'gold' && 'bg-gold text-black hover:bg-gold/90',
          variant === 'ghost' && 'text-zinc-400 hover:text-white hover:bg-zinc-800',
          variant === 'danger' && 'border border-red-900 text-red-400 hover:bg-red-950',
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
