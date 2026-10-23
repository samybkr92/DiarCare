'use client';
// components/app/QuickActions.tsx — the most common requests, one tap each
import Link from 'next/link';
import { ArrowUpRight, CalendarClock, Eye, FileText, Hammer, Sparkles, Luggage } from 'lucide-react';
import { useShellStore } from '@/lib/store';

const ACTIONS = [
  { preset: 'security_inspection', label: 'Visite de contrôle', desc: 'Un passage, des photos', icon: Eye },
  { preset: 'cleaning', label: 'Ménage', desc: 'Maison propre', icon: Sparkles },
  { preset: 'seasonal_prep', label: 'Préparer mon arrivée', desc: 'Tout prêt pour l’été', icon: Luggage },
  { preset: 'renovation_quote', label: 'Devis travaux', desc: 'Rénover, réparer', icon: Hammer },
  { href: '/dashboard/legal', label: 'Papiers', desc: 'Actes, succession', icon: FileText },
  { href: '/dashboard/meetings', label: 'Appel vidéo', desc: 'Parler à l’équipe', icon: CalendarClock },
] as const;

export function QuickActions() {
  const openRequest = useShellStore((s) => s.openRequest);
  const tile =
    'group flex h-full flex-col justify-between gap-6 rounded-2xl bg-zinc-950/60 p-4 text-left ring-1 ring-white/[0.06] transition-colors hover:bg-accent-500/10 hover:ring-accent-500/40 sm:p-5';

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 2xl:grid-cols-6">
      {ACTIONS.map((a) => {
        const body = (
          <>
            <span className="flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-500/15 text-accent-300">
                <a.icon className="h-5 w-5" />
              </span>
              <ArrowUpRight className="h-4 w-4 text-white/30 transition-colors group-hover:text-accent-300" />
            </span>
            <span>
              <span className="block text-[15px] font-medium text-paper">{a.label}</span>
              <span className="mt-0.5 block text-[13px] text-white/50">{a.desc}</span>
            </span>
          </>
        );
        return 'href' in a ? (
          <Link key={a.label} href={a.href} className={tile}>
            {body}
          </Link>
        ) : (
          <button key={a.label} type="button" onClick={() => openRequest(a.preset)} className={tile}>
            {body}
          </button>
        );
      })}
    </div>
  );
}
