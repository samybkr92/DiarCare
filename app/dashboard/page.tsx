// app/dashboard/page.tsx — Client Dashboard Overview
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { Topbar } from '@/components/dashboard/Topbar';
import { StatCard } from '@/components/ui/StatCard';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { StatusBadge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { formatDate } from '@/lib/utils';
import {
  Home, Hammer, Wrench, FileText,
  Video, TrendingUp, MapPin
} from 'lucide-react';

export default async function DashboardPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/auth/login');

  // Fetch dashboard data in parallel
  const [
    { data: properties },
    { data: renovations },
    { data: bookings },
    { data: meetings },
    { data: legalCases },
  ] = await Promise.all([
    supabase.from('properties').select('*').eq('owner_id', user.id).limit(6),
    supabase.from('renovations').select('*, properties(title, wilaya)').limit(3),
    supabase.from('service_bookings').select('*').eq('client_id', user.id).eq('status', 'pending').limit(5),
    supabase.from('meetings').select('*').eq('client_id', user.id).gte('scheduled_at', new Date().toISOString()).limit(3),
    supabase.from('legal_cases').select('*').eq('client_id', user.id).neq('status', 'completed').limit(3),
  ]);

  const props = properties ?? [];
  const renos = renovations ?? [];
  const pendingBookings = bookings ?? [];
  const upcomingMeetings = meetings ?? [];
  const openCases = legalCases ?? [];

  const totalValue = props.reduce((sum, p) => sum + (p.estimated_value_eur ?? 0), 0);

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <Topbar
        title="Vue Générale"
        subtitle={`Bonjour — ${new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}`}
      />

      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
        {/* KPI Row */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-px bg-zinc-800">
          <StatCard label="Propriétés" value={props.length} icon={Home} className="col-span-1" />
          <StatCard label="Rénovations" value={renos.length} icon={Hammer} />
          <StatCard label="Services en attente" value={pendingBookings.length} icon={Wrench} />
          <StatCard label="Dossiers juridiques" value={openCases.length} icon={FileText} />
          <StatCard
            label="Valeur estimée portfolio"
            value={totalValue > 0 ? `${(totalValue / 1000).toFixed(0)}k €` : '—'}
            icon={TrendingUp}
            accent
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Properties grid */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <h2 className="text-sm font-semibold text-white">Mes Propriétés</h2>
              </CardHeader>
              <CardContent className="p-0">
                {props.length === 0 ? (
                  <div className="px-5 py-8 text-center text-sm text-zinc-600">
                    Aucune propriété enregistrée.{' '}
                    <a href="/dashboard/properties/new" className="text-white hover:text-gold underline">
                      Ajouter un bien
                    </a>
                  </div>
                ) : (
                  <div className="divide-y divide-zinc-800">
                    {props.map((prop) => (
                      <div key={prop.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-zinc-800/30 transition-colors">
                        <div className="w-10 h-10 bg-zinc-800 border border-zinc-700 flex items-center justify-center shrink-0">
                          <Home className="w-4 h-4 text-zinc-500" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-white truncate">{prop.title}</p>
                          <p className="text-xs text-zinc-600 flex items-center gap-1">
                            <MapPin className="w-3 h-3" /> {prop.wilaya}
                          </p>
                        </div>
                        <StatusBadge status={prop.status} />
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-6">
            {/* Active Renovations */}
            <Card>
              <CardHeader>
                <h2 className="text-sm font-semibold text-white">Rénovations Actives</h2>
              </CardHeader>
              <CardContent className="flex flex-col gap-4 py-4">
                {renos.length === 0 ? (
                  <p className="text-xs text-zinc-600 text-center py-2">Aucune rénovation en cours</p>
                ) : (
                  renos.map((reno) => (
                    <div key={reno.id} className="flex flex-col gap-2">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-xs font-medium text-white">{reno.title}</p>
                          <p className="text-xs text-zinc-600">{(reno as any).properties?.wilaya}</p>
                        </div>
                        <StatusBadge status={reno.escrow_status} />
                      </div>
                      <ProgressBar value={reno.progress_percent} showLabel variant="gold" />
                    </div>
                  ))
                )}
              </CardContent>
            </Card>

            {/* Upcoming meetings */}
            <Card>
              <CardHeader>
                <h2 className="text-sm font-semibold text-white">Consultations à Venir</h2>
              </CardHeader>
              <CardContent className="flex flex-col gap-3 py-4">
                {upcomingMeetings.length === 0 ? (
                  <div className="text-center py-2">
                    <p className="text-xs text-zinc-600 mb-2">Aucune consultation planifiée</p>
                    <a href="/dashboard/meetings" className="text-xs text-gold hover:underline">
                      Planifier une consultation →
                    </a>
                  </div>
                ) : (
                  upcomingMeetings.map((mtg) => (
                    <div key={mtg.id} className="flex items-start gap-3">
                      <div className="p-2 bg-zinc-800 border border-zinc-700 shrink-0">
                        <Video className="w-3.5 h-3.5 text-zinc-400" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-white">{mtg.title}</p>
                        <p className="text-xs text-zinc-600">{formatDate(mtg.scheduled_at)}</p>
                      </div>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
