// app/admin/page.tsx — Admin Overview Dashboard
import { createClient } from '@/lib/supabase/server';
import { Topbar } from '@/components/dashboard/Topbar';
import { StatCard } from '@/components/ui/StatCard';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { StatusBadge, Badge } from '@/components/ui/Badge';
import { formatDate } from '@/lib/utils';
import { formatEur } from '@/lib/currency';
import { Users, Home, Hammer, Wrench, DollarSign, MapPin } from 'lucide-react';

export default async function AdminPage() {
  const supabase = createClient();

  const [
    { count: userCount },
    { count: propCount },
    { count: renoCount },
    { count: bookingCount },
    { data: recentBookings },
    { data: pendingEscrow },
  ] = await Promise.all([
    supabase.from('users').select('*', { count: 'exact', head: true }).eq('role', 'client'),
    supabase.from('properties').select('*', { count: 'exact', head: true }),
    supabase.from('renovations').select('*', { count: 'exact', head: true }),
    supabase.from('service_bookings').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
    supabase.from('service_bookings')
      .select('*, users!client_id(full_name), properties(title, wilaya)')
      .eq('status', 'pending')
      .order('created_at', { ascending: false })
      .limit(8),
    supabase.from('renovations')
      .select('*, properties(title, wilaya, users!owner_id(full_name))')
      .eq('escrow_status', 'pending_approval')
      .limit(5),
  ]);

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <Topbar title="Administration" subtitle="Vue globale des opérations" />

      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
        {/* KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-px bg-zinc-800">
          <StatCard label="Clients actifs" value={userCount ?? 0} icon={Users} />
          <StatCard label="Propriétés gérées" value={propCount ?? 0} icon={Home} />
          <StatCard label="Chantiers" value={renoCount ?? 0} icon={Hammer} />
          <StatCard label="Services en attente" value={bookingCount ?? 0} icon={Wrench} />
          <StatCard label="Escrow à valider" value={pendingEscrow?.length ?? 0} icon={DollarSign} accent />
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Pending service bookings */}
          <Card>
            <CardHeader>
              <h2 className="text-sm font-semibold text-white">Services en attente d&apos;assignation</h2>
            </CardHeader>
            <CardContent className="p-0">
              {(recentBookings ?? []).length === 0 ? (
                <p className="px-5 py-6 text-xs text-zinc-600 text-center">Aucun service en attente</p>
              ) : (
                <div className="divide-y divide-zinc-800">
                  {(recentBookings ?? []).map((b) => (
                    <div key={b.id} className="flex items-center gap-3 px-5 py-3 hover:bg-zinc-800/30 transition-colors">
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-white">{(b as any).users?.full_name}</p>
                        <p className="text-xs text-zinc-500 flex items-center gap-1">
                          <MapPin className="w-3 h-3" /> {(b as any).properties?.wilaya}
                          {' · '}{b.service_category}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-xs text-zinc-500">{formatDate(b.scheduled_date)}</span>
                        <StatusBadge status={b.status} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Pending escrow releases */}
          <Card>
            <CardHeader>
              <h2 className="text-sm font-semibold text-white flex items-center gap-2">
                DiarEscrow™ — En attente
                {(pendingEscrow?.length ?? 0) > 0 && (
                  <span className="w-5 h-5 bg-gold text-black text-xs font-bold flex items-center justify-center rounded-none">
                    {pendingEscrow!.length}
                  </span>
                )}
              </h2>
            </CardHeader>
            <CardContent className="p-0">
              {(pendingEscrow ?? []).length === 0 ? (
                <p className="px-5 py-6 text-xs text-zinc-600 text-center">Aucun escrow en attente</p>
              ) : (
                <div className="divide-y divide-zinc-800">
                  {(pendingEscrow ?? []).map((reno) => {
                    const prop = (reno as any).properties;
                    return (
                      <div key={reno.id} className="flex items-center gap-3 px-5 py-3 hover:bg-zinc-800/30 transition-colors">
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium text-white">{reno.title}</p>
                          <p className="text-xs text-zinc-500">{prop?.title} · {prop?.wilaya}</p>
                          <p className="text-xs text-zinc-600">{prop?.users?.full_name}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-xs font-medium text-gold">{formatEur(reno.total_budget_eur)}</p>
                          <StatusBadge status={reno.escrow_status} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
