// app/dashboard/meetings/page.tsx — Rendez-vous: video calls with the team
import { CalendarClock, Clock, Link2, MessageSquare, Video } from 'lucide-react';
import { getSession } from '@/lib/session';
import { formatDate, formatTime } from '@/lib/utils';
import { EmptyState, PageHeader, Panel, StatusPill } from '@/components/app/ui';
import { BookCallButton } from '@/components/app/BookCallButton';
import { cn } from '@/lib/utils';

type Meeting = { id: string; title: string; scheduled_at: string; duration_minutes: number; meeting_url: string | null; status: string; notes: string | null };

function MeetingRow({ m, past }: { m: Meeting; past?: boolean }) {
  const d = new Date(m.scheduled_at);
  return (
    <li className={cn('flex flex-col gap-4 rounded-2xl bg-zinc-950/60 p-4 ring-1 ring-white/[0.05] sm:flex-row sm:items-center', past && 'opacity-60')}>
      <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl bg-accent-500/15 text-accent-200">
        <span className="font-wide text-xl leading-none">{d.toLocaleDateString('fr-FR', { day: 'numeric', timeZone: 'Europe/Paris' })}</span>
        <span className="mt-1 text-[11px] uppercase">{d.toLocaleDateString('fr-FR', { month: 'short', timeZone: 'Europe/Paris' })}</span>
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[15px] font-medium text-paper">{m.title}</p>
        <p className="mt-1 flex flex-wrap gap-x-4 text-[13px] text-white/50">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" /> {formatTime(m.scheduled_at)} (heure de Paris) · {m.duration_minutes} min
          </span>
          <span>{formatDate(m.scheduled_at)}</span>
        </p>
      </div>
      <div className="flex items-center gap-3">
        <StatusPill status={m.status} />
        {!past && m.status === 'scheduled' &&
          (m.meeting_url ? (
            <a href={m.meeting_url} target="_blank" rel="noreferrer" className="btn-primary !px-4 !py-2.5">
              <Video className="h-4 w-4" /> Rejoindre
            </a>
          ) : (
            <span className="text-[13px] text-white/45">Lien envoyé avant l’appel</span>
          ))}
      </div>
    </li>
  );
}

export default async function MeetingsPage() {
  const { supabase, profile } = await getSession();
  const { data } = await supabase
    .from('meetings')
    .select('id, title, scheduled_at, duration_minutes, meeting_url, status, notes')
    .eq('client_id', profile.id)
    .order('scheduled_at', { ascending: true });
  const all = (data ?? []) as Meeting[];
  const now = Date.now();
  const upcoming = all.filter((m) => new Date(m.scheduled_at).getTime() >= now - 60 * 60 * 1000 && m.status !== 'cancelled' && m.status !== 'completed');
  const past = all.filter((m) => !upcoming.includes(m)).reverse();

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <PageHeader
        title="Rendez-vous"
        subtitle="Un appel vidéo avec l’équipe pour un projet, un souci ou simplement faire le point. 30 minutes, gratuit."
        actions={<BookCallButton className="btn-lg shadow-glow" />}
      />

      <section className="grid gap-6 xl:grid-cols-3">
        <Panel title="Mes prochains rendez-vous" className="xl:col-span-2">
          {upcoming.length > 0 ? (
            <>
              <ul className="flex flex-col gap-3">
                {upcoming.map((m) => (
                  <MeetingRow key={m.id} m={m} />
                ))}
              </ul>
              <div className="mt-auto pt-6">
                <div className="flex flex-col gap-3 rounded-2xl border border-dashed border-white/10 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm text-white/55">Un autre sujet à aborder ?</p>
                  <BookCallButton variant="ghost" className="!px-5 !py-2.5" />
                </div>
              </div>
            </>
          ) : (
            <EmptyState icon={CalendarClock} title="Aucun rendez-vous prévu" text="Choisissez un jour et une heure qui vous arrangent. Nous vous envoyons le lien de l’appel.">
              <BookCallButton className="btn-lg" />
            </EmptyState>
          )}
        </Panel>

        <Panel title="Comment ça se passe">
          <ul className="flex flex-col gap-5">
            {[
              { icon: CalendarClock, title: 'Vous choisissez le créneau', text: 'Le jour et l’heure qui vous conviennent, depuis la France ou ailleurs.' },
              { icon: Link2, title: 'Vous recevez le lien', text: 'Il apparaît ici et par email. Un clic suffit, rien à installer.' },
              { icon: MessageSquare, title: 'On fait le point', text: 'Photos, devis, papiers : on regarde tout ensemble et on décide de la suite.' },
            ].map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-accent-500/15 text-accent-300">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[15px] font-medium text-paper">{title}</p>
                  <p className="mt-0.5 text-sm text-white/55">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </section>

      {past.length > 0 && (
        <Panel title="Rendez-vous passés">
          <ul className="flex flex-col gap-3">
            {past.map((m) => (
              <MeetingRow key={m.id} m={m} past />
            ))}
          </ul>
        </Panel>
      )}
    </div>
  );
}
