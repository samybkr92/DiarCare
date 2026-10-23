'use client';
// components/dashboard/Sidebar.tsx
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutGrid, Hammer, Wrench, FileText,
  Home, Video, Settings, LogOut, ChevronLeft, ChevronRight,
  BarChart3
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/lib/store';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { CurrencyToggle } from '@/components/ui/CurrencyToggle';

const NAV = [
  { href: '/dashboard', label: 'Vue Générale', icon: LayoutGrid },
  { href: '/dashboard/renovations', label: 'Rénovations', icon: Hammer },
  { href: '/dashboard/services', label: 'Services', icon: Wrench },
  { href: '/dashboard/legal', label: 'Juridique', icon: FileText },
  { href: '/dashboard/real-estate', label: 'Immobilier', icon: Home },
  { href: '/dashboard/meetings', label: 'Consultations', icon: Video },
];

const ADMIN_NAV = [
  { href: '/admin', label: 'Vue Admin', icon: BarChart3 },
  { href: '/admin/dispatch', label: 'Dispatch', icon: Wrench },
  { href: '/admin/media', label: 'Médias', icon: Hammer },
  { href: '/admin/ledger', label: 'Ledger', icon: FileText },
];

interface SidebarProps {
  isAdmin?: boolean;
}

export function Sidebar({ isAdmin }: SidebarProps) {
  const pathname = usePathname();
  const { sidebarOpen, setSidebarOpen, user } = useAppStore();
  const router = useRouter();

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/');
  }

  const links = isAdmin ? [...NAV, ...ADMIN_NAV] : NAV;

  return (
    <aside
      className={cn(
        'relative flex flex-col bg-zinc-950 border-r border-crimson-900/30 transition-all duration-300 shrink-0',
        sidebarOpen ? 'w-56' : 'w-14'
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-4 h-14 border-b border-crimson-900/30 shrink-0">
        <div className="w-7 h-7 rounded-full bg-crimson-700 flex items-center justify-center shrink-0 shadow-glow">
          <span className="text-white text-sm font-display leading-none">D</span>
        </div>
        {sidebarOpen && (
          <span className="font-display text-bone text-xl leading-none truncate">DiarCare</span>
        )}
      </div>

      {/* Nav links */}
      <nav className="flex-1 px-2 py-4 flex flex-col gap-0.5 overflow-y-auto">
        {links.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || (href !== '/dashboard' && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 px-2.5 py-2 text-sm transition-colors group',
                active
                  ? 'bg-crimson-950/60 text-white border-l-2 border-crimson-500'
                  : 'text-zinc-500 hover:text-zinc-200 hover:bg-zinc-900'
              )}
              title={!sidebarOpen ? label : undefined}
            >
              <Icon className={cn('w-4 h-4 shrink-0', active ? 'text-crimson-400' : '')} />
              {sidebarOpen && <span className="truncate">{label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="border-t border-crimson-900/30 px-2 py-3 flex flex-col gap-1">
        {sidebarOpen && (
          <div className="px-2 py-1.5 mb-1">
            <CurrencyToggle />
          </div>
        )}

        <Link
          href="/dashboard/settings"
          className="flex items-center gap-3 px-2.5 py-2 text-sm text-zinc-500 hover:text-zinc-200 hover:bg-zinc-900 transition-colors"
        >
          <Settings className="w-4 h-4 shrink-0" />
          {sidebarOpen && <span>Paramètres</span>}
        </Link>

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-2.5 py-2 text-sm text-zinc-500 hover:text-red-400 hover:bg-zinc-900 transition-colors w-full text-left"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {sidebarOpen && <span>Déconnexion</span>}
        </button>

        {/* Collapse toggle */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="flex items-center gap-3 px-2.5 py-2 text-sm text-zinc-600 hover:text-zinc-300 transition-colors w-full"
        >
          {sidebarOpen
            ? <><ChevronLeft className="w-4 h-4" /><span>Réduire</span></>
            : <ChevronRight className="w-4 h-4 mx-auto" />
          }
        </button>
      </div>
    </aside>
  );
}
