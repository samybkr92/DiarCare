// app/dashboard/renovations/page.tsx — Travaux: each site in photos, paid stage by stage
import { Camera, ClipboardList, Hammer, ShieldCheck } from 'lucide-react';
import { getSession } from '@/lib/session';
import { phaseLabel } from '@/lib/labels';
import { cn, formatDate } from '@/lib/utils';
import { EmptyState, PageHeader, Panel, StatusPill } from '@/components/app/ui';
import { RequestButton } from '@/components/app/RequestButton';
import { RequestList, type RequestRow } from '@/components/app/RequestList';
import { Money } from '@/components/app/Money';
import { PhaseSteps } from '@/components/app/PhaseSteps';
import { ApproveStepButton } from '@/components/app/ApproveStepButton';
import { HouseScene } from '@/components/landing/HouseScene';

type Update = { id: string; media_url: string; media_type: string; notes: string | null; field_manager_name: string | null; created_at: string };
type Renovation = {
  id: string;
  title: string;
  current_phase: string;
  total_budget_eur: number;
  spent_eur: number;
  escrow_status: string;
  progress_percent: number;
  start_date: string | null;
  estimated_completion: string | null;
  properties: { title: string; owner_id: string };
  renovation_updates: Update[];
};

const HOW = [
  { icon: ClipboardList, title: '1. Devis gratuit', text: 'Un chef de chantier visite le bien et vous envoie un devis détaillé, poste par poste.' },
  { icon: Camera, title: '2. Chantier en photos', text: 'À chaque étape, vous recevez photos et vidéos, ici même, avec le commentaire du chef de chantier.' },
  { icon: ShieldCheck, title: '3. Vous payez étape par étape', text: 'L’argent reste bloqué. Il n’est versé à l’artisan que lorsque vous validez l’étape.' },
];

export default async function RenovationsPage() {
  const { supabase, profile } = await getSession();
  const [{ data: renos }, { data: quotes }] = await Promise.all([
    supabase
      .from('renovations')
      .select(
        'id, title, current_phase, total_budget_eur, spent_eur, escrow_status, progress_percent, start_date, estimated_completion, properties!inner(title, owner_id), renovation_updates(id, media_url, media_type, notes, field_manager_name, created_at)'
      )
      .eq('properties.owner_id', profile.id)
      .order('created_at', { ascending: false }),
    supabase
      .from('service_bookings')
      .select('id, service_category, scheduled_date, status, cost_eur, notes, properties(title)')
      .eq('client_id', profile.id)
      .eq('service_category', 'renovation_quote')
      .order('created_at', { ascending: false }),
  ]);
  const list = (renos ?? []) as unknown as Renovation[];
  const quoteRows = (quotes ?? []) as unknown as RequestRow[];

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <PageHeader
        title="Travaux"
        subtitle="Suivez vos chantiers en photos et validez chaque étape avant qu’elle soit payée."
        actions={
          <RequestButton preset="renovation_quote" className="btn-lg shadow-glow">
            Demander un devis travaux
          </RequestButton>
        }
      />

      {list.length === 0 && (
        <section className="grid overflow-hidden rounded-[2rem] bg-zinc-900 ring-1 ring-white/[0.06] lg:grid-cols-[1fr_1.1fr]">
          <div className="relative h-56 sm:h-72 lg:h-auto lg:min-h-[360px]">
            <HouseScene uid="reno-empty" palette="sunset" setting="mountain" viewBox="200 150 1200 850" />
          </div>
          <div className="flex flex-col justify-center gap-6 p-6 sm:p-10">
            <div>
              <h2 className="font-wide text-2xl leading-tight text-paper sm:text-3xl">Aucun chantier en cours</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-white/60">
                Rénovation complète, salle de bain, peinture, étanchéité… Décrivez votre projet : le devis est gratuit.
              </p>
            </div>
            <ul className="flex flex-col gap-4">
              {HOW.map(({ icon: Icon, title, text }) => (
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
          </div>
        </section>
      )}

      {list.map((r) => {
        const done = r.progress_percent >= 100;
        const photos = [...(r.renovation_updates ?? [])].sort((a, b) => b.created_at.localeCompare(a.created_at));
        const shown = photos.slice(0, 6);
        return (
          <section key={r.id} className="grid gap-6 xl:grid-cols-[1.1fr_1fr]">
            <Panel>
              <div className="flex flex-col gap-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="font-wide text-xl text-paper">{r.title}</h2>
                    <p className="mt-1 text-sm text-white/55">{r.properties.title}</p>
                  </div>
                  <StatusPill status={r.escrow_status} />
                </div>

                <div>
                  <div className="mb-2 flex items-baseline justify-between text-sm">
                    <span className="text-white/60">
                      Étape en cours : <span className="text-paper">{done ? 'Terminé' : phaseLabel(r.current_phase)}</span>
                    </span>
                    <span className="font-wide text-lg text-paper">{r.progress_percent}%</span>
                  </div>
                  <div className="mb-4 h-2.5 overflow-hidden rounded-full bg-white/[0.06]">
                    <div className="h-full rounded-full bg-gradient-to-r from-accent-600 to-accent-400" style={{ width: `${r.progress_percent}%` }} />
                  </div>
                  <PhaseSteps phase={r.current_phase} done={done} />
                </div>

                <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { k: 'Budget', v: <Money eur={r.total_budget_eur} /> },
                    { k: 'Déjà payé', v: <Money eur={r.spent_eur} /> },
                    { k: 'Début', v: r.start_date ? formatDate(r.start_date) : '—' },
                    { k: 'Fin prévue', v: r.estimated_completion ? formatDate(r.estimated_completion) : '—' },
                  ].map(({ k, v }) => (
                    <div key={k} className="rounded-2xl bg-zinc-950/60 p-3.5 ring-1 ring-white/[0.05]">
                      <dt className="text-xs text-white/45">{k}</dt>
                      <dd className="mt-1 text-[15px] font-medium text-paper">{v}</dd>
                    </div>
                  ))}
                </dl>

                {r.escrow_status === 'pending_approval' && (
                  <div className="flex flex-col gap-4 rounded-2xl bg-amber-400/10 p-5 ring-1 ring-amber-300/20 2xl:flex-row 2xl:items-center 2xl:justify-between">
                    <div>
                      <p className="font-medium text-amber-100">L’étape « {phaseLabel(r.current_phase)} » est terminée</p>
                      <p className="mt-1 text-sm text-amber-100/70">Regardez les photos, puis validez pour que l’artisan soit payé.</p>
                    </div>
                    <ApproveStepButton renovationId={r.id} />
                  </div>
                )}
              </div>
            </Panel>

            <Panel title="Photos du chantier" action={<span className="text-sm text-white/50">{photos.length}</span>}>
              {photos.length > 0 ? (
                <div className={cn('grid flex-1 auto-rows-fr gap-3', shown.length === 1 ? 'grid-cols-1' : shown.length <= 4 ? 'grid-cols-2' : 'grid-cols-3')}>
                  {shown.map((u, i) => (
                    <a
                      key={u.id}
                      href={u.media_url}
                      target="_blank"
                      rel="noreferrer"
                      className={cn(
                        'group relative min-h-[130px] overflow-hidden rounded-2xl bg-zinc-950',
                        i === 0 && (shown.length === 3 || shown.length === 5) && 'col-span-2'
                      )}
                    >
                      {u.media_type === 'video' ? (
                        <video src={u.media_url} className="h-full w-full object-cover" muted playsInline preload="metadata" />
                      ) : (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={u.media_url} alt={u.notes ?? 'Photo du chantier'} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                      )}
                      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-2.5 text-[11px] text-white/85">
                        {formatDate(u.created_at)}
                      </span>
                    </a>
                  ))}
                </div>
              ) : (
                <EmptyState icon={Camera} title="Les photos arrivent bientôt" text="Le chef de chantier publie ici des photos à chaque étape. Vous serez prévenu par email." />
              )}
            </Panel>
          </section>
        );
      })}

      <Panel title="Mes demandes de devis travaux">
        {quoteRows.length > 0 ? (
          <RequestList rows={quoteRows} cancellable />
        ) : (
          <EmptyState icon={Hammer} title="Pas encore de devis demandé" text="Décrivez votre projet en quelques mots, même approximatifs. Nous venons voir sur place.">
            <RequestButton preset="renovation_quote" className="btn-lg">
              Demander un devis travaux
            </RequestButton>
          </EmptyState>
        )}
      </Panel>

      {list.length > 0 && (
        <Panel title="Comment ça marche">
          <ul className="grid gap-5 md:grid-cols-3">
            {HOW.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4 rounded-2xl bg-zinc-950/60 p-4 ring-1 ring-white/[0.05]">
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-accent-300" />
                <div>
                  <p className="text-[15px] font-medium text-paper">{title}</p>
                  <p className="mt-0.5 text-sm text-white/55">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      )}
    </div>
  );
}
