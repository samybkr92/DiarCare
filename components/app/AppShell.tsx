'use client';
// components/app/AppShell.tsx — the frame around every signed-in page:
// sidebar on computers, top bar + bottom tabs on phones and tablets
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  Building2, Camera, ChevronsLeft, ChevronsRight, FileText, Globe, Hammer, Home, Inbox,
  KeyRound, LayoutGrid, LogOut, MoreHorizontal, Plus, Settings, Users, Video, Wallet, Wrench,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useShellStore } from '@/lib/store';
import { createClient } from '@/lib/supabase/client';
import { Logo, LogoMark } from '@/components/brand/Logo';
import { CurrencySwitch } from '@/components/landing/CurrencySwitch';
import { RequestSheet } from './RequestSheet';
import { Sheet } from './ui';

type Area = 'client' | 'admin';
type NavItem = { href: string; label: string; icon: LucideIcon; short?: string };

const CLIENT_NAV: NavItem[] = [
  { href: '/dashboard', label: 'Accueil', icon: Home },
  { href: '/dashboard/properties', label: 'Mes biens', icon: Building2 },
  { href: '/dashboard/services', label: 'Services', icon: Wrench },
  { href: '/dashboard/renovations', label: 'Travaux', icon: Hammer },
  { href: '/dashboard/legal', label: 'Papiers', icon: FileText },
  { href: '/dashboard/meetings', label: 'Rendez-vous', icon: Video },
  { href: '/dashboard/real-estate', label: 'Location & vente', icon: KeyRound },
];

const ADMIN_NAV: NavItem[] = [
  { href: '/admin', label: 'Tableau de bord', icon: LayoutGrid, short: 'Accueil' },
  { href: '/admin/dispatch', label: 'Demandes', icon: Inbox },
  { href: '/admin/clients', label: 'Clients', icon: Users },
  { href: '/admin/media', label: 'Travaux & photos', icon: Camera, short: 'Travaux' },
  { href: '/admin/meetings', label: 'Rendez-vous', icon: Video },
  { href: '/admin/ledger', label: 'Paiements', icon: Wallet },
];

/** first four items live in the phone tab bar, the rest under "Plus" */
const TAB_COUNT = 4;

function isActive(pathname: string, href: string) {
  if (href === '/dashboard' || href === '/admin') return pathname === href;
  return pathname === href || pathname.startsWith(href + '/');
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return ((parts[0]?.[0] ?? '') + (parts[1]?.[0] ?? '')).toUpperCase() || 'D';
}

export function AppShell({
  area,
  isAdmin,
  user,
  children,
}: {
  area: Area;
  isAdmin: boolean;
  user: { name: string; email: string };
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { collapsed, toggleCollapsed, openRequest } = useShellStore();
  const [moreOpen, setMoreOpen] = useState(false);

  const nav = area === 'admin' ? ADMIN_NAV : CLIENT_NAV;
  const home = area === 'admin' ? '/admin' : '/dashboard';
  const settingsHref = area === 'admin' ? '/admin/settings' : '/dashboard/settings';

  useEffect(() => setMoreOpen(false), [pathname]);

  // "Demander un devis gratuit" on the public site lands here with ?devis=1: open the form right away
  useEffect(() => {
    if (area !== 'client') return;
    const params = new URLSearchParams(window.location.search);
    if (params.get('devis') === '1') {
      openRequest();
      router.replace(pathname);
    }
  }, [area, openRequest, pathname, router]);

  async function signOut() {
    await createClient().auth.signOut();
    router.replace('/');
    router.refresh();
  }

  const areaSwitch = (compact?: boolean) =>
    isAdmin ? (
      <div role="group" aria-label="Espace" className={cn('grid grid-cols-2 rounded-full bg-zinc-950 p-1 ring-1 ring-white/10', compact && 'text-xs')}>
        {(['client', 'admin'] as const).map((a) => (
          <Link
            key={a}
            href={a === 'admin' ? '/admin' : '/dashboard'}
            aria-current={area === a ? 'page' : undefined}
            className={cn(
              'rounded-full px-3 py-1.5 text-center text-[13px] font-medium transition-colors',
              area === a ? 'bg-paper text-ink' : 'text-white/60 hover:text-white'
            )}
          >
            {a === 'admin' ? 'Admin' : 'Client'}
          </Link>
        ))}
      </div>
    ) : null;

  return (
    <div className="min-h-screen bg-zinc-950">
      {/* ---------- computer: sidebar ---------- */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 hidden flex-col border-r border-white/[0.06] bg-zinc-900/70 transition-[width] duration-300 lg:flex',
          collapsed ? 'w-[84px]' : 'w-[288px]'
        )}
      >
        <div className={cn('flex h-20 shrink-0 items-center', collapsed ? 'justify-center' : 'px-6')}>
          <Link href={home} aria-label="DiarCare — accueil">
            {collapsed ? <LogoMark size={36} /> : <Logo size={34} />}
          </Link>
        </div>

        {!collapsed && isAdmin && (
          <div className="px-5 pb-4">
            {areaSwitch()}
          </div>
        )}

        {area === 'client' && (
          <div className={cn('pb-4', collapsed ? 'px-3' : 'px-5')}>
            <button
              type="button"
              onClick={() => openRequest()}
              title={collapsed ? 'Demander un devis gratuit' : undefined}
              className={cn('btn-primary w-full shadow-glow', collapsed ? '!px-0 !py-3' : '!px-3 !py-3.5 !text-[14px]')}
            >
              <Plus className="h-5 w-5" />
              {!collapsed && 'Demander un devis gratuit'}
            </button>
          </div>
        )}

        <nav aria-label="Navigation principale" className={cn('flex flex-1 flex-col gap-1 overflow-y-auto', collapsed ? 'px-3' : 'px-4')}>
          {!collapsed && (
            <p className="px-3 pb-2 pt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/35">
              {area === 'admin' ? 'Administration' : 'Mon espace'}
            </p>
          )}
          {nav.map(({ href, label, icon: Icon }) => {
            const active = isActive(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                title={collapsed ? label : undefined}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'group flex items-center gap-3 rounded-xl py-2.5 text-[15px] transition-colors',
                  collapsed ? 'justify-center px-0' : 'px-3',
                  active ? 'bg-accent-500/15 text-white' : 'text-white/60 hover:bg-white/[0.05] hover:text-white'
                )}
              >
                <Icon className={cn('h-5 w-5 shrink-0', active ? 'text-accent-300' : 'text-white/45 group-hover:text-white/80')} />
                {!collapsed && <span className="truncate">{label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className={cn('flex shrink-0 flex-col gap-1 border-t border-white/[0.06] py-4', collapsed ? 'px-3' : 'px-4')}>
          {!collapsed && (
            <div className="flex items-center justify-between px-3 pb-2">
              <span className="text-xs text-white/45">Devise</span>
              <CurrencySwitch />
            </div>
          )}
          <Link
            href="/?site=1"
            title={collapsed ? 'Voir le site' : undefined}
            className={cn(
              'flex items-center gap-3 rounded-xl py-2.5 text-[15px] text-white/60 transition-colors hover:bg-white/[0.05] hover:text-white',
              collapsed ? 'justify-center' : 'px-3'
            )}
          >
            <Globe className="h-5 w-5 shrink-0" />
            {!collapsed && 'Voir le site'}
          </Link>
          <Link
            href={settingsHref}
            title={collapsed ? 'Paramètres' : undefined}
            aria-current={isActive(pathname, settingsHref) ? 'page' : undefined}
            className={cn(
              'flex items-center gap-3 rounded-xl py-2.5 text-[15px] transition-colors',
              collapsed ? 'justify-center' : 'px-3',
              isActive(pathname, settingsHref) ? 'bg-accent-500/15 text-white' : 'text-white/60 hover:bg-white/[0.05] hover:text-white'
            )}
          >
            <Settings className="h-5 w-5 shrink-0" />
            {!collapsed && 'Paramètres'}
          </Link>
          <button
            type="button"
            onClick={signOut}
            title={collapsed ? 'Déconnexion' : undefined}
            className={cn(
              'flex items-center gap-3 rounded-xl py-2.5 text-[15px] text-white/60 transition-colors hover:bg-red-500/10 hover:text-red-200',
              collapsed ? 'justify-center' : 'px-3'
            )}
          >
            <LogOut className="h-5 w-5 shrink-0" />
            {!collapsed && 'Déconnexion'}
          </button>

          <div className={cn('mt-2 flex items-center gap-3 rounded-2xl bg-white/[0.04] p-2.5', collapsed && 'justify-center p-2')}>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-sm font-semibold text-paper ring-1 ring-white/10">
              {initials(user.name)}
            </span>
            {!collapsed && (
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-paper">{user.name}</p>
                <p className="truncate text-xs text-white/45">{user.email}</p>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={toggleCollapsed}
            aria-label={collapsed ? 'Agrandir le menu' : 'Réduire le menu'}
            className={cn(
              'mt-1 flex items-center gap-3 rounded-xl py-2 text-sm text-white/45 transition-colors hover:text-white',
              collapsed ? 'justify-center' : 'px-3'
            )}
          >
            {collapsed ? <ChevronsRight className="h-5 w-5" /> : <><ChevronsLeft className="h-5 w-5" /> Réduire le menu</>}
          </button>
        </div>
      </aside>

      {/* ---------- phone & tablet: top bar ---------- */}
      <header className="sticky top-0 z-40 flex h-16 items-center justify-between gap-3 border-b border-white/[0.06] bg-zinc-950/95 px-4 sm:px-6 lg:hidden">
        <Link href={home} aria-label="DiarCare — accueil">
          <Logo size={30} />
        </Link>
        <div className="flex items-center gap-2">
          {isAdmin && (
            <div className="hidden sm:block">
              {areaSwitch(true)}
            </div>
          )}
          <Link
            href={settingsHref}
            aria-label="Paramètres"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-800 text-sm font-semibold text-paper ring-1 ring-white/10"
          >
            {initials(user.name)}
          </Link>
        </div>
      </header>

      {/* ---------- page ---------- */}
      <div className={cn('transition-[padding] duration-300', collapsed ? 'lg:pl-[84px]' : 'lg:pl-[288px]')}>
        <main className="mx-auto w-full max-w-[1600px] px-4 pb-32 pt-6 sm:px-6 sm:pt-8 lg:px-10 lg:pb-12 lg:pt-10">{children}</main>
      </div>

      {/* ---------- phone & tablet: bottom tabs ---------- */}
      <nav
        aria-label="Navigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-white/[0.08] bg-zinc-900/95 pb-[env(safe-area-inset-bottom)] lg:hidden"
      >
        <div className="mx-auto grid max-w-xl grid-cols-5">
          {nav.slice(0, TAB_COUNT).map(({ href, label, short, icon: Icon }) => {
            const active = isActive(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={cn('flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium', active ? 'text-white' : 'text-white/50')}
              >
                <span className={cn('flex h-8 w-12 items-center justify-center rounded-full transition-colors', active && 'bg-accent-500/20')}>
                  <Icon className={cn('h-5 w-5', active && 'text-accent-300')} />
                </span>
                <span className="max-w-full truncate px-1">{short ?? label}</span>
              </Link>
            );
          })}
          <button
            type="button"
            onClick={() => setMoreOpen(true)}
            className={cn('flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium', moreOpen ? 'text-white' : 'text-white/50')}
          >
            <span className="flex h-8 w-12 items-center justify-center rounded-full">
              <MoreHorizontal className="h-5 w-5" />
            </span>
            Plus
          </button>
        </div>
      </nav>

      {/* phone: one-tap request button above the tabs */}
      {area === 'client' && !isActive(pathname, settingsHref) && (
        <button
          type="button"
          onClick={() => openRequest()}
          className="btn-primary fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] right-4 z-40 !py-3.5 !text-[15px] shadow-glow-lg sm:right-6 lg:hidden"
        >
          <Plus className="h-5 w-5" />
          Devis gratuit
        </button>
      )}

      <Sheet open={moreOpen} onClose={() => setMoreOpen(false)} title="Menu">
        <div className="flex flex-col gap-5">
          {isAdmin && areaSwitch()}
          <div className="grid grid-cols-2 gap-2">
            {nav.slice(TAB_COUNT).map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  'flex flex-col gap-3 rounded-2xl p-4 ring-1 ring-white/[0.06]',
                  isActive(pathname, href) ? 'bg-accent-500/15' : 'bg-zinc-950'
                )}
              >
                <Icon className="h-5 w-5 text-accent-300" />
                <span className="text-[15px] text-paper">{label}</span>
              </Link>
            ))}
            <Link href={settingsHref} className="flex flex-col gap-3 rounded-2xl bg-zinc-950 p-4 ring-1 ring-white/[0.06]">
              <Settings className="h-5 w-5 text-accent-300" />
              <span className="text-[15px] text-paper">Paramètres</span>
            </Link>
            <Link href="/?site=1" className="col-span-2 flex items-center gap-3 rounded-2xl bg-zinc-950 p-4 ring-1 ring-white/[0.06]">
              <Globe className="h-5 w-5 text-accent-300" />
              <span className="text-[15px] text-paper">Voir le site</span>
            </Link>
          </div>
          <div className="flex items-center justify-between rounded-2xl bg-zinc-950 p-4 ring-1 ring-white/[0.06]">
            <span className="text-sm text-white/70">Devise</span>
            <CurrencySwitch />
          </div>
          <button type="button" onClick={signOut} className="btn-ghost w-full !py-3.5 text-red-200">
            <LogOut className="h-4 w-4" /> Déconnexion
          </button>
        </div>
      </Sheet>

      {area === 'client' && <RequestSheet />}
    </div>
  );
}
