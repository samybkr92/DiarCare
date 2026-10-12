// app/dashboard/renovations/page.tsx — Renovation & Construction Hub
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { Topbar } from '@/components/dashboard/Topbar';
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/Card';
import { StatusBadge, Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Button } from '@/components/ui/Button';
import { getRenovationPhaseLabel, formatDate } from '@/lib/utils';
import { formatEur } from '@/lib/currency';
import { Hammer, Camera, Lock, CheckCircle, Clock, DollarSign, MapPin } from 'lucide-react';

const PHASES = ['demolition', 'structural', 'plumbing_electric', 'tile_paint', 'final_delivery'];

export default async function RenovationsPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/auth/login');

  const { data: renovations } = await supabase
    .from('renovations')
    .select(`
      *,
      properties(title, wilaya, address),
      renovation_updates(id, media_url, media_type, notes, created_at, field_manager_name)
    `)
    .order('created_at', { ascending: false });

  const renos = renovations ?? [];

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <Topbar
        title="Rénovations & Chantiers"
        subtitle="Suivi en temps réel de vos travaux"
      />

      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
        {renos.length === 0 ? (
          <div className="flex flex-col items-center justify-center flex-1 gap-4 text-center">
            <Hammer className="w-12 h-12 text-zinc-700" />
            <div>
              <p className="text-base font-medium text-zinc-300">Aucune rénovation en cours</p>
              <p className="text-sm text-zinc-600 mt-1">Contactez-nous pour démarrer un projet de rénovation.</p>
            </div>
            <Button variant="primary">Demander un devis</Button>
          </div>
        ) : (
          renos.map((reno) => {
            const updates = (reno.renovation_updates ?? []) as any[];
            const currentPhaseIdx = PHASES.indexOf(reno.current_phase);
            const prop = (reno as any).properties;

            return (
              <Card key={reno.id}>
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-base font-semibold text-white">{reno.title}</h2>
                      <p className="text-xs text-zinc-500 flex items-center gap-1.5 mt-1">
                        <MapPin className="w-3 h-3" />
                        {prop?.title} — {prop?.wilaya}
                      </p>
                    </div>
                    <StatusBadge status={reno.escrow_status} />
                  </div>
                </CardHeader>

                <CardContent className="flex flex-col gap-6">
                  {/* Phase Timeline */}
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <p className="text-xs text-zinc-500 uppercase tracking-wider">Phase actuelle</p>
                      <span className="text-xs font-medium text-gold">{getRenovationPhaseLabel(reno.current_phase)}</span>
                    </div>
                    <div className="relative">
                      <div className="flex items-center justify-between">
                        {PHASES.map((phase, idx) => (
                          <div key={phase} className="flex flex-col items-center gap-2 flex-1">
                            <div
                              className={`w-7 h-7 border flex items-center justify-center text-xs font-bold transition-all ${
                                idx < currentPhaseIdx
                                  ? 'bg-zinc-700 border-zinc-600 text-zinc-300'
                                  : idx === currentPhaseIdx
                                  ? 'bg-gold border-gold text-black'
                                  : 'bg-zinc-900 border-zinc-800 text-zinc-700'
                              }`}
                            >
                              {idx < currentPhaseIdx ? <CheckCircle className="w-3.5 h-3.5" /> : idx + 1}
                            </div>
                            <span className="text-[10px] text-center text-zinc-600 leading-tight max-w-16 hidden md:block">
                              {getRenovationPhaseLabel(phase)}
                            </span>
                          </div>
                        ))}
                      </div>
                      {/* Connecting line */}
                      <div className="absolute top-3.5 left-[10%] right-[10%] h-px bg-zinc-800 -z-10" />
                    </div>
                  </div>

                  {/* Progress & Budget */}
                  <div className="grid sm:grid-cols-3 gap-4">
                    <div>
                      <ProgressBar value={reno.progress_percent} showLabel variant="gold" />
                    </div>
                    <div className="sm:text-right">
                      <p className="text-xs text-zinc-500 mb-1">Budget Total</p>
                      <p className="text-sm font-semibold text-white">{formatEur(reno.total_budget_eur)}</p>
                    </div>
                    <div className="sm:text-right">
                      <p className="text-xs text-zinc-500 mb-1">Dépensé</p>
                      <p className="text-sm font-semibold text-gold">{formatEur(reno.spent_eur)}</p>
                    </div>
                  </div>

                  {/* DiarEscrow™ Panel */}
                  <div className="border border-zinc-800 bg-zinc-950 p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <DollarSign className="w-4 h-4 text-gold" />
                      <span className="text-sm font-medium text-white">DiarEscrow™</span>
                      <StatusBadge status={reno.escrow_status} className="ml-auto" />
                    </div>
                    <p className="text-xs text-zinc-500 mb-4">
                      {reno.escrow_status === 'pending_approval'
                        ? 'Votre responsable a soumis un jalon pour validation. Vérifiez les photos et approuvez pour libérer le paiement.'
                        : reno.escrow_status === 'locked'
                        ? 'Les fonds sont sécurisés en escrow. Ils seront libérés sur validation des jalons.'
                        : 'Dernier jalon validé et paiement libéré.'}
                    </p>
                    {reno.escrow_status === 'pending_approval' && (
                      <div className="flex gap-2">
                        <Button variant="gold" size="sm" className="flex-1">
                          <CheckCircle className="w-3.5 h-3.5" /> Approuver & Libérer
                        </Button>
                        <Button variant="danger" size="sm">Demander clarification</Button>
                      </div>
                    )}
                  </div>

                  {/* Media Gallery */}
                  {updates.length > 0 && (
                    <div>
                      <p className="text-xs text-zinc-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                        <Camera className="w-3.5 h-3.5" /> Journal de Chantier ({updates.length} mises à jour)
                      </p>
                      <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                        {updates.slice(0, 5).map((update: any) => (
                          <div key={update.id} className="relative aspect-square bg-zinc-800 border border-zinc-700 overflow-hidden group">
                            {update.media_type === 'image' && (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={update.media_url}
                                alt={update.notes ?? 'Chantier'}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                              />
                            )}
                            {update.media_type === '360_spin' && (
                              <div className="w-full h-full flex items-center justify-center text-zinc-600">
                                <span className="text-xs font-mono">360°</span>
                              </div>
                            )}
                            {/* Date overlay */}
                            <div className="absolute bottom-0 left-0 right-0 bg-black/60 px-1.5 py-1 text-[9px] text-zinc-300 opacity-0 group-hover:opacity-100 transition-opacity">
                              {formatDate(update.created_at)}
                            </div>
                          </div>
                        ))}
                        {updates.length > 5 && (
                          <div className="aspect-square bg-zinc-800 border border-zinc-700 flex items-center justify-center">
                            <span className="text-xs text-zinc-500">+{updates.length - 5}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </CardContent>

                <CardFooter>
                  <div className="flex items-center gap-4 text-xs text-zinc-600">
                    {reno.start_date && (
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" /> Début: {formatDate(reno.start_date)}
                      </span>
                    )}
                    {reno.estimated_completion && (
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" /> Fin prévue: {formatDate(reno.estimated_completion)}
                      </span>
                    )}
                  </div>
                </CardFooter>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}
