// app/admin/page.tsx — Tableau de bord: what the team has to do today
import Link from 'next/link';
import { ArrowRight, CalendarClock, FileText, Hammer, Inbox, ShieldCheck, Users, Video } from 'lucide-react';
import { getSession } from '@/lib/session';
import { CASE_COLUMNS, MEETING_COLUMNS, REQUEST_COLUMNS } from '@/lib/adminQueries';
import { formatDatetime } from '@/lib/utils';
import { EmptyState, PageHeader, Panel, StatTile } from '@/components/app/ui';
import { RequestEditor, type AdminRequest } from '@/components/admin/RequestEditor';
import type { AdminCase } from '@/components/admin/CaseEditor';
import type { AdminMeeting } from '@/components/admin/MeetingEditor';
import { legalLabel } from '@/lib/labels';

export default async function AdminHome() {
  const { supabase, profile } = await getSession();
  const nowIso = new Date().toISOString();

  const [pending, clients, renos, meetings, cases, toApprove] = await Promise.all([
    supabase.from('service_bookings').select(REQUEST_COLUMNS).eq('status', 'pending').order('created_at', { ascending: true }).limit(6),
    supabase.from('users').select('id', { count: 'exact', head: true }).eq('role', 'client'),
    supabase.from('renovations').select('id', { count: 'exact', head: true }).lt('progress_percent', 100),
    supabase.from('meetings').select(MEETING_COLUMNS).eq('status', 'scheduled').gte('scheduled_at', nowIso).order('scheduled_at').limit(5),
    supabase.from('legal_cases').select(CASE_COLUMNS).eq('status', 'open').order('created_at').limit(5),
    supabase.from('renovations').select('id', { count: 'exact', head: true }).eq('escrow_status', 'pending_approval'),
  ]);

  const requests = (pending.data ?? []) as unknown as AdminRequest[];
  const upcoming = (meetings.data ?? []) as unknown as AdminMeeting[];
  const openCases = (cases.data ?? []) as unknown as AdminCase[];
  const noLink = upcoming.filter((m) => !m.meeting_url).length;

  const s = (n: number) => (n > 1 ? 's' : '');
  const approvals = toApprove.count ?? 0;
  const todo = [
    { n: requests.length, label: `demande${s(requests.length)} à chiffrer`, href: '/admin/dispatch', icon: Inbox },
    { n: openCases.length, label: `dossier${s(openCases.length)} papiers à ouvrir`, href: '/admin/dispatch#papiers', icon: FileText },
    { n: noLink, label: `rendez-vous sans lien vidéo`, href: '/admin/meetings', icon: Video },
    { n: approvals, label: `étape${s(approvals)} en attente du client`, href: '/admin/media', icon: ShieldCheck },
  ];

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <PageHeader title="Tableau de bord" subtitle={`Bonjour ${profile.full_name.split(' ')[0]}, voici ce qui attend l’équipe.`} />

      <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatTile label="Demandes à traiter" value={requests.length} icon={Inbox} href="/admin/dispatch" />
        <StatTile label="Clients" value={clients.count ?? 0} icon={Users} href="/admin/clients" />
        <StatTile label="Chantiers en cours" value={renos.count ?? 0} icon={Hammer} href="/admin/media" />
        <StatTile label="Rendez-vous à venir" value={upcoming.length} icon={CalendarClock} href="/admin/meetings" />
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <div className="flex flex-col gap-6 xl:col-span-2">
          <Panel
            title="Nouvelles demandes"
            action={
              <Link href="/admin/dispatch" className="inline-flex items-center gap-1.5 text-sm text-accent-300 hover:text-accent-200">
                Toutes les demandes <ArrowRight className="h-4 w-4" />
              </Link>
            }
          >
            {requests.length > 0 ? (
              <>
                <ul className="flex flex-col gap-3">
                  {requests.map((r) => (
                    <RequestEditor key={r.id} r={r} />
                  ))}
                </ul>
                <div className="pt-5">
                  <Link href="/admin/dispatch?statut=confirmed" className="btn-ghost w-full !py-3">
                    Voir les demandes confirmées et en cours
                  </Link>
                </div>
              </>
            ) : (
              <EmptyState icon={Inbox} title="Rien en attente" text="Toutes les demandes ont reçu un prix. Les nouvelles apparaîtront ici dès qu’un client les envoie." />
            )}
          </Panel>

          <Panel title="Dossiers papiers ouverts" className="flex-1">
            {openCases.length > 0 ? (
              <ul className="flex flex-col gap-3">
                {openCases.map((c) => (
                  <li key={c.id} className="flex flex-col gap-1 rounded-2xl bg-zinc-950/60 p-4 ring-1 ring-white/[0.05] sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                    <div className="min-w-0">
                      <p className="text-[15px] font-medium text-paper">{legalLabel(c.case_type)}</p>
                      <p className="mt-0.5 text-[13px] text-white/50">{c.client?.full_name ?? 'Client'}</p>
                      {c.description && <p className="mt-1.5 line-clamp-1 text-sm text-white/60">{c.description}</p>}
                    </div>
                    <Link href="/admin/dispatch#papiers" className="shrink-0 text-sm text-accent-300 hover:text-accent-200">
                      Suivre le dossier
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState icon={FileText} title="Aucun dossier ouvert" text="Les démarches demandées depuis « Papiers » arrivent ici." />
            )}
          </Panel>
        </div>

        <div className="flex flex-col gap-6">
          <Panel title="À faire">
            <ul className="flex flex-col gap-2">
              {todo.map(({ n, label, href, icon: Icon }) => (
                <li key={label}>
                  <Link href={href} className="flex items-center gap-3 rounded-xl px-3 py-3 transition-colors hover:bg-white/[0.05]">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-500/15 text-accent-300">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="flex-1 text-[15px] text-white/75">
                      <strong className="font-wide mr-1.5 text-paper">{n}</strong>
                      {label}
                    </span>
                    <ArrowRight className="h-4 w-4 text-white/30" />
                  </Link>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel title="Prochains rendez-vous" className="flex-1">
            {upcoming.length > 0 ? (
              <ul className="flex flex-col gap-3">
                {upcoming.map((m) => (
                  <li key={m.id} className="rounded-2xl bg-zinc-950/60 p-3.5 ring-1 ring-white/[0.05]">
                    <p className="text-sm font-medium text-paper">{m.client?.full_name ?? 'Client'}</p>
                    <p className="mt-0.5 text-[13px] text-white/50">
                      {formatDatetime(m.scheduled_at)} · {m.title}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState icon={CalendarClock} title="Aucun rendez-vous" text="Les appels réservés par les clients s’afficheront ici." />
            )}
          </Panel>
        </div>
      </section>
    </div>
  );
}
