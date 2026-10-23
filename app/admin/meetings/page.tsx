// app/admin/meetings/page.tsx — Rendez-vous booked by clients
import { CalendarClock } from 'lucide-react';
import { getSession } from '@/lib/session';
import { MEETING_COLUMNS } from '@/lib/adminQueries';
import { EmptyState, PageHeader, Panel } from '@/components/app/ui';
import { MeetingEditor, type AdminMeeting } from '@/components/admin/MeetingEditor';

export default async function AdminMeetingsPage() {
  const { supabase } = await getSession();
  const { data } = await supabase.from('meetings').select(MEETING_COLUMNS).order('scheduled_at', { ascending: true });
  const all = (data ?? []) as unknown as AdminMeeting[];
  const cutoff = Date.now() - 60 * 60 * 1000;
  const upcoming = all.filter((m) => m.status === 'scheduled' && new Date(m.scheduled_at).getTime() >= cutoff);
  const past = all.filter((m) => !upcoming.includes(m)).reverse().slice(0, 20);

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <PageHeader title="Rendez-vous" subtitle="Ajoutez le lien vidéo avant chaque appel : le client le voit aussitôt dans son espace." />

      <Panel title="À venir" action={<span className="text-sm text-white/50">{upcoming.length}</span>}>
        {upcoming.length > 0 ? (
          <ul className="flex flex-col gap-3">
            {upcoming.map((m) => (
              <MeetingEditor key={m.id} m={m} />
            ))}
          </ul>
        ) : (
          <EmptyState icon={CalendarClock} title="Aucun rendez-vous à venir" text="Les clients réservent leurs appels depuis leur page « Rendez-vous »." />
        )}
      </Panel>

      {past.length > 0 && (
        <Panel title="Passés et annulés">
          <ul className="flex flex-col gap-3">
            {past.map((m) => (
              <MeetingEditor key={m.id} m={m} />
            ))}
          </ul>
        </Panel>
      )}
    </div>
  );
}
