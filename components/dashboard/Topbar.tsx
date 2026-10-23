'use client';
// components/dashboard/Topbar.tsx
import { Bell, Search } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { Badge } from '@/components/ui/Badge';

interface TopbarProps {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}

export function Topbar({ title, subtitle, children }: TopbarProps) {
  const { user } = useAppStore();

  return (
    <header className="h-14 border-b border-crimson-900/30 px-6 flex items-center justify-between shrink-0 bg-zinc-950/90 backdrop-blur-md">
      <div>
        <h1 className="font-display text-xl leading-none text-bone">{title}</h1>
        {subtitle && <p className="text-xs text-zinc-500">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-3">
        {children}

        {/* Search */}
        <button className="flex items-center gap-2 text-xs text-zinc-500 border border-crimson-900/30 px-3 py-1.5 hover:border-crimson-500/60 hover:text-zinc-300 transition-colors">
          <Search className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Rechercher...</span>
          <kbd className="hidden sm:inline text-zinc-700 font-mono">⌘K</kbd>
        </button>

        {/* Notifications */}
        <button className="relative p-2 text-zinc-500 hover:text-white border border-crimson-900/30 hover:border-crimson-500/60 transition-colors">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-crimson-500 rounded-full shadow-glow" />
        </button>

        {/* Avatar */}
        {user && (
          <div className="w-7 h-7 bg-zinc-800 border border-crimson-900/40 flex items-center justify-center text-xs font-medium text-zinc-300">
            {user.full_name?.charAt(0).toUpperCase() ?? 'U'}
          </div>
        )}
      </div>
    </header>
  );
}
