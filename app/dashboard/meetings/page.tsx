// app/dashboard/meetings/page.tsx — Virtual Reunion Hub
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { Topbar } from '@/components/dashboard/Topbar';
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/Card';
import { StatusBadge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatDatetime } from '@/lib/utils';
import { Video, Calendar, Clock, ExternalLink, Plus } from 'lucide-react';

export default async function MeetingsPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/auth/login');

  const { data: meetings } = await supabase
    .from('meetings')
    .select('*')
    .eq('client_id', user.id)
    .order('scheduled_at', { ascending: true });

  const mtgs = meetings ?? [];
  const now = new Date();
  const upcoming = mtgs.filter(m => new Date(m.scheduled_at) > now);
  const past = mtgs.filter(m => new Date(m.scheduled_at) <= now);

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <Topbar
        title="Consultations Vidéo"
        subtitle="Réunions avec vos responsables de région et avocats"
      />

      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
        {/* Book new meeting */}
        <Card>
          <CardHeader>
            <h2 className="text-sm font-semibold text-white">Planifier une consultation</h2>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-3 gap-px bg-zinc-800">
              {[
                { type: 'Point de situation', desc: 'Bilan complet de votre bien avec votre responsable de région.', duration: '30 min' },
                { type: 'Suivi rénovation', desc: 'Revue avancement chantier avec photos et questions terrain.', duration: '45 min' },
                { type: 'Consultation juridique', desc: 'Entretien avec notre cabinet partenaire Alger/Paris.', duration: '60 min' },
              ].map(opt => (
                <div key={opt.type} className="bg-zinc-950 p-4 flex flex-col gap-3 hover:bg-zinc-900 transition-colors cursor-pointer group">
                  <Video className="w-5 h-5 text-zinc-500 group-hover:text-gold transition-colors" />
                  <div>
                    <p className="text-sm font-medium text-white">{opt.type}</p>
                    <p className="text-xs text-zinc-500 mt-1">{opt.desc}</p>
                  </div>
                  <p className="text-xs text-zinc-600">{opt.duration}</p>
                  <Button variant="secondary" size="sm" className="mt-auto">
                    <Calendar className="w-3.5 h-3.5" /> Choisir un créneau
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming */}
        {upcoming.length > 0 && (
          <div>
            <p className="text-xs text-zinc-500 uppercase tracking-wider mb-3">À Venir ({upcoming.length})</p>
            <div className="flex flex-col gap-3">
              {upcoming.map(mtg => (
                <Card key={mtg.id} className="hover:border-zinc-700 transition-colors">
                  <CardContent className="py-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-zinc-800 border border-zinc-700 flex items-center justify-center shrink-0">
                        <Video className="w-4 h-4 text-gold" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white">{mtg.title}</p>
                        <p className="text-xs text-zinc-500 flex items-center gap-1.5 mt-0.5">
                          <Calendar className="w-3 h-3" /> {formatDatetime(mtg.scheduled_at)}
                          <span className="mx-1.5">·</span>
                          <Clock className="w-3 h-3" /> {mtg.duration_minutes} min
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <StatusBadge status={mtg.status} />
                        {mtg.meeting_url && (
                          <a href={mtg.meeting_url} target="_blank" rel="noopener noreferrer">
                            <Button variant="gold" size="sm">
                              <ExternalLink className="w-3.5 h-3.5" /> Rejoindre
                            </Button>
                          </a>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Past */}
        {past.length > 0 && (
          <div>
            <p className="text-xs text-zinc-500 uppercase tracking-wider mb-3">Historique ({past.length})</p>
            <div className="flex flex-col gap-2">
              {past.map(mtg => (
                <div
                  key={mtg.id}
                  className="flex items-center gap-4 px-4 py-3 border border-zinc-800 bg-zinc-900/30 opacity-60"
                >
                  <Video className="w-4 h-4 text-zinc-600 shrink-0" />
                  <div className="flex-1">
                    <p className="text-xs text-zinc-400">{mtg.title}</p>
                    <p className="text-xs text-zinc-600">{formatDatetime(mtg.scheduled_at)}</p>
                  </div>
                  <StatusBadge status={mtg.status} />
                </div>
              ))}
            </div>
          </div>
        )}

        {mtgs.length === 0 && (
          <div className="flex flex-col items-center justify-center flex-1 gap-4 text-center">
            <Video className="w-12 h-12 text-zinc-700" />
            <div>
              <p className="text-base font-medium text-zinc-300">Aucune consultation planifiée</p>
              <p className="text-sm text-zinc-600 mt-1">Choisissez un type de réunion ci-dessus pour commencer.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
